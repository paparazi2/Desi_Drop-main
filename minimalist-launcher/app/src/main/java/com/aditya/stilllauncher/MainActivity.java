package com.aditya.stilllauncher;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;
import android.widget.Toast;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Still — a distraction-free, text-only Android launcher.
 * Pure black background, no icons, no widgets, no badges.
 * Tap an app name to open it. Long-press to pin/unpin it as a favourite.
 */
public class MainActivity extends Activity {

    private static final String PREFS = "still";
    private static final String KEY_FAVOURITES = "favourites";

    private static class AppEntry {
        final String label;
        final String packageName;
        final String className;

        AppEntry(String label, String packageName, String className) {
            this.label = label;
            this.packageName = packageName;
            this.className = className;
        }

        String key() {
            return packageName + "/" + className;
        }
    }

    private final List<AppEntry> allApps = new ArrayList<>();
    private final List<AppEntry> visibleApps = new ArrayList<>();
    private final Set<String> favourites = new HashSet<>();

    private TextView clockView;
    private TextView dateView;
    private LinearLayout favouritesBox;
    private AppAdapter adapter;
    private SharedPreferences prefs;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable clockTick = new Runnable() {
        @Override
        public void run() {
            updateClock();
            handler.postDelayed(this, 1000);
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        favourites.addAll(prefs.getStringSet(KEY_FAVOURITES, new HashSet<String>()));

        setContentView(buildLayout());
        loadApps();
        if (favourites.isEmpty()) {
            seedDefaultFavourites();
        }
        refresh("");
    }

    @Override
    protected void onResume() {
        super.onResume();
        handler.post(clockTick);
        loadApps();
        refresh(currentQuery());
    }

    @Override
    protected void onPause() {
        super.onPause();
        handler.removeCallbacks(clockTick);
    }

    @Override
    public void onBackPressed() {
        // A launcher stays put. Back does nothing on the home screen.
    }

    private String currentQuery() {
        EditText search = findViewById(1001);
        return search == null ? "" : search.getText().toString().trim().toLowerCase(Locale.ROOT);
    }

    private View buildLayout() {
        int pad = dp(28);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.BLACK);
        root.setPadding(pad, dp(56), pad, dp(16));

        clockView = new TextView(this);
        clockView.setTextColor(Color.WHITE);
        clockView.setTextSize(56);
        clockView.setTypeface(Typeface.create("sans-serif-thin", Typeface.NORMAL));
        root.addView(clockView);

        dateView = new TextView(this);
        dateView.setTextColor(Color.rgb(150, 150, 150));
        dateView.setTextSize(15);
        dateView.setPadding(0, 0, 0, dp(28));
        root.addView(dateView);

        favouritesBox = new LinearLayout(this);
        favouritesBox.setOrientation(LinearLayout.VERTICAL);
        root.addView(favouritesBox);

        EditText search = new EditText(this);
        search.setId(1001);
        search.setHint("Search apps");
        search.setHintTextColor(Color.rgb(110, 110, 110));
        search.setTextColor(Color.WHITE);
        search.setTextSize(16);
        search.setBackgroundColor(Color.TRANSPARENT);
        search.setSingleLine(true);
        search.setPadding(0, dp(18), 0, dp(10));
        search.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int a, int b, int c) {}
            @Override public void onTextChanged(CharSequence s, int a, int b, int c) {
                refresh(s.toString().trim().toLowerCase(Locale.ROOT));
            }
            @Override public void afterTextChanged(Editable s) {}
        });
        root.addView(search);

        ListView list = new ListView(this);
        list.setDivider(null);
        list.setVerticalScrollBarEnabled(false);
        adapter = new AppAdapter();
        list.setAdapter(adapter);
        list.setOnItemClickListener((parent, view, position, id) ->
                launch(visibleApps.get(position)));
        list.setOnItemLongClickListener((parent, view, position, id) -> {
            toggleFavourite(visibleApps.get(position));
            return true;
        });
        root.addView(list, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        TextView settings = new TextView(this);
        settings.setText("Settings");
        settings.setTextColor(Color.rgb(110, 110, 110));
        settings.setTextSize(14);
        settings.setGravity(Gravity.END);
        settings.setPadding(0, dp(10), 0, 0);
        settings.setOnClickListener(v ->
                startActivity(new Intent(Settings.ACTION_SETTINGS)));
        root.addView(settings);

        updateClock();
        return root;
    }

    private void updateClock() {
        Date now = new Date();
        clockView.setText(new SimpleDateFormat("HH:mm", Locale.getDefault()).format(now));
        dateView.setText(new SimpleDateFormat("EEEE, d MMMM", Locale.getDefault()).format(now));
    }

    private void loadApps() {
        PackageManager pm = getPackageManager();
        Intent intent = new Intent(Intent.ACTION_MAIN);
        intent.addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> resolved = pm.queryIntentActivities(intent, 0);

        allApps.clear();
        Set<String> seen = new HashSet<>();
        for (ResolveInfo info : resolved) {
            String pkg = info.activityInfo.packageName;
            if (pkg.equals(getPackageName())) continue;
            AppEntry entry = new AppEntry(
                    info.loadLabel(pm).toString(), pkg, info.activityInfo.name);
            if (seen.add(entry.key())) {
                allApps.add(entry);
            }
        }
        Collections.sort(allApps, (a, b) -> a.label.compareToIgnoreCase(b.label));
    }

    private void seedDefaultFavourites() {
        String[] preferred = {
                "com.google.android.dialer", "com.android.dialer",
                "com.google.android.apps.messaging", "com.android.mms",
                "com.whatsapp", "com.motorola.camera5", "com.android.camera2"
        };
        for (String pkg : preferred) {
            for (AppEntry app : allApps) {
                if (app.packageName.equals(pkg)) {
                    favourites.add(app.key());
                    break;
                }
            }
            if (favourites.size() >= 4) break;
        }
        saveFavourites();
    }

    private void refresh(String query) {
        visibleApps.clear();
        for (AppEntry app : allApps) {
            if (query.isEmpty() || app.label.toLowerCase(Locale.ROOT).contains(query)) {
                visibleApps.add(app);
            }
        }
        if (adapter != null) adapter.notifyDataSetChanged();
        renderFavourites(query.isEmpty());
    }

    private void renderFavourites(boolean show) {
        favouritesBox.removeAllViews();
        if (!show) return;
        for (AppEntry app : allApps) {
            if (!favourites.contains(app.key())) continue;
            TextView item = new TextView(this);
            item.setText(app.label);
            item.setTextColor(Color.WHITE);
            item.setTextSize(22);
            item.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
            item.setPadding(0, dp(7), 0, dp(7));
            item.setOnClickListener(v -> launch(app));
            item.setOnLongClickListener(v -> {
                toggleFavourite(app);
                return true;
            });
            favouritesBox.addView(item);
        }
        if (favouritesBox.getChildCount() > 0) {
            View spacer = new View(this);
            spacer.setLayoutParams(new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, dp(14)));
            favouritesBox.addView(spacer);
        }
    }

    private void toggleFavourite(AppEntry app) {
        if (favourites.contains(app.key())) {
            favourites.remove(app.key());
            Toast.makeText(this, app.label + " unpinned", Toast.LENGTH_SHORT).show();
        } else {
            favourites.add(app.key());
            Toast.makeText(this, app.label + " pinned", Toast.LENGTH_SHORT).show();
        }
        saveFavourites();
        refresh(currentQuery());
    }

    private void saveFavourites() {
        prefs.edit().putStringSet(KEY_FAVOURITES, new HashSet<>(favourites)).apply();
    }

    private void launch(AppEntry app) {
        Intent intent = new Intent(Intent.ACTION_MAIN);
        intent.addCategory(Intent.CATEGORY_LAUNCHER);
        intent.setComponent(new ComponentName(app.packageName, app.className));
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
        try {
            startActivity(intent);
        } catch (Exception e) {
            Toast.makeText(this, "Could not open " + app.label, Toast.LENGTH_SHORT).show();
            loadApps();
            refresh(currentQuery());
        }
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private class AppAdapter extends BaseAdapter {
        @Override public int getCount() { return visibleApps.size(); }
        @Override public Object getItem(int position) { return visibleApps.get(position); }
        @Override public long getItemId(int position) { return position; }

        @Override
        public View getView(int position, View convertView, ViewGroup parent) {
            TextView row = convertView instanceof TextView
                    ? (TextView) convertView : new TextView(MainActivity.this);
            AppEntry app = visibleApps.get(position);
            row.setText(app.label);
            row.setTextColor(Color.rgb(215, 215, 215));
            row.setTextSize(18);
            row.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
            row.setPadding(0, dp(11), 0, dp(11));
            return row;
        }
    }
}

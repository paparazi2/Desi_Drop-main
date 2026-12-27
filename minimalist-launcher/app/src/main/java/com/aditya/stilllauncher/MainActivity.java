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
import android.view.GestureDetector;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.FrameLayout;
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
 *
 * Home screen: clock, date and at most four pinned apps. Nothing else.
 * Swipe sideways for the full app list with search.
 * Swipe down for Still's minimalist notification shade.
 * Long-press an app name to pin/unpin it (maximum four).
 */
public class MainActivity extends Activity {

    private static final String PREFS = "still";
    private static final String KEY_FAVOURITES = "favourites";
    private static final int MAX_FAVOURITES = 4;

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
    private final List<String> favouriteOrder = new ArrayList<>();

    private TextView clockView;
    private TextView dateView;
    private LinearLayout favouritesBox;
    private View homePage;
    private View drawerPage;
    private EditText search;
    private AppAdapter adapter;
    private SharedPreferences prefs;
    private GestureDetector gestures;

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
        favouriteOrder.addAll(prefs.getStringSet(KEY_FAVOURITES, new HashSet<String>()));

        gestures = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float vx, float vy) {
                if (e1 == null || e2 == null) return false;
                float dx = e2.getX() - e1.getX();
                float dy = e2.getY() - e1.getY();
                if (Math.abs(dy) > Math.abs(dx) && dy > dp(70) && Math.abs(vy) > 350) {
                    if (homePage.getVisibility() == View.VISIBLE) {
                        startActivity(new Intent(MainActivity.this, ShadeActivity.class));
                        overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
                        return true;
                    }
                }
                if (Math.abs(dx) > dp(70) && Math.abs(vx) > 350
                        && Math.abs(dx) > Math.abs(dy)) {
                    togglePage();
                    return true;
                }
                return false;
            }
        });

        setContentView(buildLayout());
        loadApps();
        if (favouriteOrder.isEmpty()) {
            seedDefaultFavourites();
        }
        trimFavourites();
        refresh("");
        showHome();
    }

    @Override
    protected void onResume() {
        super.onResume();
        hideSystemBars();
        handler.post(clockTick);
        loadApps();
        refresh(currentQuery());
        showHome();
    }

    @Override
    protected void onPause() {
        super.onPause();
        handler.removeCallbacks(clockTick);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        showHome();
    }

    @Override
    public void onBackPressed() {
        if (drawerPage.getVisibility() == View.VISIBLE) {
            showHome();
        }
        // On the home screen, back does nothing.
    }

    @Override
    public boolean dispatchTouchEvent(MotionEvent event) {
        gestures.onTouchEvent(event);
        return super.dispatchTouchEvent(event);
    }

    private void hideSystemBars() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    private void showHome() {
        homePage.setVisibility(View.VISIBLE);
        drawerPage.setVisibility(View.GONE);
        if (search != null) search.setText("");
        renderFavourites();
    }

    private void showDrawer() {
        homePage.setVisibility(View.GONE);
        drawerPage.setVisibility(View.VISIBLE);
    }

    private void togglePage() {
        if (homePage.getVisibility() == View.VISIBLE) {
            showDrawer();
        } else {
            showHome();
        }
    }

    private String currentQuery() {
        return search == null ? "" : search.getText().toString().trim().toLowerCase(Locale.ROOT);
    }

    private View buildLayout() {
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        homePage = buildHomePage();
        drawerPage = buildDrawerPage();
        root.addView(homePage);
        root.addView(drawerPage);
        return root;
    }

    private View buildHomePage() {
        int pad = dp(32);
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setPadding(pad, dp(72), pad, dp(24));

        clockView = new TextView(this);
        clockView.setTextColor(Color.WHITE);
        clockView.setTextSize(64);
        clockView.setTypeface(Typeface.create("sans-serif-thin", Typeface.NORMAL));
        page.addView(clockView);

        dateView = new TextView(this);
        dateView.setTextColor(Color.rgb(150, 150, 150));
        dateView.setTextSize(15);
        dateView.setPadding(0, dp(2), 0, dp(44));
        page.addView(dateView);

        favouritesBox = new LinearLayout(this);
        favouritesBox.setOrientation(LinearLayout.VERTICAL);
        page.addView(favouritesBox);

        View spacer = new View(this);
        page.addView(spacer, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        TextView hint = new TextView(this);
        hint.setText("Swipe for apps  ·  swipe down for notifications");
        hint.setTextColor(Color.rgb(90, 90, 90));
        hint.setTextSize(13);
        hint.setGravity(Gravity.CENTER);
        page.addView(hint);

        updateClock();
        return page;
    }

    private View buildDrawerPage() {
        int pad = dp(28);
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setPadding(pad, dp(48), pad, dp(16));

        search = new EditText(this);
        search.setHint("Search apps");
        search.setHintTextColor(Color.rgb(110, 110, 110));
        search.setTextColor(Color.WHITE);
        search.setTextSize(17);
        search.setBackgroundColor(Color.TRANSPARENT);
        search.setSingleLine(true);
        search.setPadding(0, dp(8), 0, dp(14));
        search.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int a, int b, int c) {}
            @Override public void onTextChanged(CharSequence s, int a, int b, int c) {
                refresh(s.toString().trim().toLowerCase(Locale.ROOT));
            }
            @Override public void afterTextChanged(Editable s) {}
        });
        page.addView(search);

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
        page.addView(list, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        TextView settings = new TextView(this);
        settings.setText("Settings");
        settings.setTextColor(Color.rgb(110, 110, 110));
        settings.setTextSize(14);
        settings.setGravity(Gravity.END);
        settings.setPadding(0, dp(10), 0, 0);
        settings.setOnClickListener(v ->
                startActivity(new Intent(Settings.ACTION_SETTINGS)));
        page.addView(settings);

        return page;
    }

    private void updateClock() {
        Date now = new Date();
        if (clockView != null) {
            clockView.setText(new SimpleDateFormat("HH:mm", Locale.getDefault()).format(now));
        }
        if (dateView != null) {
            dateView.setText(new SimpleDateFormat("EEEE, d MMMM", Locale.getDefault()).format(now));
        }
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
            if (favouriteOrder.size() >= MAX_FAVOURITES) break;
            for (AppEntry app : allApps) {
                if (app.packageName.equals(pkg) && !favouriteOrder.contains(app.key())) {
                    favouriteOrder.add(app.key());
                    break;
                }
            }
        }
        saveFavourites();
    }

    private void trimFavourites() {
        while (favouriteOrder.size() > MAX_FAVOURITES) {
            favouriteOrder.remove(favouriteOrder.size() - 1);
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
        renderFavourites();
    }

    private void renderFavourites() {
        if (favouritesBox == null) return;
        favouritesBox.removeAllViews();
        int shown = 0;
        for (String key : favouriteOrder) {
            if (shown >= MAX_FAVOURITES) break;
            AppEntry app = findApp(key);
            if (app == null) continue;
            TextView item = new TextView(this);
            item.setText(app.label);
            item.setTextColor(Color.WHITE);
            item.setTextSize(24);
            item.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
            item.setPadding(0, dp(10), 0, dp(10));
            item.setOnClickListener(v -> launch(app));
            item.setOnLongClickListener(v -> {
                toggleFavourite(app);
                return true;
            });
            favouritesBox.addView(item);
            shown++;
        }
    }

    private AppEntry findApp(String key) {
        for (AppEntry app : allApps) {
            if (app.key().equals(key)) return app;
        }
        return null;
    }

    private void toggleFavourite(AppEntry app) {
        if (favouriteOrder.contains(app.key())) {
            favouriteOrder.remove(app.key());
            Toast.makeText(this, app.label + " unpinned", Toast.LENGTH_SHORT).show();
        } else if (favouriteOrder.size() >= MAX_FAVOURITES) {
            Toast.makeText(this, "Home screen holds 4 apps. Unpin one first.",
                    Toast.LENGTH_SHORT).show();
            return;
        } else {
            favouriteOrder.add(app.key());
            Toast.makeText(this, app.label + " pinned", Toast.LENGTH_SHORT).show();
        }
        saveFavourites();
        renderFavourites();
    }

    private void saveFavourites() {
        prefs.edit().putStringSet(KEY_FAVOURITES, new HashSet<>(favouriteOrder)).apply();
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
            boolean pinned = favouriteOrder.contains(app.key());
            row.setText(pinned ? app.label + "  ·" : app.label);
            row.setTextColor(Color.rgb(215, 215, 215));
            row.setTextSize(18);
            row.setTypeface(Typeface.create("sans-serif-light", Typeface.NORMAL));
            row.setPadding(0, dp(11), 0, dp(11));
            return row;
        }
    }
}

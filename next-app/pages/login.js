import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Login() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setFormError('');
    setFormSuccess('');
    
    try {
      // In a real app, you would send this data to an API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check for admin credentials
      if (loginData.email === 'ravindraprasadrai1212@gmail.com' && loginData.password === '123NITISH') {
        setFormSuccess('Login successful! Redirecting to admin dashboard...');
        setTimeout(() => {
          router.push('/admin/dashboard');
        }, 1000);
      }
      // Check for demo admin credentials
      else if (loginData.email === 'admin@desidrop.com' && loginData.password === 'admin123') {
        setFormSuccess('Login successful! Redirecting to admin dashboard...');
        setTimeout(() => {
          router.push('/admin/dashboard');
        }, 1000);
      }
      // Check for regular user credentials
      else if (loginData.email === 'user@example.com' && loginData.password === 'password') {
        setFormSuccess('Login successful! Redirecting to your account...');
        setTimeout(() => {
          router.push('/account');
        }, 1000);
      } else {
        setFormError('Invalid email or password. Please try again.');
      }
    } catch (error) {
      setFormError('Something went wrong. Please try again later.');
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setFormError('');
    setFormSuccess('');
    
    try {
      // Validate passwords match
      if (signupData.password !== signupData.confirmPassword) {
        setFormError('Passwords do not match');
        setIsProcessing(false);
        return;
      }
      
      // In a real app, you would send this data to an API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, always show success
      setFormSuccess('Account created successfully! You can now log in.');
      setActiveTab('login');
      setLoginData({
        email: signupData.email,
        password: ''
      });
    } catch (error) {
      setFormError('Something went wrong. Please try again later.');
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <>
      <Head>
        <title>{activeTab === 'login' ? 'Login' : 'Sign Up'} | Desi Drop</title>
        <meta name="description" content="Login or create an account with Desi Drop" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      
      <section className="page-section auth-page">
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-logo">
              <Image src="/images/logoo.webp" alt="Desi Drop Logo" width={50} height={50} />
              <h1>Desi Drop</h1>
            </div>
            
            <div className="auth-tabs">
              <button 
                className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`} 
                onClick={() => setActiveTab('login')}
              >
                Login
              </button>
              <button 
                className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </div>
            
            <div className="auth-content">
              {formError && (
                <div className="auth-message error">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                    <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
                    <line x1="12" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  {formError}
                </div>
              )}
              
              {formSuccess && (
                <div className="auth-message success">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 12l3 3 5-5" stroke="currentColor" fill="none" strokeWidth="2" />
                  </svg>
                  {formSuccess}
                </div>
              )}
              
              {activeTab === 'login' ? (
                <form id="login-form" onSubmit={handleLoginSubmit} className="auth-form">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <div className="input-with-icon">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        placeholder="your@email.com"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M22 6l-10 7L2 6" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <div className="input-with-icon">
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        placeholder="••••••••"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group remember-forgot">
                    <label className="checkbox-label">
                      <input type="checkbox" name="remember" />
                      <span>Remember me</span>
                    </label>
                    <Link href="/forgot-password" className="forgot-link">Forgot Password?</Link>
                  </div>
                  
                  <div className="form-group">
                    <button 
                      type="submit" 
                      className="auth-button"
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : 'Login'}
                    </button>
                  </div>
                  
                  <div className="social-login">
                    <div className="social-divider">
                      <span>Or login with</span>
                    </div>
                    <div className="social-buttons">
                      <button type="button" className="social-button google">
                        <svg viewBox="0 0 24 24" width="18" height="18">
                          <path d="M12.545 12.151v3.964h5.755c-.239 1.349-1.717 3.949-5.755 3.949-3.463 0-6.29-2.868-6.29-6.404s2.827-6.404 6.29-6.404c1.971 0 3.29.837 4.044 1.563l2.756-2.652C17.334 4.3 15.177 3.264 12.545 3.264c-5.242 0-9.49 4.253-9.49 9.49s4.248 9.49 9.49 9.49c5.479 0 9.122-3.85 9.122-9.267 0-.622-.068-1.098-.153-1.577h-8.969z" fill="currentColor" />
                        </svg>
                        <span>Google</span>
                      </button>
                      <button type="button" className="social-button facebook">
                        <svg viewBox="0 0 24 24" width="18" height="18">
                          <path d="M20.9 2H3.1C2.5 2 2 2.5 2 3.1v17.8c0 .6.5 1.1 1.1 1.1h9.6v-7.8h-2.6v-3h2.6V9c0-2.6 1.6-4 3.9-4 1.1 0 2.1.1 2.3.1v2.7h-1.6c-1.3 0-1.5.6-1.5 1.5v2h3l-.4 3h-2.6V22h5.1c.6 0 1.1-.5 1.1-1.1V3.1c0-.6-.5-1.1-1.1-1.1z" fill="currentColor" />
                        </svg>
                        <span>Facebook</span>
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <form id="signup-form" onSubmit={handleSignupSubmit} className="auth-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <div className="input-with-icon">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={signupData.name}
                        onChange={handleSignupChange}
                        placeholder="John Doe"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M5 21v-2a7 7 0 0114 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="signup-email">Email</label>
                    <div className="input-with-icon">
                      <input
                        type="email"
                        id="signup-email"
                        name="email"
                        value={signupData.email}
                        onChange={handleSignupChange}
                        placeholder="your@email.com"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M22 6l-10 7L2 6" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="signup-password">Password</label>
                    <div className="input-with-icon">
                      <input
                        type="password"
                        id="signup-password"
                        name="password"
                        value={signupData.password}
                        onChange={handleSignupChange}
                        placeholder="••••••••"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    <div className="input-with-icon">
                      <input
                        type="password"
                        id="confirm-password"
                        name="confirmPassword"
                        value={signupData.confirmPassword}
                        onChange={handleSignupChange}
                        placeholder="••••••••"
                        required
                      />
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="form-group terms-checkbox">
                    <label className="checkbox-label">
                      <input type="checkbox" name="terms" required />
                      <span>I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link></span>
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <button 
                      type="submit" 
                      className="auth-button"
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : 'Create Account'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          
          <div className="auth-info">
            <div className="auth-logo">
              <Image src="/images/logoo.webp" alt="Desi Drop Logo" width={60} height={60} />
              <h2>Desi Drop</h2>
            </div>
            
            <div className="auth-benefits">
              <h3>{activeTab === 'login' ? 'Welcome Back!' : 'Join Desi Drop'}</h3>
              <p>
                {activeTab === 'login' 
                  ? 'Access your account to enjoy personalized shopping, order tracking, and exclusive offers.'
                  : 'Create an account to enjoy a seamless shopping experience, save your favorites, and get exclusive deals.'}
              </p>
              
              <div className="benefit-list">
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
                      <path d="M8 12l3 3 5-5" stroke="var(--accent-color)" fill="none" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="benefit-text">Track your orders in real-time</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
                      <path d="M8 12l3 3 5-5" stroke="var(--accent-color)" fill="none" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="benefit-text">Save your favorite items</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
                      <path d="M8 12l3 3 5-5" stroke="var(--accent-color)" fill="none" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="benefit-text">Faster checkout experience</div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
                      <path d="M8 12l3 3 5-5" stroke="var(--accent-color)" fill="none" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="benefit-text">Exclusive offers and discounts</div>
                </div>
              </div>
              
              <div className="auth-testimonial">
                <p>"Desi Drop offers the best quality Indian fashion I've found online. The shopping experience is seamless!"</p>
                <div className="testimonial-author">- Priya S., Happy Customer</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 
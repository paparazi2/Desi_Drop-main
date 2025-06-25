import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | Desi Drop</title>
        <meta name="description" content="Learn about Desi Drop - our story, mission, and values" />
      </Head>
      
      <section className="page-section">
        <div className="section-header">
          <h1>About Desi Drop</h1>
          <p className="section-subtitle">Our journey of celebrating Indian culture through fashion</p>
        </div>
        
        <div className="about-content">
          <div className="about-image">
            <Image 
              src="/images/story.png" 
              alt="Desi Drop Story" 
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              priority
              className="about-img"
            />
          </div>
          
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Desi Drop was founded in 2025 with a simple mission: to create high-quality, 
              stylish clothing that celebrates Indian culture and design while meeting 
              international standards of comfort and durability.
            </p>
            
            <p>
              What started as a small passion project has grown into a beloved brand 
              that combines traditional Indian aesthetics with contemporary streetwear, 
              creating unique pieces that stand out in today's fashion landscape.
            </p>
            
            <div className="about-cta">
              <Link href="/collection" className="cta-btn">Explore Our Collection</Link>
            </div>
          </div>
        </div>
        
        <div className="mission-section">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              At Desi Drop, we're committed to creating premium quality clothing that celebrates 
              Indian culture through modern design while providing exceptional customer service 
              and building a sustainable and ethical business.
            </p>
            
            <div className="mission-points">
              <div className="mission-point">
                <div className="mission-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <div>
                  <h3>Premium Quality</h3>
                  <p>Creating clothing that lasts with the finest materials and craftsmanship</p>
                </div>
              </div>
              
              <div className="mission-point">
                <div className="mission-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </div>
                <div>
                  <h3>Cultural Celebration</h3>
                  <p>Honoring Indian heritage through contemporary fashion design</p>
                </div>
              </div>
              
              <div className="mission-point">
                <div className="mission-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M16 12l-4 4-4-4"></path>
                    <path d="M12 8v8"></path>
                  </svg>
                </div>
                <div>
                  <h3>Customer First</h3>
                  <p>Delivering exceptional service and satisfaction with every purchase</p>
                </div>
              </div>
              
              <div className="mission-point">
                <div className="mission-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div>
                  <h3>Ethical Business</h3>
                  <p>Building a sustainable brand with responsible practices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="values-section">
          <h2>Our Core Values</h2>
          
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality</h3>
              <p>We never compromise on materials or craftsmanship, ensuring every piece meets our high standards.</p>
            </div>
            
            <div className="value-card">
              <h3>Authenticity</h3>
              <p>Our designs are rooted in genuine cultural appreciation, blending tradition with modern aesthetics.</p>
            </div>
            
            <div className="value-card">
              <h3>Innovation</h3>
              <p>We constantly evolve our designs and processes to stay at the forefront of fashion and sustainability.</p>
            </div>
            
            <div className="value-card">
              <h3>Community</h3>
              <p>We value the relationships with our customers, artisans, and partners who make our vision possible.</p>
            </div>
          </div>
        </div>
        
        <div className="team-section">
          <h2>Meet Our Team</h2>
          <p>
            Behind Desi Drop is a team of passionate designers, craftspeople, and 
            business professionals who share a love for fashion and Indian culture.
          </p>
          
          <div className="founder-info">
            <div className="founder-image">
              <Image 
                src="/images/13.jpg" 
                alt="Aditya Yadav - Founder" 
                width={120} 
                height={120} 
                className="founder-img"
              />
            </div>
            <div className="founder-bio">
              <h3>Aditya Yadav</h3>
              <p className="founder-title">Founder & Creative Director</p>
              <p className="founder-desc">
                With over 10 years of experience in fashion design and retail, 
                Aditya brings a unique vision and commitment to quality that 
                defines the Desi Drop brand. His passion for blending cultural elements
                with contemporary design has been the driving force behind our success.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 
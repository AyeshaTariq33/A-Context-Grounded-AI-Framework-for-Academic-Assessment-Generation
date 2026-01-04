import React from 'react';
import HeroSection from '../../Components/HeroSection';
import SuccessComponent from '../../Components/AchievementsSection';
import ClassScope from '../../Components/ClassScope'; 
import PaperWeaverSection from '../../Components/Paper-WeaverSection';
import OurFeatures from '../../Components/OurFeatures';
import ClassManagement from '../../Components/ClassManagement';
import Evaluation from '../../Components/Evaluation';
import Discussion from '../../Components/Discussion';
import Tools from '../../Components/Tools';
import Explore from '../../Components/Explore';
import Testimonials from '../../Components/Testimonials';

const Home = () => {
  return (
    <main style={{ overflowX: 'hidden' }}>
      {/* 1. HERO SECTION (Targeted by #hero) */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Achievements / Stats Section */}
      <SuccessComponent />

      {/* 2. ABOUT US SECTION (Targeted by #about) 
          Maine scrollMarginTop is liye lagaya hai taake header content ko cover na kare */}
      <section id="about" style={{ scrollMarginTop: '80px' }}>
        <ClassScope />
      </section>

      {/* Middle Content Sections */}
      <PaperWeaverSection />
      <OurFeatures />
      <ClassManagement />
      
      {/* Services / Process Sections */}
      <Evaluation />
      <Discussion />
      <Tools />
      <Explore />

      {/* Testimonials Section */}
      <Testimonials />

      {/* 3. CONTACT US SECTION (Targeted by #contact) 
          Yahan aap apna contact form component add kar sakti hain */}
      <section id="contact" style={{ scrollMarginTop: '80px', padding: '60px 0' }}>
        {/* Placeholder for Contact UI if you have any */}
        <div style={{ textAlign: 'center', color: '#696984' }}>
          <h2>Get In Touch</h2>
          <p>Have questions? We're here to help.</p>
        </div>
      </section>
    </main>
  );
};

export default Home;
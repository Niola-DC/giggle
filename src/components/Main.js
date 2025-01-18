import React from 'react';
import image from '../assets/image 1.png';
import '../styles/MainSty.css';

function Main() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Get easy access to very flexible education loans</h1>
        <p>Payskul provides affordable education loans with flexible repayment plan, tailored to empower students achieve their dreams without financial stress.</p>
        <button className="get-started-btn">Get started now</button>
      </div>
      <div className="hero-image">
        <img src={image} alt="Mobile App Interface" />
      </div>
    </section>
  );
}

export default Main;
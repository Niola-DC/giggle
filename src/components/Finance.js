import React from 'react';
import '../styles/FinanceSty.css';
import image from '../assets/Group2230.jpg';

function Finance() {
  return (
    <section className="finance">
      <div className="finance-content">
        <h2>Finance your future today</h2>
        <p>You are just a tap away from enjoying our services, download our app on Playstore or via the website to have full access to our services.</p>
        <button className="download-btn">Download Now</button>
      </div>
      <img src={image} alt="Phone with Payskul App" className="finance-image" />
    </section>
  );
}

export default Finance;
import React from 'react';
import '../styles/LearnMoreSty.css';
import Contact from './Contact';

function LearnMore() {
  return (
    <section className="learn-more-section">
      <h2>Learn about PaySkul</h2>
      <p className='p-heading'>Need quick answers to questions you have? Here are frequently asked questions to give you information about our product and services</p>
      <div className="learn-more-items">
        <div className="learn-more-item">
          <h3>What is PaySkul?</h3>
          <p>PaySkul is designed to offer educational loans to students and parents with flexible low interest plan their academic journey.</p>
        </div>
        <div className="learn-more-item">
          <h3>What do I need to sign up for PaySkul?</h3>
          <p>To open a Payskul account, you must be at least 18 years old, have a valid mobile number, a function email address, a valid ID and BVN.</p>
        </div>
        <div className="learn-more-item">
          <h3>What makes PaySkul stand out?</h3>
          <p>We provide a better education loan services with no hidden charges, low interest rate, flexibla repayment options and availability of loan tenor extension.</p>
        </div>
        <div className="learn-more-item">
          <h3>What is my maximum account limit?</h3>
          <p>Your loan limit is determined by your KYC level. Once you download the app and complet KYC, an eligibility process will be carried out to to determine your credit limit.</p>
        </div>
        
      </div>
      <Contact />
      <div className='text-ending'>
          
        </div>
    </section>
  );
}

export default LearnMore;
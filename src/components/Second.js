import React from "react";
import '../styles/SSecond.css';

function Second() {
    return(
        <div className="app">
      <section className="intro">
        <h1>Anything education, think <span className="highlight">Payskul</span></h1>
        <p>We don't only offer educational loans, we offer services to study and have a great future</p>
      </section>
      <section className="services">
        <div className="service-item">
          <img src="path/to/your/first-image.jpg" alt="Flexible Loan" />
          <h3>Flexible Loan</h3>
          <p>We provide flexible and transparent education loan to help you achieve your goals without financial worry.</p>
        </div>
        <div className="service-item">
          <img src="path/to/your/second-image.jpg" alt="Get Books" />
          <h3>Get Books</h3>
          <p>Get your favorite books now and pay later with ease! Access loans and manage payments seamlessly.</p>
        </div>
        <div className="service-item">
          <img src="path/to/your/third-image.jpg" alt="Find Schools" />
          <h3>Find Schools</h3>
          <p>Empowering education made easy! Find the perfect school for yourself or your child and secure hassle-free loans.</p>
        </div>
      </section>
      <section className="priority">
        <h2>Your education <span className="highlight">is our priority</span></h2>
        <p>At Payskul we are in the business of empowering your education and your future, here are reasons why you should choose us</p>
        <div className="reasons">
          <div className="reason-item">
            <span className="icon">📅</span>
            <p>Flexible repayment plans</p>
          </div>
          <div className="reason-item">
            <span className="icon">📊</span>
            <p>Low interest rate</p>
          </div>
          <div className="reason-item">
            <span className="icon">📝</span>
            <p>Easy Application Process</p>
          </div>
          <div className="reason-item">
            <span className="icon">🔍</span>
            <p>No hidden charges</p>
          </div>
        </div>
      </section>
    </div>
    );
}
export default Second;
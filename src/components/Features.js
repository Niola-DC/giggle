import React from 'react';
import '../styles/FeaturesSty.css';
import { FaGraduationCap, FaBook, FaGlobeAfrica } from 'react-icons/fa';
import first from  '../assets/Frame81.png';
import second from '../assets/Frame81(1).png';
import third from '../assets/Frame81(2).png';
function Features() {
  return (
    <section className="features">
     <div className='feature-text'>
     <h2>Anything education, think <span>Payskul</span></h2>
     <p>We don't only offer eduactional loans, we offer services to study and have a great future</p>

     </div>
      <div className="feature-items">
        <div className="feature-box">
          {/* <FaGraduationCap size={50} /> */}
          <img src={first} alt='Study Loans'/>
          <h3>Flexible Loans</h3>
          <p>We provide flexible and transparent education load to help you achieve your goals without financial worry.</p>
        </div>
        <div className="feature-box">
          {/* <FaBook size={50} /> */}
          <img src={second} alt='Get Books'/>
          <h3>Get Books</h3>
          <p>Get your favourite books now and pay later with ease! Access loans and manage payments seamlessly.</p>
        </div>
        <div className="feature-box">
          {/* <FaGlobeAfrica size={50} /> */}
          <img src={third} sizes={40} alt='Find Schools'/>
          <h3>Find Schools</h3>
          <p>Empowering education made ease! Find the perfect school fro yourself or your child and secure hassle-free loans.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
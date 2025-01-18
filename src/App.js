import React from 'react';
import './App.css';
import Features from './components/Features';
import Finance from './components/Finance';
import Priority from './components/Priority';
import  Home  from './components/Home';
import LearnMore from './components/LearnMore'
import Contact from './components/Contact';
import Footer from './components/Footer';
import Enquiry from './components/Enquiry';


function App() {
  return (
    <div className="app">
     <Home />
      <Features />
      <Priority />
      <Finance />
      <LearnMore />
      {/* <Contact /> */}
      <Enquiry />
      <Footer />

    </div>
  );
}

export default App;
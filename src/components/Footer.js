import React from 'react';
import '../styles/FooterSty.css';
import logo from '../assets/LogoTopTab(1).png';
import download from '../assets/Frame33.png';
import twitter from '../assets/prime_twitter.png';
import ig from '../assets/bi_instagram.png';
import facebook from '../assets/devicon_facebook.png';

function Footer() {
  const exploreLinks = [
    { href: "#features", label: "Explore" },
    { href: "#news", label: "Communities" },
    { href: "#contact", label: "Resources" },
  ];

  const policyLinks = [
    { href: "#features", label: "Terms" },
    { href: "#news", label: "Privacy Policy" },
  ];

  const contactDetails = [
    { label: "Contact Us", href: "#contact" },
    { label: "Email: info@payskul.com" },
    { label: "Phone Numbers:" },
    { label: "+234 916 070 8325" },
    { label: "+234 706 751 4560" }

  ];
  const socialImages = [twitter, ig, facebook]; // Array of images

  return (
    <footer>
      <div className="footer-content">
        <img src={logo} alt="Payskul Logo" className="footer-logo"/>

        {/* Explore Links */}
        <div className="footers footer-links explore">
          <ul>
            {exploreLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Policy Links */}
        <div className=" footers footer-links policy">
          <ul>
            {policyLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="footers footer-contact">
          <ul>
            {contactDetails.map((detail, index) => (
              <li key={index}>
                {detail.href ? <a href={detail.href}>{detail.label}</a> : detail.label}
              </li>
            ))}
            <li>
        {socialImages.map((image, index) => (
          <img key={index} src={image} alt={`social-icon-${index}`} />
        ))}
      </li>
          </ul>
          
        </div>
        <div className='footer-downloads'>
            <ul>
              <li> <img src={download} alt="Download App" /></li>
              <li><button className="download-btn">Download App</button></li>
            </ul>
           
          </div>
      </div>
    </footer>
  );
}

export default Footer;

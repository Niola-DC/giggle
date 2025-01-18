import React from "react";
import '../styles/FooterSty.css';

function Enquiry() {
    return(
        <div className='enquire-form'>
          <h4>Don't be left out, Get exclusive updates from us</h4>
          <form>
                <input className="user-input" type='text' placeholder='Enter your email address'></input> 
                <input className="enquire-btn" type='submit' value='Subscribe now'/>
          </form>
        </div>
    );
}

export default Enquiry;
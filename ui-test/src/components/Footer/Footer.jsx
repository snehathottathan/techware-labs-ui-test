/**
 * Footer
 * @author Sneha T
 */
import React from 'react';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      
      
      <div className="footer__bottom">
        <div className="footer__socials">
       
          <a 
            href="#" 
            className="footer__icon" 
            aria-label="Facebook"
          >
            <i className="bi bi-facebook"></i> 
          </a> 
          <a 
            href="#" 
            className="footer__icon" 
            aria-label="Instagram"
          >
            <i className="bi bi-instagram"></i> 
          </a>
          <a 
            href="#" 
            className="footer__icon" 
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin"></i> 
          </a>
        </div>
       <div>
              Lorem Ipsum Lorem Ipsum 
        </div>
         <div className="footer__copyright">
        © TechwareLab copyrights
      </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'   // ✅ You forgot this import

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">

        <div className="footer-content-left">
          <img src={assets.logo } alt="" style={{ width: "200px", height: "100px" }}/>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima laboriosam quia quisquam tenetur id perspiciatis reiciendis quidem ratione, vitae suscipit magni, dolorem voluptatibus! Atque nesciunt pariatur dicta est laborum illo!</p>
           <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />   
            <img src={assets.twitter_icon} alt="" />    
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91-989-370-2523</li>
                <li>contactcreacecart@gmail.com</li>
            </ul>
        </div>
      </div>
      <hr/>
      <p className="footer-copyright">Copyright 2025 CreaveCart.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer

import './footer.css'
import Instagram from '../assets/IG.jpeg'
import Whatsapp from '../assets/whatsapp.jpeg'
import Facebook from '../assets/facebook.png'

export default function Footer(){
return(
    <footer className='footer'>
      <div className='footer_container'>
            <div className='footer_text'>
                <h2>Connect with Us</h2>
                <ul className='footer_list'>
                    <li>Contact Us</li>
                    <li>Blog</li>
                    <li>Our Story</li>
                </ul>
            </div>

            <div className='footer_social'>
                <h2>Our Social Media</h2>
                <div className='footer_logos'>
                    <img src={Instagram} alt="Instagram" className='footer_icon'/>
                    <img src={Whatsapp} alt="WhatsApp" className='footer_icon'/>
                    <img src={Facebook} alt="Facebook" className='footer_icon'/>
                </div>
            </div>
      </div>

      <p className='footer_bottom'>&copy; {new Date().getFullYear()} All rights reserved.</p>
    </footer>
)
}

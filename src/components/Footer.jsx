import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-row">
          <div className="col">
            <h2>Get In Touch</h2>
            <p>Lorem ipsum dolor sit amet.</p>
            <div className="social">
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#"
              ><FaTwitter />
              </a>
            </div>

          </div>
          <div className="col">
            <h2>Company Info</h2>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Carrier</a></li>
              <li><a href="#">We are hiring </a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
          <div className="col">
            <h2>Features</h2>
            <ul>
              <li>Business Marketing</li>
              <li>User Analytic</li>
              <li>live Chat</li>
              <li>Unlimited Support</li>
            </ul>
          </div>
          <div className="col">
            <h2>Resources</h2>
            <ul>
              <li>IOS &amp; ANDROID</li>
              <li>watch a demo</li>
              <li>customers</li>
              <li>API</li>
            </ul>
          </div>
        </div>
        <div className="copyright"><p>&copy; 2025 | All right reserved made by  safi</p></div>
      </div>
    </footer>
  )
}

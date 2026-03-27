
import { FaArrowRight } from "react-icons/fa6";
export default function Header() {
  return  <header  id="header">
    <nav className="navbar">
        <a href="#" className="logo">Edubridge</a>
        <ul>
            <li>
                <a href="#">Home</a>
            </li>
            <li><a href="#">Product</a>
            </li>
              <li><a href="#">pricing</a>
            </li>
              <li><a href="#">Contact</a>
            </li>
        </ul>
        <div className="account">
            <a href="#" >Logoin </a>
             <a href="#" className="btn-join" >join Us
                <FaArrowRight />
             </a>

        </div>
    </nav>
  </header>
}

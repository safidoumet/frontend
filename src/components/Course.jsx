import { IoStarSharp } from "react-icons/io5";
import { IoMdAlarm } from "react-icons/io";
import { FaBookOpen } from "react-icons/fa6";

import { FaChevronRight } from "react-icons/fa";


export default function Course({img,title,id,department,description,rating,discount,duration,sales,price, lessons}) {
  return (
    <div className="course">
      <span className="sale" >Sale</span>
      <img src={img} alt={title} />
      <div className="content">
        <div className="course-field">
          <p className="department">{department}</p>
          <p className="rating"><IoStarSharp />{rating}</p>
        </div>
        <h3>{title}</h3>
        <p className="description">{description}</p>
        <p className="Sales">{sales}Sales</p>
        <p className="price"> <del>{price}</del>
        <span className="text-secondry">{discount}</span>
        </p>
        <div className="course-info">
          <p><IoMdAlarm />{duration}</p>
          <p><FaBookOpen />{lessons}</p>
        </div>
                  <a href="#" className="btn-learn">Learn More<FaChevronRight /></a>

      </div>
    </div>
  );
}

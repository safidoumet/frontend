import SectionHeader from "./SectionHeader";
import { coursesData } from "./data"; // تصحيح اسم المتغير coursesDate إلى coursesData
import Course from "./Course";
import { PiScalesFill } from "react-icons/pi";
export default function Courses() {
  return (
   <section id="courses">
     <div className="section-header">
       <SectionHeader
         title="Make Online education accessible"
         description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, necessitatibus. Inventore, delectus officia! Alias ut necessitatibus ipsam quas provident corrupti eius modi omnis sit doloremque reprehenderit tempore, nostrum dolores praesentium."
       />
       <div className="courses-container">
         {coursesData.map((course) => {
          const  {department,description,discount,sales,id,img,rating,lessons,duration,price,title}=course
          return <Course key={id}
          department={department}
          description={description}
          discount={discount}
          duration={duration}
          sales={sales}
          img={img}
          lessons={lessons}
          price={price}
          rating={rating}
          title={title}

          />
         })}
       </div>
     </div>
   </section>
  );
}
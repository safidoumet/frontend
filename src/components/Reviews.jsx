import { LuFolderMinus } from "react-icons/lu";
import SectionHeader from "./SectionHeader";
import { TbLayoutGridRemove } from "react-icons/tb";
import { ratingDate } from "./data";
import Review from "./Review";


export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <SectionHeader
          title="Each and every client is important"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla magnam saepe nesciunt, dolorem corrupti velit nihil odio consequuntur fugiat earum."
        />
        <div className="ratings">
          {ratingDate.map((rating) => {
            const { id, description, img, job, name, stars } = rating;
            return <Review key={id} description={description} img={img} job={job} name={name}
            stars={stars}/>;
          })}
        </div>
      </div>
    </section>
  )
}

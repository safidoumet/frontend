import Card from "./Card";
import { cardData } from "./data";

export default function Home() {
  return (
    <section id="home">
        <div className="cotainer">
            <div className="home-header">
                <span>Join Us</span>
                <h1>Best Learning Opportunities</h1>
                <p>nam tempora excepturi distinctio quis  nulla delectus  aliquam pariatur repudiandae.</p>
                <a href="#" className="btn btn-red">Get Quote Now</a>
                 <a href="#" className="btn btn-transparent">Learn More</a>
            </div>
            <div className="card-container">
              {cardData.map((card)=>{
                const {title,id,bgcolor,color,description,img}=card;
                return <Card key={id} title={title} bgcolor={bgcolor} color={color} description={description} img={img}/>;
              })}
            </div>
        </div>
    </section>
  )
}

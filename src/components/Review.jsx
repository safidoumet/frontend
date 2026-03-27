import { HiBars3CenterLeft } from "react-icons/hi2";


export default function Review({ id, stars, description, img, name, job }) {
    return (
        <div className="rating">
            <span className="stars">{stars}</span>
            <p className="description">{description}</p>
            <div className="person">
                < img src={img} alt={name} />
                <div>
                    <h3 className="text-primary">{name}</h3>
                    <p>{job}</p>
                </div>
            </div>
        </div>
    );
}

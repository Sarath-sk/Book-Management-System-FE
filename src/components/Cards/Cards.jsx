import "./Cards.css"


const Cards = ({image, count, title, altTitle}) =>{
    return(
        <div>
            <div className="card-view">
                <img src={image} alt={altTitle} />
                <h5>{count}</h5>
                <h3>{title}</h3>
            </div>
        </div>
    )
}

export default Cards;
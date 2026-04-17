function Card({ title, description, image, alt }) {
    return (
        <div className="card bg-base-100 w-96 shadow-sm my-20">
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>
            </div>
            <figure>
                <img className="w-full h-full object-cover"
                    src={image}
                    alt={alt} />
            </figure>
        </div>
    )
}

export default Card  

import Fast from "./Fast"
import Card from "./Card"
import cardsData from "./cardsData"

function Hero() {
    return (
        <>
            <div className="flex justify-center space-x-4 mt-4">
                {cardsData.map((card) => (
                    <Card
                        key={card.id}
                        title={card.title}
                        description={card.description}
                        image={card.image}
                        alt={card.alt}
                    />
                ))}
            </div>
            <div className="flex justify-center mt-4">
                <Fast />
            </div>
        </>

    )
}

export default Hero

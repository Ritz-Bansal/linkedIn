import { allImage } from "@/utils/image";


interface Card {
    logo: string;
    name: string;
    isPremium: boolean;
    logoDescription: string;
    time: number;
    description: string;
    img: string;
}

interface IPostCard {
    cards: Card[]
}

function PostCard({cards}: IPostCard){
    return (
        <>
        {cards.map((card: Card) => {
            return(
        <div style={{ marginLeft: '10px', backgroundColor: 'white', borderRadius: '20px', marginTop: '20px'}}>
            <div style={{display: 'flex'}}>
                <img style={{width:50}} src={card.logo} alt="USER" />
                <div style={{marginLeft: '5px',  marginTop: '10px'}}>
                    <span >{card.name} {card.isPremium ? <img  style={{width: 15}} src="https://static.licdn.com/aero-v1/sc/h/3re750932nffn05edstqgiha6" /> : ''}</span><br />
                    <span>{card.logoDescription}</span><br />
                    <span>{card.time}h <img src={allImage.WORLD} alt="" style={{width: 15, marginLeft: '5px'}}/></span>
                </div>
            </div>
            <div>
                {card.description}
            </div>
            <div>
                <img style={{width: '100%', height: "300px"}} src={card.img} alt="" />
            </div>
        </div>
            )
        })}
        </>
    )


}

export default PostCard;

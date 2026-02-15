import { allImage } from "@/utils/image";
interface IPremiumCard {
    isPremium : boolean;
}

function PremiumCard({isPremium}: IPremiumCard){
    if(!isPremium){
        return (
        <div style={{ border: "3px solid black" }}>
            <p>Use Premium to accelerate your career growth</p>
            <div style={{display:'flex'}}>
            <img src={allImage.SQUARE} alt="" />
            <p>Try Premium for ₹0</p>
            </div>
        </div>
        );
    }else{
        return (
            <></>
        )
    }

}

export default PremiumCard;
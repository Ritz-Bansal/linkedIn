import { allImage } from "@/utils/image";
import TopCardImage from "./TopCardImage";

function TopCard(){
    return (
        <div style={{backgroundColor: 'white', borderRadius: '20px', paddingTop: '5px', marginBottom: '5px'}}> 
            <div style={{display: 'flex', marginTop: '20px'}}>
                <img style={{width: 50, marginRight: '10px', marginLeft: '20px'}}  src={allImage.USER} alt="User" />
                <button style={{borderRadius: '25px', width: '100%', fontWeight: 'bold', fontSize: '15px', marginRight: '20px'}}>Start a post</button>
            </div>
            <div style={{display:'flex', justifyContent: 'space-around', marginTop: '10px'}}>
                <TopCardImage icon={allImage.VIDEO} name="Video" />
                <TopCardImage icon={allImage.PHOTO} name="Photo" />
                <TopCardImage icon={allImage.ARTICLE} name="Write article" />
            </div>
            <div style={{border: '1px solid gray', marginTop: '15px'}}></div>
        </div>
        
    )
}

export default TopCard;
import { allImage } from "@/utils/image";

function ProfileSectionFooter(){
    return (
        <div style={{border: '3px solid pink', textAlign: 'center'}}>
            <div style={{display: 'flex', gap: '5px', paddingLeft: '10px', marginTop: '10px', marginBottom: '10px'}}>
                <img  style={{height: '20px', width: '20px'}} src={allImage.BOOKMARK} alt="BookMark" />
                Saved Items
            </div>

            <div style={{display: 'flex', gap: '5px', paddingLeft: '10px', marginBottom: '10px'}}>
                <img  style={{height: '20px', width: '20px'}} src={allImage.GROUP} alt="Group" />
                Groups
            </div>

            <div style={{display: 'flex', gap: '5px', paddingLeft: '10px', marginBottom: '10px'}}>
                <img  style={{height: '20px', width: '20px'}} src={allImage.NEWS} alt="BookMark" />
                Newsletters
            </div>

            <div style={{display: 'flex', gap: '5px', paddingLeft: '10px', marginBottom: '10px'}}>
                <img  style={{height: '20px', width: '20px'}} src={allImage.EVENT} alt="BookMark" />
                Events
            </div>

        </div>
    )
}

export default ProfileSectionFooter;
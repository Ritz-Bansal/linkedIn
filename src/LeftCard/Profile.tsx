import { allImage } from "@/utils/image";

interface IProfile{
    name:string;
    description: string;
    location: string
}

function Profile({name, description, location}: IProfile){
    return (
        <div style={{border: '3px solid black'}}>
            <div>
                <img src={allImage.USER} alt="User Profile" />
                <h2 style={{fontWeight: 'bold'}}>{name}</h2>
                <p>{description}</p>
                <p>{location}</p>
            </div>
        </div>
    )
}

export default Profile;
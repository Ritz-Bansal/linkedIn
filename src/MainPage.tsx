import PostCard from "./CentreCard/Post";
import TopCard from "./CentreCard/TopCard";
import PremiumCard from "./LeftCard/PremiumCard";
import Profile from "./LeftCard/Profile";
import ProfileSectionFooter from "./LeftCard/ProfileSectionFooter";
import ProfileView from "./LeftCard/ProfileView";
import News from "./RightCard/News";
import { allImage } from "./utils/image";

const news = [
  {
    title: "Rithvik bagged $100k remote job",
    time: "1h ago",
    readers: "9,137 readers",
  },
  {
    title: "Rithvik bagged $100k remote job",
    time: "1h ago",
    readers: "9,137 readers",
  },
  {
    title: "Rithvik bagged $100k remote job",
    time: "1h ago",
    readers: "9,137 readers",
  },
  {
    title: "Rithvik bagged $100k remote job",
    time: "1h ago",
    readers: "9,137 readers",
  },
  {
    title: "Rithvik bagged $100k remote job",
    time: "1h ago",
    readers: "9,137 readers",
  },
];

const posts = [
  {
    logo: allImage.USER,
    name: "Rithvik",
    isPremium: true,
    logoDescription: "Banda kaam ka",
    time: 1,
    description: "Baaki baatein peene baad",
    img: allImage.IMAGE,
  },
  {
    logo: allImage.USER,
    name: "Rithvik",
    isPremium: true,
    logoDescription: "Banda kaam ka",
    time: 1,
    description: "Baaki baatein peene baad",
    img: allImage.IMAGE,
  },
  {
    logo: allImage.USER,
    name: "Rithvik",
    isPremium: true,
    logoDescription: "Banda kaam ka",
    time: 1,
    description: "Baaki baatein peene baad",
    img: allImage.IMAGE,
  },
];

function MainPage(){
    return (
        <div style={{display: 'flex', gap: '15px'}}>
            <div style={{flex: '1.5'}}>
                <Profile name="Rithvik Bansal" description="Student at The LNM Institute of Information Technology" location="Surat, Gujarat" />
                <PremiumCard isPremium ={false} />
                <ProfileView viewers={9} connections={106} />
                <ProfileSectionFooter />
            </div>

            <div style={{flex: '6'}}>
                <TopCard />
                <PostCard cards={posts}/>
            </div>

            <div style={{flex: '2.5'}}>
                <News news={news}/>
            </div>  

        </div>
    )
}

export default MainPage;
interface ITopCardImage {
    icon: string;
    name: string
}

function TopCardImage({icon, name}: ITopCardImage){
    return (
        <div>
            <div style={{display: 'flex', gap: '5px', alignItems: 'center'}}>
                <img src={icon} style={{width:'30px', height: '30px'}} alt="" />
                {name}
            </div>
        </div>
    )
}

export default TopCardImage;
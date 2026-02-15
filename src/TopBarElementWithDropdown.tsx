interface ITopBarElementWithDropdown {
    title: string;
    icon: string;
    arrow: string
}


export default function TopBarElementWithDropdown({title, icon, arrow}: ITopBarElementWithDropdown){
    return (
      <div style={{textAlign: 'center'}}>
        <img style={{ height: "20px", width: "20px" }} src={icon} alt="" />
        <div>
            {title}
            <img style={{height: '10px'}} src={arrow} alt="DropDown arrow"/>
        </div>
      </div>
    );    
}
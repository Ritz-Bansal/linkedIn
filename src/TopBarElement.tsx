import { useState } from "react";
import './styles.css'


interface ITopBarElement {
  title: string;
  icon: string;
  notificationCount: number;
  href: string;
  isSelected: boolean
}

function TopBarElement({
  title,
  icon,
  notificationCount,
  href,
  isSelected
}: ITopBarElement) {
  function navigate() {
    // makes the route to base url + navigate
  }

  return (
    <div  className="styles" style={{textAlign: 'center', borderBottom: isSelected ? '2px solid black' : 'none', paddingBottom: isSelected ? '5px' : '0'}}>
      <img style={{height: '20px', width: '20px'}}  src={icon} alt="" onClick={navigate} />
      <div>
        {title}
      </div>
    </div>
  );
}

export default TopBarElement;

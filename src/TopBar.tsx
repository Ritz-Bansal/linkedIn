import SearchBox from "./SearchBox";
import TopBarElement from "./TopBarElement";
import TopBarElementWithDropdown from "./TopBarElementWithDropdown";
import { allImage } from "./utils/image";

function TopBar() {
  return (
    // style={{borderBottom: '1px solid gray', paddingBottom: '5px'}}
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",

        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            style={{ height: "35px", width: "35px", paddingRight: "10px" }}
            src={allImage.LINKEDIN}
            alt="LinkedIn"
          />
          
          
          <SearchBox placeholder="Search" />
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <TopBarElement
            title="Home"
            icon={allImage.HOME}
            notificationCount={10}
            href="/home"
            isSelected={true}
          />

          <TopBarElement
            title="My network"
            icon={allImage.NETWORK}
            notificationCount={5}
            href="/network"
            isSelected={false}
          />
          <TopBarElement
            title="Jobs"
            icon={allImage.JOBS}
            notificationCount={7}
            href="/jobs"
            isSelected={false}
          />
          <TopBarElement
            title="Messaging"
            icon={allImage.MESSAGING}
            notificationCount={8}
            href="/message"
            isSelected={false}
          />
          <TopBarElement
            title="Notifications"
            icon={allImage.NOTIFICATION}
            notificationCount={9}
            href="/notification"
            isSelected={false}
          />

          <TopBarElementWithDropdown
            title="Rithvik"
            icon={allImage.USER}
            arrow={allImage.DROPDOWN}
          />
          <TopBarElementWithDropdown
            title="Business"
            icon={allImage.GRID}
            arrow={allImage.DROPDOWN}
          />
        </div>
      </div>
    </div>
  );
}

export default TopBar;

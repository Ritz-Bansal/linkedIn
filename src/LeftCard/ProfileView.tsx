interface IProfileView {
    viewers: number;
    connections: number
}

function ProfileView({viewers, connections}: IProfileView){
    return (
      <div style={{ border: "3px solid yellow" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <p>Profile Viewers</p>
          <p>{viewers}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <p>Connections</p>
          <p>{connections}</p>
        </div>
        <p>Grow your network</p>
      </div>
    );
}

export default ProfileView;
import MainPage from "./MainPage";
import TopBar from "./TopBar";
import "./index.css"

export function App() {
  return (
    <>
      <div>
        <div style={{ marginLeft: "15vw", marginRight: "15vw" }}>
          <TopBar />
          <MainPage />
        </div>
      </div>
    </>
  );
}

export default App;

import "./App.css";
import Folder from "./components/Folder";
import { data } from "../data/folderStructure"


function App() {

  return (
    <>
      <div
        style={{ display: "flex", flexDirection: "column", height: "100vh" }}
      >
        <h2>Folder Structure</h2>
        <div>
          <Folder node={data} />
        </div>
      </div>
    </>
  );
}

export default App;

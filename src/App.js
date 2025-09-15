import { BrowserRouter, Route, Routes } from "react-router-dom";
import JsonParserService from "./component/JsonParseService.tsx";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<JsonParserService />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

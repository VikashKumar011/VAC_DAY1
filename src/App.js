import {BrowserRouter,Routes,Route} from "react-router-dom";
import Movielist from "./pages/movielist";
function App() {
  return (
    <BrowserRouter>
       <Routes>
        <Route path="/" elements={<Movielist/>}></Route>
        <Route path="/movielist" element={<Movielist/>} ></Route>
        <Route path="/addtocart" element={<Addtocart/>} ></Route>

       </Routes>
    </BrowserRouter>
  );
}

export default App;

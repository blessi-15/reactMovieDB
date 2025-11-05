import {BrowserRouter,Routes,Route} from "react-router-dom"
import GetMovie from './pages/GetMovie';
import SpecificMovie from "./pages/SpecificMovie";

let App=()=>{
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<GetMovie/>}/>
      <Route path="/movie" element={<SpecificMovie/>}/>
    </Routes>
    </BrowserRouter>
    {/* <h1>heyy</h1> */}
    </>
  )
}

export default App

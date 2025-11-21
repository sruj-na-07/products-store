import { Routes, Route } from "react-router-dom";
import Welcome from './components/Welcome.jsx'
import Login from './components/Login.jsx'
import FictionBooks from "./components/FictionBooks.jsx";
import MysteryBooks from "./components/MysteryBooks.jsx";
import Home from "./components/Home.jsx";


function App() {

  return (
   <Routes>
    <Route path='/' element={<Welcome />} />
    <Route path="/login" element={<Login />} />
    <Route path="/fictionbooks" element={<FictionBooks />} />
    <Route path="/mysterybooks" element={<MysteryBooks/>}/>
     <Route path="/home" element={<Home/>}/>
   </Routes>
  )
}

export default App

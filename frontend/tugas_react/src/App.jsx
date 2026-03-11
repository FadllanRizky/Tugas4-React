import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ClientList from "./pages/ClientList";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/clients" element={<ClientList/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
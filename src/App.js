import './App.css';
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Menu from "./components/pages/Menu";
import {Routes,Route} from "react-router-dom";
import Header from "./components/header/Header";
import Booktable from "./components/pages/Booktable";
import Contact from './components/pages/Contact';
import Blog from './components/pages/blog';


import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Profile from "./components/pages/Profile";
import MyBookings from "./components/pages/MyBookings";
import AdminLayout from "./components/admin/AdminLayout";
import AdminBookings from "./components/admin/AdminBookings";
import AdminUsers from "./components/admin/AdminUsers";
import AdminMenu from "./components/admin/AdminMenu";

function App() {
  return (
    <>
    <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/book" element={<Booktable />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    

    </>
  );
}

export default App;

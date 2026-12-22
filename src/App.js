
import "./App.css";
import {Routes,Route} from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Menu from "./components/pages/Menu";
import Booktable from "./components/pages/Booktable";
import Contact from "./components/pages/Contact";
import Blog from "./components/pages/blog";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Profile from "./components/Profile";
import MyBookings from "./components/pages/MyBookings";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";
import AdminBookings from "./components/admin/AdminBookings";
import AdminUsers from "./components/admin/AdminUsers";
import AdminMenu from "./components/admin/AdminMenu";
import Footer from "./components/footer/Footer";

function App() {

  return (

    <>

      <Header />

      <Routes>

        {/* Public Pages */}

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/menu" element={<Menu />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        {/* Protected User Pages */}

        <Route element={<ProtectedRoute />}>

          <Route path="/book" element={<Booktable />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/my-bookings" element={<MyBookings />} />

        </Route>


        {/* Admin Pages */}

        <Route element={<ProtectedRoute adminOnly={true} />}>

          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<AdminBookings />} />

            <Route path="users" element={<AdminUsers />} />

            <Route path="menu" element={<AdminMenu />} />

          </Route>

        </Route>

      </Routes>

      <Footer />

    </>

  );

}

export default App;

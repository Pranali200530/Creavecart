import React, { useState, useContext } from 'react'
import './Navbar.css'
import { assets } from "../../assets/assets.js";
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = useState("menu");

    const { getTotalCartAmount, token, setToken } = useContext(StoreContext);

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
    }

    // ✅ helper to navigate + scroll
    const goToSection = (id, menuName) => {
        setMenu(menuName);
        navigate("/"); 
        setTimeout(() => {
            const section = document.getElementById(id);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }, 100); // small delay so Home loads first
    };

    return (
        <div className='navbar'>
            <Link to='/'>
                <img src={assets.logo} alt="" className="logo" />
            </Link>

            <ul className="navbar-menu">
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>
                    <li>home</li>
                </Link>

                <li onClick={() => goToSection("explore-menu", "menu")} className={menu === "menu" ? "active" : ""}>
                    menu
                </li>

                <li onClick={() => goToSection("app-download", "mobaile-app")} className={menu === "mobaile-app" ? "active" : ""}>
                    mobile-app
                </li>

                <li onClick={() => goToSection("footer", "contact-us")} className={menu === "contact-us" ? "active" : ""}>
                    contact us
                </li>
            </ul>

            <div className="navbar-right">
                <img src={assets.search_icon} alt="" />

                <div className="navbar-search-icon">
                    <Link to='/cart'>
                        <img src={assets.basket_icon} alt="" />
                    </Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>

                {!token ? (
                    <button onClick={() => setShowLogin(true)}>sign in</button>
                ) : (
                    <div className="navbar-profile">
                        <img src={assets.profile_icon} alt="profile" />

                        <ul className="nav-profile-dropdown">
                            <Link to="/myorders">
                                <li>
                                    <img src={assets.bag_icon} alt="" />
                                    <p>Orders</p>
                                </li>
                            </Link>
                            <hr />
                            <li onClick={logout}>
                                <img src={assets.logout_icon} alt="" />
                                <p>Logout</p>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Navbar;

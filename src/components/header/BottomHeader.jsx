import React, { useEffect , useState } from "react";
import { MdMenu } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link , useLocation } from "react-router-dom";
import { PiSignInBold, PiSignOutBold } from "react-icons/pi";
import { BsFillPersonPlusFill, BsBoxSeam } from "react-icons/bs";
import { useAuth } from "../../context/AuthContext";

const NavLinks = [
    {title : "Home" , link : "/"},
    {title : "About" , link : "/about"},
    {title : "Accessories" , link : "/accessories"},
    {title : "Blog" , link : "/blog"},
    {title : "Contact" , link : "/contact"},
]

const BottomHeader = () => {
    const { user, logout } = useAuth();
    const location = useLocation()
    const [Category, setCategory] = useState([]);
    const [isCategoryOpen, setisCategoryOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategory(data));
  },[]);

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="mobile_menu_btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
             <MdMenu />
          </div>
          <div className="category_nav">
            <div onClick={() => {
                setisCategoryOpen(!isCategoryOpen)
            }} className="category_btn" >
              <MdMenu />
              <p>Brows Category</p>
              <IoMdArrowDropdown />
            </div>
            <div className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}>
                {Category.map((Category) => {
                       return( <Link key={Category.slug} to={`/accessories?category=${Category.slug}`} onClick={() => setisCategoryOpen(false)}>{Category.name}</Link>)
                })}
            </div>
          </div>

          


            <div className={`nav_links ${isMenuOpen ? "active" : ""}`}>
                {NavLinks.map((item) => {
                    return(
                       <li key={item.link} className={location.pathname === item.link ? "active" : ""}> <Link onClick={() => setIsMenuOpen(false)} to={item.link}>{item.title}</Link></li>
                    )
                })}
            </div>
        </nav>

        <div className="sign_regs_icon">
            {user ? (
                <>
                    <Link title="Orders" to="/orders"><BsBoxSeam /></Link>
                    <Link title="Logout" onClick={logout} to="/"><PiSignOutBold /></Link>
                </>
            ) : (
                <>
                    <Link title="Login" to="/login"><PiSignInBold /></Link>
                    <Link title="Register" to="/register"><BsFillPersonPlusFill /></Link>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default BottomHeader;

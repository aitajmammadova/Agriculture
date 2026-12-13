import { useState, useEffect } from "react";
import {
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import ModalProducts from "../components/ModalProducts";
import FavoriteModal from "../components/FavoriteModal";
import { connect } from "react-redux";
import LoginModal from "./LoginModal";
import RegistrationModal from "./RegistrationModal";
import { getProducts } from "../services/productService";
import {
  getCurrentUser,
  clearAuthTokens,
} from "../services/authService";
import UserModal from "./UserModal";
import ForgotPasswordModal from "./ForgotPasswordModal";


function Header({ basket, user,dispatch }) {

  const [modalShown, setModalShown] = useState(false);
  const [favoriteModalShown, setFavoriteModalShown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [lookUser, setLookUser] = useState(false);
  const [regst, setRegst] = useState(false);
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [returnToCart, setReturnToCart] = useState(false);
  

 

  const { pathname } = useLocation();

  const nav = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts();
        setData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  let f = data.filter((a) =>
    a.name.toLowerCase().includes(filter.toLowerCase())
  );

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token || token === "undefined" || token === "null") {
      return;
    }

    const fetchUser = async () => {
      try {
        const data = await getCurrentUser(token);

        if (data === null) {
          clearAuthTokens();

          dispatch({
            type: "SET_USER",
            payload: {},
          });

          return;
        }

        dispatch({
          type: "SET_USER",
          payload: data,
        });
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser();
  }, [dispatch]);

  const handleChange = (value) => {
    setFilter(value);
    setSearchValue(value);
  };

  const handleUser = () => {
    setLookUser(!lookUser);
  };
  const handleClick = (id, name) => {
    setSearchValue(name);
    nav(`shop-single/${id}`);
  };

  const handleLogin = () => {
    setIsLogin(!isLogin);
  };
  const handleCartSignIn = () => {
    setReturnToCart(true);
    setModalShown(false);
    setIsLogin(true);
  };

  const handleSignUpExit = () => {
    setRegst(false);
    setIsLogin(false);
  };

  const handleUserExit = () => {
    setLookUser(false);
  };

  const handleSignUp = () => {
    setRegst(true);
    setIsLogin(false);
  };

  const handleForgotPassword = () => {
    setIsLogin(false);
    setRegst(false);
    setIsForgotPassword(true);
  };

  const handleForgotPasswordExit = () => {
    setIsForgotPassword(false);
  };

  const handleBackToLogin = () => {
    setIsForgotPassword(false);
    setIsLogin(true);
  };

  useEffect(() => {
    setFilter("");
  }, [pathname]);

  useEffect(() => {
    if (user?.email && returnToCart) {
      setIsLogin(false);
      setModalShown(true);
      setReturnToCart(false);
    }
  }, [user?.email, returnToCart]);

  return (
    <>
      <header className="">
        <div className="header ">
          <div className="header_main">
            <div className="logo_menu">
              <a href="#" className="header_logo">
                <img src="/static/organic_logo.svg" />
              </a>

              <input type="checkbox" id="menu_bar_input" />
              <ul className="menu">
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li className="has_dropdown">
                  <a>
                    About us<i className="fa-solid fa-chevron-down"></i>
                  </a>
                  <ul className="dropdown">
                    <li>
                      <NavLink to="/services">Services</NavLink>
                    </li>

                    <li>
                      <NavLink to="/team">Our Team</NavLink>
                    </li>
                    <li>
                      <NavLink to="/blog">Blog</NavLink>
                    </li>
                  </ul>
                </li>
                <li>
                  <NavLink to="/recipe">Recipe</NavLink>
                </li>
                <li>
                  <NavLink to="/shop">Shop</NavLink>
                </li>
                
                <li>
                  <NavLink to="/contact-us">Contact Us</NavLink>
                </li>
              </ul>
            </div>
            <div className="search_cart position">
              <div
                onClick={() => setShowSearch(!showSearch)}
                className="input position"
              >
                <input
                  onChange={(e) => handleChange(e.target.value)}
                  type="text"
                  className="search"
                  value={searchValue}
                ></input>
                {showSearch && (
                  <ul className="scroll">
                    {f.map((item) => (
                      <li key={item.id}>
                        <div onClick={() => handleClick(item.id, item.name)}>
                          {item.name}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="search_icon">
                  <i className="fa-solid fa-magnifying-glass fa-beat-fade"></i>
                </div>
              </div>
              <div className="header_search"></div>
              <a
                onClick={() => setModalShown(!modalShown)}
                className="header_cart"
              >
                <div className="cart_image">
                  <img src="/static/Cart Icon.png" />
                </div>
                <div className="cart_text">Cart</div>
                <div className="cart_count">
                  {basket ? `(${basket.length})` : 0}
                </div>
              </a>
              <div className="favorite_in_header">
                <a onClick={() => setFavoriteModalShown(!favoriteModalShown)}>
                <i className="fa-brands fa-gratipay"></i>
                </a>
              </div>
              {user?.email ? (
                <div className="meuser" onClick={handleUser}>
                  <img
                    src={user.image || "/static/default_logo_user.jpg"}
                    alt="User profile"
                  />
                </div>
              ) : (
                <div className="login_icon" onClick={handleLogin}>
                  <img
                    width={50}
                    height={50}
                    style={{ marginLeft: "5px" }}
                    src={"/static/user.gif"}
                    alt=""
                  />
                </div>
              )}

              <label className="hamburger_menu_icon" htmlFor="menu_bar_input">
                <i className="fa-solid fa-bars"></i>
              </label>
            </div>
          </div>
        </div>
      </header>

      {favoriteModalShown && (
        <FavoriteModal
          favoriteModalShown={favoriteModalShown}
          setFavoriteModalShown={setFavoriteModalShown}
        />
      )}

      {modalShown && (
        <ModalProducts
          modalShown={modalShown}
          setModalShown={setModalShown}
          onSignIn={handleCartSignIn}
        />
      )}

      {isLogin && (
        <LoginModal
          handleLogin={handleLogin}
          handleSignUp={handleSignUp}
          handleSignUpExit={handleSignUpExit}
          handleUser={handleUser}
          handleForgotPassword={handleForgotPassword}
        />
      )}
      {isForgotPassword && (
        <ForgotPasswordModal
          onClose={handleForgotPasswordExit}
          onBackToLogin={handleBackToLogin}
        />
      )}
      {lookUser && user?.email && (
        <UserModal
          handleUserExit={handleUserExit}

          handleUser={handleUser}
          handleSignUp={handleSignUp}
          handleSignUpExit={handleSignUpExit}
        />
      )}
      {regst && (
        <RegistrationModal
          handleSignUpExit={handleSignUpExit}
        />
      )}
  
    </>
  );
}
const t = (a) => a;
export default connect(t)(Header);

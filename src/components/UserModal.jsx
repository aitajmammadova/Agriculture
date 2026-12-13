import { Link, useNavigate } from "react-router-dom";
import FavoriteModal from "./FavoriteModal";
import { connect } from "react-redux";
import { useState } from "react";
import { clearAuthTokens } from "../services/authService";
import toast from "react-hot-toast";

const UserModal = ({ user, handleUserExit, dispatch }) => {
  const [favoriteModalShown, setFavoriteModalShown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuthTokens();

    dispatch({
      type: "SET_USER",
      payload: {},
    });

    handleUserExit();

    navigate("/", { replace: true });

    toast.success("You have been logged out successfully!");
  };

  return (
    <div className="user-modal">
      <div className="i" onClick={handleUserExit}>
        <i className="fa-solid fa-xmark"></i>
      </div>

      <div className="first-info-user">
        
        <div className="user-img">
          {user.image?(
            <img src={user.image}></img>
          ):(
              <img src="/static/default_logo_user.jpg"></img>
          )}
           
        </div>
        <div>
          <p>{user.name} {user.surname}</p>
        </div>
        <hr />
      </div>

      <div>
        <ul>
          <li onClick={handleUserExit}>
            <Link to="/info">Your information</Link>
          </li>
          <li>
            <button
              type="button"
              className="user-menu-btn"
              onClick={() => setFavoriteModalShown(true)}
            >
              Your favorites
            </button>
          </li>
          <li onClick={handleUserExit}>
            <Link to="/blog">Your blogs</Link>
          </li>
          <li onClick={handleUserExit}>
            <Link to="/recipe">Your recipes</Link>
          </li>
          <li onClick={handleUserExit}>
            <Link to="/about">About us</Link>
          </li>
          <li onClick={handleUserExit}>
            <Link to="/contact-us">Contact</Link>
          </li>
        </ul>
        
      </div>
      

      <div className="logout-user">
        <button
          type="button"
          className="blue_btn"
          onClick={handleLogout}
        >
          Log Out
        </button>
      </div>
      {favoriteModalShown && (
        <FavoriteModal
          favoriteModalShown={favoriteModalShown}
          setFavoriteModalShown={setFavoriteModalShown}
        />
      )}
    </div>
  );
};
const t = (a) => a;
export default connect(t)(UserModal);

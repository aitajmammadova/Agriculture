import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Rating from "./Rating";
import { API_URL } from "../config/api";

function Product({ data, favorite, dispatch }) {
  const isFavorite = favorite.some((a) => a.id === data.id);

  const addToFavoriteBasket = (id, e) => {
    e.preventDefault();

    const exists = favorite.some((a) => a.id === id);

    const updatedFavorites = exists
      ? favorite.filter((a) => a.id !== id)
      : [...favorite, { id, count: 1 }];

    dispatch({
      type: "SET_FAVORITE",
      payload: updatedFavorites,
    });

    localStorage.setItem(
      "favorite",
      JSON.stringify(updatedFavorites)
    );
  };

  return (
    <Link to={`/shop-single/${data.id}`}>
      <div className="shop_product">
        <div className="shop_product_tag_favorite">
          <div className="shop_product_tag">
            <p>{data.category}</p>
          </div>

          <div
            onClick={(e) => addToFavoriteBasket(data.id, e)}
            className={`shop_product_favorite ${isFavorite ? "active" : ""
              }`}
          >
            <i className="fa fa-solid fa-heart"></i>
          </div>
        </div>

        <div className="shop_product_images">
          <img
            src={new URL(data.image, API_URL).href}
            alt={data.name}
          />
        </div>

        <div className="shop_product_content">
          <div className="shop_product_name">
            {data.name}
          </div>

          <div className="shop_product_pricing_rating">
            <div className="shop_product_pricing">
              <div className="old_price">
                ${data.oldprice}
              </div>

              <div className="new_price">
                ${data.newprice}
              </div>
            </div>

            <Rating value={data.rating} />
          </div>
        </div>
      </div>
    </Link>
  );
}

const t = (a) => a;

export default connect(t)(Product);
import { Link } from "react-router-dom";
import { connect } from "react-redux";

function FavoriteModal({
  setFavoriteModalShown,
  dispatch,
  products,
  favorite,
}) {
  const closeModal = () => {
    setFavoriteModalShown(false);
  };

  const removeProduct = (id) => {
    dispatch({
      type: "SET_FAVORITE",
      payload: favorite.filter((a) => a.id !== id),
    });
  };

  return (
    <div id="myModal" className="modal">
      <div className="modal_inner">
        <div className="modal_header">
          <h4>Your Favorites</h4>

          <span onClick={closeModal} className="close">
            &times;
          </span>
        </div>

        <hr />

        {favorite.length ? (
          favorite.map((a) => {
            const p = products.find((t) => t.id === a.id);

            if (!p) return null;

            return (
              <div className="modal_product" key={a.id}>
                <div className="modal_product_content">
                  <div className="modal_image_about">
                    <div className="modal_product_image">
                      <img src={p.image} alt={p.name} />
                    </div>

                    <div className="modal_product_about">
                      <h6 className="modal_product_name">
                        {p.name}
                      </h6>

                      <h5 className="modal_product_price">
                        ${Number(p.newprice).toFixed(2)}
                      </h5>
                    </div>
                  </div>

                  <div>
                    <Link
                      to={`/shop-single/${p.id}`}
                      onClick={closeModal}
                    >
                      <h5 className="add_cart_text_in_favorite">
                        BUY NOW
                      </h5>
                    </Link>
                  </div>
                </div>

                <div
                  onClick={() => removeProduct(p.id)}
                  className="modal_product_remove"
                >
                  Remove
                </div>
              </div>
            );
          })
        ) : (
          <Link to="/shop" onClick={closeModal}>
            <button
              type="button"
              className="modal_blue_btn"
            >
              <p>GO TO SHOPPING</p>
              <i className="fa-solid fa-circle-arrow-right"></i>
            </button>
          </Link>
        )}

        <hr />
      </div>
    </div>
  );
}

const t = (a) => a;

export default connect(t)(FavoriteModal);
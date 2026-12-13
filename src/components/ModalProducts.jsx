import { Link } from "react-router-dom";
import { connect } from "react-redux";

function ModalProducts({
  modalShown,
  setModalShown,
  dispatch,
  products,
  basket,
  user,
  onSignIn,
}) {

  const total = basket.reduce((acc, item) => {
    let product = products.find((a) => a.id === item.id);
    return acc + product?.newprice * item?.count;
  }, 0);


  const removeProduct = (id) => {
    dispatch({
      type: "SET_BASKET",
      payload: [...basket.filter((a) => a.id !== id)],
    });
  };

  const updateQuantity = (id, amount) => {
    dispatch({
      type: "SET_BASKET",
      payload: basket
        .map((item) =>
          item.id === id
            ? { ...item, count: item.count + amount }
            : item
        )
        .filter((item) => item.count > 0),
    });
  };

 

  return (
    <div id="myModal" className="modal">
      <div className="modal_inner">
        <div className="modal_header">
          <h4>Your Cart</h4>
          <span onClick={() => setModalShown(!modalShown)} className="close">
            &times;
          </span>
        </div>
        <hr />

        {basket.length ? (
          basket.map((a) => {
            let p = products.find((t) => t.id === a.id);
            return (
              <>
                <div key={p?.id} className="modal_product">
                  <div className="modal_product_content">
                    <div className="modal_image_about">
                      <div className="modal_product_image">
                        <img src={p?.image} alt="" />
                      </div>
                      <div className="modal_product_about">
                        <h6 className="modal_product_name">{p?.name}</h6>
                        <h5 className="modal_product_price">
                          ${((p?.newprice ?? 0) * a.count).toFixed(2)}
                        </h5>
                      </div>
                    </div>

                    <div className="modal_product_count">
                      <button
                        type="button"
                        className="quantity-btn"
                        onClick={() => updateQuantity(a.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{a.count}</span>

                      <button
                        type="button"
                        className="quantity-btn"
                        onClick={() => updateQuantity(a.id, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div
                    onClick={() => removeProduct(p.id)}
                    className="modal_product_remove"
                  >
                    Remove
                  </div>
                </div>
              </>
            );
          })
        ) : (
          <Link to="/shop">
            <button
              onClick={() => setModalShown(!modalShown)}
              className="modal_blue_btn"
            >
              <p>GO TO SHOPPING</p>
              <i className="fa-solid fa-circle-arrow-right"></i>
            </button>
          </Link>
        )}

        <hr />
        <div className="modal_total_payment">
          <div className="modal_total">
            <div className="modal_total_text">Total</div>
            <div className="modal_total_price">
              ${total.toFixed(2)}
            </div>
          </div>

          {basket.length > 0 && (
            user?.email ? (
              <Link to="/delivery">
                <div
                  onClick={() => setModalShown(false)}
                  className="modal_payment"
                >
                  <div className="blue_btn">
                    <p>Make your Payment</p>
                    <i className="fa-solid fa-circle-arrow-right"></i>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="cart-auth-required">
                <p>Please sign in to complete your purchase.</p>

                <button
                  type="button"
                  className="cart-sign-in-btn"
                  onClick={onSignIn}
                >
                  Sign In Now
                  <i className="fa-solid fa-circle-arrow-right"></i>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
const t = (a) => a;
export default connect(t)(ModalProducts);

import { Link } from "react-router-dom";
import { connect } from "react-redux";
import { useState } from "react";
import SuccessModal from "../components/SuccessModal";

function PaymentModal({
  setPaymentModalShown,
  dispatch,
  products,
  basket,
}) {
  const [successModalShown, setSuccessModalShown] = useState(false);

  const total = basket.reduce((acc, item) => {
    const product = products.find((a) => a.id === item.id);

    if (!product) return acc;

    return acc + Number(product.newprice) * item.count;
  }, 0);

  const closeModal = () => {
    setPaymentModalShown(false);
  };

  const removeProduct = (id) => {
    dispatch({
      type: "SET_BASKET",
      payload: basket.filter((a) => a.id !== id),
    });
  };

  return (
    <div id="myPayModal" className="pay_modal">
      <div className="pay_modal_inner">
        <div className="pay_modal_header">
          <h4>Demo Payment Process</h4>

          <span onClick={closeModal} className="close">
            &times;
          </span>
        </div>

        <hr />

        <div className="pay_modal_card_products">
          <div className="pay_modal_card_information">
            <p>
              Demo checkout only. No real payment is processed.
              Do not enter real card information.
            </p>

            <form>
              <div data-aos="fade-up" className="form_row">
                <div className="form_form">
                  <label htmlFor="card_number" className="form_label">
                    Card Number
                  </label>

                  <input
                    type="text"
                    className="form_input"
                    id="card_number"
                    value="4242 4242 4242 4242"
                    readOnly
                  />
                </div>
              </div>

              <div data-aos="fade-up" className="form_row">
                <div className="form_form">
                  <label htmlFor="card_date" className="form_label">
                    Expiration Date
                  </label>

                  <input
                    type="text"
                    className="form_input"
                    id="card_date"
                    value="12/30"
                    readOnly
                  />
                </div>
              </div>

              <div data-aos="fade-up" className="form_row">
                <div className="form_form">
                  <label htmlFor="card_scode" className="form_label">
                    Security Code
                  </label>

                  <input
                    type="text"
                    className="form_input"
                    id="card_scode"
                    value="123"
                    readOnly
                  />
                </div>
              </div>
            </form>
          </div>

          <div className="pay_modal_products">
            {basket.length ? (
              basket.map((a) => {
                const p = products.find((t) => t.id === a.id);

                if (!p) return null;

                return (
                  <div className="pay_modal_product" key={a.id}>
                    <div className="pay_modal_product_content">
                      <div className="pay_modal_image_about">
                        <div className="pay_modal_product_image">
                          <img src={p.image} alt={p.name} />
                        </div>

                        <div className="pay_modal_product_about">
                          <h6 className="pay_modal_product_name">
                            {p.name}
                          </h6>

                          <h5 className="pay_modal_product_price">
                            ${Number(p.newprice).toFixed(2)}
                          </h5>
                        </div>
                      </div>

                      <div className="pay_modal_product_count">
                        x {a.count}
                      </div>
                    </div>

                    <div
                      onClick={() => removeProduct(p.id)}
                      className="pay_modal_product_remove"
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
                  className="pay_modal_blue_btn"
                >
                  <p>GO TO SHOPPING</p>
                  <i className="fa-solid fa-circle-arrow-right"></i>
                </button>
              </Link>
            )}
          </div>
        </div>

        <hr />

        <div className="modal_total_payment">
          <div className="modal_total">
            <div className="modal_total_text">Total</div>

            <div className="modal_total_price">
              ${total.toFixed(2)}
            </div>
          </div>

          {basket.length > 0 && (
            <Link to="/delivery">
              <div
                onClick={() => setSuccessModalShown(true)}
                className="modal_payment"
              >
                <div className="blue_btn">
                  <p>Complete Demo Checkout</p>
                  <i className="fa-solid fa-circle-arrow-right"></i>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>

      {successModalShown && (
        <SuccessModal
          successModalShown={successModalShown}
          setSuccessModalShown={setSuccessModalShown}
        />
      )}
    </div>
  );
}

const t = (a) => a;

export default connect(t)(PaymentModal);
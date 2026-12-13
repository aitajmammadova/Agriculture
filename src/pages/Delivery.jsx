import { useState } from "react";
import PaymentModal from "../components/PaymentModal";
import { API_URL } from "../config/api";
import axios from "axios";

function Delivery() {
  const [paymentModalShown, setPaymentModalShown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    address: "",
    city: "",
    zip_code: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await axios.post(
        `${API_URL}/api/create-delivery/`,
        formData
      );

      setPaymentModalShown(true);
    } catch (error) {
      console.error(error);
      setError(
        "Failed to submit delivery information. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <section className="contact_form delivery_form container">
      <div className="delivery_title">
        <h5>Delivery</h5>
        <h3>Delivery Information</h3>
      </div>

      <div className="form">
        <form onSubmit={handleSubmit}>
          <div data-aos="fade-up" className="form_row">
            <div className="form_form">
              <label htmlFor="full_name" className="form_label">
                Full Name*
              </label>

              <input
                type="text"
                className="form_input"
                maxLength={256}
                placeholder="Enter Your Name"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form_form">
              <label htmlFor="email" className="form_label">
                Email Address*
              </label>

              <input
                type="email"
                className="form_input"
                maxLength={256}
                placeholder="Enter Your Email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div data-aos="fade-up" className="form_row">
            <div className="form_form">
              <label htmlFor="address" className="form_label">
                Address*
              </label>

              <input
                type="text"
                className="form_input"
                maxLength={256}
                placeholder="Enter Address"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form_form">
              <label htmlFor="city" className="form_label">
                City*
              </label>

              <input
                type="text"
                className="form_input"
                maxLength={256}
                placeholder="Enter City Name"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div data-aos="fade-up" className="form_row">
            <div className="form_form">
              <label htmlFor="zip_code" className="form_label">
                Zip Code*
              </label>

              <input
                type="text"
                inputMode="numeric"
                className="form_input"
                maxLength={10}
                placeholder="Enter Zip Code"
                id="zip_code"
                name="zip_code"
                value={formData.zip_code}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form_form">
              <label htmlFor="phone" className="form_label">
                Phone*
              </label>

              <input
                type="tel"
                className="form_input"
                maxLength={20}
                placeholder="Enter Your Phone"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div data-aos="fade-up" className="form_message">
            <label htmlFor="message" className="form_label">
              Message
            </label>

            <textarea
              placeholder="Hello There, I would like to..."
              maxLength={5000}
              id="message"
              name="message"
              className="input_textarea"
              value={formData.message}
              onChange={handleInputChange}
            />
          </div>

          {error && (
            <p className="delivery_error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="blue_btn"
            disabled={loading}
          >
            <p>
              {loading
                ? "Please wait..."
                : "Continue to Payment"}
            </p>

            <i className="fa-solid fa-circle-arrow-right"></i>
          </button>
        </form>
      </div>

      {paymentModalShown && (
        <PaymentModal
          setPaymentModalShown={setPaymentModalShown}
        />
      )}
    </section>
  );
}

export default Delivery;
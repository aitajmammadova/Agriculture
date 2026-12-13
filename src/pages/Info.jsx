import { API_URL } from "../config/api";
import { useState, useEffect } from "react";
import { connect } from "react-redux";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";

const getProfileData = (user) => ({
  name: user?.name || "",
  surname: user?.surname || "",
  phone: user?.phone || "",
  address: user?.address || "",
  apartment: user?.apartment || "",
  city: user?.city || "",
  state: user?.state || "",
  zip_code: user?.zip_code || "",
  country: user?.country || "United States",
  image: null,
});

function Info({ user, dispatch }) {
  const [data, setData] = useState(() => getProfileData(user));
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setData(getProfileData(user));
  }, [user]);

  useEffect(() => {
    if (!data.image) {
      setPreview(user?.image || "");
      return;
    }

    const imageUrl = URL.createObjectURL(data.image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [data.image, user?.image]);

  const handleInput = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files?.[0];

      if (!file) return;

      if (!["image/jpeg", "image/png"].includes(file.type)) {
        toast.error("Please select a JPG or PNG image.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be smaller than 5 MB.");
        return;
      }

      setData((prev) => ({ ...prev, image: file }));
      return;
    }

    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key !== "image" || value) {
        formData.append(key, value);
      }
    });

    try {
      const response = await fetch(
        `${API_URL}/api/accounts/infos/`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update profile.");
      }

      const updatedUser = await response.json();

      dispatch({
        type: "SET_USER",
        payload: updatedUser,
      });

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const token = localStorage.getItem("accessToken");

  if (!token || token === "undefined" || token === "null") {
    return <Navigate to="/" replace />;
  }

  if (!user?.email) {
    return <p className="shop_status">Loading profile...</p>;
  }

  return (
    <>
      <section className="info_first full-container">
        <p>My Profile</p>
      </section>

      <section className="profile-section container">
        <form
          className="profile-form"
          onSubmit={handleSubmit}
        >
          <div className="profile-heading">
            <h2>Account Settings</h2>
            <p>
              Manage your personal information and shipping address.
            </p>
          </div>

          <div className="profile-photo">
            <img
              src={preview || "/static/default_logo_user.jpg"}
              alt="Profile"
            />

            <div className="profile-photo-content">
              <h3>Profile Photo</h3>

              <label
                htmlFor="profile-image"
                className="profile-upload-btn"
              >
                Change Photo
              </label>

              <input
                id="profile-image"
                name="image"
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleInput}
                hidden
              />

              <p>JPG or PNG. Max size 5 MB.</p>
            </div>
          </div>

          <div className="profile-form-section">
            <h3>Personal Information</h3>

            <div className="profile-grid">
              <div className="profile-field">
                <label htmlFor="name">First Name</label>
                <input
                  id="name"
                  name="name"
                  value={data.name}
                  onChange={handleInput}
                  placeholder="Enter your first name"
                  maxLength={40}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="surname">Last Name</label>
                <input
                  id="surname"
                  name="surname"
                  value={data.surname}
                  onChange={handleInput}
                  placeholder="Enter your last name"
                  maxLength={40}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={user.email}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={data.phone}
                  onChange={handleInput}
                  placeholder="+1 (000) 000-0000"
                  maxLength={20}
                />
              </div>
            </div>
          </div>

          <div className="profile-form-section">
            <h3>Shipping Address</h3>

            <div className="profile-grid">
              <div className="profile-field profile-full">
                <label htmlFor="address">Street Address</label>
                <input
                  id="address"
                  name="address"
                  value={data.address}
                  onChange={handleInput}
                  placeholder="Enter your street address"
                  maxLength={255}
                />
              </div>

              <div className="profile-field profile-full">
                <label htmlFor="apartment">
                  Apartment / Suite (Optional)
                </label>
                <input
                  id="apartment"
                  name="apartment"
                  value={data.apartment}
                  onChange={handleInput}
                  placeholder="Apartment, suite, unit..."
                  maxLength={50}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  value={data.city}
                  onChange={handleInput}
                  placeholder="Enter your city"
                  maxLength={100}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  value={data.state}
                  onChange={handleInput}
                  placeholder="Enter your state"
                  maxLength={50}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="zip_code">ZIP Code</label>
                <input
                  id="zip_code"
                  name="zip_code"
                  value={data.zip_code}
                  onChange={handleInput}
                  placeholder="Enter ZIP code"
                  maxLength={20}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="country">Country</label>
                <input
                  id="country"
                  name="country"
                  value={data.country}
                  onChange={handleInput}
                  maxLength={100}
                />
              </div>
            </div>
          </div>

          <div className="profile-actions">
            <button
              type="submit"
              className="blue_btn profile-save-btn"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
              <i className="fa-solid fa-circle-arrow-right"></i>
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

const t = (a) => a;
export default connect(t)(Info);
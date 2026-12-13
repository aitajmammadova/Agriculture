import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Product from "../components/Product";
import Rating from "../components/Rating";
import { connect } from "react-redux";
import { getProducts } from "../services/productService";
import toast from "react-hot-toast";

function Shop_single({ basket, dispatch, favorite }) {
  const [products, setProducts] = useState([]);
  const [selectedOption, setSelectedOption] = useState(1);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { id } = useParams();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setCount(1);
    setSelectedOption(1);
  }, [id]);

  const product = products.find((a) => a.id === Number(id));

  const isFavorite = favorite.some(
    (a) => a.id === Number(id)
  );

  const addToBasket = (id, e) => {
    e.preventDefault();

    const quantity = Number(count);

    if (!Number.isInteger(quantity) || quantity < 1) {
      toast.error("Please enter a valid quantity.");
      return;
    }

    const exists = basket.some((a) => a.id === id);

    const updatedBasket = exists
      ? basket.map((a) =>
        a.id === id
          ? { ...a, count: a.count + quantity }
          : a
      )
      : [...basket, { id, count: quantity }];

    dispatch({
      type: "SET_BASKET",
      payload: updatedBasket,
    });

    localStorage.setItem(
      "basket",
      JSON.stringify(updatedBasket)
    );

    toast.success(`${product.name} added to cart!`);

    setCount(1);
  };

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

    if (exists) {
      toast(`${product.name} removed from favorites!`, {
        icon: "💔",
      });
    } else {
      toast.success(`${product.name} added to favorites!`, {
        icon: "❤️",
      });
    }
  };

  if (loading) {
    return <p className="shop_status">Loading product...</p>;
  }

  if (error) {
    return <p className="shop_status shop_error">{error}</p>;
  }

  if (!product) {
    return <p className="shop_status">Product not found.</p>;
  }

  return (
    <>
      <section className="shop_single_banner full-container">
        <h1 className="shop_single_title">Shop</h1>
      </section>

      <section className="single_shop_main ">
        <div className="container">
        <div data-aos="fade-up" className="single_shop_products">
          <div className="single_product">
            <div className="shop_single_product_tag_favorite">
              <div className="shop_single_product_tag">
              <p>{product.category}</p>
            </div>
            <div
            onClick={(e) => addToFavoriteBasket(product.id, e)}
            className={`shop_product_favorite ${isFavorite ? 'active' : ''}`}
          >
            <i className="fa fa-solid  fa-heart"></i>
          </div>
            </div>
            
            <a className="shop_single_product_images">
              <img src={product.image} />
            </a>
          </div>
          <div className="single_product_content">
            <a className="shop_single_product_name">{product.name}</a>
            <div className="shop_single_product_pricing_rating">
              <div className="shop_single_product_rating">
              <Rating value={product.rating} />
              </div>
              <div className="shop_single_product_pricing">
                <div className="shop_single_old_price">${product.oldprice}</div>
                <div className="shop_single_new_price">${product.newprice}</div>
              </div>
            </div>
            <p className="single_product_content_text">
              {product.text}
            </p>

            <form className="commerce_quantity_card">
              <div className="shop_quantity">
                <label className="quantity_text" htmlFor="quantity">
                  Quantity:
                </label>
                  <input
                    type="number"
                    id="quantity"
                    min={1}
                    step={1}
                    value={count}
                    onChange={(e) => {
                      const value = e.target.value;

                      if (value === "" || Number(value) >= 1) {
                        setCount(value);
                      }
                    }}
                  />
              </div>
              <div className="shop_card">
                <button
                  onClick={(e) => addToBasket(product.id, e)}
                  className="blue_btn"
                >
                  <p>Add To Cart</p>
                  <i className="fa-solid fa-circle-arrow-right"></i>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div data-aos="fade-up" className="product_information">
          <div className="product_des_info">
          
            <div
              onClick={() => setSelectedOption(1)}
              className="product_description"
              id={selectedOption === 1 ? "selected__option" : ""}
              htmlFor="pd"
            >
              Product Description
            </div>
            
            <div
              onClick={() => setSelectedOption(2)}
              className="add_info"
              id={selectedOption === 2 ? "selected__option" : ""}
              htmlFor="ai"
            >
              Additional Info
            </div>
          </div>
          {selectedOption === 1 ? (
            <p className="product_description_text">
            {product.description_text}
            </p>
          ) : (
            <p className="additional_info_text">
              {product.additional_text}
            </p>
          )}
        </div>
        </div>
      </section>

      <section data-aos="fade-up" className="related_products_main ">
        <div className="container">
        <h1 className="shop_single_title">Related Products</h1>
        <div className="related_products">
          {products
            .filter((a) => a.id !== product.id)
            .slice(0, 4)
            .map((a) => (
              <Product data={a} key={a.id} />
            ))}
        </div>
        </div>
      </section>
    </>
  );
}
const t = (a) => a;
export default connect(t)(Shop_single);
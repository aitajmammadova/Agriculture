import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import Product from "../components/Product";
import Pagination from "../components/Pagination";
function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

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

  const [type, setType] = useState("");
  const [cat, setCat] = useState("all");
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(1000);
  const [minCalories, setMinCalories] = useState(0);
  const [maxCalories, setMaxCalories] = useState(1000);
  const [page, setPage] = useState(1);
  const itemPerPage = 12;

  

  const handleType = (e) => {
    setType(e.target.value);
  };

  const sortedProducts = [...products].sort((a, b) => {
    switch (type) {
      case "CE":
        return a.newprice - b.newprice;

      case "EC":
        return b.newprice - a.newprice;

      case "AZ":
        return a.name.localeCompare(b.name);

      case "ZA":
        return b.name.localeCompare(a.name);

      default:
        return 0;
    }
  });
  const filteredProducts = sortedProducts.filter((product) => {
    return (
      (cat === "all" || product.category === cat) &&
      (minValue === "" || product.newprice >= Number(minValue)) &&
      (maxValue === "" || product.newprice <= Number(maxValue)) &&
      (minCalories === "" || product.calories >= Number(minCalories)) &&
      (maxCalories === "" || product.calories <= Number(maxCalories))
    );
  });

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * itemPerPage,
    page * itemPerPage
  );
  const resetFilters = () => {
    setCat("all");
    setType("");
    setMinValue("");
    setMaxValue("");
    setMinCalories("");
    setMaxCalories("");
    setPage(1);
  };
  
  useEffect(() => {
    setPage(1);
  }, [cat, type, minValue, maxValue, minCalories, maxCalories]);

  return (
    <section className="shop_bigsection_bg">
      <section className="shop_banner full-container"><h1 className="shop_single_title">Shop</h1></section>
      <section className="shop_main container">
        <div className="all_filters_section">
          <div className="category_filters">
            <button onClick={() => setCat("all")}>All</button>
            <button onClick={() => setCat("Vegetable")}>Vegetable</button>
            <button onClick={() => setCat("Fresh")}>Fresh</button>
            <button onClick={() => setCat("Health")}>Health</button>
            <button onClick={() => setCat("Nuts")}>Nuts</button>
            <button onClick={() => setCat("Millets")}>Millets</button>
            <button onClick={() => setCat("Meat")}>Meat</button>
            <button onClick={() => setCat("Grains")}>Grains</button>
            <button onClick={() => setCat("Fluid")}>Fluid</button>
          </div>

          <div className="filter_select">
            <select value={type} onChange={handleType}>
              <option value="">Sort by</option>
              <option value="CE">Price (lowest)</option>
              <option value="EC">Price (highest)</option>
              <option value="AZ">Name (A-Z)</option>
              <option value="ZA">Name (Z-A)</option>
            </select>
          </div>
          <div className="filter_price_calories">
            <div className="price_filter ">
              <label htmlFor="min_price">Min Price:</label>

              <input
                type="number"
                min={0}
                className="price_slider"
                id="min_price"
                value={minValue}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "" || Number(value) >= 0) {
                    setMinValue(value);
                  }
                }}
              />

              <label htmlFor="max_price">Max Price:</label>
              <input
                type="number"
                min={0}
                className="price_slider"
                id="max_price"
                value={maxValue}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "" || Number(value) >= 0) {
                    setMaxValue(value);
                  }
                }}
              />
            </div>

            <div className="calories_filter ">
              <label htmlFor="min_calories">Min Calories:</label>

              <input
                type="number"
                className="price_slider"
                id="min_calories"
                value={minCalories}
                onClick={(e) => (e.target.value = "")}
                onChange={(e) => {
                  setMinCalories(+e.target.value);
                }}
              />

              <label htmlFor="max_calories">Max Calories:</label>
              <input
                type="number"
                className="price_slider"
                id="max_calories"
                value={maxCalories}
                onClick={(e) => (e.target.value = "")}
                onChange={(e) => {
                  setMaxCalories(+e.target.value);
                }}
              />
            </div>

          
          </div>
          <button
            className="reset_filters_btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>
        {loading && (
          <p className="shop_status">Loading products...</p>
        )}

        {error && (
          <p className="shop_status shop_error">{error}</p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="shop_status">No products found.</p>
        )}
        <div data-aos="fade-up" className="shop_products">
          {paginatedProducts.map((product) => (
            <Product data={product} key={product.id} />
          ))}
        </div>

        <div className="pag">
          {filteredProducts.length > itemPerPage && (
            <Pagination
              setPage={setPage}
              page={page}
              itemCount={filteredProducts.length}
              itemPerPage={itemPerPage}
            />
          )}
        </div>
      </section>
    </section>
  );
}

export default Shop;

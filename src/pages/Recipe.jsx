import { Link } from "react-router-dom";
import { API_URL } from "../config/api";
import { useState, useEffect } from "react";

function Recipe() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${API_URL}/recipes/list/`
        );

        if (!response.ok) {
          throw new Error("Failed to load recipes.");
        }

        const recipes = await response.json();
        setData(recipes);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <section className="portfolio_first full-container">
        <p>Recipes</p>
      </section>

      <section className="portfolio_second">
        {loading && (
          <p className="shop_status">Loading recipes...</p>
        )}

        {error && (
          <p className="shop_status shop_error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && data.length === 0 && (
          <p className="shop_status">No recipes found.</p>
        )}

        <div className="container portfolio_second_products">
          {data.map((a) => (
            <Link
              key={a.id}
              to={`/recipe/recipe_single/${a.id}`}
            >
              <div className="portfolio_second_product">
                <div className="portfolio_second_product_img position">
                  <div className="portfolio_for_before">
                    <img src={a.image} alt={a.name} />
                  </div>
                </div>

                <div className="portfolio_second_product_info">
                  <h2 className="portfolio_h2">{a.name}</h2>
                  <h4 className="h4">{a.type}</h4>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Recipe;
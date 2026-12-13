import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Product from "../components/Product";
import { API_URL } from "../config/api";
import { getProducts } from "../services/productService";

function Recipe_single() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const [response, productData] = await Promise.all([
          fetch(`${API_URL}/recipes/detail/${id}`),
          getProducts(),
        ]);

        if (!response.ok) {
          throw new Error("Failed to load recipe.");
        }

        const recipeData = await response.json();

        if (active) {
          setRecipe(recipeData);
          setProducts(productData);
        }
      } catch (error) {
        if (active) {
          setError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="shop_status">Loading recipe...</p>
    );
  }

  if (error) {
    return (
      <p className="shop_status shop_error" role="alert">
        {error}
      </p>
    );
  }

  if (!recipe) {
    return (
      <p className="shop_status">Recipe not found.</p>
    );
  }

  const recipeProducts = products.filter((product) =>
    recipe.products?.includes(product.id)
  );

  return (
    <>
      <section
        style={{
          backgroundImage: `url("${recipe.image}")`,
        }}
        className="portfolio_single_first position full-container"
      >
        <div className="portfolio_single_prds">
          <div className="portfolio_single_prd">
            <h2 className="h2">{recipe.name}</h2>
            <p className="p">{recipe.summary}</p>
          </div>

          <div className="portfolio_single_prd_infos">
            <div className="portfolio_single_prd_info">
              <h3 className="h3">Preparation:</h3>
              <p className="p">{recipe.preparation}</p>
            </div>

            <div className="portfolio_single_prd_info">
              <h3 className="h3">Cooking:</h3>
              <p className="p">{recipe.cooking}</p>
            </div>

            <div className="portfolio_single_prd_info">
              <h3 className="h3">Type:</h3>
              <p className="p">{recipe.type}</p>
            </div>

            <div className="portfolio_single_prd_info">
              <h3 className="h3">Services:</h3>
              <p className="p">{recipe.services}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio_empty"></section>

      <section className="portfolio_single_second">
        <div className="portfolio_single_container">
          <h2>Ingredients:</h2>
          <p className="p">{recipe.ingredients}</p>

          <div className="portfolio_single_img">
            <img
              src={recipe.addition_pic}
              alt={recipe.name}
            />
            <p className="p">The Organic Products</p>
          </div>

          <h2>Instructions:</h2>
          <p className="p">{recipe.instructions}</p>

          <h2>Products:</h2>

          <div className="recipe_products">
            {recipeProducts.map((product) => (
              <Product
                data={product}
                key={product.id}
              />
            ))}

            {recipeProducts.length === 0 && (
              <p>No related products found.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Recipe_single;
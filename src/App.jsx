import { getProducts } from "./services/productService";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import "./Home.css";
import "./Responsive.css";
import Footer from "./components/Footer";
import ResetPassword from "./pages/ResetPassword";
import Home from "./pages/Home";
import Headerr from "./components/Headerr";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Blog_single from "./pages/Blog_single/";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Shop_single from "./pages/Shop_single";
import Service from "./pages/Service";
import Service_single from "./pages/Service_single";
import { useEffect } from "react";
import { connect } from "react-redux";
import Team from "./pages/Team";
import AnimatedCursor from "react-animated-cursor";
import Delivery from "./pages/Delivery";
import BlogCreate from "./pages/BlogCreate";
import Recipe from "./pages/recipe";
import Recipe_single from "./pages/Recipe_single";
import TrueActivation from "./pages/TrueActivation";
import Info from "./pages/Info";
import axios from "axios";
import { Toaster } from "react-hot-toast";

 
axios.defaults.xsrfCookieName = "csrftoken";
axios.defaults.xsrfHeaderName = "X_CSRFToken";
axios.defaults.withCredentials = true;


function App({ dispatch }) {


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        dispatch({
          type: "SET_PRODUCTS",
          payload: data,
        });
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    };

    fetchProducts();
  }, [dispatch]);

  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
 

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2000,
          style: {
            borderRadius: "10px",
            background: "#274c5b",
            color: "#fff",
          },
        }}
      />
      <div className="App">
        
        <AnimatedCursor
          innerSize={12}
          outerSize={14}
          color="37, 208, 65"
          outerAlpha={0.2}
          innerScale={1}
          outerScale={3}
          innerStyle={{
            zIndex: 99999,
            pointerEvents: "none",
          }}
          outerStyle={{
            zIndex: 99998,
            pointerEvents: "none",
          }}
          clickables={[
            "a",
            "button",
            'input[type="text"]',
            'input[type="email"]',
            'input[type="password"]',
            'input[type="checkbox"]',
            "label",
            "select",
            "textarea",
            ".link",
          ]}
        />
      </div>
      {pathname !== "/not-found" && <Headerr />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}></Route>
        <Route path="/blog" element={<Blog />} />
        <Route path="/recipe" element={<Recipe />} />
        <Route path="/recipe/recipe_single/:id" element={<Recipe_single />} />
        <Route path="/blog/blog_single/:id" element={<Blog_single />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
        <Route path="/shop-single/:id" element={<Shop_single />}></Route>
        <Route path="/services" element={<Service />}></Route>
        <Route path="/service-single" element={<Service_single />}></Route>
        <Route path="/contact-us" element={<Contact />}></Route>
        <Route path="/team" element={<Team />}></Route>
        <Route path="/delivery" element={<Delivery />}></Route>
        <Route path="/access-activation" element={<TrueActivation />}></Route>
        <Route path="/blog/create" element={<BlogCreate />}></Route>
        <Route path="/info" element={<Info/>}></Route>
        <Route
          path="/reset-password/:uid/:token"
          element={<ResetPassword />}
        />
      </Routes>
      {pathname !== "/not-found" && <Footer />}

      
    </>
  );
}

export default connect()(App);

import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { API_URL } from "../config/api";
 
function Blog() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/blogs/list/`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch blogs");
                }

                const result = await response.json();

                console.log("Blogs:", result);
                console.log("Image URL:", result[0]?.image);

                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    if (loading) {
        return <p>Loading blogs...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }
  
    return (
        <>
            <section className="blog_begin full-container">
            </section>

            <section className="blog_first">
                <div className="container blog_products">
                    {data.map((a) => (

                        <div key={a.id} className="blog_product position">
                            <img src={a.image} alt={a.blog_name}></img>
                        <div className="blog_prd_absolute_date">
                            <h2 className="h3">{a.created_at_display}</h2>
                        </div>
                        <div className="blog_prd_absolute">
                            <div className="user"><h4 className="user"><i className="fa-solid fa-user"></i>By {a.writer}</h4></div>
                            <h3 className="name">{a.blog_name}</h3>
                            <p className="p">{a.abstract}</p>
                            <Link to={`/blog/blog_single/${a.id}`}>
                            <h3 className="readmore">Read More
                                <div className="arrow">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                            </h3>
                            </Link>
                        </div>
                        </div>
                    ))}
                     
                    
                </div>

                <div className="container">
                    <Link to="create">
                <button data-aos="fade-up" className="blue_btn" >
                    <p>Add Your Blog</p>
                    <i className="fa-solid fa-circle-arrow-right"></i>
                </button>
                    </Link>
                </div>
            </section>

        </>
    )
}

export default Blog
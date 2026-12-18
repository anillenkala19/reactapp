

import { Link } from 'react-router-dom';


function Home() {
    return (
        <>
            <div className="hom">
                <div className="home_content">
                    <div className="home_text">
                        <h3>WELCOME TO THE. TRENDORA STORE</h3>

                        <h1>
                            STYLE THAT <br />
                            DEFINES YOU
                        </h1>

                        <p>
                            Discover the latest fashion trends.
                            Explore amazing collections and
                            upgrade your style with us.
                        </p>

                        <Link to="/products" className="shop_btn">
                            SHOP NOW →
                        </Link>
                    </div>

                    <div className="home_image">
                        <img
                            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
                            alt="Fashion Collection"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;

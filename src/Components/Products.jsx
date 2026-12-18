
import { Link, Outlet } from "react-router-dom";

function Products() {
    return (
        <>
            <div className="product_main">
                <div>
                    <div className="product_tag">
                        <Link to={"shirts"} className="product_item">Shirts</Link>
                        <Link to={"sarees"} className="product_item">sarees</Link>
                        <Link to={"watches"} className="product_item">watches</Link>
                        <Link to={"pants"} className="product_item">pants</Link>
                    </div>
                </div>
                <div>
                    <Outlet />
                </div>

            </div>
        </>
    )
}
export default Products;
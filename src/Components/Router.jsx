import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Route.css'
function Router() {
    const navigate=useNavigate();
    function show(){
        let v= document.getElementById("productname").value;
       
navigate(`/products?search=${v}`)

    }
    return (
        <>
            <nav className="main">
                <div className='mainh1'>THE. TRENDORA STORE </div>
                <ul className='main_tags'>
                    <li className='main_link'><Link to="/home">Home</Link></li>
                    <li className='main_link'><Link to="/about">About</Link></li>
                    <li className='main_link'><Link to="/products">Products</Link></li>
                    <li className='main_link'><Link to="/contacts">Contact</Link></li>
                    <li className='main_logo'><Link to="/cart"><i className="fa-solid fa-cart-shopping"></i></Link></li>
                    <li className='main_bt'>
                        <input className='main_b' type="text" name=""  placeholder='search' id="productname" />
                        < button className='main_b1' onClick={show}>search</button>

                    </li>
                </ul>
            </nav>
            
        </>
    )
} export default Router;
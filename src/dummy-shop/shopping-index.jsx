import { createContext, useEffect, useState } from "react";
import { ShoppingProducts } from "./shopping-products";

export let SearchContext = createContext(null);



export function ShoppingIndex(){

    const [categoryName, setCategoryName] = useState('all');
    const [txtCategory, setTextCategory] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [cartCount, setCartCount] = useState(0);

    function handleSearchChange(e){
        setTextCategory(e.target.value);
    }

    function handleSearchClick(){
        setCategoryName(txtCategory);
    }

    function GetCartCount(){
        setCartCount(cartItems.length);
    }

    function GetProductDetails(product){
        cartItems.push(product);
        alert(`${product.title}\nAdded to Cart`);
        GetCartCount();
    }

    useEffect(()=>{
        GetCartCount();
    },[])

    return(
        <div className="container-fluid">
            <header className="p-4 d-flex justify-content-between border border-1">
                <span className="bi bi-bag fw-bold fs-2"> Dummy Shop</span>
                <div>
                    <div className="input-group" style={{width:'400px'}}>
                    <input onChange={handleSearchChange} type="text" className="form-control" placeholder="search categories: beauty, furniture"/>
                    <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                </div>
                </div>
                <button data-bs-toggle="offcanvas" data-bs-target="#cart" className="btn position-relative btn-warning bi bi-cart4">
                    <span className="badge rounded rounded-circle bg-danger position-absolute">{cartCount}</span>
                </button>
                <div id="cart" className="offcanvas offcanvas-end">
                    <div className="offcanvas-header">
                        <h3>Your Cart Items</h3>
                        <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                    </div>
                    <div className="offcanvas-body">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Price</th>
                                    <th>Preview</th>
                                </tr>
                            </thead>
                        </table>
                    </div>
                </div>
            </header>
            <section>
                <SearchContext value={categoryName}>
                     <ShoppingProducts onAddClick={GetProductDetails} />
                </SearchContext>
            </section>
        </div>
    )
}
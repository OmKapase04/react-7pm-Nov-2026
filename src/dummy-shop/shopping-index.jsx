import { createContext, useState } from "react";
import { ShoppingProducts } from "./shopping-products";

export let SearchContext = createContext(null);



export function ShoppingIndex(){

    const [categoryName, setCategoryName] = useState('all');
    const [txtCategory, setTextCategory] = useState(null);

    function handleSearchChange(e){
        setTextCategory(e.target.value);
    }

    function handleSearchClick(){
        setCategoryName(txtCategory);
    }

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
                <button className="btn position-relative btn-warning bi bi-cart4">
                    <span className="badge rounded rounded-circle bg-danger position-absolute">0</span>
                </button>
            </header>
            <section>
                <SearchContext value={categoryName}>
                     <ShoppingProducts />
                </SearchContext>
            </section>
        </div>
    )
}
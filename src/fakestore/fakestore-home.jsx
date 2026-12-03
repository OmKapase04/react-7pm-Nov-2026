import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";


export function FakestoreHome(){


    const [categories, setCategories] = useState([]);

    function LoadCategories(){
        axios.get(`https://fakestoreapi.com/products/categories`)
        .then(response=>{
            setCategories(response.data);
        })
    }

    useEffect(()=>{
        LoadCategories();
    },[])

    return(
        <div>
            <h4>Home</h4>
            <ul className="list-group w-25">
                {
                    categories.map(category=>
                        <li className="list-group-item list-group-item-warning my-2" key={category}> <Link to={`products/${category}`}>{ category.toUpperCase() }</Link>  </li>
                    )
                }
            </ul>
            <div className="w-25 mt-3">
               
                    <form method="get" className="input-group" action='/results'>
                        <input className="form-control" name="searchstring" type="text" placeholder="eg: category name" />
                        <button type="submit" className="btn btn-warning bi bi-search"></button>
                    </form>
               
            </div>
        </div>
    )
}
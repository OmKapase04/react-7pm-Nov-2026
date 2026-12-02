import { useContext, useEffect, useState } from "react"
import { SearchContext } from "./shopping-index"
import axios from "axios";

export function ShoppingProducts({onAddClick})
{

    const [dataObj, setDataObj] = useState({products:[]});

    const context = useContext(SearchContext);

    function LoadProducts(){
        if(context==='all'){
            axios.get('https://dummyjson.com/products')
            .then(response=>{
                setDataObj(response.data);
            })
        } else {
            axios.get(`https://dummyjson.com/products/category/${context}`)
            .then(response=>{
                setDataObj(response.data);
            })
        }
    }

    function handleAddClick(product){
        onAddClick(product);
    }

    useEffect(()=>{
        LoadProducts();
    },[context])

    return(
        <div className="mt-4 p-4 d-flex flex-wrap align-items-baseline overflow-auto" style={{height:'500px'}}>
            {
                dataObj.products.map(product=>
                    <div className="card m-2" key={product.id} style={{width:'200px'}}>
                        <img className="card-img-top" src={product.thumbnail} height="100" />
                        <div className="card-header">
                            {product.category.toUpperCase()}
                        </div>
                        <div className="card-body">
                           $ {product.price}
                        </div>
                        <div className="card-footer">
                            <button onClick={()=> handleAddClick(product)} className="btn btn-warning w-100 bi bi-cart3"> Add to Cart</button>
                        </div>
                    </div>
                )
            }
        </div>
    )
}
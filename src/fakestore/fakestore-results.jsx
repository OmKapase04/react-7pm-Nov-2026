import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";


export function FakestoreResults(){

    const [products, setProducts] = useState([{id:0, title:null, price:0, image:null, category:null}]);

    let [params] = useSearchParams();

    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products/category/${params.get('searchstring')}`)
        .then(response=>{
            setProducts(response.data);
        })
    }

    useEffect(()=>{
        LoadProducts();
    },[])


    return(
        <div>
            <h3>Results for {params.get('searchstring')}</h3>
            <div className="d-flex flex-wrap w-50">
                {
                    products.map(product=>
                        <div key={product.id} className="card m-2" style={{width:'100px'}}>
                            <img src={product.image} className="card-img-top" height="100" />
                        </div>
                    )
                }
            </div>
            <Link to="/">Back to Home</Link>
        </div>
    )
}
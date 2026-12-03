import axios from "axios";
import { useEffect, useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom";


export function FakestoreProducts(){

    const [products, setProducts] = useState([{id:0, image:null}])

    let params = useParams();

    function LoadProducts(){
        axios.get(`https://fakestoreapi.com/products/category/${params.category}`)
        .then(response=>{
            setProducts(response.data);
        })
    }

    useEffect(()=>{
        LoadProducts();
    },[])

    return(
        <div>
            <h4>{params.category.toUpperCase()}</h4>
            <div className="row">
                <div className="col">
                    <div className="d-flex flex-wrap">
                    {
                    products.map(product=>
                        <div className="card m-2" style={{width:'100px'}}>
                            <img className="card-img-top" src={product.image} height="100" />
                            <div className="card-footer">
                                <Link to={`details/${product.id}`}>Details</Link>
                            </div>
                        </div>
                    )
                    }
            </div>
            <Link to="/">Back to Home</Link>
                </div>
                <div className="col">
                    <Outlet />
                    
                </div>
            </div>
        </div>
    )
}
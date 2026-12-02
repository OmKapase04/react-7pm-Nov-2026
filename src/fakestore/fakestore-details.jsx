import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom";

export function FakestoreDetails(){


    const [product, setProduct] = useState({id:0, title:null, image:null, price:0, category:null, rating:{rate:0, ratings:0}});

    let params = useParams();

    function LoadProduct(){
        axios.get(`https://fakestoreapi.com/products/${params.id}`)
        .then(response=>{
            setProduct(response.data);
        })
    }
    useEffect(()=>{
        LoadProduct();
    },[])

    return(
        <div>
            <h4>Details</h4>
            <dl className="w-25">
                <img src={product.image} height="300" />
                <dt>Title</dt>
                <dd>{product.title}</dd>
                <dt>Price</dt>
                <dd>{product.price}</dd>
            </dl>
            <Link to={`/products/${product.category}`}>Back to Categories</Link>
        </div>
    )
}
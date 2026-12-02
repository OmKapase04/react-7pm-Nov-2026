import { useParams } from "react-router-dom"

export function Details(){


    let params = useParams();

    return(
        <div>
            <h4>Details</h4>
            <dl>
                <dt>Product Id</dt>
                <dd>{params.id}</dd>
                <dt>Name</dt>
                <dd>{params.name}</dd>
                <dt>Price</dt>
                <dd>{params.price}</dd>
                <dt>Rating</dt>
                <dd>{params.rating}</dd>
            </dl>
        </div>
    )
}
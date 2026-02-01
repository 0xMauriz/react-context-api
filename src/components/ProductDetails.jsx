import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import ProductDetailsCard from "./ProductDetailsCard"
import axios from "axios"

const firstEndpoint = 'https://fakestoreapi.com/products/';

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState({});

    useEffect(() => {
        axios.get(firstEndpoint + id)
            .then((response) => setProduct(response.data))
            .catch((error) => console.log(error)
            )
    }, [])

    return (
        <>
            <div className="w-100 d-flex justify-content-around">
                <ProductDetailsCard
                    key={product.id}
                    title={product.name}
                    price={product.price}
                    description={product.description}
                    image={product.image}
                />
            </div>
        </>
    )
}

export default ProductDetails
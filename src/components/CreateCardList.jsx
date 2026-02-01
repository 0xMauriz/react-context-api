import { useState, useEffect } from 'react'
import CreateCard from './CreateCard.jsx'
import Navbar from './Navbar.jsx'
import axios from 'axios'

function CreateCardList() {

    const endpoint = 'https://fakestoreapi.com/products';

    const [products, setProducts] = useState([])

    function productsFetcher() {
        axios.get(endpoint)
            .then((res) => setProducts(res.data))
    }

    useEffect(productsFetcher, []);


    return (
        <>
            <div className='d-flex flex-wrap justify-content-around'>
                {products.map(product => (
                    <CreateCard
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        description={product.description}
                        category={product.category}
                        image={product.image} />
                ))}
            </div>
        </>
    )
}

export default CreateCardList
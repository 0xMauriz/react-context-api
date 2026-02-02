import { useState, useEffect } from 'react'
import CreateCard from './CreateCard.jsx'
import Navbar from './Navbar.jsx'
import axios from 'axios'
import { BudgetModeProvider, useBudgetMode } from "../context/BudgetContext.jsx"

function CreateCardList() {

    const endpoint = 'https://fakestoreapi.com/products';

    const [products, setProducts] = useState([])
    const { budgetMode, setBudgetMode } = useBudgetMode()

    function productsFetcher() {
        axios.get(endpoint)
            .then((res) => setProducts(res.data))
    }

    useEffect(productsFetcher, []);


    const [filteredProducts, setFilteredProducts] = useState([]);


    useEffect(() => {
        const newFilteredProduct = products.filter((product) => {
            if (budgetMode === true) {
                if (product.price <= 30) {
                    return product
                }
            }

            else return product
        });


        setFilteredProducts(newFilteredProduct);

    }, [budgetMode, products])


    return (
        <>
            <div className='d-flex flex-wrap justify-content-around'>
                {filteredProducts.map(product => (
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
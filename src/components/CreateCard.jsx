import { Link } from 'react-router-dom'
import { useNavigate, useParams } from "react-router-dom"



function CreateCard(props) {

    const { id, title, price, description, category, image } = props

    return (
        <>
            <div className="w-27 mt-4 bg-dark p-3 rounded">
                <div>
                    <h2 className='w-100 fs-5 text-white'>{title}</h2>
                    <img className="w-50 h-50 mt-3" src={image} alt="" />
                    <p className='w-100 fs-5 mt-3 text-white'>Price: <span className="mx-3">{price}</span></p>
                </div>
                <p className='w-100 fs-5 text-white pt-4'>{description}</p>

                <Link to={`/products/${id}`} className='btn btn-primary'>
                    See the details
                </Link>
            </div>
        </>
    )
}

export default CreateCard

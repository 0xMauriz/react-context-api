import CreateCardList from "./CreateCardList"
import Navbar from "./Navbar"

function Products() {

    return (
        <>
            <div className='h-100 mt-3'>
                <div className='h-10 w-100 d-flex flex-wrap justify-content-around'>
                    <h2 className='w-100'>All our products</h2>
                    <p className='w-100'>Buoni, economici e loffi</p>
                </div>
                <div className='w-100 h-90 py-3'>
                    <CreateCardList />
                </div>
            </div>

        </>
    )
}

export default Products
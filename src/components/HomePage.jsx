import Navbar from "./Navbar"

function HomePage() {


    return (
        <>
            <div className='w-100 vh-100 d-flex bg-dark flex-wrap align-items-start justify-content-around'>
                <div className="h-45 w-100 d-flex justify-content-around">
                    <div className="w-40 h-100">
                        <Navbar />
                    </div>
                </div>
                <div className="h-45 w-50">
                    <p className="text-white">
                        Benvenuto nel nostro sito, qui potrai trovare tutto quello che ti serve per organizzare la tua casa. <br />
                        Che aspetti? Entra subito a vedere le nostre fantastiche offerte!
                    </p>
                </div>
            </div>
        </>
    )
}

export default HomePage
import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

function GeneralLayout() {

    return (
        <>
            <div className="d-flex flex-wrap">
                {/* header - navigazione sito / webapp */}
                <Navbar />
                {/* content singoile pagine */}
                <main className="h-80">
                    <Outlet />
                </main>

                <footer className="w-100 h-10 mt-4">
                    footer copy here
                </footer>

            </div>
        </>
    )

}

export default GeneralLayout
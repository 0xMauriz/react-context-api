import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import { BudgetModeProvider } from "../context/BudgetContext.jsx"

function GeneralLayout() {

    return (
        <>
            <BudgetModeProvider>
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
            </BudgetModeProvider>
        </>
    )

}

export default GeneralLayout
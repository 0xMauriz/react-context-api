import { NavLink } from "react-router-dom"
import { BudgetModeProvider, useBudgetMode } from "../context/BudgetContext.jsx"

function Navbar() {

    const context = useBudgetMode();
    console.log(context);

    const { budgetMode, setBudgetMode } = useBudgetMode()

    return (
        <><nav className="navbar navbar-expand-lg bg-body-secondary w-100 h-10">
            <div className="w-50 container-fluid">
                <a className="navbar-brand" href="/">Navbar</a>
                <div className="w-80" id="navbarSupportedContent">
                    <ul className="navbar-nav d-flex justify-content-around">
                        <li className="nav-item">
                            {/* Link from react-router */}
                            <NavLink to="/">Home Page</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/products">Products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/whoarewe">Who are we?</NavLink>
                        </li>
                        <li className="nav-item">
                            <label className="flex items-center cursor-pointer">
                                <input type="checkbox" checked={budgetMode} onChange={e => setBudgetMode(e.target.checked)} />
                                <span className="mx-2">Budget mode</span>
                            </label>
                        </li>
                    </ul>
                </div>
            </div>
        </nav >

        </>
    )
}

export default Navbar
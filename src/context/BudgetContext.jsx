import { createContext, useContext, useState } from "react"

const BudgetContext = createContext();

function BudgetModeProvider({ children }) {

    const [budgetMode, setBudgetMode] = useState(false);



    return (
        <BudgetContext.Provider
            value={{
                budgetMode,
                setBudgetMode,
            }}
        >
            {children}
        </BudgetContext.Provider>
    )
}

function useBudgetMode() {
    const context = useContext(BudgetContext);
    return context;
}

export { BudgetModeProvider, useBudgetMode }
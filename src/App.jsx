import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage.jsx"
import './App.css'
import WhoAreWe from "./components/WhoAreWe.jsx";
import Products from "./components/Products.jsx";
import ProductDetails from "./components/ProductDetails.jsx"
import GeneralLayout from "./components/GeneralLayout.jsx"
import { BudgetModeProvider } from "./context/BudgetContext.jsx"

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<GeneralLayout />}>
          <Route path="/products">
            <Route index element={<Products />} />
            <Route path=":id" element={<ProductDetails />} />
          </Route>
          <Route path="/whoarewe" element={<WhoAreWe />} />
        </Route>
      </Routes>
    </BrowserRouter>

  );
}

export default App
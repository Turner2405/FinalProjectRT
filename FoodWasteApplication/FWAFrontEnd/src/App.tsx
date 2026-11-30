import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import ScanProduct from "./pages/ScanProduct";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/scan" element={<ScanProduct />} /> 
            </Routes>
        </BrowserRouter>
    );
}

export default App;
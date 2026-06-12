import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import MoreInfo from "../Pages/MoreInfo";
import Checkout from "../Pages/Checkout";


export default function RoutesApp() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/more_info/:id" element={<MoreInfo/>} />
                <Route path="/checkout/:id/:amount" element={<Checkout/>} />
            </Routes>
        </BrowserRouter>
    )

}
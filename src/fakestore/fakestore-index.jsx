import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FakestoreHome } from "./fakestore-home";
import { FakestoreProducts } from "./fakestore-products";
import { FakestoreDetails } from "./fakestore-details";

export function FakestoreIndex(){
    return(
        <div>
           <BrowserRouter>
           
            <header className="bg-dark text-white p-2 text-center">
                <div className="fs-1 fw-bold bi bi-bag-fill"> Fakestore</div>
            </header>

            <section className="p-4">
                <Routes>
                    <Route  path="/" element={<FakestoreHome />} />
                    <Route path="products/:category" element={<FakestoreProducts />} />
                    <Route path="details/:id" element={<FakestoreDetails />} />
                </Routes>
            </section>
           
           </BrowserRouter>
        </div>
    )
}
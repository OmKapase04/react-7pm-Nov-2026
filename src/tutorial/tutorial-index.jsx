import { BrowserRouter, Link, Route, Router, Routes } from "react-router-dom";
import { JavaTutorial } from "./java-tutorial";
import { DotNetTutorial } from "./dotnet-tutorial";
import { TutorialHome } from "./tutorial-home";
import { EmiCalculator } from "../components/emi-calculator/emi-calculator";
import { Details } from "./details";

export function TutorialIndex(){
    return(
        <div className="contianer-fluid p-4">
            <BrowserRouter>
                <header className="p-3 border text-center border-1">
                    <h3>Video Tutorials </h3>
                    <Link to="/"> Home </Link>
                    <Link className="mx-4" to="java"> Java </Link>
                    <Link to="dotnet">.NET</Link>
                    <Link className="mx-4" to="emi">EMI Calculator</Link>
                    <Link to="details/1/watch/3400/4.2"> Details </Link>
                </header>
                <section className="mt-4 p-3">
                   <Routes>
                       <Route path="/" element={<TutorialHome />} />
                       <Route path="java" element={<JavaTutorial />} />
                       <Route path="dotnet" element={<DotNetTutorial />} />
                       <Route path="emi" element={<EmiCalculator />} />
                       <Route path="details/:id/:name/:price/:rating" element={<Details />} />
                       <Route path="*" element={<div><code><h1>Not Found</h1><p>Page you requested - Not Found</p></code></div>} />
                   </Routes>
                </section>
            </BrowserRouter>
        </div>
    )
}
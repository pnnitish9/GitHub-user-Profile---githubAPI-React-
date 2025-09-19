import { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import BodyProfile from "./components/BodyProfile";

function GithubProfile(){
    return (
        <>
            <Header/>
            <BodyProfile/>
        </>
    )
}


ReactDOM.createRoot(document.getElementById('root')).render(<GithubProfile/>)
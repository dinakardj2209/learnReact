import { CND_URL, LOGO_URL } from "../utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = ({ listOfRestaurants }) => {

    const [logChange, setLogChange] = useState("Login")

    const onlineStatus = useOnlineStatus();


   return (
     <div className="flex shadow-lg justify-between">
        <div className="logo-container">
            <img className= "w-24" src = {LOGO_URL} /> 
        </div>
        <div className="m-2 flex items-center">
            <ul className=" flex p-4 m-4">
                <li className="px-4">Active Status : { onlineStatus ? "🟢" : "🔴"} </li>
                <li className="px-4"><Link to = "/">Home</Link></li>
                <li className="px-4"><Link to = "/grocery">Grocery</Link></li>
                <li className="px-4"><Link to = "/about">Abort Us</Link></li>
                <li className="px-4"><Link to = "/contact">Contact Us</Link></li>
                <li className="px-4"><Link to = " ">Cart</Link></li>
                <button className="log-btn" onClick={()=>{
                    logChange === "Login" ? 
                    setLogChange("Logout"):
                    setLogChange("Login");
                }}>{logChange}</button>
            </ul>
        </div>
    </div>
   );
}; 

export default Header;
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { MENU_URL } from "../utils/constants";
import { useParams } from "react-router-dom";
import mockMenu from "../utils/mockMenu";


const RestaurantMenu = () =>{
    const [resInfo, setResInfo] = useState(null);

    const {resId} = useParams();
    
    useEffect(()=>{
        fetchMenu();
        // const timer = setInterval(()=>{
        //     console.log("menu render")
        // },1000)
        return ()=>{
            clearInterval()
            console.log("namaste render")
        }
    },[])


    const fetchMenu = async () => { 

        // const data = await fetch(MENU_URL + resId);
        // const json = await data.json();
        // setResInfo(json.data)

        setResInfo(mockMenu[0]);
    };


    if (resInfo === null) return <Shimmer />;

    const {name, cuisines, costForTwoMessage} = resInfo?.cards[0]?.card?.card?.info;
    const itemCards = resInfo?.cards[1]?.card?.card?.itemCards;
    
    return (
        <div className="menu">
            <h1>{name}</h1>
            <h3>{cuisines.join(",")}</h3>
            <h3>{costForTwoMessage}</h3>
            <ul>
                {itemCards.map((item) => (
                 <li key={item.card.info.id}>{item.card.info.name}</li>
                 ))}
            </ul>
        </div>
    )


};

export default RestaurantMenu;
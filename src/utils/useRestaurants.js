import { useState,useEffect } from "react";
import { RES_URL } from "./constants";
import Shimmer from "../components/Shimmer";

const useRestaurants= (resId) =>{
    
    const [listOfRestaurants, setListOfRestaurants] = useState([]);


    useEffect(()=>{
        fetchData()

        const timer = setInterval(() => {
            console.log("Body Render")
        }, 1000);
        return ()=>{
            clearInterval(timer);
        }
    },[])

    const fetchData = async () =>{
        const data = await fetch(
        RES_URL );
        const json = await data.json()
        
        setListOfRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    }

    return listOfRestaurants

}

export default useRestaurants;
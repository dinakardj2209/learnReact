import RestaurantCard from "./RestaurantCard"
// import resList from "../utils/mockData";
import Shimmer from "./Shimmer";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import useRestaurants from "../utils/useRestaurants";
import useOnlineStatus from "../utils/useOnlineStatus";


const Body = () =>{
    
    const [listOfRestaurants, setListOfRestaurants] = useState([]);

    // const {resId} = useParams();
    // const listOfRestaurants = useRestaurants(resId);
    
    const [searchText, setSearchText] = useState("");

    const [filteredRestaurants, setFilteredRestaurants] = useState([]);

    useEffect(()=>{
        fetchData();
    },[])

    const fetchData = async () => {
        const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );

        const json = await data.json();
        //optional chaining
        setListOfRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        setFilteredRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        
    }
    
    const searchRestaurant = ()=>{
        const filteredRestaurent = listOfRestaurants.filter(
                (res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()) || 
                res.info.cuisines.some((cuisine) =>
                cuisine.toLowerCase().includes(searchText.toLowerCase())
              )
            );
            setFilteredRestaurants(filteredRestaurent);
    }
    //conditional rendering -> rendering according to the conditions

    const onlineStatus = useOnlineStatus();

    if(onlineStatus === false)
        return (
            <h1>Looks like you're offline...Please check your internet connection!!!</h1>
        );

    return listOfRestaurants.length === 0 ? (
    <Shimmer />
    ) : (
        <div className="body">
            <div className="filter flex">
                <div className=" search m-4 p-4 rounded-lg">
                    <input type="text" className=" m-2 p-2 border border-solid border-black" 
                    value={searchText} 
                    placeholder="Search for restaurant and food" 
                    onChange={(e)=>{
                        setSearchText(e.target.value);
                    }}
                    onKeyDown={(e)=>{
                        if(e.key === "Enter"){
                            searchRestaurant();
                        }
                    }}/>
                    <button className=" px-4 py-2 bg-blue-200" onClick={searchRestaurant}>Search</button>
                </div>
                <div className=" m-4 p-4 flex items-center rounded-lg">
                    <button className=" py-2 bg-blue-200 " 
                    onClick={()=>{
                    const filteredList = listOfRestaurants.filter(
                        (res) => res.info.avgRating > 4
                    );
                    setListOfRestaurants(filteredList);

                    filteredRestaurants.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.info.id}
                        resData={restaurant}
                        />
                        ))
                    }}
                    >
                    Filter Top Rated</button>
                </div> 
            </div>
            <div className="flex flex-wrap">
                                {/* passing the props to the component */}
                                {/* <RestaurentCard resData={resList[0]} />              */}

              {/* not using keys (not acceptable) <<<<< index as key <<<<<<<<< unique id(best practices) */}
              {filteredRestaurants.map((restaurant) => (
                <Link key={restaurant.info.id}  to = {"/restaurants/" + restaurant.info.id} 
                >
                <RestaurantCard resData={restaurant} /></Link>
              ))}
            </div>
        </div>
    );
};

export default Body;
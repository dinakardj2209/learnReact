import resList from "../utils/mockData";
import { CND_URL } from "../utils/constants";

const RestaurantCard = (props) => {
    const {resData} = props;
    const {name,cuisines,avgRating,costForTwo,sla: { deliveryTime }} = resData?.info; //optional chaining
    return (
        <div className="w-[200px] h-[500px] m-4 p-4 hover:bg-gray-300 hover:rounded-lg">
            <img className="rounded-lg w-[200px] h-[150px]" alt= "res-logo" src = {CND_URL + resData.info.cloudinaryImageId }/>
            <h3 className="font-bold py-4 text-lg">{name}</h3>
            <h4 className="py-1">{cuisines.join(", ")}</h4>
            <h4 className="py-1">{avgRating}</h4>
            <h4 className="py-1">{costForTwo}</h4>
            <h4 className="py-1">{deliveryTime} Minutes</h4>
        </div>
    );
};

export default RestaurantCard;
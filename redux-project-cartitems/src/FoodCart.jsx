import { useState } from "react";
import { addItems, removeItems } from "./Slice1";
import { useDispatch} from "react-redux";

export default function FoodCart({value}){

    // useState
    const [inCart,setInCart] = useState(false);

    // useDispatch
    const dispatch = useDispatch();
    
    // fn to handle btn
    function HandleBtn(){
        if(inCart){
            dispatch(removeItems());
            setInCart(false);
        }
        else{
              dispatch(addItems());
            setInCart(true);
        }
    }

    return(
        <>
            <h2>{value.food}</h2>
            <h2>{value.Price}</h2>
            <button onClick={()=>{HandleBtn()}}>{inCart?"Remove":"Add"}</button>
        </>
    )
}
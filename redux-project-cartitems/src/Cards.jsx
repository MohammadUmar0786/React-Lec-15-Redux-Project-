import FoodCart from "./FoodCart";

// Dummy data
const foodItems = [
    {id:1,food:'Pizza',Price:"Rs 600"},
    {id:2,food:'Pasta',Price:"Rs 120"},
    {id:3,food:'Coke',Price:"Rs 80"},
    {id:4,food:'French Fries',Price:"Rs 200"},
    {id:5,food:'Ice-Cream',Price:"Rs 150"},
    {id:6,food:'Chicken-Briyani',Price:"Rs 320"},
    {id:7,food:'Paneer-Tikka',Price:"Rs 220"},
    {id:8,food:'Veg-Rolls',Price:"Rs 180"},
];

export default function Cards(){

    //// useState
    //const [inCart,setInCart] = useState(false);

    // fn to handle btn

//   function HandleBtn(){
//        if(inCart){
//            setInCart(false);
//        }
//        else{
//            setInCart(true);
//        }
//    }

    return(
        <div style={{display:"flex", gap:"10px", justifyContent:"center", flexWrap:"wrap"}}>
            {foodItems.map((value)=>{
                return (
                <div key={value.id} className="cards">

                    <FoodCart value={value} />  

                    {/*<h2>{value.food}</h2>
                    <h2>{value.Price}</h2>
                    <button onClick={()=>{HandleBtn()}}>{inCart?"Remove":"Add"}</button>*/}
                </div>
                )
            })}
        </div>
    )
}
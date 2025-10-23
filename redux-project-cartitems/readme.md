<!-- Project => Add to cart item or remove using redux concepts -->

=> Will create cards in same way which we have already done many times like in myntra project, github user project and etc.
=> Card creation approch will be same:-
1. Firstly will create dummy data set in an arr and obj form.
2. Then, will use .map() to create cards to takes values from that dummay array and make new array of cards.
3. Will do some UI to looks better

=> Now main things starts:-

=> Will create button in a dynamic way, like when user clicks on that add btn to add item in cart then it will become remove and if user remove it then it will become add.
=> Means, Add likha h toh Remove likh kr aajye jb btn pr click krein and vice-vera.
=> So, to implement this feature we had done following steps:-

<!-- Dynamic card feature -->

1. Make a state varible let name as "isItemAdded" which will track that btn click or not with having it's fn le name as "SetisItemAdded"

   // useState
    const [isItemAdded,setisItemAdded] = useState(false);

    => Above line means, initially no btn is clicked so we have used false value of state.

2. Now on btn we will use "onClick" event and it will takes a callback fn, let create that fn and name it as "handleBtn"
   
   // fn to handle btn

    function handlebtn(){
        if(isItemAdded){
            setisItemAdded(false);
        }
        else{
            setisItemAdded(true);
        }
    }
  
=> In above fn if "btnCliked" means "isItemAdded" then value of state should become false after add btn click, otherwise state value should be true. Just used normal if-else condition.

=> And in btn inside content we had used conditional statement => ?:true:false, like below:-

  {isItemAdded?"Remove":"Add"}

  => Means, agar add pr click hua to reove show krein btn pr and vice versa.

<!-- problem -->
  => But, problem is saare cards k btn change ho rhe h ek pr click krne pr bcoz state varible aur fn toh ek hi h jo saare cards pr ek saath lg rha h.

  => Now, ab hume isko solve kese krein ??

  => Yha toh hum sabke liye individual "inCart" state bnaye taaki pta kr skhe ki wo particular item card mein add hyha nhi h.

<!-- Solution -->  
=> Sab items k liye individual state banane k liye will follow following steps:-

1. Make a separte new component file, let name as "FoodCart.jsx"
2. Put that "HandleBtn" fn in this new fn component "FoodCart"
3. Also put that "Card" creation part in this new component as return.
4. Now just call this new component in that place jha pr Card creation wala likha hua tha "Cards.jsx" file mein.
5. Finally just do import and export.

=> Mene delete nhi kiye wo content Crads.js file se jo FoodCart waale mein paste kiya h, taaki smjh aaye ki kya content tha uss "Cards.js" mein jo humne "FoodCart.js" mein daala h,

=> Hence, now our problem is solved. Ab har ek particular item k liye kudh ka inCart state varible rhega.

<!-- Logic behind this changes -->
=> Essa isliye ho rha bcoz hum just call kr rhe h apne "FoodCart" waale ko for every particular cards items.

=> Ek ek krke value nikal rhi h "foodItems" se map ke through aur fhir wo "FoodCart" waale ko call kr rhe h aur esse yhe hoga ki wo poora "FoodCart" wala fn render hoga aur sabke liye wo state "inCart" create hoga aur saath hi mein sabke liye wo fn "HandleBtn" fn chalega alag alag jab jab btn pr click hoga individually.

=> Isme ek kaam krna rhe gya, wo "value" ko bhi apne kp pass krna padega as props "FoodCart.js" waalo ko bcoz wo value toh apne "Cards.js" waale mein use kr rhe h aur wo same value ko use krke hi "FoodCart" waale mein cards create honge, that's why access dena padega uss "value" ko as props argument.

=> Means, har value k liye call hoga ab Foodcart fn and isliye ab sabke liye individual state varible hoga.

<!-- Now "Redux" part will start -->
1. npm install react-redux
2. npm install @reduxjs/toolkit

<!-- Firstly will slice & then store -->
1. Create file let  name as "Slice1.js"
2. import {createSlice} from "@reduxjs/toolkit";
3. Now will creasteSlice like done already:-

   import {createSlice} from "@reduxjs/toolkit";

const FoodSlicer = createSlice({
    name:"Slice1",
    initialState:{count:0},
    reducers:{
        addItems: (state)=> {state.count=state.count+1},
        removeItems: (state)=> {state.count=state.count-1},
    }
})

export default FoodSlicer.reducer;
export const {addItems,removeItems} = FoodSlicer.actions;

4. Now, will create Store. Jisme apna yhe slicer rhega.
=> Will create a file, let name as "Stored.js"
=> Then, import "configureStore" whihc use to create store.
=> Then in store we have to create reducer & in this resucer we have to pass that slicer name & reducer name of slice1
=> Can import slice1 reducer with any name as yhe bydefault wala reducer h toh iska naam kuch bhi rkh skte h, let "CartReducer".
=> Ab iss "stores" ko bhi export kr denge taaki use kr skhe main compnent mein.

5. Now, will import provider in "App.js" main parent component to use it.
  
  => import {Provider} from "react-redux";

=> As we know we have to use "provider" to wrapped up all component in it taaki
wo store mein pada content access kr skhe saare components, like below:-

   <Provider store = {stores}>
        <Header/>
        <Cards/>
    </Provider>


6. Now, hume apne "count" ki value ko read krna h, means use krna h apne "Header" waale mein, toh
isko iske liye hum use krenge "useSelectore" hook ka.

=> So, firtly will import this hook:-

   => import {useSelector} from "react-redux";

=> Aur ab yhe useSelector apne ko saari states laake de dega ek global object mein, let name of this global state object as "state", jesa ki pehele bhi kiya tha jab padha tha redux.

  => const count = useSelector((state)=> state.slice1.count);

=> Upar line mein apn ne useSelector ka use krke iske global state object "state" mein se
apne count state ko nikal k "count" varible mein daal liya jo ki slice1 mein tha.

7. Now, hum iss count ki value ko dharsha skte h, means show kr skte h:-

  =>  <h2>Cart: ({count})</h2>

  => Yha count ko use toh curly braces mein kiya h as per JSX rule but ek jo bracket extra h () wo just for 
  presentation k liye h, koi logic nhi h iss extra () mein, so confuse nhi hona h yhe kha se aaya, means
  iss bracket () mein wo count ki value ko dharsha rhe h bas.

8. Ab, hum chaate h ki jese btn pr click ho "add" yha "remove" k time tb tb count ki value change ho.
=> Means, now hume unn reducer fn ko use krna h, toh chalo phele import krte h "FoodCart.js" waale mien unn reducer fn's ko:-

   =>  import { addItems, removeItems } from "./Slice1";

=> Now, hume "dispatch" ka use krna hoga taaki bta skhe "store" ko ki konse slice ke konse reducer fn ko use krna h, so will import "dispatch" too:-

   => import { useDispatch } from "react-redux";

=> Ab, use kr lenge iss dispatch ko aur ek varible mein daal denge:-

   =>  const dispatch = useDispatch();

11. Ab, hum btn click krein tb chaate h yhe reducers fn chale, toh iss if-else condtion mein hume call
rna hoga unn fn ko with dispatch, like this:-

   =>  function HandleBtn(){
        if(inCart){
            dispatch(removeItems);
            setInCart(false);
        }
        else{
              dispatch(addItems);
            setInCart(true);
        }
    }

=> Let, understand above dispatch use in if-else:-

 => To understand above code, firtly look into this btn conditional logic =>

    => <button onClick={()=>{HandleBtn()}}>{inCart?"Remove":"Add"}</button>

=> Iss like ko acche se observe kre toh yhe khe rhi h ki, agar inCart h, means phele se kuch h toh remove wala content show krein btn pr, otherwise add.
=> So, issi se upar dispatch(removeItems) humne if(inCart) k time use kiya h, means cart mein h kuch toh
removeItem wala logic chale ab and vice-versa for else condition.    
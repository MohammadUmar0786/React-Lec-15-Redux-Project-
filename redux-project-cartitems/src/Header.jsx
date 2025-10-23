import {useSelector} from "react-redux";

export default function Header(){
    
    // useSelector use to access count state value here
    const count = useSelector((state)=> state.Slice1.count);

    return(
        <div className="header">
            <h1>Swiggy Project</h1>
            <h2>Cart: ({count})</h2>
        </div>
    )
}
import { useState }  from "react";
function Navbar(){
    let [count, setCount] = useState(0);
    return(
        <div>
            <p1> Current count: {count} </p1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1) }>Decrement</button>
            <button onClick={() => setCount(0) }>Reset</button>

        </div>
    )
}
export default Navbar;
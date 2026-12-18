import { useNavigate } from "react-router-dom";
function Error(){
    const navigate=useNavigate();
    return(
        <>
        <div>
            <h1>404 page not found</h1>
            <button onClick={()=>{navigate("/home")}}>back</button>
        </div>
        </>
    )
}
export default Error;
import { useNavigate } from "react-router-dom";
function Error(){
    const navigate=useNavigate();
    return(
        <>
        <div className="error_main">
            <h1 className="error_h1">404 page not found</h1>
            <button className="error_bt" onClick={()=>{navigate("/home")}}>back</button>
        </div>
        </>
    )
}
export default Error;
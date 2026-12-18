import { useParams, useSearchParams } from "react-router-dom";
// import { pants, sarees, shirts, watches } from "../data";
import { shirts } from "./Shirts";
import { watches } from "./watch";
import { sarees } from "./saree";
import { pants } from "./data";




function Display({cart,setCart}) {
  const [searchparams] = useSearchParams();
  const val = searchparams.get('search');
  console.log(val);

  const { c } = useParams();
  console.log(c);

  let data = [];
  if (c == "shirts") {
    data = shirts
  }
  else if (c == "sarees") {
    data = sarees;
  }
  else if (c == "watches") {
    data = watches;
  } else if (c == "pants") {
    data = pants;
  }
  else {
    data = [...shirts, ...sarees, ...watches, ...pants]
  }
  if(val){
    data=data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
  }
  function cartitem(i){
   let obj = data.find((n)=> {return n.id ===(Number)(i)});
  let exist = cart.some((o)=> {return o.id === obj.id});
  if(exist){
    alert('your product already added');
  }
  else{
     alert('product added sucesfully');
    setCart([...cart,obj]);
  }
 
  
  }

  return (
    <>
      <div className="display_shirts">
        {
          data.map((x) => {
            return (
              <div key={x.id} className="display_card">
                <img src={x.image} alt="" />
                <h3>{x.name}</h3>
                <p>price:{x.price}</p>
                <p>discount:{x.discount}</p>
                <p>brand:{x.brand}</p>
                <button onClick={()=>{cartitem(x.id)}}>add to cart</button>

              </div>
            )
          })
        }
      </div>
    </>
  )
}
export default Display;
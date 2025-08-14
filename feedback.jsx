import React,{useState} from "react";
const Feedback=()=>{
    const[feedback,setFeedback]=useState(null);
    return(
        <div className="feed">
            {!feedback?(
                <form>
                <h3>how would u rate our tech support</h3>
                <button type="submit" onClick={()=>setFeedback("good")}>good</button>
                <button type="submit" onClick={()=>setFeedback("neutral")}>neutral</button>
                <button type="submit" onClick={()=>setFeedback("bad")}>bad</button></form>
            ):
            (
                <h3>thank you and rated as {feedback}</h3>
            )
            }
        </div>
    )
};
export default Feedback;
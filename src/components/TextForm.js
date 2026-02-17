import React, {useState} from 'react'

export default function TextForm(props) {
  console.log(props.mode)
  
  const [text, setText] = useState("");
    const handleUpClick = ()=> {
        console.log("CLicked" + text);
        let newText =text.toUpperCase() ;
        setText(newText)
        props.showAlert("converted to uppercase" , "success");
    };
    const handleLoClick = ()=> {
        console.log("CLicked" + text);
        let newText =text.toLowerCase() ;
        setText(newText)                     
         props.showAlert("converted to Lowercase" , "success");
    };
     const handleCapClick = ()=> {
        console.log("CLicked" + text);
        let newText ='' ;
        setText(newText)
         props.showAlert("Text cleared" , "success");
     };
     
     
     
    const handleOnChange =(event) =>{
        console.log("on change");
        setText(event.target.value)
    }
  
  return (
    <> 
    <div className="container" style={{color:props.mode==='dark'?'white':'black'}} >
<h1 className="mb-3">{props.heading}</h1>
<div className="mb-3">
<textarea className="form-control"value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? '#212529' : 'white', 
  color: props.mode === 'dark' ? 'white' : 'black' }}rows="8"/></div>
<button disabled={text.length===0}className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to Upper</button>
   <button disabled={text.length===0}className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>Convert to Lower</button>
   <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCapClick}>clear</button>


    </div>
    <div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
        <h1>Your text summary </h1>
        <p> {text.split(/\s+/).filter((element)=>{return element.length!==0}).length}words and  {text.length}characters</p>
     <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Mintutes to read</p>
     <h2>Preview</h2>
     <p>{text.length>0?text:"Enter something in the Text-Box here to preview it here"}</p>
       </div>
    </>
  )
}

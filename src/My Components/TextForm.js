import React ,{ useState }from 'react'


export default function TextForm(props) {

  const handleUpClick = () =>{
    // console.log("Uppercase was clicked" + text );
    let newtext = text.toUpperCase();
    // setText("You have clicked on handleUpClick")
    setText(newtext)
    props.showAlert(" Converted to Uppercase!" ,"success ");
  } 

  const handleLoClick = () => {
    let newtext = text.toLowerCase()
    setText(newtext)
    props.showAlert(" Converted to Lowercase!" ,"success ");

  }

  const handleClearClick = () => {
let newText = "";
setText(newText);
props.showAlert(" Text  Cleared!" ,"success ");
  }

  const handleCopyClick = () => {
    // let text = document.getElementById("my-Box");
    // text.select();
    // navigator.clipboard.writeText(text.value)
    navigator.clipboard.writeText(text)
    // document.getSelection().removeAllRanges();
    props.showAlert("  copied to clipboard!" ,"success ");
  }

  const handleExtraSpaces = () =>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
    props.showAlert(" Extra Spaces  Removed!" ,"success ");
    }

  const handleOnChange = (event) =>{
    // console.log("On Change");
    setText(event.target.value)
  }

  const [text,setText]= useState("");
  // text = "new text";           //// Wrong way to change the state
  //setText("new text");            //// Correct way to change the state
  return (
   <>
   <div className='container' style = {{ color: props.mode === 'dark'?'white':'black'}}>
      {/* Note - CHANGE THE COLOR AUTOMATIC BLACK AND WHITE REMOVE THE  COLORE CSS FROM APP.CSS */}
        <h1 className='mb-4'>{props.heading}</h1>
<div className="mb-3">
  {/* <label for="my-Box" class="form-label">Example textarea</label> */}
  <textarea className="form-control " value={text} onChange={handleOnChange} style = {{backgroundColor: props.mode === 'dark'?'black':'white', color: props.mode === 'dark'?'white':'black'}} id="my-Box" rows="8"></textarea>
  {/* Note - CHANGE THE COLOR AUTOMATIC BLACK AND WHITE REMOVE THE  COLORE CSS FROM APP.CSS */}
</div>
<button disabled = { text.length === 0 } className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>
    Convert to Uppercase
</button>
<button disabled = { text.length === 0 } className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>
    Convert to Lowercase
</button>
<button disabled = { text.length === 0 } className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>
    Clear Text
</button>
<button disabled = { text.length === 0 } className="btn btn-primary mx-2 my-2" onClick={handleCopyClick}>
    Copy Text
</button>
<button disabled = { text.length === 0 } className="btn btn-primary mx-2 my-2" onClick={handleExtraSpaces}>
    Remove Extra Spaces
</button>
    </div>

    <div className="container my-3" style = {{color: props.mode === 'dark'?'white':'black'}}>
        {/* Note - CHANGE THE COLOR AUTOMATIC BLACK AND WHITE REMOVE THE  COLORE CSS FROM APP.CSS */}
      <h1>Your text summary</h1>
      <p>{text.split(/\s+/).filter( (element) =>{return element.length !== 0}).length } words, {text.length} characters</p>
      <h3>{0.008 * text.split(" ").filter((element) => {return element.length !== 0}).length } Minutes read </h3>
      <h2>preview</h2>
      <p>{text.length>0?text:"Nothing to preview "}</p>
    </div>
    </>
  )
}

import React, {useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = () => {
        // console.log("Change to Uppercase" + {text});

        setText(text.toUpperCase())
    }
    const handleLoClick = () => {
        // console.log("Change to Uppercase" + {text});
  
        setText(text.toLowerCase())
    }

     const handleOnChange = (event) => {
        // console.log("On Change")
        setText(event.target.value)
    }
    const [text, setText] = useState("");
    
    return (
        <>
            <div className='container' style={{color: props.mode==='light'?'black':'white'}}>
                <h1>{props.heading}</h1>
                <div className="mb-3">
                    <textarea className="form-control"  value={text}  onChange={handleOnChange} style={{ backgroundColor: props.mode === 'light' ? '#ffffff' : '#212529', color: props.mode === 'light' ? 'black' : '#ffffff' }} id="myBox" rows="8"></textarea>
                </div>
                <button disabled={text.length===0} className='btn btn-primary mx-1 my-1' onClick={handleUpClick}>Convert to Uppercase</button>
                <button disabled={text.length===0} className='btn btn-primary mx-1 my-1' onClick={handleLoClick}>Convert to Lowecase</button>

            </div>
            <div className='conatiner my-3' style={{color: props.mode==='light'?'black':'white'}}>
                <h3>Your text summary</h3>
                <p>{text.split(" ").filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
                <p>{0.008 * text.split(" ").length} Minutes read</p>            
            </div>
        </>
        
    )
}

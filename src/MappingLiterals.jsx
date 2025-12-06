//Mapping lists
//Template Literals
//Button Functions

import "./App.css";

function App() {
  const hobbies = ["playing", "gaming", "sleeping"];
  const name = " Vijay ";
  const message = <h2>Hello vijay</h2>; //we can write tags also in jsx expressions

  //Button result observe in console at chrome developer tools

  const handelClick = () => {
    console.log("Button Clicked");
  };

  return (
    <>
      {/* This BACK-TICKS are used for template literals
        1. String Interpolation
        2. Multi-line Strings
        */}
      <h2>{`My name is ${name}`}</h2>
      <h1>My Hobbies</h1>
      <div>
        <ul>
          {hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>
      {/* Button Functions */}
      <button onClick={() => alert("Button Clicked")}>Click Me</button>
      <button style={{ margin: "10px" }} onClick={handelClick}>
        Click
      </button>
      
      <div>{message}</div> {/* This wrap message is from line no:10 */}
    </>
  );
}

export default App;

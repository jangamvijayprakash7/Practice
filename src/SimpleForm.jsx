import "./App.css";

function App() {
  return (
    <>
      <form>
        {/*input is used for text field*/}
        {/*style={{color:'red',fontFamily:'inherit'}} - This is the way we can assign style directly*/}

        <label
          htmlFor="username"
          style={{ color: "red", fontFamily: "inherit" }}
        >
          Username
        </label>
        <input
          type="text"
          Id="username"
          name="username"
          placeholder="Enter you name"
        />

        <label htmlFor="email"> Email</label>
        <input
          type="email"
          Id="email"
          name="email"
          placeholder="Enter your e-mail"
        />

        <label htmlFor="channel"> Channel</label>
        <input type="channel" Id="channel" name="channel" />
        <button>Submit</button>
      </form>
    </>
  );
}

export default App;

// import logo from './logo.svg';
import { useState } from "react";
import "./App.css";
import About from './My Components/About';
import Navbar from "./My Components/Navbar";
import TextForm from "./My Components/TextForm";
import Alert from "./My Components/Alert";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {
  // Set Alert ----

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null)
     }, 1500);
  };

  // ----------

  //change mode ---
  const [mode, setMode] = useState("light"); //Whether dark mode is enable or not

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#2d3436";
      showAlert("Dark mode has been enable", "success ");


      // document.title = "textUtils -  Dark Mode "         ////  change title dynamically
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enable", "success ");

      // document.title = "textUtils -  Light Mode "                ////  change title dynamically
    }
  };

  //    --------

  return (
    <>
    <Router>
      <Navbar
        title="TextTransformX"
        aboutText="About Us"
        mode={mode}
        toggleMode={toggleMode}
      />
      <Alert alert={alert} />
      <div className="container my-3">

      <Routes>
          <Route exat path="/about" element = {<About   mode={mode}/>}   >
           
          </Route>
  
          <Route exat path="/"    element= {<TextForm
          heading="Try TextTransformX - Word Counter, Character Counter,Remove extra spaces"
          mode={mode}
          showAlert={showAlert}
        />}>
       
          </Route>
        </Routes>

        {/* <TextForm
          heading="Enter the text to analyze below"
          mode={mode}
          showAlert={showAlert}
        /> */}
        {/* <About /> */}
      </div>
      </Router>
    </>
  );
}

export default App;

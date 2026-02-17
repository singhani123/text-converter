import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, {useState } from 'react';
import Alert from './Alert';
import About from './components/About';
import { HashRouter as Router,Route,Routes,} from "react-router-dom";
function App() {
  const [mode, setmode] = useState('light');
   const [alert, setAlert] = useState(null);
   const showAlert=(message , type)=>{
    setAlert({
    message: message,
    type: type
    }) ;
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const toggleClick = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = '#212529';
      showAlert("dark mode has been enabled" , "success")
    } else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
         showAlert("light mode has been enabled" , "success")
    }
  };
  const primary=()=>{
if(mode==='light'){
  setmode('blue');
   document.body.style.backgroundColor = '#87CEFA';
   showAlert("blue color has been enabled" , "success")
}
  }
  const secondary=()=>{
if(mode==='light'){
  setmode('grey');
   document.body.style.backgroundColor = '#D3D3D3';
   showAlert("blue color has been enabled" , "success")
}
  }
   const success=()=>{
if(mode==='light'){
  setmode('green');
   document.body.style.backgroundColor = '#4f9153';
   showAlert("blue color has been enabled" , "success")
}
  }
  return (
    <>
    <Router>
      <Navbar aboutText="Contact" mode={mode} toggleClick={toggleClick} primary={primary} secondary={secondary} success={success} />
      <Alert alert={alert}/>
      <div className="container" style={{ color: mode === 'dark' ? 'white' : 'black' }} >
 <Routes>
<Route path="/" element={<TextForm heading="textUtils -Code Converter ,Enter Your Text" mode={mode} showAlert={showAlert} />}/>
  <Route path="/about" element={<About/>}/>
</Routes> 
      </div>
     </Router> 
    </>
  );
}

export default App;

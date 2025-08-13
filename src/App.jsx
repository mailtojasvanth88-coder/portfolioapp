import './App.css'
import About from './components/About'
import Experience from './components/Experience'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Skills from './components/skills'
import Projects from './components/Projects'
import Footer from './components/Footer'




<link rel="stylesheet" href="App.css" />


function App(){
  return(
    <div className="app-container">
      
        <>
      <Navbar/>
       <Home/>
     <About/>
       <Skills/>
     <Experience/>
     <Projects/>
     <Footer/>

      
      </>
    </div>
  
    
  )
}




export default App
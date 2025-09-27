// src/App.jsx
import Navbar from './components/Navbar'; // Import the component
import Hero from './components/Hero'; // Import the new Hero component
import Services from './components/Services'; // Import the new Services component
import About from './components/About'; // Import the new About component
import Projects from './components/Projects'; // Import the new Projects component
import Contact from './components/Contact'; // Import Contact
import Footer from './components/Footer';   // Import Footer

function App() {
  return (
    <div>
      <Navbar /> {/* Use the component here */}
      <Hero /> {/* Use the Hero component here */}
      <Services /> {/* Use the Services component here */}
      <About /> {/* Use the About component here */}
      <Projects /> {/* Use the Projects component here */}
      <Contact /> {/* Use the Contact component here */}
      <Footer /> {/* Use the Footer component here */}
      {/* Your other page content will go here */}
    </div>
  );
}
export default App;
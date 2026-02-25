import React from 'react';
import Nav from './Components/Navbar/Nav';
import Hero from './Components/Hero/Hero';
import About from './Components/About/About';
import Service from './Components/Services/Service';
import Works from './Components/MyWorks/Works';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';

const App = () => {
  return (
    <div>
      <Nav/>
      <Hero/>
      <About/>
      <Service/>
      <Works/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;
import React from 'react';
import './App.css';
import Header from './components/Header';
import Slideshow from './components/Slideshow';
import CareerForm from './components/CareerForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Slideshow />
      <CareerForm />
      <Footer />
    </div>
  );
}

export default App;

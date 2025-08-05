import Navbar from "./components/navbar/Navbar";
import "./App.css";
import Header from "./components/header/Header";
import HeroSection from "./components/hero/HeroSection";
import Button from "./components/button/Button";

function App() {
  return (
    <>
      <Navbar />
      <main className="main-container">
        <Header />
        <HeroSection />
      </main>
    </>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import InteractiveBackground from "./components/InteractiveBackground";

function App() {
  return (
    <>
      <Navbar />
      <InteractiveBackground />
      <Home />
      <Projects />
    </>
  );
}

export default App;
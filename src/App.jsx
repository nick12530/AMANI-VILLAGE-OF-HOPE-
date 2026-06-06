import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <PageTransition />
      </main>

      <Footer />
    </div>
  );
}

export default App;

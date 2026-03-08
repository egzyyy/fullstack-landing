import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import IHadir from './pages/IHadir';
import AssessHub from './pages/AssessHub';
import Nutrition from './pages/Nutrition';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<IHadir />} />
            <Route path="/ihadir" element={<IHadir />} />
            <Route path="/assesshub" element={<AssessHub />} />
            <Route path="/nutrition" element={<Nutrition />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

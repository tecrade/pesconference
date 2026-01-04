import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import Home from './components/Home/Home';
import About from './components/About/About';
import Authors from './components/Authors/Authors';
import Registration from './components/Registration/Registration';
import Program from './components/Program/Program';
import Travel from './components/Travel/Travel';
import Students from './components/Students/Students';
import Sponsorship from './components/Sponsorship/Sponsorship';
import Contact from './components/Contact/Contact';
import './global.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">

        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about/*" element={<About />} />
            <Route path="/authors/*" element={<Authors />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/program/*" element={<Program />} />
            <Route path="/travel/*" element={<Travel />} />
            <Route path="/students" element={<Students />} />
            <Route path="/sponsorship" element={<Sponsorship />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

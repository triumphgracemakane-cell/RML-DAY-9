import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';



function App() {
  return (
    <BrowserRouter>
      <nav style={{ 
        padding: '1rem', 
        backgroundColor: '#f4f4f4', 
        display: 'flex', 
        gap: '15px',
        borderBottom: '1px solid #ccc' 
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'blue' }}>Home</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: 'blue' }}>About</Link>
        <Link to="/contact" style={{ textDecoration: 'none', color: 'blue' }}>Contact</Link>
      </nav>

      {/* This new div will center everything inside your Routes */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',      // Centers horizontally
        justifyContent: 'center', // Centers vertically
        minHeight: '80vh',        // Takes up most of the screen height
        textAlign: 'center'       // Ensures text itself is centered
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
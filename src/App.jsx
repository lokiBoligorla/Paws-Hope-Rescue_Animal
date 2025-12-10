import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import ScrollToTop from './components/ScrollToTop';
// Pages
import Home from './pages/Home';
import About from './pages/About';
import Adopt from './pages/Adopt';
import Donate from './pages/Donate';
import Stories from './pages/Stories';
import Report from './pages/Report';
import Contact from './pages/Contact';
import Volunteer from './pages/Volunteer';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="adopt" element={<Adopt />} />
          <Route path="donate" element={<Donate />} />
          <Route path="stories" element={<Stories />} />
          <Route path="report" element={<Report />} />
          <Route path="contact" element={<Contact />} />
          <Route path="volunteer" element={<Volunteer />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

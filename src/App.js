import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BuilderPage from './ingredientlist';
import OrderSummaryPage from './ordersummary';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BuilderPage />} />
        <Route path="/summary" element={<OrderSummaryPage />} />
      </Routes>
    </Router>
  );
}

export default App;


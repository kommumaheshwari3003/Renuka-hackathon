import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SkillSelection from './pages/SkillSelection';
import CareerGoalSelection from './pages/CareerGoalSelection';
import SkillAssessment from './pages/SkillAssessment';

const App = () => {
  return (
    <Router>
      <div className="bg-slate-950 min-h-screen text-white font-sans selection:bg-cyan-500/30">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding/skills" element={<SkillSelection />} />
          <Route path="/onboarding/goals" element={<CareerGoalSelection />} />
          <Route path="/onboarding/assessment" element={<SkillAssessment />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

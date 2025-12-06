import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { UniversityDatabase } from './components/UniversityDatabase';
import { ChatBot } from './components/ChatBot';
import { ENTCalculator } from './components/ENTCalculator';
import { UniversityComparison } from './components/UniversityComparison';
import { CampusTour } from './components/CampusTour';
import { ExchangeCalculator } from './components/ExchangeCalculator';
import { StudentEvents } from './components/StudentEvents';
import { JobBoard } from './components/JobBoard';
import { GradeJournal } from './components/GradeJournal';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/universities" element={<UniversityDatabase />} />
          <Route path="/chatbot" element={<ChatBot />} />
          <Route path="/ent-calculator" element={<ENTCalculator />} />
          <Route path="/compare" element={<UniversityComparison />} />
          <Route path="/campus-tour" element={<CampusTour />} />
          <Route path="/exchange" element={<ExchangeCalculator />} />
          <Route path="/events" element={<StudentEvents />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/grades" element={<GradeJournal />} />
        </Routes>
      </div>
    </Router>
  );
}

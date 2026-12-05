import './App.css';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Categories from './components/Categories';
import ComplaintForm from './components/ComplaintForm';
import TrackTicket from './components/TrackTicket';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <Categories />
        <ComplaintForm />
        <TrackTicket />
        <StudentDashboard />
        <AdminDashboard />
        <Login />
        <Signup />
      </main>

      <Footer />
    </>
  );
}

export default App;
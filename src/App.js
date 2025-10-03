import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import UserManagement from './components/UserManagement';
import { UserProvider } from './context/UserContext';
import UserDetails from './components/UserDetails';

function App() {
  return (
    <Router>
      <div className="App">
        <header className='app-header'>
          <h1>User Management App</h1>
        </header>

        <main>
          <UserProvider>
            <Routes>
              <Route path="/" element={<UserManagement />} />
              <Route path="/user/:id" element={<UserDetails />} />
            </Routes>

          </UserProvider>

        </main>
      </div>
    </Router>
  );
}

export default App;

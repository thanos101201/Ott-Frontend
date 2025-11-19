import logo from './logo.svg';
import './App.css';
import VideoPlayer from './Components/VideoPlayer';
import NavBarComponent from './Components/NavBarComponent';
import UserProfile from './Components/UserProfile';
import Playlist from './Components/Playlist';
import VideoGrid from './Components/VideoGrid';
import { Route, Routes } from 'react-router-dom';
import SignUp from './Components/SignUp';
import Login from './Components/Login';
import AuthProvider from './provider/AuthProvider';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
            <Route exact path='/' element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
            <Route path='/video' element={<ProtectedRoute><VideoPlayer /></ProtectedRoute>} />
            <Route path='/playlist' element={<ProtectedRoute><Playlist /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </div>
  );
}

export default App;

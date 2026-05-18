import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Explore from './pages/Explore';
import PostDetail from './pages/PostDetail';
import UserListPage from './pages/UserListPage';
import CreatePostModal from './components/CreatePostModal';

function ModalLayer() {
  const { isCreateOpen } = useApp();
  return isCreateOpen ? <CreatePostModal /> : null;
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/"                            element={<Navigate to="/login" replace />} />
            <Route path="/login"                       element={<Login />} />
            <Route path="/signup"                      element={<Signup />} />
            <Route path="/forgot-password"             element={<ForgotPassword />} />
            <Route path="/home"                        element={<Home />} />
            <Route path="/explore"                     element={<Explore />} />
            <Route path="/post/:postId"                element={<PostDetail />} />
            <Route path="/profile"                     element={<Profile />} />
            <Route path="/profile/:username"           element={<Profile />} />
            <Route path="/profile/:username/followers" element={<UserListPage type="followers" />} />
            <Route path="/profile/:username/following" element={<UserListPage type="following" />} />
            <Route path="*"                            element={<Navigate to="/login" replace />} />
          </Routes>
          <ModalLayer />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

import React from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { Toaster } from 'sonner';
import Home from '@/pages/Home.jsx';
import Login from '@/pages/Login.jsx';
import LocalDetail from '@/pages/LocalDetail.jsx';
import DishDetail from '@/pages/DishDetail.jsx';
import CreateForm from '@/pages/CreateForm.jsx';
import UserProfile from '@/pages/UserProfile.jsx';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/local/:id" element={<LocalDetail />} />
            <Route path="/plato/:id" element={<DishDetail />} />
            <Route path="/crear" element={<CreateForm />} />
            <Route path="/usuario/:id" element={<UserProfile />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" richColors />
      </div>
    </AuthProvider>
  );
}

export default App;
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { AddProperty } from './pages/AddProperty';
import { PropertyDetail } from './pages/PropertyDetail';
import { Contacts } from './pages/Contacts';
import { AddContact } from './pages/AddContact';
import { ContactDetail } from './pages/ContactDetail';
import { Documents } from './pages/Documents';
import { UploadDocument } from './pages/UploadDocument';
import { DocumentDetail } from './pages/DocumentDetail';
import { EditDocument } from './pages/EditDocument';
import { More } from './pages/More';
import { RenProfile } from './pages/RenProfile';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/properties" element={<ProtectedRoute><Properties /></ProtectedRoute>} />
          <Route path="/properties/add" element={<ProtectedRoute><AddProperty /></ProtectedRoute>} />
          <Route path="/properties/:id" element={<ProtectedRoute><PropertyDetail /></ProtectedRoute>} />
          <Route path="/properties/:id/edit" element={<ProtectedRoute><AddProperty /></ProtectedRoute>} />
          
          <Route path="/contacts" element={<ProtectedRoute><Contacts /></ProtectedRoute>} />
          <Route path="/contacts/add" element={<ProtectedRoute><AddContact /></ProtectedRoute>} />
          <Route path="/contacts/:id" element={<ProtectedRoute><ContactDetail /></ProtectedRoute>} />
          <Route path="/contacts/:id/edit" element={<ProtectedRoute><AddContact /></ProtectedRoute>} />
          
          <Route path="/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
          <Route path="/documents/upload" element={<ProtectedRoute><UploadDocument /></ProtectedRoute>} />
          <Route path="/documents/:id" element={<ProtectedRoute><DocumentDetail /></ProtectedRoute>} />
          <Route path="/documents/:id/edit" element={<ProtectedRoute><EditDocument /></ProtectedRoute>} />
          
          <Route path="/more" element={<ProtectedRoute><More /></ProtectedRoute>} />
          <Route path="/ren-profile" element={<ProtectedRoute><RenProfile /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout.jsx';
import Landing from './landing.jsx';
import Chat from './Chat.jsx';

function PageWrapper({ children, name }) {
  return <Layout currentPageName={name}>{children}</Layout>;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageWrapper name="Landing">
            <Landing />
          </PageWrapper>
        }
      />
      {/* Placeholder routes to avoid 404 in nav */}
      <Route path="/chat" element={<PageWrapper name="Chat"><Chat /></PageWrapper>} />
      <Route path="/generate" element={<PageWrapper name="Generate"><div /></PageWrapper>} />
      <Route path="/subscription" element={<PageWrapper name="Subscription"><div /></PageWrapper>} />
      <Route path="/admindashboard" element={<PageWrapper name="AdminDashboard"><div /></PageWrapper>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}


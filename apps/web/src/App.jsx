
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Sidebar from '@/components/Sidebar.jsx';
import DashboardPage from '@/pages/DashboardPage.jsx';
import SummariesPage from '@/pages/SummariesPage.jsx';
import SummaryDetailPage from '@/pages/SummaryDetailPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Sidebar>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/summaries" element={<SummariesPage />} />
          <Route path="/summaries/:id" element={<SummaryDetailPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-muted-foreground mb-6">Página não encontrada</p>
                <a href="/" className="text-primary hover:underline">Voltar para o início</a>
              </div>
            </div>
          } />
        </Routes>
      </Sidebar>
    </Router>
  );
}

export default App;

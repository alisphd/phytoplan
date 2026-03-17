/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { NewExperiment } from './pages/NewExperiment';
import { ExperimentDetail } from './pages/ExperimentDetail';
import { Templates } from './pages/Templates';
import { SavedPlans } from './pages/SavedPlans';
import { Settings } from './pages/Settings';
import { useThemeStore } from './store/useThemeStore';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore();
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={routerBasename}>
        <Routes>
          <Route path="/welcome" element={<LandingPage />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="new" element={<NewExperiment />} />
            <Route path="experiments/:id" element={<ExperimentDetail />} />
            <Route path="templates" element={<Templates />} />
            <Route path="saved" element={<SavedPlans />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
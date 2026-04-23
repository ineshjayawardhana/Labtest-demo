import React, { useContext, Suspense, lazy } from 'react'
import { PreferencesContext } from './context/PreferencesContext'
import Header from './components/Header'
import ItemList from './components/ItemList'
import './App.css'

const Settings = lazy(() => import('./components/Settings'));

function App() {
  const { theme } = useContext(PreferencesContext);

  // Apply data-theme to <html> so CSS variables can react
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <div className="page">
        <h1 className="page-title">User Preferences</h1>
        <Header />
        <Suspense fallback={<div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14 }}>Loading settings…</div>}>
          <Settings />
        </Suspense>
        <ItemList />
      </div>
    </div>
  );
}

export default App;
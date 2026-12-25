import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard, BookOpen, Timer, Zap, Image as ImageIcon,
  BarChart3, Settings, Search, Sun, Moon, LogOut, Menu, X, Plus, Download
} from 'lucide-react';
import { api, setStoredToken } from './api.js';
import AuthScreen from './components/AuthScreen.jsx';
import CaseEditorModal from './components/CaseEditorModal.jsx';
import RubricManagerModal from './components/RubricManagerModal.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import StationsPage from './pages/StationsPage.jsx';
import StationDetailPage from './pages/StationDetailPage.jsx';
import ExamModePage from './pages/ExamModePage.jsx';
import RapidRevisionPage from './pages/RapidRevisionPage.jsx';
import ImageGalleryPage from './pages/ImageGalleryPage.jsx';
import PerformancePage from './pages/PerformancePage.jsx';
import ManagePage from './pages/ManagePage.jsx';

export default function App() {
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('toacs_theme') || 'light'; } catch { return 'light'; }
  });

  const [page, setPage] = useState('dashboard'); // dashboard | stations | station-detail | exam | rapid | images | performance | manage
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboard, setDashboard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [stations, setStations] = useState([]);
  const [rubrics, setRubrics] = useState([]);
  const [activeStation, setActiveStation] = useState(null);
  const [activeAttempts, setActiveAttempts] = useState([]);
  const [smartExamIds, setSmartExamIds] = useState(null);

  const [filters, setFilters] = useState({
    category: 'all', search: '', imageOnly: false, favourite: false, weak: false, difficulty: 'all', provenance: 'all'
  });

  const [editorState, setEditorState] = useState(null); // null | { station: null | obj }
  const [showRubrics, setShowRubrics] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [installPrompt, setInstallPrompt] = useState(null);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  }, []);

  // Theme application
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('toacs_theme', theme); } catch {}
  }, [theme]);

  // PWA beforeinstallprompt capture
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Initial auth check
  useEffect(() => {
    api('/api/auth/me')
      .then((d) => {
        setUser(d.user);
        if (d.user?.theme) setTheme(d.user.theme);
      })
      .catch(() => setUser(null))
      .finally(() => setAuthChecked(true));
  }, []);

  const reloadAll = useCallback(async () => {
    if (!user) return;
    try {
      const [dashData, catData, stData, rubData] = await Promise.all([
        api('/api/dashboard'),
        api('/api/categories'),
        api('/api/stations'),
        api('/api/rubrics')
      ]);
      setDashboard(dashData);
      setCategories(catData.categories || []);
      setStations(stData.stations || []);
      setRubrics(rubData.rubrics || []);
    } catch (err) {
      if (err.status === 401) setUser(null);
      else addToast(err.message, 'error');
    }
  }, [user, addToast]);

  useEffect(() => {
    if (user) reloadAll();
  }, [user, reloadAll]);

  const openStation = async (stationId) => {
    try {
      const data = await api(`/api/stations/${stationId}`);
      setActiveStation(data.station);
      setActiveAttempts(data.attempts || []);
      setPage('station-detail');
      setSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const navigate = (targetPage, filterPatch = null) => {
    if (filterPatch) {
      setFilters({
        category: 'all', search: '', imageOnly: false, favourite: false, weak: false, difficulty: 'all', provenance: 'all',
        ...filterPatch
      });
    }
    if (targetPage !== 'exam') setSmartExamIds(null);
    setPage(targetPage);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = async () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (user) api('/api/auth/me', { method: 'PATCH', body: { theme: next } }).catch(() => {});
  };

  const handleLogout = async () => {
    try { await api('/api/auth/logout', { method: 'POST' }); } catch {}
    setStoredToken('');
    setUser(null);
    setDashboard(null);
    setStations([]);
    setPage('dashboard');
  };

  const handleToggleFav = async (st) => {
    const next = !st.user_state?.is_favourite;
    try {
      await api(`/api/stations/${st.id}/state`, { method: 'PUT', body: { is_favourite: next } });
      addToast(next ? 'Added to Favourites' : 'Removed from Favourites', 'success');
      reloadAll();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDeleteStation = async (st) => {
    if (!confirm(`Delete "${st.title}" permanently?`)) return;
    try {
      await api(`/api/stations/${st.id}`, { method: 'DELETE' });
      addToast('Station deleted');
      await reloadAll();
      navigate('stations');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleStartSmartExam = () => {
    const ids = (dashboard?.smartQueue || []).slice(0, 4).map((x) => x.stationId);
    if (ids.length === 0) return addToast('No stations in revision queue.');
    setSmartExamIds(ids);
    setPage('exam');
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  if (!authChecked) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--text-muted)' }}>
        Initializing Plastic Surgery TOACS…
      </div>
    );
  }

  if (!user) {
    return <AuthScreen onAuthenticated={(u) => { setUser(u); if (u.theme) setTheme(u.theme); }} />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'stations', label: 'TOACS Stations', icon: BookOpen, badge: stations.length },
    { id: 'exam', label: 'Timed Exam Mode', icon: Timer },
    { id: 'rapid', label: 'Rapid Revision', icon: Zap, badge: dashboard?.summary?.rapidDue || 0 },
    { id: 'images', label: 'Image-Based TOACS', icon: ImageIcon, badge: dashboard?.summary?.imageCases || 0 },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
    { id: 'manage', label: 'Manage & Backup', icon: Settings }
  ];

  const initials = (user.name || 'T').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="app-shell">
      <div className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark"><img src="/icons/icon-192.png" alt="Logo" /></div>
          <div style={{ minWidth: 0 }}>
            <div className="brand-title">Plastic TOACS</div>
            <div className="brand-sub">FCPS Prep Suite</div>
          </div>
          <button className="btn btn-icon btn-ghost mobile-only" style={{ marginLeft: 'auto' }} onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Preparation</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = page === item.id || (page === 'station-detail' && item.id === 'stations');
            return (
              <button key={item.id} className={`nav-item ${active ? 'active' : ''}`} onClick={() => navigate(item.id)}>
                <Icon size={17} />
                <span>{item.label}</span>
                {item.badge !== undefined && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}

          <div className="nav-section-label">Subspecialties</div>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`nav-item ${page === 'stations' && filters.category === c.id ? 'active' : ''}`}
              style={{ padding: '7px 12px', fontSize: 12.75 }}
              onClick={() => navigate('stations', { category: c.id })}
            >
              <span className="mono muted" style={{ width: 16, fontSize: 11.5 }}>{c.code}.</span>
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</span>
              <span className="nav-badge">{c.station_count}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          {installPrompt && (
            <button className="btn btn-sm btn-primary" style={{ width: '100%' }} onClick={handleInstallPwa}>
              <Download size={14} /> Install Android / Desktop App
            </button>
          )}
          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="fw-600 text-sm" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div className="text-xs muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.exam_session || user.email}</div>
            </div>
            <button className="btn btn-icon btn-ghost" style={{ width: 30, minHeight: 30 }} title="Sign out" onClick={handleLogout}>
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        <header className="topbar">
          <button className="btn btn-icon btn-ghost mobile-only" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>

          <div className="topbar-search">
            <Search size={16} className="search-icon" />
            <input
              type="search"
              placeholder="Search diagnosis, procedure, region, or topic…"
              value={filters.search}
              onChange={(e) => {
                const val = e.target.value;
                setFilters((f) => ({ ...f, search: val }));
                if (page !== 'stations' && val.trim()) setPage('stations');
              }}
            />
          </div>

          <div className="topbar-actions">
            <button className="btn btn-sm btn-secondary desktop-only" onClick={() => setEditorState({ station: null })}>
              <Plus size={14} /> New Case
            </button>
            <button className="btn btn-icon btn-secondary" onClick={toggleTheme} title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </header>

        <main className="page-content">
          {page === 'dashboard' && (
            <DashboardPage
              dashboard={dashboard}
              user={user}
              onNavigate={navigate}
              onOpenStation={openStation}
              onStartSmartExam={handleStartSmartExam}
            />
          )}

          {page === 'stations' && (
            <StationsPage
              stations={stations}
              categories={categories}
              filters={filters}
              setFilters={setFilters}
              onOpenStation={openStation}
              onToggleFav={handleToggleFav}
              onCreateCase={() => setEditorState({ station: null })}
            />
          )}

          {page === 'station-detail' && (
            <StationDetailPage
              station={activeStation}
              attempts={activeAttempts}
              rubrics={rubrics}
              onBack={() => navigate('stations')}
              onReload={() => { reloadAll(); if (activeStation) openStation(activeStation.id); }}
              onEdit={(st) => setEditorState({ station: st })}
              onDelete={handleDeleteStation}
              onToast={addToast}
            />
          )}

          {page === 'exam' && (
            <ExamModePage
              stations={stations}
              categories={categories}
              rubrics={rubrics}
              initialStationIds={smartExamIds}
              onToast={addToast}
              onExamFinished={reloadAll}
            />
          )}

          {page === 'rapid' && (
            <RapidRevisionPage
              categories={categories}
              onOpenStation={openStation}
              onToast={addToast}
            />
          )}

          {page === 'images' && (
            <ImageGalleryPage
              stations={stations}
              onOpenStation={openStation}
            />
          )}

          {page === 'performance' && (
            <PerformancePage
              dashboard={dashboard}
              stations={stations}
              onOpenStation={openStation}
            />
          )}

          {page === 'manage' && (
            <ManagePage
              user={user}
              categories={categories}
              rubrics={rubrics}
              onCreateCase={() => setEditorState({ station: null })}
              onOpenRubrics={() => setShowRubrics(true)}
              onReloadAll={reloadAll}
              onUserUpdated={setUser}
              onToast={addToast}
            />
          )}
        </main>
      </div>

      {/* Android Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Primary navigation">
        {[
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'stations', label: 'Cases', icon: BookOpen },
          { id: 'exam', label: 'Exam', icon: Timer },
          { id: 'rapid', label: 'Rapid', icon: Zap },
          { id: 'manage', label: 'More', icon: Settings }
        ].map((item) => {
          const Icon = item.icon;
          const active = page === item.id || (page === 'station-detail' && item.id === 'stations');
          return (
            <button key={item.id} className={active ? 'active' : ''} onClick={() => navigate(item.id)}>
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Global Modals */}
      {editorState && (
        <CaseEditorModal
          station={editorState.station}
          categories={categories}
          onClose={() => setEditorState(null)}
          onSaved={async (saved) => {
            setEditorState(null);
            addToast(editorState.station ? 'Station updated successfully' : 'New station added to bank', 'success');
            await reloadAll();
            openStation(saved.id);
          }}
        />
      )}

      {showRubrics && (
        <RubricManagerModal
          rubrics={rubrics}
          onClose={() => setShowRubrics(false)}
          onUpdated={async () => {
            await reloadAll();
            addToast('Marking rubrics saved', 'success');
          }}
        />
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
        ))}
      </div>
    </div>
  );
}

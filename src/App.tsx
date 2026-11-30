import React, { useState } from 'react';
import {
  BarChart3,
  Globe,
  LayoutDashboard,
  LogIn,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  Moon,
  Rocket,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { useFirebase } from './context/FirebaseContext';
import { useI18n } from './context/I18nContext';
import { useControlData } from './hooks/useControlData';
import { OverviewView, type NavSection } from './components/OverviewView';
import { FeatureFlagsView } from './components/FeatureFlagsView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { ReleasesView } from './components/ReleasesView';
import { CommunityHubView } from './components/CommunityHubView';
import { MetricsView } from './components/MetricsView';
import { AndroidSyncView } from './components/AndroidSyncView';

export function App() {
  const { user, isAdmin, authReady, authBusy, authError, signInWithGoogle, signOutUser, clearAuthError } =
    useFirebase();
  const { lang, toggleLang, theme, toggleTheme, t } = useI18n();
  const data = useControlData();

  const [section, setSection] = useState<NavSection>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems: Array<{
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'overview', label: t('navOverview'), icon: LayoutDashboard },
    { id: 'flags', label: t('navFlags'), icon: Sliders },
    { id: 'announcements', label: t('navAnnouncements'), icon: Megaphone },
    { id: 'releases', label: t('navReleases'), icon: Rocket },
    { id: 'community', label: t('navCommunity'), icon: MessageSquare },
    { id: 'metrics', label: t('navMetrics'), icon: BarChart3 },
    { id: 'android', label: t('navAndroid'), icon: Smartphone },
  ];

  const activeNav = navItems.find((n) => n.id === section) ?? navItems[0];

  const selectSection = (next: NavSection) => {
    setSection(next);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 ease-out ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-display font-extrabold text-sm tracking-tight shrink-0">
              NG
            </div>
            <span className="font-display font-bold text-[15px] tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap truncate">
              {t('brand')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 lg:hidden cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSection(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-blue-600/10 text-blue-700 dark:text-blue-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Moon className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{theme === 'dark' ? t('lightMode') : t('darkMode')}</span>
            </button>
          </div>

          {user && (
            <div className="px-2.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {user.displayName || user.email}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  {isAdmin && <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                  <span className="truncate">
                    {isAdmin ? t('adminAccess') : t('viewerAccess')}
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signOutUser()}
                className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-800 rounded-md transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t('signOut')}
              </button>
            </div>
          )}
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="p-2 -ml-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg lg:hidden cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
                {t('brand')}
              </span>
              <span className="text-slate-400 hidden sm:inline" aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                {activeNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!authReady ? (
              <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
            ) : !user ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                {t('signInGoogle')}
              </button>
            ) : (
              <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                <span className="hidden md:inline font-mono">{user.email}</span>
                {isAdmin && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {t('adminAccess')}
                  </span>
                )}
              </div>
            )}
          </div>
        </header>

        {(authError || data.firestoreError) && (
          <div className="px-4 sm:px-8 pt-4">
            <div className="max-w-6xl mx-auto p-3.5 text-xs text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 rounded-lg flex items-center justify-between gap-3">
              <span className="font-mono break-all">{authError || data.firestoreError}</span>
              {authError && (
                <button
                  type="button"
                  onClick={clearAuthError}
                  className="text-rose-700 dark:text-rose-300 font-semibold whitespace-nowrap cursor-pointer"
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            {section === 'overview' && <OverviewView data={data} onNavigate={setSection} />}
            {section === 'flags' && <FeatureFlagsView flags={data.flags} loading={data.loading} />}
            {section === 'announcements' && (
              <AnnouncementsView announcements={data.announcements} loading={data.loading} />
            )}
            {section === 'releases' && (
              <ReleasesView config={data.remoteConfig} loading={data.loading} />
            )}
            {section === 'community' && (
              <CommunityHubView items={data.feedbackItems} loading={data.loading} />
            )}
            {section === 'metrics' && (
              <MetricsView metrics={data.metrics} loading={data.loading} />
            )}
            {section === 'android' && <AndroidSyncView data={data} />}
          </div>
        </main>

        <footer className="px-4 sm:px-8 py-5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} NayaGram Labs · NayaGram Control Center</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/NayaGramPlatform/NayaGram-Control"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                GitHub Repository
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://nayagramplatform.github.io/ALAPGRAM/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                OTP Security Portal
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

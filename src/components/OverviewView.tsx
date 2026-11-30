import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Database,
  Megaphone,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Sliders,
  Terminal,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { useFirebase } from '../context/FirebaseContext';
import { seedInitialNayaGramSetup } from '../services/controlService';
import { formatTimestampBST } from '../types/control';
import type { ControlDataState } from '../hooks/useControlData';

export type NavSection =
  | 'overview'
  | 'flags'
  | 'announcements'
  | 'releases'
  | 'community'
  | 'metrics'
  | 'android';

interface Props {
  data: ControlDataState;
  onNavigate: (section: NavSection) => void;
}

export function OverviewView({ data, onNavigate }: Props) {
  const { t, lang } = useI18n();
  const { isAdmin, signInWithGoogle, user } = useFirebase();
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const activeFlagsCount = data.flags.filter((f) => f.enabled).length;
  const liveNoticesCount = data.announcements.filter((a) => a.active).length;
  const openFeedbackCount = data.feedbackItems.filter(
    (f) => f.status === 'open' || f.status === 'planned' || f.status === 'in_progress'
  ).length;
  const needsInit = !data.loading && !data.remoteConfig && data.flags.length === 0;

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      await seedInitialNayaGramSetup();
      setSeedMessage(t('seededOk'));
    } catch (err) {
      setSeedMessage(err instanceof Error ? err.message : String(err));
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {t('overviewTitle')}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('overviewSubtitle')}
          </p>
        </div>

        {isAdmin && needsInit && (
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeed}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Database className="w-4 h-4" />
            {seeding ? t('seeding') : t('seedDefaults')}
          </button>
        )}
      </div>

      {seedMessage && (
        <div className="flex items-center gap-2.5 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-lg">
          <Check className="w-4 h-4 shrink-0" />
          <span>{seedMessage}</span>
        </div>
      )}

      {!user && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t('guestMode')}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t('adminSignInPrompt')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('signInGoogle')}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t('kpiActiveFlags')}</span>
            <Sliders className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          {data.loading ? (
            <div className="h-8 w-20 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {activeFlagsCount}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                / {data.flags.length}
              </span>
            </div>
          )}
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn' ? 'রিমোট মডিউল চালু আছে' : 'Modules enabled remotely'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t('kpiLiveNotices')}</span>
            <Megaphone className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          </div>
          {data.loading ? (
            <div className="h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {liveNoticesCount}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                / {data.announcements.length}
              </span>
            </div>
          )}
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn' ? 'NayaGram Hub-এ প্রদর্শিত' : 'Visible in NayaGram Hub'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t('kpiTargetVersion')}</span>
            <Rocket className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          {data.loading ? (
            <div className="h-8 w-28 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          ) : (
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 truncate">
              {data.remoteConfig ? `v${data.remoteConfig.latestVersionName}` : '—'}
            </div>
          )}
          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {data.remoteConfig
              ? `Build ${data.remoteConfig.latestVersionCode} · ${data.remoteConfig.updateMode}`
              : lang === 'bn'
                ? 'কনফিগ সেট করা হয়নি'
                : 'Not configured yet'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t('kpiOpenFeedback')}</span>
            <MessageSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          {data.loading ? (
            <div className="h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {openFeedbackCount}
              </span>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                / {data.feedbackItems.length}
              </span>
            </div>
          )}
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn' ? 'কমিউনিটি প্রস্তাব ও বাগ রিপোর্ট' : 'Requests & bug reports'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('flagsTitle')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {data.remoteConfig?.updatedAt
                  ? `${lang === 'bn' ? 'সর্বশেষ আপডেট:' : 'Last synced:'} ${formatTimestampBST(data.remoteConfig.updatedAt)}`
                  : lang === 'bn'
                    ? 'লাইভ Firestore সিঙ্ক সক্রিয়'
                    : 'Live Firestore sync active'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('flags')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('openFlags')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {data.flags.length === 0 ? (
            <div className="p-8 text-center space-y-3 flex-1 flex flex-col items-center justify-center">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {t('noFlagsTitle')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                {t('noFlagsDesc')}
              </p>
              {isAdmin && (
                <button
                  type="button"
                  disabled={seeding}
                  onClick={handleSeed}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5" />
                  {seeding ? t('seeding') : t('seedDefaults')}
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 px-5 font-medium">{lang === 'bn' ? 'মডিউল' : 'Module'}</th>
                    <th className="py-2.5 px-4 font-medium">{lang === 'bn' ? 'অবস্থা' : 'State'}</th>
                    <th className="py-2.5 px-4 font-medium text-right">{t('rollout')}</th>
                    <th className="py-2.5 px-5 font-medium text-right">{t('minBuild')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
                  {data.flags.slice(0, 6).map((flag) => (
                    <tr
                      key={flag.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-5">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {lang === 'bn' ? flag.nameBn : flag.nameEn}
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {flag.flagKey}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold whitespace-nowrap">
                        <span
                          className={
                            flag.enabled
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }
                        >
                          {flag.enabled ? t('enabled') : t('paused')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-700 dark:text-slate-300">
                        {flag.rolloutPercent}%
                      </td>
                      <td className="py-3 px-5 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        {flag.minVersionCode}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('privacyBannerTitle')}
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('privacyBannerBody')}
            </p>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{lang === 'bn' ? 'চ্যাট ডেটা: শূন্য' : 'Chat Data: None'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'bn' ? 'ফোন নম্বর: শূন্য' : 'Phone Numbers: None'}</span>
              <span aria-hidden="true">·</span>
              <span>Google Play Compliant</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 flex-1">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('quickActions')}
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              <button
                type="button"
                onClick={() => onNavigate('releases')}
                className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Rocket className="w-4 h-4 text-slate-400" />
                  {t('openRelease')}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('announcements')}
                className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Megaphone className="w-4 h-4 text-slate-400" />
                  {t('openNotice')}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('android')}
                className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-slate-400" />
                  {t('openSync')}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

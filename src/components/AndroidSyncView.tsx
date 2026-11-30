import React, { useState } from 'react';
import { Check, Copy, Smartphone } from 'lucide-react';
import { FIREBASE_META } from '../firebase';
import { useI18n } from '../context/I18nContext';
import type { ControlDataState } from '../hooks/useControlData';

interface Props {
  data: ControlDataState;
}

export function AndroidSyncView({ data }: Props) {
  const { t, lang } = useI18n();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const restBase = `https://firestore.googleapis.com/v1/projects/${FIREBASE_META.projectId}/databases/${FIREBASE_META.firestoreDatabaseId}/documents`;
  const configEndpoint = `${restBase}/remote_config/android_prod`;

  const liveJsonPayload = JSON.stringify(
    {
      release: data.remoteConfig
        ? {
            latestVersionName: data.remoteConfig.latestVersionName,
            latestVersionCode: data.remoteConfig.latestVersionCode,
            minSupportedVersionCode: data.remoteConfig.minSupportedVersionCode,
            updateMode: data.remoteConfig.updateMode,
            maintenanceMode: data.remoteConfig.maintenanceMode,
            playStoreUrl: data.remoteConfig.playStoreUrl,
          }
        : null,
      featureFlags: Object.fromEntries(
        data.flags.map((f) => [
          f.flagKey,
          { enabled: f.enabled, rolloutPercent: f.rolloutPercent, minVersionCode: f.minVersionCode },
        ])
      ),
      activeAnnouncements: data.announcements
        .filter((a) => a.active)
        .map((a) => ({
          id: a.id,
          priority: a.priority,
          titleEn: a.titleEn,
          titleBn: a.titleBn,
          ctaUrl: a.ctaUrl,
        })),
    },
    null,
    2
  );

  const androidSnippet = `// NayaRemoteConfigClient.java — Step 2 Privacy-Safe Sync
public final class NayaRemoteConfigClient {
    public static final String REMOTE_CONFIG_URL =
        "${configEndpoint}";

    // Fetches public remote_config/android_prod using standard HttpURLConnection.
    // Zero personal user data, zero Telegram chat access, 100% Google Play compliant.
}`;

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {t('androidTitle')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('androidSubtitle')}
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
            <Smartphone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-semibold">
              {lang === 'bn' ? 'সরাসরি Firestore REST এন্ডপয়েন্ট' : 'Direct Firestore REST Endpoint'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void copyText('endpoint', configEndpoint)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            {copiedId === 'endpoint' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedId === 'endpoint' ? t('copied') : t('copy')}
          </button>
        </div>

        <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
          {configEndpoint}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span>Project: <strong className="font-mono text-slate-700 dark:text-slate-300">{FIREBASE_META.projectId}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Region: <strong className="font-mono text-slate-700 dark:text-slate-300">asia-south1</strong></span>
          <span aria-hidden="true">·</span>
          <span>Repo: <strong className="font-mono text-slate-700 dark:text-slate-300">NayaGramPlatform/NayaGram-Control</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {lang === 'bn' ? 'লাইভ কনফিগ JSON প্রিভিউ' : 'Live Config Payload Preview'}
            </h3>
            <button
              type="button"
              onClick={() => void copyText('json', liveJsonPayload)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {copiedId === 'json' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedId === 'json' ? t('copied') : t('copy')}
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 overflow-x-auto flex-1 leading-relaxed">
            {liveJsonPayload}
          </pre>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              NayaRemoteConfigClient.java
            </h3>
            <button
              type="button"
              onClick={() => void copyText('java', androidSnippet)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {copiedId === 'java' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedId === 'java' ? t('copied') : t('copy')}
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 overflow-x-auto flex-1 leading-relaxed">
            {androidSnippet}
          </pre>
        </div>
      </div>
    </div>
  );
}

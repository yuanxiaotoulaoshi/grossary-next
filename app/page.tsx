'use client';
import Link from 'next/link';
import VideoSwiperContainer from '@/components/Home/VideoSwiper/VideoSwiperContainer';
import { useTranslation } from 'react-i18next';

export default function Page() {
  const { t } = useTranslation('home');

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Hero 区 */}
      <main className="flex-1 bg-gradient-to-br from-blue-50 to-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold tracking-tight color-text-muted mb-4">
            👋 {t('home.welcome')}{' '}
            <span className="text-brand">{t('home.webName')}</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {t('home.webIntro')}
          </p>

          <div className="flex justify-center space-x-4">
            <Link
              href="/glossary"
              className="bg-brand text-white px-6 py-3 rounded-xl shadow hover:bg-brand-hover transition"
            >
              {t('home.dictionaryBtn')}
            </Link>

            <Link
              href="/intensive"
              className="bg-brand text-white px-6 py-3 rounded-xl hover:bg-brand-hover transition"
            >
              {t('home.intensiveBtn')}
            </Link>

            <Link
              href="/collect"
              className="bg-brand text-white px-6 py-3 rounded-xl hover:bg-brand-hover transition"
            >
              {t('home.collectionBtn')}
            </Link>
          </div>
        </div>
      </main>

      {/* 功能介绍 */}
      <VideoSwiperContainer />

      {/* 页脚 */}
      <footer className="border-t border-border py-6 text-center text-sm text-gray-500">
        {t('home.at')} {new Date().getFullYear()} {t('home.belowIntro')}
      </footer>
    </div>
  );
}

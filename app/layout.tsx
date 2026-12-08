import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Aurum Detailing — детейлинг в Алматы | Дизайн-концепт',
 description: 'Неофициальный дизайн-концепт Aurum Detailing в Алматы: уход за автомобилем, реальные фотографии из 2ГИС, отзывы и контакты. Бурхан, 32.',
 robots: { index: false, follow: false },
 openGraph: { title: 'Aurum Detailing · Алматы — дизайн-концепт', description: 'Реальные фотографии и контакты из открытых источников. Неофициальный сайт.', type: 'website', locale: 'ru_RU' },
};
export const viewport: Viewport = { themeColor: '#101111', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html> }

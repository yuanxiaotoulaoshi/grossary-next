import Link from 'next/link';
import {useTranslation} from 'react-i18next';
 
export default function LoginBar(){
	const {t} = useTranslation('login');

    return (
        <>
            <Link 
            href="/login"
            className="px-4 py-2 border border-brand text-brand rounded-lg hover:bg-brand/10 transition"
            >
            {t('login.title')}
            </Link>
            <Link
            href="/register"
            className="px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand/70 transition shadow-sm"
            >
            {t('register.title')}
            </Link>
        </>
    )
}
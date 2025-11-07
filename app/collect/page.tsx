import {serverApi} from '@/services/serverApi';
import CollectContainer from './CollectContainer';
const PAGE_SIZE = 10;

export default async function Page(){
    try{
        const res = await serverApi(
            '/listen/favorites', 
            {params: { pageIndex: 1, pageSize: 10 }}
        );
        const initialFavorites = Array.isArray(res) ? res : [];
        const initialIsLastPage = (Array.isArray(initialFavorites) && initialFavorites.length < PAGE_SIZE) || false;
        return (
            <CollectContainer initialFavorites={initialFavorites} initialIsLastPage={initialIsLastPage} />
        );
    }catch (err) {
        console.error('Error fetching initial favorites on server:', err);
        return <CollectContainer initialFavorites={[]} initialIsLastPage={true} />;
    }
}
'use client';
import React from 'react';
import CollectUI from './CollectUI';
import useCollect from './useCollect';
import { FavoriteItem } from '@/types/favoriteItem';

interface Props {
  initialFavorites?: FavoriteItem[];
  initialIsLastPage?: boolean;
}

export default function CollectContainer({ initialFavorites = [], initialIsLastPage = false }: Props){
    const {
        listRef,
        favorites,
        currentAudio,
        isLoading,
        isLastPage,
        showCancel,
        loadMoreRef,
        selectedId,
        currentMetadata,
        selectedText,
        showForm,
        playAudio,
        formatDate,
        handleDelete,
        setShowCancel,
        cancelCollect,
        setShowForm,
    } = useCollect({ initialFavorites, 
        // initialIsLastPage 
    });

    return (
        <CollectUI
            listRef={listRef}
            favorites={favorites}
            currentAudio={currentAudio}
            isLoading={isLoading}
            isLastPage={isLastPage}
            showCancel={showCancel}
            loadMoreRef={loadMoreRef}
            selectedId={selectedId}
            currentMetadata={currentMetadata}
            selectedText={selectedText}
            showForm={showForm}
            playAudio={playAudio}
            formatDate={formatDate}
            handleDelete={handleDelete}
            setShowCancel={setShowCancel}
            cancelCollect={cancelCollect}
            setShowForm={setShowForm}
        />
    )
}
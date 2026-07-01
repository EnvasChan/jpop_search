
'use client';
import React, { useState,useEffect } from 'react';
import { fetchData } from '../logics/searchlogic';
import { useRouter } from 'next/navigation';
import {useSearchStore} from '../logics/userstore';
import { useSearchParams } from 'next/navigation';

interface ResultData {
  codes: string[];  
  titles: string[];  
}

interface ApiResponse {
  message: string;  
  data: ResultData;  
}

interface MainPageProps {
  navigator: (page: string) => void;
}

export default function SearchList() {
   
    const router = useRouter();
    const [searchResult, setSearchResult] = useState<ApiResponse|null>(null);
    const [search, setSearch] = useState('');
    const searchParams = useSearchParams();
    const keyword = searchParams.get('keyword');
    const page = searchParams.get('page');

    console.log('SearchList component rendered with searchParams:', searchParams);

    const searchApi = async () => {
      const currentPage = parseInt(page || "1", 10);
      const currentKeyword = keyword;
      try {
          if (currentKeyword) {
          const result = await fetchData({ 
            name: currentKeyword, 
            page: currentPage
          });
          setSearchResult(result);
          console.log('Search results:', result);
        }
          
        }catch (error) {
        console.error('Error fetching search results:', error);
        }
    };

    useEffect(() => {
      searchApi();
    }, [searchParams]);

    return ( 
        <div className="min-h-screen bg-white flex flex-col justify-center p-5">
            <span className="text-lg font-semibold text-gray-700">검색결과</span>
            <span className="text-md font-medium text-gray-500">검색어: {keyword}, 페이지: {page}</span>
            {searchResult?.data.titles.map((title, index) => (
                <div key={index} className="mt-2">
                    <span className="text-md font-medium text-gray-500">가수명: {title}, 노래 번호: {searchResult.data.codes[index]}</span>
                    <button onClick={() => {
                        useSearchStore.getState().addSong(
                          searchResult.data.codes[index],
                          title,
                          keyword || ''
                        );
                      }}  >
                      즐겨찾기
                    </button>
                    
                </div>
            ))}

            <div style={{ height: 10 }} />
            <button className="text-black" onClick={() => {router.push('/wishlist')}}>즐겨찾기 페이지로 이동</button>
        </div>
    );
    }

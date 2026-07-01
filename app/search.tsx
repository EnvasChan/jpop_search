
'use client';
import React, { useState,useEffect } from 'react';
import { fetchData } from '../../../jpop_search/jpop_search-frontend/app/logics/searchlogic';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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

export default function Search() {
    const router = useRouter();
    const [searchResult, setSearchResult] = useState<ApiResponse|null>(null);
    const [search, setSearch] = useState('');

    const searchApi = async () => {
        try {
        const result = await fetchData({ name: search, page: 1 });
        setSearchResult(result);
        } catch (error) {
        console.error('Error fetching search results:', error);
        }
    };

    const goToSearch = () => {
    // 1. 빈칸 검색 방지
    if (!search.trim()) {
      alert("검색어를 입력해주세요!");
      return;
    }

    // 2. 한글 깨짐 방지 인코딩 후 이동
    const safeKeyword = encodeURIComponent(search);
    router.push(`/search?keyword=${safeKeyword}&page=1`);
  };

    return (
    <div className="min-h-screen bg-white flex flex-col justify-center p-5">
      <span className="text-lg font-semibold text-gray-700">가수명을 입력해주세요</span>
      
      <input
        className="border border-gray-800 rounded-md p-2 mt-2 placeholder:text-gray-600"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          // 💡 핵심: 한글 조합 중에 엔터키가 두 번 먹히거나 빈 값이 넘어가는 것을 완벽히 차단합니다.
          if (e.nativeEvent.isComposing) return; 

          if (e.key === 'Enter') {
            goToSearch();
          }
        }}
        placeholder="검색어를 입력해보세요"
      />
      
      {/* 폼이 없으므로 순수한 버튼으로 동작하며 onClick으로 함수를 실행합니다 */}
      <button
        type="button" 
        onClick={goToSearch}
        className="bg-blue-500 text-white rounded-md p-2 mt-2 text-center block"
      >
        검색
      </button>
      
      <div style={{ height: 10 }} />
    </div>
  );
}
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StoreData {
  codes: string[];  
  titles: string[];  
  singers : string[];
  // 새로운 데이터를 추가하는 함수
  addSong: (code: string, title: string, singer: string) => void;
  // 특정 인덱스의 데이터를 삭제하는 함수 (선택사항)
  removeSong: (index: number) => void;
}

export const useSearchStore = create<StoreData>()(
  persist(
    (set) => ({
      // 초기값은 모두 빈 배열로 설정
      codes: [],
      titles: [],
      singers: [],

      // 데이터 추가: 기존 배열 뒤에 새 값을 이어붙인 새 배열을 만듭니다.
      addSong: (code, title, singer) =>
        set((state) => ({
          codes: [...state.codes, code],
          titles: [...state.titles, title],
          singers: [...state.singers, singer],
        })),

      // 데이터 삭제: 특정 인덱스만 제외 필터링
      removeSong: (index) =>
        set((state) => ({
          codes: state.codes.filter((_, i) => i !== index),
          titles: state.titles.filter((_, i) => i !== index),
          singers: state.singers.filter((_, i) => i !== index),
        })),

      // 전체 삭제
      clearAll: () => set({ codes: [], titles: [], singers: [] }),
    }),
    {
      name: 'search-history-storage', // 로컬 스토리지에 저장될 key 이름
    }
  )
);
'use client';
import React from 'react';

import { useSearchStore } from '../logics/userstore';




export default function WishlistPage() {
    const { codes, titles, singers, removeSong } = useSearchStore();

  return (
    <div>
      <h1>즐겨찾기 리스트</h1>
      {titles.map((title, index) => (
        <div key={index}>
          <span>제목: {title}, 노래 번호: {codes[index]}, 가수: {singers[index]}</span>
          <button onClick={() => removeSong(index)}>   삭제</button>
        </div>
      ))}
    </div>
  );
}
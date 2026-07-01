
import React, { useState,useEffect } from 'react';


interface ResultData {
  codes: string[];  
  titles: string[];  
}

interface ApiResponse {
  message: string;  
  data: ResultData;  
}

interface SearchPageProps {
    name: string;
    page: number;
}

export const fetchData = async (props: SearchPageProps): Promise<ApiResponse> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/search?keyword=${props.name}&page=${props.page}`);
    if (!response.ok) throw new Error('Network response was not ok');

    const result = await response.json();
    return result;
};


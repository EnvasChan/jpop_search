import SearchList from './search';


export default async function SearchPage({ searchParams }: { searchParams: { keyword: string, page: string } }) {
  const resolvedParams = await searchParams;
  

return ( 
      <div >
        <span className="text-md font-medium text-gray-500">검색어: {resolvedParams.keyword}, 페이지: {resolvedParams.page}</span>
        <SearchList/>
        <div style={{ height: 10 }} />
        
      </div>
      
  );
}

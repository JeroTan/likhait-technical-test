import { useEffect, useState } from "react";
import { fetchCategories } from "../services/api";


export function useCategoryFetching(){
  const [isFetching, setIsFetching] = useState(true);
  const [data, setData] = useState<string[]>([]);
  
  useEffect(()=>{
    setIsFetching(true);

    (async ()=>{
      const rawData = await fetchCategories();
      setData(rawData.map(x=>x.name));
      setIsFetching(false);
      return;
    })();
  }, []);

  return [
    isFetching,
    data
  ] as const;
}
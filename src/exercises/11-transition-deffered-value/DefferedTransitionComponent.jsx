import { useState, useDeferredValue } from "react";

function SearchResultComponent({searchResult}) {
  const defferedSearchResult = useDeferredValue(searchResult)
  return (
    <ul>
      {defferedSearchResult.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const DefferedTransitionComponent = () => {
  const [searchResult, setSearchResult] = useState([]);
  const [searchCount, setSearchCount] = useState(0);
  // const [isPending, startTransition] = useTransition();
  const [showSearchHistory, setShowSearchHistory] = useState(false);

  const makeSearch = () => {
    setSearchCount((prev) => prev + 1);
    // startTransition(() => {
    setSearchResult(Array(5000).fill(1));
    // });
  };

  console.count("counter");

  return (
    <div>
      <button onClick={makeSearch}>
        {searchCount === 0 ? "Search" : `Search ${searchCount} times`}
      </button>
      <button onClick={() => setShowSearchHistory(true)}>Search history</button>
      {showSearchHistory ? (
        <section>your search results</section>
      ) : (
        <section>
          <SearchResultComponent searchResult={searchResult}/>
          <hr />
          {/* {isPending && "loading"} */}
        </section>
      )}
    </div>
  );
};

export default DefferedTransitionComponent;

import React, { useEffect, useState } from "react";

export default function Search() {

  const [searchValue, setsearchValue] = useState("");
  const [searchResult, setsearchResult] = useState([]);
  const [TempsearchResult, setTempsearchResult] = useState([]);

  const getMovie = async () => {
    const result = await fetch("https://fakestoreapi.com/products/")
      .then(res => res.json())
      .then(json => {
        setsearchResult(json);
        setTempsearchResult(json);
      });
  };

  useEffect(() => {
    getMovie();
  }, []);

  const handleOnchange = (event) => {
    setsearchValue(event.target.value);

    const Result = TempsearchResult.filter(data =>
      data.title.toLowerCase().includes(event.target.value.toLowerCase())
    );

    setsearchResult(Result);
  };

  return (
    <>
      <div className="bg">
        <div className="phone">
          <div className="top">
            <div className="top1"></div>
            <input
              className="search"
              type="text"
              placeholder="search..."
              onChange={handleOnchange}
            />
          </div>

          <div className="list">
            {searchResult.map((value) => (
              <div className="item" key={value.id}>
                <img className="productimg" src={value.image}
                  alt={value.title} />
                <p>{value.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="right">
          <div className="text">
            <h1>Filtering a List With a Text Input</h1>
          </div>
        </div>
      </div>
    </>
  );
}

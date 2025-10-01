import axios from "axios";
import React, { useEffect, useState } from "react";
import { throttle } from "lodash";

const limit = 20;

const Api = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, [page]); // fetch again when page changes

  const fetchData = async () => {
    try {
      // const res = await fetch(
      //   `https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`
      // );
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`
      );
      // const json = await res.json();
      // const json = res;
      console.log("res", res?.data);

      // ✅ Correct way to append data
      setData((prev) => [...prev, ...res?.data]);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  // detect scroll to bottom
  useEffect(() => {
    const handleScroll = throttle(() => {
      const bottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;

      if (bottom) {
        setPage((prev) => prev + 1); // increase page -> triggers fetch
      }
    }, 2000);
    handleScroll.cancel();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  console.log("data", data);

  return (
    <div style={{ height: "100vh", width: "100%", padding: "20px" }}>
      {data.map((item, index) => (
        <div
          key={index}
          style={{
            borderBottom: "1px solid #ccc",
            marginBottom: "10px",
            paddingBottom: "10px",
          }}
        >
          <p>{item.title}</p>
        </div>
      ))}
      <p style={{ textAlign: "center" }}>Loading more...</p>
    </div>
  );
};

export default Api;

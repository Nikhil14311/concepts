import React, { useEffect, useState } from "react";

const Table = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    _fetchData();
  }, []);

  const _fetchData = async () => {
    const _res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await _res?.json();
    // console.log("data", data);
    setData(data);
  };
  return (
    <table border={"1px solid grey"}>
      {data?.length ? (
        <>
          <thead>
            <tr>
              {Object.keys(data[0])?.map((item, index) => (
                <th key={index}>{item}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => {
              return (
                <tr key={index}>
                  {Object.keys(item).map((colKey, colIndex) => (
                    <td key={colIndex}>{item[colKey]}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </>
      ) : null}
    </table>
  );
};

export default Table;

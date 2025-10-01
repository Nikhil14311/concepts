import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const _res = await fetch(url).then((res) => res);
      const _json = await _res.json();
      setData(_json);
      setLoading(false);
    }
    fetchData();
  }, [url]);
  return { data, loading };
}

const CustomHook = () => {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  if (loading) return <p>Loading...</p>;
  console.log("data", data);
  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

export default CustomHook;

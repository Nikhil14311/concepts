import React, { useEffect } from "react";

let a = 3;

const Recursive = () => {
  useEffect(() => {
    retry(fetchData, 3)
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  }, []);

  const retry = (callback, retries) => {
    return callback().catch((err) => {
      if (retries > 1) {
        console.log(`Retrying... attempts left ${retries - 1}`);
        return retry(callback, retries - 1);
      } else {
        return Promise.reject(err);
      }
    });
  };

  const fetchData = async () => {
    return new Promise((resolve, reject) => {
      if (a) {
        setTimeout(() => {
          reject("Something went wrong");
        }, 2000);
        a--;
      } else {
        setTimeout(() => {
          resolve("Success");
        }, 2000);
      }
    });
  };

  return <div>Recursive</div>;
};

export default Recursive;

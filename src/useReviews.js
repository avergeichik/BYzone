import { useEffect, useState } from 'react';

// The worker holds the Places key and the cache. The browser only ever sees
// the finished list.
const API_URL = import.meta.env.VITE_API_URL;

// One request per page load, shared by the hero rating and the reviews section.
let request;
const load = () => {
  request ??= fetch(`${API_URL}/reviews`).then((response) => {
    if (!response.ok) throw new Error(`Reviews endpoint: ${response.status}`);
    return response.json();
  });
  return request;
};

// null while loading, and for good if there is no endpoint or it fails: the
// page reads fine without reviews, so callers just render nothing.
export default function useReviews() {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (API_URL) load().then(setData).catch(() => {});
  }, []);

  return data;
}

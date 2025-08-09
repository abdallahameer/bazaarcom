export default async function usePost({ endPoint, values }) {
  const res = await fetch(`http://localhost:3001/${endPoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  return res.json();
}

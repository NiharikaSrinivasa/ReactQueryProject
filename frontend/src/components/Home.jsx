import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { isPending, error, data } = useQuery({
    queryKey: ["homepageData"],
    queryFn: () => fetch("http://localhost:3000/").then((res) => res.json()),
  });

  if (isPending) return "Loading 3s...";

  if (error) return "An error has occurred: " + error.message;

  return (
    <div>
      <h1>Home page :</h1>
      <h1>Hello, This is my practice code of React Query </h1>
      <p>{data.content}</p>
      <p>{data.ourNumber}</p>
    </div>
  );
}

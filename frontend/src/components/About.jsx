import { useQuery } from "@tanstack/react-query";

export default function About() {
  const { isPending, error, data } = useQuery({
    queryKey: ["aboutPageData"],
    staleTime: 1000 * 60 * 30,
    queryFn: () =>
      fetch("http://localhost:3000/about").then((res) => res.json()),
  });

  if (isPending) return "Loading 3s...";

  if (error) return "An error has occurred: " + error.message;

  return (
    <div>
      <h1>About page :</h1>
      <h1>
        I have knowledge on React Js and Node Js and Now React Query Too!!!
      </h1>
      <p>{data.content}</p>
      <p>{data.ourNumber}</p>
    </div>
  );
}

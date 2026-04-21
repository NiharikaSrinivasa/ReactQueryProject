import { useQuery } from "@tanstack/react-query";

export default function Services() {
  const { isPending, error, data } = useQuery({
    queryKey: ["servicesPageData"],
    gcTime: 0,
    queryFn: () =>
      fetch("http://localhost:3000/service").then((res) => res.json()),
  });

  if (isPending) return "Loading 3s...";

  if (error) return "An error has occurred: " + error.message;

  return (
    <div>
      <h1>Services page :</h1>
      <h1>{data.service}</h1>
      <p>{data.quote} Cr</p>
    </div>
  );
}

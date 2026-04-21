const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const ourNumber = Math.floor(Math.random() * (1000000 - 1 + 1)) + 1;
  res.json({
    content:
      "Hi I am Niharika, A senior fullstack developer who loves to learn new tech and also teach you new tech",
    ourNumber,
  });
});

app.get("/about", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const ourNumber = Math.floor(Math.random() * (1000000 - 1 + 1)) + 1;
  res.json({
    content:
      "I love coding and creating magic with my tech knowledge, I also love gardening and singing",
    ourNumber,
  });
});

app.get("/service", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const services = [
    "WebDevelopment",
    "SEO",
    "Digital Marketing",
    "Photography",
    "Videography",
    "Event Management",
    "Portfolio",
    "Hiring",
    "Stock Marketing Suggestion",
    "Gardening",
  ];

  const randomServices = services[Math.floor(Math.random() * services.length)];
  const randomQuote = Math.floor(Math.random() * (50 - 4 + 1)) + 4;

  return res.json({
    service: randomServices,
    quote: randomQuote,
  });
});

app.listen(3000, () => {
  console.log("Example app listening on port 3000");
});

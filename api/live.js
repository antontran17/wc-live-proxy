export default async function handler(req, res) {
  try {
    const response = await fetch("https://v3.football.api-sports.io/fixtures?live=all", {
      headers: {
        "x-apisports-key": process.env.API_FOOTBALL_KEY
      }
    });

    const data = await response.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({
      error: "Cannot fetch live scores",
      detail: String(err)
    });
  }
}

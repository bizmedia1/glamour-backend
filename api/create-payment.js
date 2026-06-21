export default async function handler(req, res) {

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {

    const {
      firstName,
      email,
      phone
    } = req.body;

    const reference =
      "GLAM_" +
      Date.now();

    const response = await fetch(
      "https://api-v1.aspfiy.com/reserve-paga/",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.ASPIFY_SECRET_KEY}`,
          "Content-Type": "application/json",
          accept: "application/json"
        },
        body: JSON.stringify({
          reference,
          firstName,
          lastName: "User",
          email,
          phone
        })
      }
    );

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {

    return res.status(500).json({
      success: false,
      error: error.message
    });

  }

}

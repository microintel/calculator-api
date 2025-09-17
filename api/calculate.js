export default function handler(req, res) {
  if (req.method === "POST") {
    const { expression } = req.body;

    try {
      const result = eval(expression); // simple demo
      res.status(200).json({ result });
    } catch (err) {
      res.status(400).json({ error: "Invalid expression" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
  }

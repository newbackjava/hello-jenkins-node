import express from "express";
const app = express();

app.get("/", (_req, res) => res.json({ ok: true, message: "Hello Jenkins (Node)!" }));

const port = process.env.PORT || 3000;
if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => console.log(`Server on :${port}`));
}
export default app;

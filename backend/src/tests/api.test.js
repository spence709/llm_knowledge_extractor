import request from "supertest";
import app from "../app.js";

describe("API Tests", () => {
  it("POST /analyze should return analysis", async () => {
    const res = await request(app)
      .post("/analyze")
      .send({ text: "OpenAI builds AI models. They are widely used." });

    expect(res.status).toBe(200);
    expect(res.body.summary).toBeDefined();
    expect(res.body.keywords.length).toBeGreaterThan(0);
  });
});

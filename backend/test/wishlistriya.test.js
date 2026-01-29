const request = require("supertest");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const BASE_URL = `http://localhost:${process.env.PORT || 5000}`;

const token = jwt.sign(
    { id: 1 },
    process.env.JWT_SECRET
);

describe("GET /api/wishlist/getwishlist", () => {

    it("should return wishlist for logged-in user", async () => {
        const res = await request(BASE_URL)
            .get("/api/wishlist/getwishlist")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.wishlist)).toBe(true);
    });

    it("should fail without token", async () => {
        const res = await request(BASE_URL)
            .get("/api/wishlist/getwishlist");

        expect(res.statusCode).toBe(401);
    });
});

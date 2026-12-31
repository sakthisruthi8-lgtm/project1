// server/server.js
require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(cors({ origin: /^http:\/\/localhost:\d+$/ })); // allow the React app
app.use(express.json());
app.get("/", (req, res) => res.send("Student Manager API is running"));
app.use("/api/students", require("./routes/students"));
// Every error ends here and becomes one clear message
app.use((err, req, res, next) => {
if (err.name === "ValidationError") {
const list = Object.values(err.errors).map((e) =>
e.name === "CastError" ? `Invalid ${e.path}` : e.message
);
return res.status(400).json({ error: list.join(", ") });
}
if (err.name === "CastError") {
return res.status(400).json({ error: `Invalid ${err.path}` });
}
if (err.code === 11000) {
return res.status(409).json({ error: "This email is already used" });
}
if (err.status) return res.status(err.status).json({ error: err.message });
console.error(err);
res.status(500).json({ error: "Something went wrong" });
});
// Connect to MongoDB first, then start the server
const PORT = process.env.PORT || 3000;
mongoose
.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
.then(() => {
console.log("MongoDB connected");
app.listen(PORT, (err) => {
if (err) return console.log("Could not start:", err.code);
console.log(`Server: http://localhost:${PORT}`);
});
})
.catch((err) => console.log("MongoDB error:", err.message));
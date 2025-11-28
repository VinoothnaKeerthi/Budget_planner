const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));

// ROUTES
const authRoute = require("./routes/auth");
const expensesRoute = require("./routes/expenses");

// FIX: mount on correct paths
app.use("/api/auth", authRoute);
app.use("/api/expenses", expensesRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

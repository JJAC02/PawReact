
const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API routes
const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const petRoutes = require("./routes/pet.routes");
const serviceRoutes = require("./routes/service.routes");
const packageRoutes = require("./routes/package.routes");
const appointmentRoutes = require("./routes/appointments.routes");
const adminRoutes = require("./routes/admin.routes");
const loyaltyRoutes = require("./routes/loyalty.routes");
const groomerRoutes = require("./routes/groomer.routes");

// Register routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/loyalty", loyaltyRoutes);
app.use("/api/groomers", groomerRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.json({ message: "PawReact API is running!" });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`PawReact API running on http://localhost:${PORT}`);
});

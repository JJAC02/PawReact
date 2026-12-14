const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();
const env = require("dotenv");
env.config();
const PORT = process.env.PORT || 3000;

app.set("trust proxy", "loopback");
app.use(cors());
app.use(express.json());

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const petRoutes = require("./routes/pet.routes");
const serviceRoutes = require("./routes/service.routes");
const packageRoutes = require("./routes/package.routes");
const appointmentRoutes = require("./routes/appointments.routes");
const adminRoutes = require("./routes/admin.routes");
const loyaltyRoutes = require("./routes/loyalty.routes");
const groomerRoutes = require("./routes/groomer.routes");

const api = express.Router();

api.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

api.use("/users", userRoutes);
api.use("/auth", authRoutes);
api.use("/pets", petRoutes);
api.use("/services", serviceRoutes);
api.use("/packages", packageRoutes);
api.use("/appointments", appointmentRoutes);
api.use("/admin", adminRoutes);
api.use("/loyalty", loyaltyRoutes);
api.use("/groomers", groomerRoutes);

app.use("/api", api);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});

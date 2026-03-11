const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = [];
let rides = [
  {
    id: 1,
    name: "Aman",
    pickup: "Station",
    drop: "College",
    cabType: "Mini",
    fare: 149,
    status: "Booked",
    driver: "Ramesh",
  },
  {
    id: 2,
    name: "Rahul",
    pickup: "Market",
    drop: "Hospital",
    cabType: "Sedan",
    fare: 229,
    status: "Completed",
    driver: "Suresh",
  },
];

const fareMap = {
  Mini: 149,
  Sedan: 229,
  SUV: 349,
};

app.get("/", (req, res) => {
  res.send("Cab Booking Backend");
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Backend running successfully" });
});

app.post("/api/auth/register", (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "User already exists",
    });
  }

  const user = {
    id: users.length + 1,
    name,
    email,
    password,
    role,
  };

  users.push(user);

  res.json({
    success: true,
    message: "Registration successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token: "demo-token",
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  res.json({
    success: true,
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token: "demo-token",
  });
});

app.get("/api/rides", (req, res) => {
  res.json({
    success: true,
    rides,
  });
});

app.get("/api/rides/:id", (req, res) => {
  const rideId = Number(req.params.id);
  const ride = rides.find((r) => r.id === rideId);

  if (!ride) {
    return res.status(404).json({
      success: false,
      message: "Ride not found",
    });
  }

  res.json({
    success: true,
    ride,
  });
});

app.post("/api/rides/book", (req, res) => {
  const { name, pickup, drop, cabType } = req.body;

  if (!name || !pickup || !drop || !cabType) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const newRide = {
    id: rides.length + 1,
    name,
    pickup,
    drop,
    cabType,
    fare: fareMap[cabType] || 149,
    status: "Booked",
    driver: cabType === "SUV" ? "Mahesh" : cabType === "Sedan" ? "Suresh" : "Ramesh",
  };

  rides.push(newRide);

  res.json({
    success: true,
    message: "Ride booked successfully",
    ride: newRide,
  });
});

app.get("/api/driver/dashboard", (req, res) => {
  const activeRides = rides.filter((ride) => ride.status === "Booked");

  res.json({
    success: true,
    totalRides: rides.length,
    activeRides: activeRides.length,
    rides,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on ${PORT}`);
});
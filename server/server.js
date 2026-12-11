const express = require('express');
const path = require('path');
const cors = require('cors');
const vehicleRoutes = require('./src/routes/vehicle.routes');
const authRoutes = require('./src/routes/auth.routes');
const rentalRoutes = require('./src/routes/rental.routes');
const customerRoutes = require('./src/routes/customer.routes');
const staffRoutes = require('./src/routes/staff.routes');

const PORT = process.env.PORT || 3000

const app = express();

// Serve uploaded images
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

console.log(
  'Static directory:',
  path.join(__dirname, 'uploads')
);

// Middleware
app.use(cors({
  origin :'http://localhost:5173'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'REST API SQLite berjalan 🚀' });
});

app.use('/api/vehicles', vehicleRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/staff", staffRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
});
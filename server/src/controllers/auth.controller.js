const userModel = require('../model/user.model');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_development';

const register = async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: 'Username, email, dan password wajib diisi'
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.createUser({
      username,
      email,
      password: hashedPassword,
      role
    });

    return res.status(201).json({
      message: 'Registrasi pengguna berhasil',
      data: newUser
    });

  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      message: 'Gagal melakukan registrasi pengguna',
      error: error.message
    });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;

  // 1. Cari user berdasarkan email di database
  const user = await userModel.findUserByUsername(username);
  if (!user) {
    return res.status(401).json({ message: 'username tidak ditemukan!!' });
  }

  // 2. Verifikasi password menggunakan bcrypt
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: 'Email atau password salah' });
  }

  // 3. Buat JWT dengan masa berlaku 30 menit
  const token = jwt.sign(
    { id: user.user_id,
    email: user.email,
    role: user.role },
    JWT_SECRET,
    { expiresIn: '20m' }
  );

  res.status(200).json({ message: 'Login berhasil', token });
};

module.exports = { register,login };
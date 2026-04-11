const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'El email ya está registrado' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ nombre, email, password: hashed, rol: rol || 'guest' });
    const token = generateToken(user._id);
    res.status(201).json({
      message: 'Usuario registrado',
      token,
      user: { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.estado) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }
    const token = generateToken(user._id);
    res.json({
      message: 'Login exitoso',
      token,
      user: { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
  }
};

exports.getProfile = (req, res) => {
  res.json({ user: req.user });
};
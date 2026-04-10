const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getAll = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? { $or: [{ nombre: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }] }
      : {};
    const users = await User.find(filter).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuario', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'El email ya existe' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ nombre, email, password: hashed, rol });
    res.status(201).json({ message: 'Usuario creado', user: { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol } });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { nombre, email, rol, estado, password } = req.body;
    const updateData = { nombre, email, rol, estado };
    if (password) updateData.password = await bcrypt.hash(password, 10);
    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json({ message: 'Usuario actualizado', user });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario', error: error.message });
  }
};
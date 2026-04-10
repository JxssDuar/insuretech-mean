const bcrypt = require('bcryptjs');
const User = require('../models/User');

const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({ rol: 'admin' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('Admin123*', 10);
      await User.create({
        nombre: 'Administrador',
        email: 'admin@insuretech.com',
        password: hashedPassword,
        rol: 'admin',
        estado: true
      });
      console.log('✅ Admin creado: admin@insuretech.com / Admin123*');
    }
  } catch (error) {
    console.error('❌ Error creando admin:', error.message);
  }
};

module.exports = createDefaultAdmin;
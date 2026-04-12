require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const createDefaultAdmin = require('./src/utils/createAdmin');

const connectDB = async () => {
  // Prioriza la variable de entorno de Render, si no existe usa la cadena local/atlas
  const uri = process.env.MONGODB_URI || 'mongodb+srv://ej861066_db_user:VqSAQlJxfJwe8PvX@insuretech-cluster.ckaeows.mongodb.net/insuretech?retryWrites=true&w=majority&appName=insuretech-cluster';
  
  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error de conexión a MongoDB: ${error.message}`);
    process.exit(1);
  }
};

const app = express();

// Configuración de CORS actualizada con la URL de Netlify
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    'https://insuretechsec.netlify.app',
    'http://localhost:4200'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// Definición de rutas
app.use('/api/auth',          require('./src/routes/auth.routes'));
app.use('/api/users',         require('./src/routes/user.routes'));
app.use('/api/clients',       require('./src/routes/client.routes'));
app.use('/api/policies',      require('./src/routes/policy.routes'));
app.use('/api/claims',        require('./src/routes/claim.routes'));
app.use('/api/payments',      require('./src/routes/payment.routes'));
app.use('/api/incidents',     require('./src/routes/incident.routes'));
app.use('/api/notifications', require('./src/routes/notification.routes'));

app.get('/', (req, res) => res.json({ message: 'InsureTech API funcionando ✅' }));

// Manejador de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error interno del servidor', error: err.message });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  await createDefaultAdmin();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  });
};

startServer();
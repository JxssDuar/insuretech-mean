const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb+srv://ej861066_db_user:VqSAQlJxfJwe8PvX@insuretech-cluster.ckaeows.mongodb.net/insuretech?retryWrites=true&w=majority&appName=insuretech-cluster';
    await mongoose.connect(uri);
    console.log('✅ MongoDB conectado correctamente');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message);
    process.exit(1);
  }
};

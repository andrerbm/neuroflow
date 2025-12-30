import 'dotenv/config';
import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════╗
  ║                                               ║
  ║   🧠 NEUROFLOW - Sistema de Avaliação        ║
  ║      Neuropsicológica Automatizada           ║
  ║                                               ║
  ║   Server running on port ${PORT}               ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}              ║
  ║                                               ║
  ╚═══════════════════════════════════════════════╝
  `);
});

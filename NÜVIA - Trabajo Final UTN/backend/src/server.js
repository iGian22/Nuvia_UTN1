import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import Category from './models/Category.js';
import { slugify } from './utils/slug.js';

const port = process.env.PORT || 4000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET debe tener 32 caracteres o más');
}

await connectDB();

const categoryCount = await Category.countDocuments();

if (categoryCount === 0) {
  const defaults = [
    ['Música', '#9877ff', 'Recitales, conciertos y experiencias musicales.'],
    ['Gastronomía', '#e6a65f', 'Ferias, degustaciones y propuestas para disfrutar sabores.'],
    ['Arte y cultura', '#e887bd', 'Exposiciones, talleres, cine y actividades culturales.'],
    ['Deportes', '#65c9b0', 'Actividades, encuentros y eventos deportivos.'],
    ['Comunidad', '#6e9fe8', 'Encuentros, ferias y propuestas para compartir.'],
    ['Aire libre', '#91c96b', 'Paseos, actividades y experiencias al aire libre.'],
    ['Teatro y espectáculos', '#e77e69', 'Obras, shows y espectáculos en vivo.'],
    ['Tecnología', '#56b9d2', 'Charlas, talleres y encuentros sobre tecnología.']
  ];

  await Category.insertMany(
    defaults.map(([name, color, description]) => ({
      name,
      color,
      description,
      slug: slugify(name)
    }))
  );

  console.log(`Categorías iniciales cargadas: ${defaults.length}`);
}

app.listen(port, () => console.log(`EVENTLY API en http://localhost:${port}`));

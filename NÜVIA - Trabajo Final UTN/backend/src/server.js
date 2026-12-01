import 'dotenv/config';import app from './app.js';import {connectDB} from './config/db.js';
const port=process.env.PORT||4000;
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET debe tener 32 caracteres o más');
await connectDB();app.listen(port,()=>console.log(`EVENTLY API en http://localhost:${port}`));

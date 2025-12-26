import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import formRoutes from './routes/formRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use('/api/form', formRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'MultyComm Form API' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

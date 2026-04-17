import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';

const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Create registration
app.post('/api/register', async (req, res) => {
  try {
    const data = req.body;
    
    if (data.sameAsRes) {
      data.postStreet = data.resStreet;
      data.postCity = data.resCity;
      data.postZip = data.resZip;
    }

    const registration = await prisma.registration.create({ data });
    res.status(201).json(registration);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Get all registrations
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await prisma.registration.findMany();
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
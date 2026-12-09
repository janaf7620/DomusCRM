const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);

app.use((req, res) => {
  res.status(404).json({ poruka: 'Ruta ne postoji' });
});

app.use((greska, req, res, next) => {
  res.status(greska.status || 500).json({ poruka: greska.message });
});

sequelize
  .authenticate()
  .then(() => {
    app.listen(PORT, () => {
      console.log('Server radi na portu ' + PORT);
    });
  })
  .catch((greska) => {
    console.log('Greška pri povezivanju sa bazom: ' + greska.message);
  });

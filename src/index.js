const e = require('express');
const prisma = require('./database/db');
const authR = require('./routes/authRoutes');
const userR = require('./routes/userRoutes');
require('dotenv').config();

const app = e();

app.use(e.json());
app.use('/auth', authR);
app.use('/user', userR);

app.get('/', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.listen(3000, () => {
  console.log('servidor escuchado en puerto 3000...');
});

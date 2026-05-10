const express = require('express');
const routes = require('./routes');
const authRouter = require('./auth');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', routes);
app.use('/auth', authRouter);

app.get('/', (req, res) => {
    res.json({ message: 'Stock Market API is running!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

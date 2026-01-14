const express = require('express');
const bookRoutes = require('./src/presentation/routes/bookRoutes');
const errorHandler = require('./src/presentation/middlewares/errorHandler');
const corsMiddleware = require('./src/presentation/middlewares/cors');

const app = express();

app.use(corsMiddleware);

app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);

// Error handler (ต้องอยู่ล่างสุด)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

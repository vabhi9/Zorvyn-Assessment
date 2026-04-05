import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRouter from './routes/auth.routes.js';
import adminRouter from './routes/user.routes.js';
import financeRouter from './routes/finance.routes.js'
import dashboardRouter from './routes/dashboard.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

dotenv.config({
    path: './.env',
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use('/auth', authRouter);
app.use('/admin', adminRouter);
app.use('/finance', financeRouter);
app.use('/dashboard', dashboardRouter);

// Global error handler to eliminate try-catch in controllers
app.use(errorHandler)

export default app;
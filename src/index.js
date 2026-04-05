import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import app from './app.js';
import connectDB from './db/connectdb.js';
import { seedAdmin } from './db/admin.seed.js';

console.log('index.js', process.env.MONGODB_URI);
const Port = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB();
        await seedAdmin();
        app.listen(Port, () => {
            console.log(`Example app listening on port ${Port}`);
        });
    } catch (error) {
        console.log('Here Error', error);
    }
};

startServer();
import dotenv from 'dotenv';
import { User } from '../models/user.model.js';
dotenv.config({
    path: './.env',
});

const seedAdmin = async () => {
    try {
        // Check if admin already exists
        const existingAdmin = await User.findOne({ role: 'admin' });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        // Create admin
        const admin = await User.create({
            fullName:{
                firstName: process.env.ADMIN_FIRST_NAME,
                lastName: process.env.ADMIN_LAST_NAME
            },
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
            role: 'admin',
        });

        console.log('Admin created:', admin.email);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

// seedAdmin();
export { seedAdmin };
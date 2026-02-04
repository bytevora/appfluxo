import User from '@/models/User';
import { hashPassword } from './auth';
import fs from 'fs';
import path from 'path';

export async function seedAdmin() {
    try {
        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) return;

        console.log('Seeding admin user...');

        // Generate random password
        const password = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
        const email = 'admin@appfluxo.com';
        const hashedPassword = await hashPassword(password);

        await User.create({
            name: 'Admin User',
            email,
            password: hashedPassword,
            role: 'admin',
        });

        const credentials = `
ADMIN CREDENTIALS GENERATED ON ${new Date().toISOString()}
Email: ${email}
Password: ${password}
`;

        const filePath = path.join(process.cwd(), 'admin-credentials.txt');
        fs.writeFileSync(filePath, credentials);

        console.log(`Admin created. Credentials saved to ${filePath}`);
    } catch (error) {
        console.error('Error seeding admin:', error);
    }
}

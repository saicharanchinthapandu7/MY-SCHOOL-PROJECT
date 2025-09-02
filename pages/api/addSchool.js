import mysql from 'mysql2/promise';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Disable the default body parser
export const config = {
  api: {
    bodyParser: false,
  },
};

const ensureUploadDirExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
  }

  const uploadDir = path.join(process.cwd(), 'public/schoolImages');
  ensureUploadDirExists(uploadDir);

  const form = formidable({
    uploadDir,
    keepExtensions: true,
    filename: (name, ext, part) => {
      const cleanName = part.originalFilename.split('.')[0].replace(/[^a-zA-Z0-9]/g, '_');
      return `${cleanName}_${Date.now()}${ext}`;
    },
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ message: `Error parsing form data: ${err.message}` });
    }

    const getFieldValue = (field) => (Array.isArray(field) ? field[0] : field);

    const { name, address, city, state, contact, email_id } = {
      name: getFieldValue(fields.name),
      address: getFieldValue(fields.address),
      city: getFieldValue(fields.city),
      state: getFieldValue(fields.state),
      contact: getFieldValue(fields.contact),
      email_id: getFieldValue(fields.email_id),
    };

    const imageFile = files.image ? getFieldValue(files.image) : null;
    const imageName = imageFile ? path.basename(imageFile.filepath) : null;
    const contactNumber = contact ? parseInt(contact, 10) : null;

    if (!name || !address || !city || !state || !contactNumber || !email_id || !imageName) {
      return res.status(400).json({ message: 'Missing required fields or invalid contact number.' });
    }

    let connection;
    try {
      connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
      });

      const sql = `
        INSERT INTO schools (name, address, city, state, contact, image, email_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      const values = [name, address, city, state, contactNumber, imageName, email_id];

      await connection.execute(sql, values);

      res.status(200).json({ message: 'School added successfully!' });

    } catch (error) {
      console.error('--- DATABASE INSERTION ERROR ---');
      console.error('SQL Error Code:', error.code);
      console.error('SQL Error Message:', error.message);
      // **CRUCIAL CHANGE: Send the specific database error message to the frontend**
      res.status(500).json({ message: `Database operation failed: ${error.message}` });

    } finally {
      if (connection) {
        await connection.end();
      }
    }
  });
}

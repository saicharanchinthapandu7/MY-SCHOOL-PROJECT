

import mysql from 'mysql2/promise';

// This function handles the GET request to /api/getSchools
export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Create a connection to the database
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Sai@123',
      database: 'my_app_db',
    });

    // The SQL query to select the required fields from the schools table
    const query = 'SELECT id, name, address, city, image FROM schools';

    // Execute the query
    const [rows] = await connection.query(query);

    // Close the database connection
    await connection.end();

    // Send the fetched data as a JSON response
    res.status(200).json(rows);
  } catch (error) {
    // If there's an error, log it to the console and send a 500 status code
    console.error('Database query failed:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

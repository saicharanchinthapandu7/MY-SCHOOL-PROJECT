import { useEffect, useState } from 'react';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const response = await fetch('/api/getSchools');

        if (!response.ok) {
          throw new Error('Failed to fetch schools');
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          setSchools(data);
        } else {
          throw new Error('Data received was not in the expected format');
        }
      } catch (err) {
        setError(err.message);
        console.error("Error fetching schools:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchSchools();
  }, []);

  if (loading) {
    return <p>Loading schools...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Schools</h1>
      <div className="school-grid">
        {schools.length > 0 ? (
          schools.map(school => (
            // --- FIX: Use the school.id for the key prop ---
            <div key={school.id} className="school-card">
              <img src={`/schoolImages/${school.image}`} alt={school.name} />
              <h2>{school.name}</h2>
              <p>{school.address}</p>
              <p>{school.city}</p>
            </div>
          ))
        ) : (
          <p>No schools found in the database.</p>
        )}
      </div>
      <style jsx>{`
        .school-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        .school-card {
          border: 1px solid #ccc;
          padding: 10px;
          border-radius: 8px;
          text-align: center;
        }
        .school-card img {
          max-width: 100%;
          height: 150px;
          object-fit: cover;
        }
      `}</style>
    </div>
  );
}

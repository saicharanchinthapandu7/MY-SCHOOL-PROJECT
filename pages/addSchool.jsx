import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError(null);

    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'image') {
        formData.append(key, data.image[0]);
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      const response = await fetch('/api/addSchool', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        // **CRUCIAL CHANGE: This will now throw the detailed error from the API**
        throw new Error(result.message || 'An unknown error occurred.');
      }
      
      alert('School added successfully!');
      reset();
      
    } catch (error) {
      // **This will now display the detailed error in an alert and on the page**
      setServerError(error.message);
      alert(`Error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Add a New School</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        {serverError && <p style={{ color: 'red' }}>{serverError}</p>}
        
        <div style={{ marginBottom: '15px' }}>
          <label>School Name</label>
          <input {...register('name', { required: 'School name is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
        </div>

        {/* ... other form fields ... */}
        <div style={{ marginBottom: '15px' }}>
          <label>Address</label>
          <input {...register('address', { required: 'Address is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.address && <p style={{ color: 'red' }}>{errors.address.message}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>City</label>
          <input {...register('city', { required: 'City is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.city && <p style={{ color: 'red' }}>{errors.city.message}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>State</label>
          <input {...register('state', { required: 'State is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.state && <p style={{ color: 'red' }}>{errors.state.message}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Contact Number</label>
          <input type="tel" {...register('contact', { required: 'Contact number is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.contact && <p style={{ color: 'red' }}>{errors.contact.message}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email Address</label>
          <input type="email" {...register('email_id', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })} style={{ width: '100%', padding: '8px' }} />
          {errors.email_id && <p style={{ color: 'red' }}>{errors.email_id.message}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>School Image</label>
          <input type="file" {...register('image', { required: 'An image is required' })} style={{ width: '100%', padding: '8px' }} />
          {errors.image && <p style={{ color: 'red' }}>{errors.image.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          {isSubmitting ? 'Submitting...' : 'Add School'}
        </button>
      </form>
    </div>
  );
}

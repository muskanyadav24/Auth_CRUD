import { useState } from 'react';
import { Container, Form } from 'react-bootstrap';

function Register({ saveUser }) {

    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: ''});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({...formData, [name]: value});
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted', formData);
        if(formData.password !== formData.confirmPassword){
            alert('Passwords do not match');
            return;
        }
        setFormData({ name: '', email: '', password: '', confirmPassword: ''});
        saveUser(formData);
    }

    return (
        <Container className='my-5'>
            <h2>Register</h2>
            <Form onSubmit={handleSubmit}>

                <div className="col-12 d-flex py-2">
                    <div className='col-md-6 '>
                        <label>Name</label><br />
                        <input type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} className='w-100 p-2' required />
                    </div>
                    <div className='col-md-6'>
                        <label>Email</label><br />
                        <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} className='w-100 p-2' required />
                    </div>
                </div>
                <div className="col-12 d-flex py-2">
                    <div className='col-md-6'>
                        <label>Password</label><br />
                        <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} className='w-100 p-2' required />
                    </div>
                    <div className='col-md-6'>
                        <label>Confirm Password</label><br />
                        <input type="password" placeholder="Confirm Password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className='w-100 p-2' required />
                    </div>
                </div>
                <button type="submit" className='btn btn-primary'>Register</button>

            </Form>
        </Container>
    );
}

export default Register;
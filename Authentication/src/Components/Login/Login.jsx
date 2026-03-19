import { useState } from 'react';
import { Container, Form } from 'react-bootstrap';

function Login({ user, goToHome }) {

    const [formData, setFormData] = useState({ email: '', password: ''});

    const handleChangeLogin = (e) => {
        const { name, value } = e.target;
        setFormData({...formData, [name]: value});
    }

    const handleSubmitLogin = (e) => {
        e.preventDefault();
        if(formData.email === user.email && formData.password === user.password) {
            setFormData({ email: '', password: ''});
            goToHome();
        } else {
            alert('Invalid credentials');
        }
    }

    return (
        <Container className='my-5'>
            <h2>Login</h2>
            <Form onSubmit={handleSubmitLogin}>

                <div className="col-12 d-flex py-2">
                    <div className='col-md-6'>
                        <label>Email</label><br />
                        <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChangeLogin} className='w-100 p-2' required />
                    </div>
                </div>
                <div className="col-12 d-flex py-2">
                    <div className='col-md-6'>
                        <label>Password</label><br />
                        <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChangeLogin} className='w-100 p-2' required />
                    </div>
                </div>
                <button type="submit" className='btn btn-primary'>Login</button>

            </Form>
        </Container>
    );
}

export default Login;
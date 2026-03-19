import 'bootstrap/dist/css/bootstrap.min.css';

import { useState } from 'react';
import Home from './Components/Home/Home';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';

function App() {

  const [page, setPage] = useState('register');
  const [user, setUser] = useState(null);

  return (
    <>
      {page === 'register' &&
        <Register
          saveUser={(data) => {
            setUser(data);       // save user
            setPage('login');    // go to login
          }}
        />
      }

      {page === 'login' &&
        <Login
          user={user}
          goToHome={() => setPage('home')}
        />
      }

      {page === 'home' && <Home />}
    </>
  )
}

export default App

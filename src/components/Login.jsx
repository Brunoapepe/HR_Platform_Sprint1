import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Lock } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const loggedUser = login(username, password);

        if (loggedUser) {
            if (loggedUser.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            if (newAttempts >= 3) {
                setError('Cuenta bloqueada por 3 intentos fallidos. Contacta al administrador.');
            } else {
                setError(`Credenciales incorrectas. Intentos restantes: ${3 - newAttempts}`);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-blue-600 p-3 rounded-full">
                        <LogIn size={40} color="white" />
                    </div>
                    <h1 className="text-3xl font-bold mt-4">Plataforma RRHH</h1>
                    <p className="text-gray-500">Capital Humano</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-4 border rounded-xl mb-4 focus:outline-none focus:border-blue-500"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-4 border rounded-xl mb-4 focus:outline-none focus:border-blue-500"
                        required
                    />

                    {error && <p className="text-red-600 text-center mb-4">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition"
                        disabled={attempts >= 3}
                    >
                        Ingresar
                    </button>
                </form>

                <p className="text-center text-xs text-gray-400 mt-6">
                    Usuario de prueba: <strong>admin / 123</strong> o <strong>rrhh / 123</strong>
                </p>
            </div>
        </div>
    );
};

export default Login;
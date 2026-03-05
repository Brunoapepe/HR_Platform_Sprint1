import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold">Bienvenido, {user?.name}</h1>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700"
                    >
                        <LogOut size={20} /> Cerrar sesión
                    </button>
                </div>

                <div className="bg-white rounded-3xl p-10 shadow">
                    <h2 className="text-2xl mb-6">Dashboard {user?.role === 'admin' ? 'Administrador' : 'RRHH'}</h2>
                    <p className="text-gray-600">Sprint 1 completado correctamente según el Product Backlog.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
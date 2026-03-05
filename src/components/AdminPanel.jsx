import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, UserPlus } from 'lucide-react';

const AdminPanel = () => {
    const { user, logout } = useContext(AuthContext);
    const [users, setUsers] = useState([
        { id: 1, name: 'Bruno Alberto', username: 'admin', role: 'admin' },
        { id: 2, name: 'María López', username: 'rrhh', role: 'rrhh' },
        { id: 3, name: 'Carlos Ruiz', username: 'nominista', role: 'user' },
    ]);
    const [newName, setNewName] = useState('');
    const [newRole, setNewRole] = useState('user');

    const changeRole = (id, newRole) => {
        setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
        alert(`Rol de ${users.find(u => u.id === id).name} cambiado a ${newRole}`);
    };

    const addUser = () => {
        if (!newName) return;
        setUsers([...users, {
            id: Date.now(),
            name: newName,
            username: newName.toLowerCase().replace(/\s/g, ''),
            role: newRole
        }]);
        setNewName('');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold">Panel de Administración RRHH</h1>
                    <button onClick={logout} className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl">
                        <LogOut size={20} /> Salir
                    </button>
                </div>

                <div className="bg-white rounded-3xl shadow p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6">Gestión de Usuarios y Roles</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <input
                            type="text"
                            placeholder="Nombre del nuevo colaborador"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="p-4 border rounded-2xl"
                        />
                        <select
                            value={newRole}
                            onChange={(e) => setNewRole(e.target.value)}
                            className="p-4 border rounded-2xl"
                        >
                            <option value="admin">Administrador</option>
                            <option value="rrhh">RRHH</option>
                            <option value="user">Usuario</option>
                        </select>
                        <button onClick={addUser} className="bg-green-600 text-white rounded-2xl flex items-center justify-center gap-2">
                            <UserPlus size={24} /> Agregar usuario
                        </button>
                    </div>

                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="p-4 text-left">Nombre</th>
                                <th className="p-4 text-left">Usuario</th>
                                <th className="p-4 text-left">Rol actual</th>
                                <th className="p-4 text-center">Cambiar rol</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id} className="border-b">
                                    <td className="p-4">{u.name}</td>
                                    <td className="p-4">{u.username}</td>
                                    <td className="p-4 font-semibold">{u.role.toUpperCase()}</td>
                                    <td className="p-4 text-center">
                                        <select
                                            onChange={(e) => changeRole(u.id, e.target.value)}
                                            className="p-2 border rounded-xl"
                                            defaultValue={u.role}
                                        >
                                            <option value="admin">Admin</option>
                                            <option value="rrhh">RRHH</option>
                                            <option value="user">Usuario</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
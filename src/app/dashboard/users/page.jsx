"use client";

import { useEffect, useState } from "react";
import { usuariosService } from "@/api/usersService.js";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await usuariosService.list({ page: 1, pageSize: 20 });
      setUsers(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar usuario? Esta acción es irreversible.")) return;

    try {
      await usuariosService.delete(id);
      alert("Usuario eliminado");
      fetchUsers();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Usuarios</h1>

      <div className="mb-4">
        <button
          onClick={() => router.push("/dashboard/users/new")}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          + Nuevo usuario
        </button>

        <button
          onClick={fetchUsers}
          className="ml-2 px-3 py-1 bg-gray-600 text-white rounded"
          disabled={loading}
        >
          {loading ? "Cargando..." : "Refrescar"}
        </button>
      </div>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">Usuario</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Rol</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length ? (
            users.map((u) => (
              <tr key={u.id}>
                <td className="border p-2">{u.id}</td>
                <td className="border p-2">{u.username}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.role}</td>
                <td className="border p-2">
                  <button
                    className="mr-2 text-blue-600 underline"
                    onClick={() => router.push(`/dashboard/users/${u.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-600 underline"
                    onClick={() => handleDelete(u.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="border p-2 text-center">
                No hay usuarios
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

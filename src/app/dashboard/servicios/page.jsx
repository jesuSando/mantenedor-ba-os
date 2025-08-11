"use client";

import { useEffect, useState } from "react";
import { serviciosService } from "@/api/serviciosService.js";
import { useRouter } from "next/navigation";

export default function ServiciosPage() {
  const router = useRouter();

  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchServicios = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await serviciosService.list({ page: 1, pageSize: 20 });
      setServicios(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar servicio? Esta acción es irreversible.")) return;

    setDeletingId(id);
    try {
      await serviciosService.delete(id);
      alert("Servicio eliminado");
      fetchServicios();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Servicios</h1>

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => router.push("/dashboard/servicios/new")}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          + Nuevo servicio
        </button>
        <button
          onClick={fetchServicios}
          className="px-3 py-1 bg-gray-600 text-white rounded"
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
            <th className="border p-2">Nombre</th>
            <th className="border p-2">Tipo</th>
            <th className="border p-2">Precio</th>
            <th className="border p-2">Estado</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {servicios.length ? (
            servicios.map((servicio) => (
              <tr key={servicio.id}>
                <td className="border p-2">{servicio.id}</td>
                <td className="border p-2">{servicio.nombre}</td>
                <td className="border p-2">{servicio.tipo}</td>
                <td className="border p-2">${servicio.precio ? Number(servicio.precio).toFixed(2) : '0.00'}</td>
                <td className="border p-2">{servicio.estado}</td>
                <td className="border p-2">
                  <button
                    className="mr-2 text-blue-600 underline"
                    onClick={() => router.push(`/dashboard/servicios/${servicio.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-600 underline"
                    onClick={() => handleDelete(servicio.id)}
                    disabled={deletingId === servicio.id}
                  >
                    {deletingId === servicio.id ? "Eliminando..." : "Eliminar"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="border p-2 text-center">
                No hay servicios
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { cajasService } from "@/api/cajasService.js";
import { useRouter } from "next/navigation";

export default function CajasPage() {
  const router = useRouter();

  const [cajas, setCajas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchCajas = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await cajasService.list({ page: 1, pageSize: 20 });
      setCajas(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCajas();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar caja? Esta acción es irreversible.")) return;

    setDeletingId(id);
    try {
      await cajasService.delete(id);
      alert("Caja eliminada");
      fetchCajas();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Cajas</h1>

      <div className="mb-4">
        <button
          onClick={() => router.push("/dashboard/cajas/new")}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          + Nueva caja
        </button>

        <button
          onClick={fetchCajas}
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
            <th className="border p-2">Número Caja</th>
            <th className="border p-2">Nombre</th>
            <th className="border p-2">Estado</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {cajas.length ? (
            cajas.map((caja) => (
              <tr key={caja.id}>
                <td className="border p-2">{caja.id}</td>
                <td className="border p-2">{caja.numero_caja}</td>
                <td className="border p-2">{caja.nombre}</td>
                <td className="border p-2">{caja.estado}</td>
                <td className="border p-2">
                  <button
                    className="mr-2 text-blue-600 underline"
                    onClick={() => router.push(`/dashboard/cajas/${caja.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-600 underline"
                    onClick={() => handleDelete(caja.id)}
                    disabled={deletingId === caja.id}
                  >
                    {deletingId === caja.id ? "Eliminando..." : "Eliminar"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="border p-2 text-center">
                No hay cajas
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

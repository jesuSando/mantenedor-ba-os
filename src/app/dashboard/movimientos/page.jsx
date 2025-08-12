"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { movimientosService } from "@/api/movimientosService.js";

export default function MovimientosPage() {
  const [movimientos, setMovimientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchMovimientos = async () => {
    try {
      const res = await movimientosService.list();
      setMovimientos(res.data);
    } catch (error) {
      console.error("Error al obtener movimientos", error);
      alert("Error al obtener movimientos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovimientos();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("¿Seguro que quieres eliminar este movimiento?")) {
      try {
        await movimientosService.delete(id);
        fetchMovimientos();
      } catch (error) {
        alert("Error al eliminar");
      }
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Gestión de Movimientos</h1>
        <button
          onClick={() => router.push("/dashboard/movimientos/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Nuevo Movimiento
        </button>
      </div>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Fecha</th>
            <th className="p-2">Hora</th>
            <th className="p-2">Usuario</th>
            <th className="p-2">Servicio</th>
            <th className="p-2">Caja</th>
            <th className="p-2">Monto</th>
            <th className="p-2">Medio Pago</th>
            <th className="p-2">Código</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {movimientos.map((m) => (
            <tr key={m.id} className="border-t">
              <td className="p-2">{m.fecha}</td>
              <td className="p-2">{m.hora}</td>
              <td className="p-2">{m.usuario}</td>
              <td className="p-2">{m.servicio}</td>
              <td className="p-2">{m.numero_caja}</td>
              <td className="p-2">{m.monto}</td>
              <td className="p-2">{m.medio_pago}</td>
              <td className="p-2">{m.codigo}</td>
              <td className="p-2 flex gap-2">
                <button
                  onClick={() => router.push(`/dashboard/movimientos/${m.id}`)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

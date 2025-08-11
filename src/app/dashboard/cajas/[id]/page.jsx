"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { cajasService } from "@/api/cajasService.js";

export default function EditCajaPage() {
    const router = useRouter();
    const params = useParams();
    const cajaId = params.id;

    const [form, setForm] = useState({
        numero_caja: "",
        nombre: "",
        ubicacion: "",
        estado: "activa",
        descripcion: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCaja() {
            try {
                const data = await cajasService.get(cajaId);
                setForm({
                    numero_caja: data.numero_caja,
                    nombre: data.nombre,
                    ubicacion: data.ubicacion || "",
                    estado: data.estado || "activa",
                    descripcion: data.descripcion || "",
                });
            } catch (err) {
                setError("Error cargando caja: " + err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchCaja();
    }, [cajaId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.numero_caja || !form.nombre) {
            setError("Número de caja y nombre son obligatorios.");
            return;
        }

        setSaving(true);

        try {
            await cajasService.update(cajaId, form);
            alert("Caja actualizada correctamente");
            router.push("/dashboard/cajas");
        } catch (err) {
            setError("Error actualizando caja: " + err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Cargando datos de la caja...</p>;

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Editar Caja #{cajaId}</h1>

            {error && <p className="text-red-600 mb-2">{error}</p>}

            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
                <div>
                    <label htmlFor="numero_caja" className="block mb-1 font-semibold">
                        Número Caja
                    </label>
                    <input
                        type="text"
                        id="numero_caja"
                        name="numero_caja"
                        value={form.numero_caja}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="nombre" className="block mb-1 font-semibold">
                        Nombre
                    </label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="ubicacion" className="block mb-1 font-semibold">
                        Ubicación
                    </label>
                    <input
                        type="text"
                        id="ubicacion"
                        name="ubicacion"
                        value={form.ubicacion}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="estado" className="block mb-1 font-semibold">
                        Estado
                    </label>
                    <select
                        id="estado"
                        name="estado"
                        value={form.estado}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="activa">Activa</option>
                        <option value="inactiva">Inactiva</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="descripcion" className="block mb-1 font-semibold">
                        Descripción
                    </label>
                    <textarea
                        id="descripcion"
                        name="descripcion"
                        value={form.descripcion}
                        onChange={handleChange}
                        rows={3}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-2 bg-green-600 text-white rounded"
                    >
                        {saving ? "Guardando..." : "Guardar Cambios"}
                    </button>
                </div>
            </form>
        </div>
    );
}

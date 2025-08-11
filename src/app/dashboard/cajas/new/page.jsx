"use client";

import { useState } from "react";
import { cajasService } from "@/api/cajasService.js";
import { useRouter } from "next/navigation";

export default function NewCajaPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        numero_caja: "",
        nombre: "",
        ubicacion: "",
        estado: "activa",
        descripcion: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!form.numero_caja || !form.nombre) {
            setError("Número de caja y nombre son obligatorios.");
            setLoading(false);
            return;
        }

        try {
            await cajasService.create(form);
            alert("Caja creada correctamente.");
            router.push("/dashboard/cajas");
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Crear Nueva Caja</h1>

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
                        disabled={loading}
                        className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                        {loading ? "Creando..." : "Crear Caja"}
                    </button>
                </div>
            </form>
        </div>
    );
}

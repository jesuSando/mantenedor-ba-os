"use client";

import { useState, useEffect } from "react";
import { serviciosService } from "@/api/serviciosService.js";
import { useRouter, useParams } from "next/navigation";

export default function EditServicio() {
    const router = useRouter();
    const { id } = useParams();

    const [nombre, setNombre] = useState("");
    const [tipo, setTipo] = useState("");
    const [precio, setPrecio] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [estado, setEstado] = useState("activo");

    const [tipos, setTipos] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServicio = async () => {
            try {
                const data = await serviciosService.get(id);
                setNombre(data.nombre);
                setTipo(data.tipo);
                setPrecio(data.precio);
                setDescripcion(data.descripcion || "");
                setEstado(data.estado);
            } catch {
                alert("Error al cargar el servicio");
                router.push("/dashboard/servicios");
            } finally {
                setLoading(false);
            }
        };

        fetchServicio();
        serviciosService.getTipos().then(setTipos).catch(() => setTipos([]));
    }, [id, router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!nombre || !tipo || !precio) {
            setError("Nombre, tipo y precio son requeridos");
            return;
        }

        try {
            await serviciosService.update(id, { nombre, tipo, precio: parseFloat(precio), descripcion, estado });
            alert("Servicio actualizado");
            router.push("/dashboard/servicios");
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <p>Cargando...</p>;

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Editar Servicio</h1>

            {error && <p className="text-red-600 mb-2">{error}</p>}

            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
                <div>
                    <label>Nombre</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div>
                    <label>Tipo</label>
                    <select
                        value={tipo}
                        onChange={(e) => setTipo(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    >
                        <option value="">-- Selecciona tipo --</option>
                        {tipos.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Precio</label>
                    <input
                        type="number"
                        step="0.01"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div>
                    <label>Descripción</label>
                    <textarea
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        className="w-full border rounded p-2"
                    />
                </div>

                <div>
                    <label>Estado</label>
                    <select
                        value={estado}
                        onChange={(e) => setEstado(e.target.value)}
                        className="w-full border rounded p-2"
                    >
                        <option value="activo">Activo</option>
                        <option value="inactivo">Inactivo</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    Guardar cambios
                </button>
            </form>
        </div>
    );
}

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { movimientosService } from "@/api/movimientosService.js";

export default function EditMovimientoPage() {
    const params = useParams();
    const id = params.id;
    const router = useRouter();
    const [form, setForm] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await movimientosService.get(id);
                setForm(res.data);
            } catch (error) {
                alert("Error al obtener movimiento");
            }
        };
        fetchData();
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await movimientosService.update(id, form);
            alert("Movimiento actualizado con éxito");
            router.push("/dashboard/movimientos");
        } catch (error) {
            alert("Error al actualizar");
        }
    };

    if (!form) return <p>Cargando...</p>;

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Editar Movimiento</h1>
            <form onSubmit={handleSubmit} className="space-y-3">
                {Object.keys(form).map((field) => (
                    <input
                        key={field}
                        name={field}
                        placeholder={field}
                        value={form[field]}
                        onChange={handleChange}
                        className="border p-2 w-full"
                    />
                ))}
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    Actualizar
                </button>
            </form>
        </div>
    );
}

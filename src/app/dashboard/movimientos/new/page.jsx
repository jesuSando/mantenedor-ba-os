"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { movimientosService } from "@/api/movimientosService.js";

export default function NewMovimientoPage() {
    const [form, setForm] = useState({
        fecha: "",
        hora: "",
        id_usuario: "",
        id_servicio: "",
        numero_caja: "",
        monto: "",
        medio_pago: "",
        codigo: ""
    });
    const router = useRouter();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await movimientosService.create(form);
            alert("Movimiento creado con éxito");
            router.push("/dashboard/movimientos");
        } catch (error) {
            alert("Error al crear movimiento");
        }
    };

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Nuevo Movimiento</h1>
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
                    Guardar
                </button>
            </form>
        </div>
    );
}

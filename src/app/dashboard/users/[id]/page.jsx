"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { usuariosService } from "@/api/usersService.js";

export default function EditUserPage() {
    const router = useRouter();
    const params = useParams();
    const userId = params.id;

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        role: "cajero",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUser() {
            try {
                const data = await usuariosService.get(userId);
                setForm({
                    username: data.username,
                    email: data.email,
                    password: "", // vacío, si se llena se actualiza
                    role: data.role,
                });
            } catch (err) {
                setError("Error cargando usuario: " + err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, [userId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Validaciones básicas
        if (!form.username || !form.email || !form.role) {
            setError("Username, email y role son obligatorios.");
            return;
        }

        if (form.password && form.password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres si se proporciona.");
            return;
        }

        setSaving(true);

        try {
            const dataToUpdate = {
                username: form.username,
                email: form.email,
                role: form.role,
            };

            // Solo envía password si no está vacía
            if (form.password) {
                dataToUpdate.password = form.password;
            }

            await usuariosService.update(userId, dataToUpdate);
            alert("Usuario actualizado correctamente");
            router.push("/dashboard/users");
        } catch (err) {
            setError("Error actualizando usuario: " + err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Cargando datos del usuario...</p>;
    }

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Editar Usuario #{userId}</h1>

            {error && <p className="text-red-600 mb-2">{error}</p>}

            <form onSubmit={handleSubmit} className="max-w-md space-y-4">
                <div>
                    <label htmlFor="username" className="block mb-1 font-semibold">
                        Usuario
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block mb-1 font-semibold">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block mb-1 font-semibold">
                        Contraseña (dejar vacío para no cambiar)
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        minLength={6}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label htmlFor="role" className="block mb-1 font-semibold">
                        Rol
                    </label>
                    <select
                        id="role"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="admin">Admin</option>
                        <option value="cajero">Cajero</option>
                    </select>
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

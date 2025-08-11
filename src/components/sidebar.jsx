import Link from 'next/link';

function Sidebar() {
    return (
        <aside className="w-64 bg-gray-200 min-h-full p-4">
            <h2 className="text-xl font-bold mb-4">Navegación</h2>
            <ul className="space-y-2">
                <li><Link href="/dashboard" className="hover:text-blue-600">Inicio</Link></li>
                <li><Link href="/dashboard/users" className="hover:text-blue-600">Usuarios</Link></li>
                <li><Link href="/dashboard/cajas" className="hover:text-blue-600">Cajas</Link></li>
                <li><Link href="/dashboard/servicios" className="hover:text-blue-600">Servicios</Link></li>
                <li><Link href="/dashboard/movimientos" className="hover:text-blue-600">Movimientos</Link></li>
                <li><Link href="/dashboard/cierres" className="hover:text-blue-600">Aperturas y Cierres</Link></li>
            </ul>
        </aside>
    );
}

export default Sidebar;

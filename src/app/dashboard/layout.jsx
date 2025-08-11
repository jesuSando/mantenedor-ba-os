import Sidebar from "@/components/sidebar";
import Navbar from "@/components/navbar";

export const metadata = {
    title: 'Mantenedor Baños',
    description: 'Gestión de baños',
};

export default function DashboardLayout({ children }) {
    return (
        <div>
            <header>
                <Navbar />
            </header>
            <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 p-6 bg-gray-100">
                    {children}
                </main>
            </div>
        </div>
    );
}

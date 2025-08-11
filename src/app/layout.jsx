import "@/styles/globals.css";
import Sidebar from "@/components/sidebar";
import Navbar from "@/components/navbar";

export const metadata = {
    title: 'My Application',
    description: 'Aplicación de ejemplo con Next.js',
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="flex flex-col min-h-screen">
                <header>
                    <Navbar />
                </header>
                <div className="flex flex-1">
                    <Sidebar />
                    <main className="flex-1 p-6 bg-gray-100">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}

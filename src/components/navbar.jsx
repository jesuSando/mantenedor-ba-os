import ProfileButton from "./buttons";

function Navbar() {
    return (
        <nav className="flex items-center justify-between bg-gray-800 text-white p-4">
            <h1 className="text-lg font-bold">Mantenedor de Baños</h1>
            <div>
                <ProfileButton mensaje="Perfil" />
            </div>
        </nav>
    );
}

export default Navbar;

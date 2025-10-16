import Link from 'next/link';
import {
  Building2,
  LayoutDashboard,
  Building,
  CalendarCheck2,
  UserCog,
  BarChart2,
  UserCircle2,
} from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
            <Building2 className="w-6 h-6 text-blue-600" />
            Sistema de Reservas
          </Link>
        </div>
        
        {/* Enlaces de Navegación */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-950 hover:text-blue-600 font-semibold">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link href="/rooms" className="flex items-center gap-2 text-gray-950 hover:text-blue-600">
            <Building size={20} /> Salas
          </Link>
          <Link href="#" className="flex items-center gap-2 text-gray-950 hover:text-blue-600">
            <CalendarCheck2 size={20} /> Mis Reservas
          </Link>
          <Link href="#" className="flex items-center gap-2 text-gray-950 hover:text-blue-600">
            <UserCog size={20} /> Coordinador
          </Link>
          <Link href="#" className="flex items-center gap-2 text-gray-950 hover:text-blue-600">
            <BarChart2 size={20} /> Reportes
          </Link>
        </div>

        <div className="flex items-center">
          <button className="text-gray-600 hover:text-blue-600">
            <UserCircle2 size={28} />
          </button>
        </div>
      </nav>
    </header>
  );
}
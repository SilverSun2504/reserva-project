import Link from "next/link";
import Header from "@/app/components/landing/layout/Header";
import RoomCard from "@/app/components/landing/rooms/RoomCard";
import { Plus } from "lucide-react";

// Datos de demostración para las salas
const roomsData = [
  {
    name: "Sala Ejecutiva A",
    floor: 5,
    wing: "Norte",
    capacity: 12,
    equipment: ["Pantalla", "Proyector", "Videollamada", "Pizarra", "Audio"],
    imageUrl:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
  },
  {
    name: "Sala de Conferencias B",
    floor: 3,
    wing: "Sur",
    capacity: 20,
    equipment: ["Pantalla", "Proyector", "Videollamada", "Pizarra", "Audio"],
    imageUrl:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800",
  },
  {
    name: "Sala de Reuniones C",
    floor: 2,
    wing: "Este",
    capacity: 6,
    equipment: ["Pantalla", "Videollamada", "Pizarra"],
    imageUrl:
      "https://images.unsplash.com/photo-1582653291997-079a1c04e5a1?w=800",
  },
  {
    name: "Sala de Innovación D",
    floor: 4,
    wing: "Oeste",
    capacity: 8,
    equipment: ["Pantalla", "Proyector", "Videollamada", "Pizarra"],
    imageUrl:
      "https://images.unsplash.com/photo-1631246957572-0c49e4ee6ff4?w=800",
  },
  {
    name: "Sala de Capacitación E",
    floor: 1,
    wing: "Norte",
    capacity: 30,
    equipment: ["Pantalla", "Proyector", "Pizarra", "Audio"],
    imageUrl:
      "https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13?w=800",
  },
  {
    name: "Sala Privada F",
    floor: 3,
    wing: "Este",
    capacity: 4,
    equipment: ["Videollamada"],
    imageUrl:
      "https://images.unsplash.com/photo-1692133226337-55e513450a32?w=800",
  },
];

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="container mx-auto p-6">
        {/* Encabezado de la página */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Salas de Reuniones
            </h1>
            <p className="text-gray-500">
              Explora y gestiona las salas disponibles
            </p>
          </div>
          <Link
            href="/rooms/new"
            className="flex items-center gap-2 bg-blue-700 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-800 transition-colors"
          >
            <Plus size={20} />
            Nueva Sala
          </Link>
        </div>

        {/* Grid de Salas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roomsData.map((room) => (
            <RoomCard
              key={room.name}
              name={room.name}
              floor={room.floor}
              wing={room.wing}
              capacity={room.capacity}
              equipment={room.equipment}
              imageUrl={room.imageUrl}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    // Contenedor principal para centrar
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      
      {/* Tarjeta */}
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
        
        {/* Encabezado */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Crear Cuenta</h1>
          <p className="text-gray-500 mt-1">
            Modo Demo - Usa el login con usuarios de prueba
          </p>
        </div>

        {/* Caja de Información */}
        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 mb-6">
          <p className="text-gray-600 text-sm">
            Esta es una versión demo. Para probar la aplicación, ve a la página de
            login y usa uno de los usuarios de prueba disponibles.
          </p>
        </div>

        {/* Botón de Acción */}
        <Link
          href="/login"
          className="block w-full bg-blue-700 text-white py-2.5 rounded-md font-semibold hover:bg-blue-800 transition-colors"
        >
          Ir a Iniciar Sesión
        </Link>
      </div>
    </div>
  );
}
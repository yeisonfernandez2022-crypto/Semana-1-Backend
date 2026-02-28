// ============================================
// 1. Entidades principales del dominio SPA
// ============================================

// QUÉ: Interface que representa un servicio del spa (masaje, limpieza facial, etc.)
// PARA: Modelar los servicios que el spa ofrece a los clientes
// IMPACTO: Permite organizar precios, duración y disponibilidad de servicios
interface Servicio {
  id: number;
  nombre: string;
  categoria: CategoriaServicio;
  duracionMinutos: number;
  precio: number;
  estado: EstadoServicio;
}

// QUÉ: Interface que representa un terapeuta del spa
// PARA: Registrar quién realiza los servicios
// IMPACTO: Permite asignar reservas a terapeutas específicos
interface Terapeuta {
  id: number;
  nombre: string;
  especialidad: CategoriaServicio;
  activo: boolean;
}

// QUÉ: Interface que representa una reserva de un cliente
// PARA: Registrar citas entre cliente, servicio y terapeuta
// IMPACTO: Permite gestionar la agenda del spa
interface Reserva {
  id: number;
  cliente: string;
  servicioId: number;
  terapeutaId: number;
  fecha: string;
  estado: EstadoReserva;
}

// ============================================
// 2. Type unions y literales
// ============================================

// QUÉ: Estados posibles de un servicio
// PARA: Controlar si el servicio está disponible
// IMPACTO: Evita vender servicios deshabilitados
type EstadoServicio = 'activo' | 'inactivo';

// QUÉ: Categorías válidas del spa
// PARA: Clasificar servicios
// IMPACTO: Facilita filtros y organización
type CategoriaServicio =
  | 'masaje'
  | 'facial'
  | 'corporal'
  | 'estetica';

// QUÉ: Estados posibles de una reserva
// PARA: Controlar el flujo de las citas
// IMPACTO: Permite saber si está pendiente, confirmada o cancelada
type EstadoReserva =
  | 'pendiente'
  | 'confirmada'
  | 'cancelada';


// ============================================
// 3. Base de datos simulada (arrays)
// ============================================

const servicios: Servicio[] = [];
const reservas: Reserva[] = [];


// ============================================
// 4. Funciones tipadas
// ============================================

// QUÉ: Función para crear un nuevo servicio
// PARA: Registrar nuevos servicios del spa
// IMPACTO: Permite expandir el catálogo
function crearServicio(
  id: number,
  nombre: string,
  categoria: CategoriaServicio,
  duracionMinutos: number,
  precio: number
): Servicio {

  const nuevoServicio: Servicio = {
    id,
    nombre,
    categoria,
    duracionMinutos,
    precio,
    estado: 'activo'
  };

  servicios.push(nuevoServicio);

  return nuevoServicio;
}


// QUÉ: Función para listar todos los servicios
// PARA: Mostrar el catálogo completo
// IMPACTO: Permite visualizar servicios disponibles
function listarServicios(): Servicio[] {
  return servicios;
}


// QUÉ: Función para filtrar servicios por estado
// PARA: Ver solo activos o inactivos
// IMPACTO: Mejora la gestión administrativa
function filtrarServiciosPorEstado(
  estado: EstadoServicio
): Servicio[] {

  return servicios.filter(
    servicio => servicio.estado === estado
  );

}


// QUÉ: Función para crear una reserva
// PARA: Registrar citas de clientes
// IMPACTO: Permite gestionar agenda del spa
function crearReserva(
  id: number,
  cliente: string,
  servicioId: number,
  terapeutaId: number,
  fecha: string
): Reserva {

  const nuevaReserva: Reserva = {
    id,
    cliente,
    servicioId,
    terapeutaId,
    fecha,
    estado: 'pendiente'
  };

  reservas.push(nuevaReserva);

  return nuevaReserva;
}


// QUÉ: Función para listar reservas
// PARA: Consultar citas registradas
// IMPACTO: Permite control de agenda
function listarReservas(): Reserva[] {
  return reservas;
}


// QUÉ: Función para filtrar reservas por estado
// PARA: Saber cuáles están confirmadas o canceladas
// IMPACTO: Mejora la organización del spa
function filtrarReservasPorEstado(
  estado: EstadoReserva
): Reserva[] {

  return reservas.filter(
    reserva => reserva.estado === estado
  );

}


// ============================================
// 5. Datos de prueba
// ============================================

console.log('Crear servicios:');

console.log(
  crearServicio(
    1,
    'Masaje relajante',
    'masaje',
    60,
    80000
  )
);

console.log(
  crearServicio(
    2,
    'Limpieza facial',
    'facial',
    45,
    60000
  )
);


console.log('\nListar servicios:');
console.log(listarServicios());


console.log('\nServicios activos:');
console.log(
  filtrarServiciosPorEstado('activo')
);


console.log('\nCrear reserva:');

console.log(
  crearReserva(
    1,
    'Carlos Pérez',
    1,
    101,
    '2026-03-01'
  )
);


console.log('\nListar reservas:');
console.log(listarReservas());


console.log('\nReservas pendientes:');
console.log(
  filtrarReservasPorEstado('pendiente')
);


// ============================================
// RESUMEN FINAL
// ============================================

// QUÉ:
// Se modelaron las entidades Servicio, Terapeuta y Reserva usando interfaces y tipos.

// PARA:
// Representar el funcionamiento de un centro de spa en un sistema.

// IMPACTO:
// Permite organizar servicios, gestionar reservas y mantener control estructurado del negocio.


console.log('\n🚦 Sistema de SPA funcionando correctamente.');
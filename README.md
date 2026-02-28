# 🏛️ Proyecto Semanal: Modelado de Entidades – Centro de Spa

## 📌 Descripción

Este proyecto implementa el modelado de entidades para un **Centro de Spa**, permitiendo gestionar servicios de masajes y estética, terapeutas y reservas mediante el uso de **TypeScript**.

Se aplican conceptos clave como:

* Interfaces
* Type unions
* Type literals
* Funciones tipadas
* Modelado de entidades

El objetivo es representar la estructura básica de un sistema real de gestión de spa.

---

## 🎯 Objetivos

**QUÉ:**
Modelar las entidades principales de un centro de spa usando TypeScript.

**PARA:**
Representar servicios, terapeutas y reservas dentro de un sistema estructurado.

**IMPACTO:**
Permite organizar la información del negocio, mejorar el control de reservas y facilitar el desarrollo de sistemas más complejos en el futuro.

---

## 🧩 Entidades implementadas

### Servicio

Representa los tratamientos ofrecidos por el spa.

**Propiedades:**

* id
* nombre
* categoria
* duracionMinutos
* precio
* estado

---

### Terapeuta

Representa el personal que realiza los servicios.

**Propiedades:**

* id
* nombre
* especialidad
* activo

---

### Reserva

Representa una cita agendada por un cliente.

**Propiedades:**

* id
* cliente
* servicioId
* terapeutaId
* fecha
* estado

---

## 🧪 Funciones implementadas

* Crear servicios
* Listar servicios
* Filtrar servicios por estado
* Crear reservas
* Listar reservas
* Filtrar reservas por estado

---

## 🛠️ Tecnologías utilizadas

* TypeScript
* Node.js
* TSX

---

## ▶️ Cómo ejecutar el proyecto

1. Instalar dependencias:

```
npm install
```

2. Ejecutar el proyecto:

```
npm start
```

---

## 📂 Estructura del proyecto

```
3-proyecto
│
├── starter
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📊 Ejemplo de uso

El sistema permite crear servicios como:

* Masaje relajante
* Limpieza facial

Y registrar reservas de clientes.

---

## 👨‍💻 Autor

Yeison Fernandez
Tecnólogo en Desarrollo de Software – SENA

---

## ✅ Resultado

Se logró implementar un modelo funcional utilizando buenas prácticas de tipado, permitiendo representar el funcionamiento básico de un centro de spa.

"use strict"
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


const configuracion = Object.freeze({
    iva: 0.10,
    moneda: {
        codigo: "EUR"
    }
});

const nombre = "Acasa";
const cif = "B12345678";
const ciudad = "Bucharest";
const numero = 12;
const mesa = {
    numero: numero,
    zona: ["Terraza", "Salón"]  
};

const cuenta = {
    numeroCuenta: "A-2026-0022",
    fecha: "2026-12-02",
    cliente: {
        nombre: "Ana García",
        nif: "12345678A",
        email: "ana@example.com"
    },
    mesa,
    concepto: "Menú del día",
    comensales: 22,
    precioUnitario: 25,
    zona: mesa.zona[0],
    pagada: true
}
console.log(cuenta.numeroCuenta);
console.log(cuenta["precioUnitario"]);
console.log(cuenta.cliente.email);

const campo = "comensales";
console.log(cuenta[campo]);
console.log(cuenta.campo);

cuenta.comensales = 4;
cuenta.formaPago = "Tarjeta";
cuenta.notaInterna = "Revisar el stock";
delete cuenta.notaInterna;

const importe = cuenta.comensales * cuenta.precioUnitario;

pintarFicha("#ficha-principal", `Cuenta ${cuenta.numeroCuenta}`, {
    Fecha: cuenta.fecha,
    Cliente: cuenta.cliente.nombre,
    Email: cuenta.cliente.email,
    Mesa: cuenta.mesa.numero,
    Zona: cuenta.zona,
    Concepto: cuenta.concepto,
    Comensales: cuenta.comensales,
    "Precio unitario": `${cuenta.precioUnitario} ${configuracion.moneda.codigo}`,
    Importe: `${importe} ${configuracion.moneda.codigo}`,
    Pagada: cuenta.pagada ? "Sí" : "No",
    "Tipo de pago": cuenta.formaPago
});

/* La copia superficial se queda corta porque tiene un límite, solo copia el primer nivel*/

const copiaSuperficial = { ...cuenta, numeroCuenta: "A-2026-0023" };
console.log(copiaSuperficial === cuenta);
console.log(copiaSuperficial.mesa === cuenta.mesa);

const duplicado = structuredClone(cuenta);
duplicado.numeroCuenta = "A-2026-0023";
duplicado.mesa.numero = "2";
duplicado.mesa.zona[0] = "Salón";
duplicado.cliente.email = "ana.garcia@example.com";

console.log(cuenta.cliente.email);
console.log(duplicado.cliente.email);


pintarFicha("#oferta", `Cuenta ${duplicado.numeroCuenta}`, {
    Nombre: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    Concepto: duplicado.concepto,
    Mesa: duplicado.mesa.numero,
    Zona: duplicado.mesa.zona[0],
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { avancePonderado, riesgo, vencidas, type ActividadAvance } from "../src/lib/avance.ts";

const hoy = new Date("2026-12-15");
const dia = (d: string) => new Date(d);

const curso = (estados: (ActividadAvance["estadoEvidencia"])[]): ActividadAvance[] => [
  { ponderacion: 30, fechaLimite: dia("2026-12-01"), estadoEvidencia: estados[0] },
  { ponderacion: 30, fechaLimite: dia("2026-12-10"), estadoEvidencia: estados[1] },
  { ponderacion: 40, fechaLimite: dia("2026-12-30"), estadoEvidencia: estados[2] },
];

test("el avance pondera solo evidencias aprobadas", () => {
  assert.equal(avancePonderado(curso(["APROBADA", "PENDIENTE", undefined])), 30);
  assert.equal(avancePonderado([]), 0);
});

test("cuenta como vencidas las actividades sin ninguna entrega", () => {
  assert.equal(vencidas(curso([undefined, undefined, undefined]), hoy), 2);
  assert.equal(vencidas(curso(["APROBADA", "OBSERVADA", undefined]), hoy), 0);
});

test("dos entregas vencidas es riesgo alto", () => {
  assert.equal(riesgo(curso([undefined, undefined, undefined]), dia("2026-12-14"), hoy), "ALTO");
});

test("al día pero sin contacto del tutor en dos semanas es riesgo medio", () => {
  assert.equal(riesgo(curso(["APROBADA", "APROBADA", undefined]), dia("2026-11-20"), hoy), "MEDIO");
});

test("al día y con seguimiento reciente es riesgo bajo", () => {
  assert.equal(riesgo(curso(["APROBADA", "APROBADA", undefined]), dia("2026-12-12"), hoy), "BAJO");
});

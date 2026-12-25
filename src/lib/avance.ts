export type Riesgo = "ALTO" | "MEDIO" | "BAJO";

export interface ActividadAvance {
  ponderacion: number; // 0 a 100
  fechaLimite: Date;
  estadoEvidencia?: "PENDIENTE" | "APROBADA" | "OBSERVADA";
}

/** Avance ponderado: suma la ponderación de las actividades con evidencia aprobada. */
export function avancePonderado(actividades: ActividadAvance[]): number {
  const total = actividades.reduce((s, a) => s + a.ponderacion, 0);
  if (total === 0) return 0;
  const logrado = actividades.filter((a) => a.estadoEvidencia === "APROBADA").reduce((s, a) => s + a.ponderacion, 0);
  return Math.round((logrado / total) * 1000) / 10;
}

/** Actividades cuya fecha límite pasó y no tienen evidencia aprobada ni pendiente de revisión. */
export function vencidas(actividades: ActividadAvance[], hoy: Date): number {
  return actividades.filter((a) => a.fechaLimite < hoy && !a.estadoEvidencia).length;
}

/** Nivel de riesgo de un postulante según entregas vencidas, avance esperado y contacto del tutor. */
export function riesgo(actividades: ActividadAvance[], ultimoContacto: Date | null, hoy: Date): Riesgo {
  const atrasadas = vencidas(actividades, hoy);
  const avance = avancePonderado(actividades);
  const esperado = actividades.filter((a) => a.fechaLimite < hoy).reduce((s, a) => s + a.ponderacion, 0);
  const diasSinContacto = ultimoContacto ? (hoy.getTime() - ultimoContacto.getTime()) / 86_400_000 : Infinity;

  if (atrasadas >= 2 || avance + 30 < esperado) return "ALTO";
  if (atrasadas === 1 || avance < esperado || diasSinContacto > 14) return "MEDIO";
  return "BAJO";
}

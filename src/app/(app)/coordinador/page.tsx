import { avancePonderado, riesgo, type ActividadAvance } from "@/lib/avance.ts";

const hoy = new Date();
const enDias = (n: number) => new Date(hoy.getTime() + n * 86_400_000);
const actividades = (e: (ActividadAvance["estadoEvidencia"])[]): ActividadAvance[] => [
  { ponderacion: 30, fechaLimite: enDias(-14), estadoEvidencia: e[0] },
  { ponderacion: 30, fechaLimite: enDias(-4), estadoEvidencia: e[1] },
  { ponderacion: 40, fechaLimite: enDias(10), estadoEvidencia: e[2] },
];

// Datos de ejemplo; en la app real salen de Prisma.
const POSTULANTES = [
  { nombre: "Postulante A", acts: actividades(["APROBADA", "APROBADA", undefined]), contacto: enDias(-3) },
  { nombre: "Postulante B", acts: actividades(["APROBADA", undefined, undefined]), contacto: enDias(-20) },
  { nombre: "Postulante C", acts: actividades([undefined, undefined, undefined]), contacto: null },
];

export default function Coordinador() {
  return (
    <main>
      <h1>Tablero de coordinación</h1>
      <table>
        <thead><tr><th>Postulante</th><th>Avance</th><th>Riesgo</th></tr></thead>
        <tbody>
          {POSTULANTES.map((p) => {
            const r = riesgo(p.acts, p.contacto, hoy);
            return (
              <tr key={p.nombre}>
                <td>{p.nombre}</td>
                <td>{avancePonderado(p.acts)} %</td>
                <td><span className={`riesgo ${r}`}>{r}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}

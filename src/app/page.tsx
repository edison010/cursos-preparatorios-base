const ROLES = [
  { href: "/postulante", titulo: "Postulante", texto: "Tus actividades, fechas límite y avance." },
  { href: "/tutor", titulo: "Tutor", texto: "Revisa evidencias y registra seguimientos." },
  { href: "/coordinador", titulo: "Coordinación", texto: "Avance por curso y casos en riesgo." },
];

export default function Inicio() {
  return (
    <main>
      <h1>Cursos preparatorios</h1>
      <p>Seguimiento de postulantes a programas de maestría.</p>
      <div className="tarjetas">
        {ROLES.map((r) => (
          <a key={r.href} href={r.href} className="tarjeta"><h3>{r.titulo}</h3><p>{r.texto}</p></a>
        ))}
      </div>
    </main>
  );
}

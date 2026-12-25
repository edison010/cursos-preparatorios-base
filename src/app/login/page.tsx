export default function Login() {
  return (
    <main style={{ maxWidth: 380 }}>
      <h1>Ingresar</h1>
      <form style={{ display: "grid", gap: 12 }}>
        <input name="correo" type="email" placeholder="Correo institucional" required />
        <input name="clave" type="password" placeholder="Contraseña" required />
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}

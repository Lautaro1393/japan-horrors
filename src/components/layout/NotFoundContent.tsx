import Link from "next/link";

export function NotFoundContent() {
  return (
    <div className="wrap not-found">
      <div className="mono">404</div>
      <h1>Página no encontrada</h1>
      <p>
        La ruta que buscás no existe o todavía no está publicada. Podés volver
        al inicio o consultar la biblioteca.
      </p>
      <div className="home-actions">
        <Link className="btn-primary" href="/es">
          Volver al inicio →
        </Link>
        <Link className="btn-secondary" href="/es/biblioteca">
          Consultar la biblioteca
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="contenedor py-24">
      <h1 className="t2">Esta página no existe</h1>
      <p className="mt-4 leading-7">Puede que el enlace haya cambiado. Busca lo que necesitas en la lista de tratamientos.</p>
      <Link href="/tratamientos" className="enlace mt-6 inline-block">
        Ver tratamientos
      </Link>
    </section>
  );
}

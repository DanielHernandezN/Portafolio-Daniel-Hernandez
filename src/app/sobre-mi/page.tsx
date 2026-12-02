import Image from "next/image";
import Link from "next/link";

export default function SobreMi() {
  return (
    <main className="bg-abyss text-slate-100">
      <div className="mx-auto max-w-[1100px] px-6 py-10 md:px-10">
        <Link
          href="/"
          className="text-sm text-accent underline decoration-accent/60 underline-offset-4 hover:text-slate-100"
        >
          ← Volver
        </Link>

        {/* Presentación: foto + titular */}
        <div className="mt-10 flex flex-col items-center gap-8 md:flex-row md:items-start">
          <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded border border-line bg-panel sm:max-w-xs">
            <Image
              src="/images/perfil.png"
              alt="Foto de Daniel Hernández Norambuena"
              fill
              sizes="(min-width: 768px) 320px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs font-medium tracking-[0.25em]">SOBRE MI</p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
              Daniel Antonio Hernández Norambuena
            </h1>
            <p className="mt-4 leading-relaxed text-mist">
              Desarrollador Web y funcionario de Carabineros de Chile.
            </p>
            <p className="mt-2 text-sm tracking-wide text-accent">
              Desde la Región de La Araucanía, Chile — para el mundo.
            </p>
          </div>
        </div>

        {/* Historia */}
        <section className="mt-12 max-w-3xl">
          <h2 className="text-xs font-medium tracking-[0.25em]">SOBRE MÍ</h2>
          <div className="mt-4 space-y-4 text-justify leading-relaxed text-mist">
            <p>
              Soy Daniel Hernández Norambuena, funcionario activo de Carabineros
              de Chile, con más de 13 años de trayectoria profesional. Durante
              este tiempo he desarrollado competencias como disciplina,
              liderazgo, comunicación efectiva, responsabilidad, adaptación y
              resolución de problemas en entornos de alta exigencia.
            </p>
            <p>
              Paralelamente a mi carrera institucional, he orientado mi
              desarrollo profesional hacia la tecnología, obteniendo el
              Certificado en Desarrollo y Gestión de Software del Instituto
              Profesional IPG. Mi formación comprende bases de datos
              relacionales, ingeniería de software, programación Frontend,
              Backend y programación orientada a objetos.
            </p>
            <p>
              Actualmente estoy enfocado en el desarrollo web, creando
              aplicaciones y soluciones digitales mediante tecnologías como
              JavaScript, TypeScript, React, Next.js y MySQL.
            </p>
            <p>
              He llevado estos conocimientos a la práctica mediante proyectos
              personales como SIGED y Guardia Virtual, iniciativas que me
              permiten enfrentar desafíos reales, fortalecer mis habilidades
              técnicas y seguir creciendo como desarrollador.
            </p>
            <p className="text-sm">
              Además, trabajo con HTML, CSS, Tailwind CSS, Node.js, SQL, Vercel
              y GitHub.
            </p>
            <p>
              Mi objetivo es participar en proyectos y colaboraciones remotas o
              freelance, aportando responsabilidad, compromiso y conocimientos
              tecnológicos, mientras continúo desarrollando mi carrera
              institucional en Carabineros de Chile.
            </p>
          </div>
        </section>

        {/* Experiencia */}
        <section className="mt-12 max-w-3xl pb-16">
          <h2 className="text-xs font-medium tracking-[0.25em]">
            EXPERIENCIA
          </h2>
          <ul className="mt-4 space-y-4 text-mist">
            <li className="rounded border border-line bg-panel p-5">
              <p className="font-semibold text-slate-100">
                Desarrollo web — React / Next.js / TypeScript
              </p>
              <p className="mt-1 text-sm">
                Aplicaciones funcionales, bases de datos con Prisma y buenas
                prácticas de desarrollo.
              </p>
            </li>
            <li className="rounded border border-line bg-panel p-5">
              <p className="font-semibold text-slate-100">
                Carabineros de Chile — 13+ años
              </p>
              <p className="mt-1 text-sm">
                Disciplina, adaptación, análisis y resolución de problemas en
                entornos exigentes.
              </p>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}

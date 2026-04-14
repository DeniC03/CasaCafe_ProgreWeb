"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

function PublicHeader({ isLogin = false }: { isLogin?: boolean }) {

  const router = useRouter();

  return (

    <header className="sticky top-0 z-50 backdrop-blur bg-amber-900/80 border-b border-amber-800">

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">


        {/* Logo */}

        <button
          type="button"
          onClick={() => router.push("/")}
          className="font-bold text-xl tracking-tight text-white hover:text-amber-300 transition"
        >
          Casa<span className="text-amber-300">Café</span>
        </button>


        {/* NAV */}

        <nav className="ml-8 hidden md:flex gap-6 text-sm text-amber-100">

          <Link href="/" className="hover:text-white">
            Inicio
          </Link>

          <Link href="#menu" className="hover:text-white">
            Menú
          </Link>

          <Link href="#experiencia" className="hover:text-white">
            Experiencia
          </Link>

          <Link href="#horarios" className="hover:text-white">
            Horarios
          </Link>

        </nav>


        {/* BOTONES DERECHA */}

        <div className="ml-auto flex items-center gap-2">

          {!isLogin && (

            <Link
              href="/login"
              className="inline-flex items-center rounded-xl hover:bg-amber-300 hover:text-slate-900 text-white font-semibold px-4 py-2 text-sm"
            >
              Iniciar sesión
            </Link>

          )}

          <Link
            href="/signup"
            className="inline-flex items-center rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 font-semibold px-4 py-2 text-sm"
          >
            Regístrate
          </Link>

        </div>

      </div>

    </header>

  );

}

export default PublicHeader;

export default function Home() {
  return (
    <main className="p-10 space-y-10">

      {/* HERO */}
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-bold">Casa Café</h1>

        <p className="text-lg text-gray-600">
          Café artesanal • Pan recién horneado • Toluca
        </p>

        <h2 className="text-2xl">
          Tu pausa perfecta para disfrutar café y relajarte
        </h2>

        <p className="text-gray-500">
          Café espresso, frappés, waffles, postres y desayunos en un ambiente
          cómodo con WiFi y área de estudio.
        </p>
      </section>


      {/* SERVICIOS */}
      <section className="grid grid-cols-3 gap-5">

        <div className="border rounded-xl p-5 shadow">
          <h3 className="font-bold">100% Café artesanal</h3>
          <p>Bebidas calientes preparadas al momento</p>
        </div>

        <div className="border rounded-xl p-5 shadow">
          <h3 className="font-bold">WiFi y área de estudio</h3>
          <p>Ideal para estudiantes y trabajo remoto</p>
        </div>

        <div className="border rounded-xl p-5 shadow">
          <h3 className="font-bold">Ambiente familiar</h3>
          <p>Espacio cómodo con música y terraza</p>
        </div>

      </section>


      {/* MENÚ */}
      <section className="space-y-4">

        <h2 className="text-3xl font-bold">Nuestro menú</h2>

        <div className="grid grid-cols-3 gap-5">

          <div className="border rounded-xl p-5 shadow">
            <h3 className="font-bold">Café caliente</h3>
            <p>Espresso, americano, latte</p>
          </div>

          <div className="border rounded-xl p-5 shadow">
            <h3 className="font-bold">Bebidas frías</h3>
            <p>Frappés y bebidas refrescantes</p>
          </div>

          <div className="border rounded-xl p-5 shadow">
            <h3 className="font-bold">Postres y snacks</h3>
            <p>Pan dulce, waffles y postres caseros</p>
          </div>

        </div>

      </section>


      {/* EXPERIENCIA */}
      <section className="space-y-3">

        <h2 className="text-3xl font-bold">
          La experiencia Casa Café
        </h2>

        <ul className="list-disc pl-10 text-gray-600">

          <li>Ambiente relajado y cómodo</li>
          <li>WiFi estable y área de estudio</li>
          <li>Música agradable</li>
          <li>Terraza disponible</li>
          <li>Servicio para llevar</li>

        </ul>

      </section>


      {/* HORARIOS */}
      <section>

        <h2 className="text-3xl font-bold">
          Horarios
        </h2>

        <p>Lunes a Viernes: 8:00 am – 9:00 pm</p>

        <p>Sábado y Domingo: 9:00 am – 10:00 pm</p>

      </section>

    </main>
  );
}


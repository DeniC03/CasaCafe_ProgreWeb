export default function Dashboard() {

  const clientes = 28;
  const pedidosHoy = 15;
  const productos = 18;
  const ventasHoy = 2450;

  return (

    <main className="p-10 space-y-6 bg-amber-50 min-h-screen">

      <h1 className="text-4xl font-bold text-amber-900">
        Panel Administrativo - Casa Café
      </h1>

      <p className="text-amber-700">
        Control general del sistema de la cafetería en Toluca
      </p>


      {/* TARJETAS */}

      <section className="grid md:grid-cols-4 gap-5">

        <div className="border border-amber-200 bg-white rounded-xl p-5 shadow">

          <h2 className="text-lg font-bold text-amber-900">
            Clientes registrados
          </h2>

          <p className="text-3xl text-amber-700">
            {clientes}
          </p>

        </div>


        <div className="border border-amber-200 bg-white rounded-xl p-5 shadow">

          <h2 className="text-lg font-bold text-amber-900">
            Pedidos hoy
          </h2>

          <p className="text-3xl text-amber-700">
            {pedidosHoy}
          </p>

        </div>


        <div className="border border-amber-200 bg-white rounded-xl p-5 shadow">

          <h2 className="text-lg font-bold text-amber-900">
            Productos disponibles
          </h2>

          <p className="text-3xl text-amber-700">
            {productos}
          </p>

        </div>


        <div className="border border-amber-200 bg-white rounded-xl p-5 shadow">

          <h2 className="text-lg font-bold text-amber-900">
            Ventas estimadas
          </h2>

          <p className="text-3xl text-amber-700">
            ${ventasHoy}
          </p>

        </div>

      </section>



      {/* PRODUCTOS PRINCIPALES */}

      <section className="space-y-4">

        <h2 className="text-2xl font-bold text-amber-900">
          Productos principales
        </h2>

        <ul className="list-disc pl-10 text-amber-700">

          <li>Café espresso</li>
          <li>Frappés</li>
          <li>Pan dulce</li>
          <li>Waffles</li>
          <li>Postres</li>
          <li>Bebidas frías</li>
          <li>Desayunos</li>
          <li>Snacks</li>

        </ul>

      </section>

    </main>

  );

}



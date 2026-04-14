export default function Usuarios() {

  const clientes = [

    { id: 1, nombre: "Ana López", correo: "ana@email.com" },
    { id: 2, nombre: "Carlos Ramírez", correo: "carlos@email.com" },
    { id: 3, nombre: "María Hernández", correo: "maria@email.com" },
    { id: 4, nombre: "Luis Martínez", correo: "luis@email.com" }

  ];

  return (

    <main className="p-10 bg-amber-50 min-h-screen space-y-6">

      <h1 className="text-4xl font-bold text-amber-900">
        Clientes registrados - Casa Café
      </h1>

      <p className="text-amber-700">
        Lista de clientes registrados en el sistema
      </p>


      {/* TABLA */}

      <section className="bg-white border border-amber-200 rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-amber-200 text-amber-900">

            <tr>

              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Nombre</th>
              <th className="p-4 text-left">Correo</th>

            </tr>

          </thead>


          <tbody>

            {clientes.map((cliente) => (

              <tr
                key={cliente.id}
                className="border-t hover:bg-amber-50 transition"
              >

                <td className="p-4">{cliente.id}</td>
                <td className="p-4">{cliente.nombre}</td>
                <td className="p-4">{cliente.correo}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </section>

    </main>

  );

}

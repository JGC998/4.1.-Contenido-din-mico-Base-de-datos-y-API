// src/app/page.js (Modificado)

import Link from "next/link";

async function Home() {

  // await delay(100)

  return (
    <section className="min-h-screen max-w-[1024px] mx-auto px-10">
      
      <h1 className='py-10 text-4xl text-blue-500 text-center border-b-4 border-b-blue-500'>
        NextJS: contenido dinámico
      </h1>
      
      <h2 className='mb-20 py-5 text-3xl text-blue-500 text-center border-b-2 border-b-blue-500'>
          Gestión de Productos
      </h2>

      <div className="h-[400px] flex flex-col gap-10 justify-center content-center">
        

        <div className="flex flex-col items-center">
          <Link href="/productos-db" className="block text-2xl text-blue-400 font-bold">
            BASE DE DATOS
          </Link>
          <p>Requisitos previos: <span className="font-bold">Deberás tener una servidor MySQL para la DB local.</span></p>
        </div>

        <div className="flex flex-col items-center">
          <Link href="/productos-api" className="block text-2xl text-blue-400 font-bold">
            API REST
          </Link>
          <p>Requisitos previos: <span className="font-bold">Deberás tener un servidor JSON para la API local.</span></p>
        </div>
        
        <h2 className='py-5 text-3xl text-blue-500 text-center border-b-2 border-b-blue-500'>
          Gestión de Clientes
        </h2>
        
        <div className="flex flex-col items-center">
          <Link href="/clientes-db" className="block text-2xl text-purple-400 font-bold">
            CLIENTES (BASE DE DATOS)
          </Link>
          <p>Gestión CRUD para la tabla <span className="font-bold">clientes</span> de MySQL.</p>
        </div>

        <div className="flex flex-col items-center">
          <Link href="/clientes-api" className="block text-2xl text-purple-400 font-bold">
            CLIENTES (API REST)
          </Link>
          <p>Gestión CRUD para la colección <span className="font-bold">clientes</span> del JSON Server.</p>
        </div>

      </div>
    </section>
  )
}

export default Home
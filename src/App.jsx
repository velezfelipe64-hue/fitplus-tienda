export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="p-6 bg-black text-white text-center text-3xl font-bold">
        FitPlus Store
      </header>

      <section className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Ropa Urbana y Deportiva</h1>
        <p className="text-gray-600">Calidad, estilo y envíos a todo el país.</p>
        <a 
          href="https://wa.me/573001112233" 
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-lg"
        >
          Comprar por WhatsApp
        </a>
      </section>

      <footer className="p-4 text-center text-gray-500 text-sm">
        © 2025 FitPlus. Todos los derechos reservados.
      </footer>
    </div>
  )
}

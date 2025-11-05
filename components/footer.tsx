export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo Section */}
          <div>
            <img
              src="/images/design-mode/logo%202.png"
              alt="Linear Planejados"
              className="h-14 object-contain mb-4"
            />
            <p className="text-gray-400 text-sm">Há 30 anos transformando espaços em obras de arte.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-red-600 transition text-sm">
                  Início
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-red-600 transition text-sm">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-red-600 transition text-sm">
                  Projetos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+556498167518" className="text-gray-400 hover:text-red-600 transition">
                  (64) 98167-5180
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/linear_planejados_iub"
                  className="text-gray-400 hover:text-red-600 transition"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Linear Planejados. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Hero() {
  const heroImageUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-lbq7N7jHZQtD3aZOwLC1QSPPPnDaSB.jpg" // Imagem da Cozinha Moderna

  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      {/* Imagem de Fundo e Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImageUrl}
          alt="Projeto de Cozinha Moderna da Linear Planejados"
          className="w-full h-full object-cover"
        />
        {/* Overlay escuro para garantir legibilidade */}
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      {/* Conteúdo de Texto (por cima da imagem/overlay) */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-pretty">
          Seu sonho, nosso projeto. A transformação começa aqui.
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto text-pretty">
          Há 30 anos em Itumbiara e região, unindo design, qualidade e consultoria de arquitetos em projetos 3D.
        </p>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-10 text-lg transition-colors rounded">
          Solicite seu Orçamento Gratuito
        </button>
      </div>
    </section>
  )
}

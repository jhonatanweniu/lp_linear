// 1. Importe o 'Compass' junto com os outros ícones
import { Award, Cable as Cube, Compass } from "lucide-react"

// Vamos criar os blocos de conteúdo aqui
const featureBlocks = [
  {
    id: 1,
    title: "Linear Planejados: 30 Anos de Excelência",
    description: "Mais do que móveis, criamos legados. Há três décadas em Itumbiara e região, nossa paixão é transformar espaços com design e precisão. Contamos com arquitetos próprios para garantir que cada detalhe, do primeiro esboço à montagem final, seja sinônimo de perfeição.",
    icon: Award, 
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-qM3l0UHdq8CNnxmbNHFw64ZNg9f82R.jpg", 
    imageAlt: "Projeto de escritório executivo Linear Planejados",
  },
  {
    id: 2,
    title: "Visualização 3D: Seu Projeto Ganha Vida",
    description: "Acreditamos que você deve se apaixonar pelo seu ambiente antes mesmo de ele existir. Com nossa consultoria e projetos 3D realistas, você tem a segurança de aprovar cada material e acabamento, eliminando surpresas e garantindo um resultado que é, literalmente, a materialização do seu sonho.",
    icon: Cube,
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-lbq7N7jHZQtD3aZOwLC1QSPPPnDaSB.jpg",
    imageAlt: "Projeto de cozinha moderna com visualização 3D",
  },
  // 2. Este é o novo bloco que foi adicionado
  {
    id: 3,
    title: "Design Assinado por Especialistas",
    description: "Nossa equipe de arquitetos não apenas desenha, mas co-cria o seu espaço. Da ergonomia perfeita à seleção de acabamentos, cada decisão é guiada por profissionais qualificados que unem estética apurada e funcionalidade, transformando sua visão em um projeto único e viável.",
    icon: Compass, // Ícone da seção "Consultoria com Arquitetos"
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-FxjqJ7JGitId7e1Dygk7dvSXCZN4Hl.jpg", // Imagem do "Showroom Premium"
    imageAlt: "Showroom premium da Linear Planejados",
  },
]

export default function About() {
  return (
    <section id="about" className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Container para os blocos, com espaçamento entre eles */}
        <div className="space-y-20">
          
          {/* Fazemos um loop (map) nos blocos */}
          {featureBlocks.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={feature.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Coluna de Texto */}
                <div className={`flex flex-col justify-center ${
                  // Lógica para alternar: se o índice for ímpar (1, 3...), inverte a ordem no desktop
                  index % 2 !== 0 ? 'lg:order-2' : ''
                }`}>
                  <Icon className="w-12 h-12 text-red-600 mb-6" />
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                    {feature.title}
                  </h2>
                  <p className="text-gray-400 text-lg text-pretty">
                    {feature.description}
                  </p>
                </div>

                {/* Coluna de Imagem */}
                <div className={`rounded-lg overflow-hidden border border-gray-800 ${
                  // Lógica para alternar: se o índice for ímpar, joga para a primeira coluna no desktop
                  index % 2 !== 0 ? 'lg:order-1' : ''
                }`}>
                  <img
                    src={feature.imageUrl}
                    alt={feature.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

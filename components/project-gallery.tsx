"use client"

// O "import Link from 'next/link'" não é mais necessário

export default function ProjectGallery() {
  const projects = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-lbq7N7jHZQtD3aZOwLC1QSPPPnDaSB.jpg",
      title: "Cozinha Moderna Luxuosa",
    },
    {
      id: 2,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-FxjqJ7JGitId7e1Dygk7dvSXCZN4Hl.jpg",
      title: "Showroom Premium",
    },
    {
      id: 3,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-hdEYdwV9D9maHX5dZhxXKQVLFUiEvw.jpg",
      title: "Espaço Gourmet Sofisticado",
    },
    {
      id: 4,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-nAjt4ijwG1y2LZJ0lUBgUMkDY7deNK.jpg",
      title: "Sala de Estar Ampla",
    },
    {
      id: 5,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-qM3l0UHdq8CNnxmbNHFw64ZNg9f82R.jpg",
      title: "Sala de Jantar com Vista",
    },
    {
      id: 6,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-mRl6FlE3LH0ee7PBCnvtpchKSU9Pmm.jpg",
      title: "Sala de TV Aconchegante",
    },
  ]

  return (
    <section id="projects" className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Nossos Projetos Mais Recentes</h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Confira alguns de nossos trabalhos que transformaram ambientes em espaços de sonho
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            // O <Link> foi removido daqui
            <div
              key={project.id} // A 'key' agora está nesta div
              className="overflow-hidden rounded-lg border border-gray-800" // Removemos as classes de hover e cursor
            >
              <div className="relative overflow-hidden h-64 bg-gray-900">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover" // Removemos o efeito de zoom no hover
                />
                {/* O overlay de "Ver Projeto" foi completamente removido */}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

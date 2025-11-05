import { Award, Cable as Cube, Compass } from "lucide-react"

export default function Differentiators() {
  const items = [
    {
      icon: Award,
      title: "30 Anos de Mercado",
      description: "Experiência e confiança de três décadas servindo clientes em Itumbiara e região.",
    },
    {
      icon: Cube,
      title: "Projetos 3D Realistas",
      description: "Visualize seu espaço transformado antes da produção, com tecnologia 3D de ponta.",
    },
    {
      icon: Compass,
      title: "Consultoria com Arquitetos",
      description: "Trabalhe com profissionais qualificados que entendem design e funcionalidade.",
    },
  ]

  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="text-center">
                <Icon className="w-16 h-16 text-red-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

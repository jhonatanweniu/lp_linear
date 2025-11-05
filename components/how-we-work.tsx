import { MessageCircle, Cable as Cube, Wrench } from "lucide-react"

export default function HowWeWork() {
  const steps = [
    {
      number: 1,
      title: "Consultoria",
      description: "Entendemos seus desejos e necessidades através de uma consultoria profunda.",
      icon: MessageCircle,
    },
    {
      number: 2,
      title: "Projeto 3D",
      description: "Criamos visualizações 3D realistas para você ver o resultado antes de produzir.",
      icon: Cube,
    },
    {
      number: 3,
      title: "Produção",
      description: "Com precisão e qualidade, transformamos o projeto em realidade tangível.",
      icon: Wrench,
    },
  ]

  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">Como Funcionamos</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">{step.title}</h3>
                  <p className="text-gray-400 text-center text-pretty">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-red-600"></div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

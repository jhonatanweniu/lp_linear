export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Mariana Silva",
      text: "A Linear transformou minha casa em um espaço dos sonhos. O atendimento foi impecável e o resultado superou expectativas. Recomendo!",
      rating: 5,
    },
    {
      id: 2,
      name: "Carlos Mendes",
      text: "Muito profissional, criativo e atencioso. O projeto 3D nos ajudou a visualizar perfeitamente o resultado final. Excelente trabalho!",
      rating: 5,
    },
    {
      id: 3,
      name: "Juliana Costa",
      text: "Parceria perfeita! A Linear entende design e executa com maestria. Meus clientes sempre ficam impressionados com a qualidade.",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">O que nossos clientes dizem</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-black border border-red-600/30 rounded-lg p-8 hover:border-red-600 transition-colors"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-red-600 text-lg">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 text-pretty">{testimonial.text}</p>
              <div className="border-t border-gray-800 pt-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-red-600 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

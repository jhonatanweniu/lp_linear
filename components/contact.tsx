"use client"

import type React from "react"
import { useState } from "react"
import { Phone, Instagram, MapPin, Mail } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  // --- ESTA É A FUNÇÃO ATUALIZADA ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Número de telefone da Linear (formato internacional: 55 + DDD + Número)
    const phoneNumber = "556498167518" 
    
    // Cria a mensagem formatada
    const message = `
Olá, Linear Planejados!
Gostaria de solicitar um orçamento gratuito.

*Nome:* ${formData.name}
*Email:* ${formData.email}
*Telefone:* ${formData.phone}

*Mensagem:*
${formData.message}
    `.trim() // .trim() remove espaços extras

    // Codifica a mensagem para ser usada em uma URL
    const encodedMessage = encodeURIComponent(message)
    
    // Cria o link final do WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    
    // Abre o link em uma nova aba do navegador
    window.open(whatsappURL, "_blank")
    
    // Limpa o formulário após o envio
    setFormData({ name: "", email: "", phone: "", message: "" })
  }
  // --- FIM DA FUNÇÃO ATUALIZADA ---

  return (
    <section id="contact" className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">Vamos Conversar</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-medium">Nome</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black border border-gray-700 focus:border-red-600 text-white px-4 py-3 rounded focus:outline-none transition"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black border border-gray-700 focus:border-red-600 text-white px-4 py-3 rounded focus:outline-none transition"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium">Telefone (WhatsApp)</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-black border border-gray-700 focus:border-red-600 text-white px-4 py-3 rounded focus:outline-none transition"
                  placeholder="(64) 98167-5180"
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium">Mensagem</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-black border border-gray-700 focus:border-red-600 text-white px-4 py-3 rounded focus:outline-none transition resize-none"
                  placeholder="Descreva seu projeto..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded transition-colors"
              >
                Enviar Mensagem via WhatsApp
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Faça-nos uma visita</h3>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 mb-1">Telefone</p>
                  <a href="tel:+556498167518" className="text-white font-semibold hover:text-red-600 transition">
                    (64) 98167-5180
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 mb-1">Email</p>
                  <a
                    href="mailto:contato@linear.com"
                    className="text-white font-semibold hover:text-red-600 transition"
                  >
                    contato@linear.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Instagram className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 mb-1">Instagram</p>
                  <a
                    href="https://instagram.com/linear_planejados_iub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-semibold hover:text-red-600 transition"
                  >
                    @linear_planejados_iub
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 mb-1">Endereço</p>
                  <p className="text-white font-semibold">
                    R. João Manoel de Souza, 1254
                    <br />
                    St. Santa Ines, Itumbiara - GO
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 rounded-lg overflow-hidden border border-gray-800 h-64 bg-gray-800">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.275684173734!2d-49.22412382392174!3d-18.425787893238063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a10dcb4040b5d5%3A0x65ee500bc8544456!2sLinear%20Planejados!5e0!3m2!1spt-BR!2sbr!4v1762367129980!5m2!1spt-BR!2sbr"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

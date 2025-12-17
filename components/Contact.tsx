
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Venda',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate API call
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-serif font-bold text-stone-900 mb-8">Vamos realizar seu <br /><span className="text-amber-600">próximo projeto?</span></h2>
            <p className="text-stone-500 mb-10 text-lg">Nossos especialistas estão prontos para oferecer uma consultoria personalizada.</p>
            
            <div className="space-y-8">
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all mr-6">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold uppercase tracking-widest block">Telefone</span>
                  <p className="text-lg font-bold text-stone-900">+55 (11) 9999-9999</p>
                </div>
              </div>
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all mr-6">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold uppercase tracking-widest block">E-mail</span>
                  <p className="text-lg font-bold text-stone-900">contato@luxestate.com.br</p>
                </div>
              </div>
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all mr-6">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold uppercase tracking-widest block">Localização</span>
                  <p className="text-lg font-bold text-stone-900">Av. Faria Lima, 4500 - São Paulo, SP</p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-3xl overflow-hidden shadow-xl h-64 border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.760166661331!2d-46.6844991!3d-23.5768819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce57448e67a051%3A0x773d6b83f3e7e9d9!2sAv.%20Brg.%20Faria%20Lima%20-%20S%C3%A3o%20Paulo%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl shadow-2xl border border-stone-100"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <CheckCircle2 size={80} className="text-green-500 mb-6" />
                <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Mensagem Enviada!</h3>
                <p className="text-stone-500">Agradecemos o contato. Um de nossos especialistas retornará em breve.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-amber-600 font-bold uppercase text-xs tracking-widest border-b-2 border-amber-600 pb-1"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                      placeholder="Ex: João Silva"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">E-mail</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Telefone</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Interesse Principal</label>
                    <select 
                      className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all appearance-none"
                      value={formData.interest}
                      onChange={e => setFormData({...formData, interest: e.target.value})}
                    >
                      <option>Venda</option>
                      <option>Locação</option>
                      <option>Construção</option>
                      <option>Incorporação</option>
                      <option>Design de Interiores</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400">Como podemos ajudar?</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none"
                    placeholder="Conte um pouco sobre seu projeto..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={formState === 'sending'}
                  className="w-full bg-stone-900 text-white py-5 rounded-xl font-bold uppercase tracking-[0.2em] text-sm hover:bg-amber-600 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-wait flex items-center justify-center"
                >
                  {formState === 'sending' ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Enviar Solicitação
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

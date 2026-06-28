import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Star, Scissors, Heart, Sparkles, Droplet, ArrowRight, BookOpen, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SERVICES = [
  "Corte & Styling",
  "Coloração",
  "Tratamentos Capilares",
  "Lavagem & Modelação",
  "Consultoria Capilar",
];

const Home = () => {
  const [nome, setNome] = useState("");
  const [servico, setServico] = useState("");
  const [horario, setHorario] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!nome || !servico) return;
    const texto = [
      `Olá! Gostaria de marcar uma sessão na HaircOre.`,
      `Nome: ${nome}`,
      `Serviço: ${servico}`,
      horario ? `Horário preferido: ${horario}` : null,
      mensagem ? `Mensagem: ${mensagem}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/351932342673?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl tracking-tight text-foreground font-semibold">
            Hairc<span className="text-primary italic">O</span>re
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-foreground/80">
            <a href="#sobre" className="hover:text-primary transition-colors">Sobre nos</a>
            <a href="#servicos" className="hover:text-primary transition-colors">Servicos</a>
            <a href="#depoimentos" className="hover:text-primary transition-colors">Depoimentos</a>
          </div>
          <Button 
            onClick={scrollToContact}
            className="rounded-none bg-foreground text-background hover:bg-primary uppercase tracking-widest text-xs h-10 px-6 transition-all duration-300"
            data-testid="nav-cta-button"
          >
            Marca a tua sessao
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <motion.div 
              className="flex-1 max-w-2xl"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
                <div className="h-[1px] w-12 bg-primary"></div>
                <span className="text-sm font-medium uppercase tracking-widest text-primary">Atelier de Cabelo</span>
              </motion.div>
              <motion.h1 
                variants={itemVariants}
                className="text-5xl md:text-7xl leading-[1.1] text-foreground mb-6"
              >
                O teu cabelo.<br/>
                <span className="italic text-primary">A tua identidade.</span>
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="text-lg md:text-xl text-foreground/70 mb-10 leading-relaxed font-light max-w-lg"
              >
                Um espaco unico em Braga onde arte e cabeleireiro se encontram. Sessoes completamente personalizadas, so para ti.
              </motion.p>
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Button 
                  onClick={scrollToContact}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-foreground h-14 px-8 text-sm uppercase tracking-widest group transition-all duration-300"
                  data-testid="hero-cta-button"
                >
                  Marca a tua sessao
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <div className="flex items-center gap-3 text-sm text-foreground/60">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Largo de Sao Joao do Souto 14/15, Braga</span>
                </div>
              </motion.div>
            </motion.div>
            <motion.div 
              className="flex-1 w-full relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-muted">
                <img 
                  src="/hero.png" 
                  alt="Interior do salao HaircOre" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 border border-border shadow-xl">
                <div className="font-serif text-3xl text-primary mb-1">01</div>
                <div className="text-xs uppercase tracking-widest font-medium text-foreground">Cliente por vez</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">
            <motion.div 
              className="flex-1"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.h2 
                variants={itemVariants}
                className="text-4xl md:text-5xl font-serif mb-8"
              >
                Mais do que um <span className="italic text-primary/90">cabeleireiro</span>
              </motion.h2>
              <motion.div variants={itemVariants} className="space-y-6 text-secondary-foreground/80 font-light text-lg leading-relaxed">
                <p>
                  A HaircOre e um espaco diferente. Aqui nao ha filas, nao ha pressa - cada sessao e dedicada exclusivamente a ti. A Susana combina anos de experiencia com um cuidado genuino pelo teu cabelo e pelo teu bem-estar.
                </p>
                <p>
                  Trabalhamos com produtos naturais de alta qualidade, respeitando a saude do teu cabelo acima de tudo. Especializadas em cabelos encaracolados e tratamentos capilares personalizados, mas prontas para qualquer desafio.
                </p>
                <p className="text-xl font-serif italic text-primary/90 pt-4">
                  A nossa filosofia e simples: natural e melhor.
                </p>
              </motion.div>
            </motion.div>
            <motion.div 
              className="flex-1 w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary-foreground/10 p-2">
                <div className="w-full h-full border border-secondary-foreground/20 relative overflow-hidden">
                  <img 
                    src="/about.png" 
                    alt="Textura de cabelo natural" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div 
            className="text-center mb-16 md:mb-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">O que <span className="italic text-primary">fazemos</span></h2>
            <div className="h-[1px] w-24 bg-primary mx-auto mt-8"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {[
              { title: "Corte e Styling", desc: "Um corte pensado para o teu cabelo, nao para a tendencia do momento.", icon: Scissors },
              { title: "Coloracao", desc: "Tecnicas modernas com respeito pela saude capilar.", icon: Droplet },
              { title: "Tratamentos Capilares", desc: "Diagnostico personalizado e tratamento a medida.", icon: Heart },
              { title: "Lavagem e Modelacao", desc: "O ritual de relaxamento que mereces.", icon: Sparkles },
              { title: "Consultoria Capilar", desc: "Percebe o teu cabelo e como cuidar dele em casa.", icon: BookOpen }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                className={`flex gap-6 ${idx === 4 ? "md:col-span-2 md:w-1/2 md:mx-auto" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-background text-primary">
                    <service.icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-foreground mb-2">{service.title}</h3>
                  <p className="text-foreground/70 font-light leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-24 md:py-32 bg-muted relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-16 md:mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">O que dizem as nossas <span className="italic text-primary">clientes</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "A Susana e simplesmente incrivel. Alem de ser incrivelmente simpatica, tem um nivel de perfeccionismo e cuidado que faz mesmo a diferenca.",
              },
              {
                text: "Ir a HaircOre foi um dos pontos altos da minha visita a Portugal. Sai nao so com o cabelo lindo, mas com sabedoria sobre como cuidar dos meus caracois.",
              },
              {
                text: "A Susana faz-te sentir relaxada e compreendida desde o primeiro momento. Uma experiencia unica e muito pessoal.",
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                className="bg-background p-10 border border-border flex flex-col h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-foreground/80 font-serif italic text-lg leading-relaxed flex-grow">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 md:py-32 bg-background border-t border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
              Marca a tua <span className="italic text-primary">sessão</span>
            </h2>
            <p className="text-foreground/60 font-light max-w-md mx-auto leading-relaxed">
              As sessões são individuais e por marcação prévia — para garantir que tens a atenção total que mereces.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-0 border border-border shadow-sm">
            {/* Info panel */}
            <motion.div
              className="md:col-span-2 bg-foreground text-background p-10 flex flex-col justify-between gap-10"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <div className="font-serif text-2xl mb-8">
                  Hairc<span className="text-primary italic">O</span>re
                </div>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <Phone className="h-4 w-4 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-background/40 mb-1">Telefone</p>
                      <a
                        href="tel:+351932342673"
                        className="text-background/90 font-light hover:text-primary transition-colors"
                        data-testid="contact-phone-link"
                      >
                        +351 932 342 673
                      </a>
                      <p className="text-xs text-background/40 mt-1">Chamada ou mensagem</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-background/40 mb-1">Morada</p>
                      <p className="text-background/90 font-light">
                        Largo de São João do Souto 14/15<br />Braga, Portugal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="h-4 w-4 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-background/40 mb-1">Horário</p>
                      <p className="text-background/90 font-light">Segunda a Sábado</p>
                      <p className="text-primary text-sm mt-1">Mediante marcação</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-background/30 text-xs font-light leading-relaxed">
                Contacta-nos por chamada ou mensagem para agendar.
              </p>
            </motion.div>

            {/* Form panel */}
            <motion.div
              className="md:col-span-3 bg-card p-10"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-2xl text-foreground mb-2">Envia uma mensagem</h3>
              <p className="text-foreground/50 text-sm font-light mb-8">
                Preenche o formulário e abriremos o WhatsApp com a tua mensagem pronta a enviar.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6" data-testid="booking-form">
                <div className="space-y-1.5">
                  <Label htmlFor="nome" className="text-xs uppercase tracking-widest text-foreground/60">
                    O teu nome *
                  </Label>
                  <Input
                    id="nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como te chamas?"
                    required
                    className="rounded-none border-border focus:border-primary h-12 bg-background"
                    data-testid="input-nome"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="servico" className="text-xs uppercase tracking-widest text-foreground/60">
                    Serviço pretendido *
                  </Label>
                  <Select value={servico} onValueChange={setServico} required>
                    <SelectTrigger
                      id="servico"
                      className="rounded-none border-border h-12 bg-background"
                      data-testid="select-servico"
                    >
                      <SelectValue placeholder="Escolhe um serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="horario" className="text-xs uppercase tracking-widest text-foreground/60">
                    Dia / horário preferido
                  </Label>
                  <Input
                    id="horario"
                    value={horario}
                    onChange={(e) => setHorario(e.target.value)}
                    placeholder="Ex: terças à tarde, fin de semana…"
                    className="rounded-none border-border focus:border-primary h-12 bg-background"
                    data-testid="input-horario"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="mensagem" className="text-xs uppercase tracking-widest text-foreground/60">
                    Mensagem adicional
                  </Label>
                  <Textarea
                    id="mensagem"
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    placeholder="Conta-nos mais sobre o teu cabelo ou as tuas expectativas…"
                    rows={3}
                    className="rounded-none border-border focus:border-primary bg-background resize-none"
                    data-testid="textarea-mensagem"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!nome || !servico}
                  className="w-full rounded-none bg-primary text-primary-foreground hover:bg-foreground h-14 uppercase tracking-widest text-sm transition-all duration-300 group disabled:opacity-40"
                  data-testid="button-submit-booking"
                >
                  {enviado ? (
                    "WhatsApp aberto!"
                  ) : (
                    <>
                      Marcar via WhatsApp
                      <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-muted border-t border-border">
        <div className="container mx-auto px-6 py-16 max-w-5xl">
          <motion.div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-foreground/40 mb-1">Como chegar</p>
              <h3 className="font-serif text-2xl text-foreground">
                Largo de São João do Souto 14/15, <span className="italic text-primary">Braga</span>
              </h3>
            </div>
            <a
              href="https://maps.google.com/?q=Largo+de+Sao+Joao+do+Souto+14,+Braga,+Portugal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest font-medium text-primary hover:underline underline-offset-4 transition-all shrink-0"
              data-testid="link-open-maps"
            >
              Abrir no Google Maps →
            </a>
          </motion.div>

          <motion.div
            className="w-full overflow-hidden border border-border shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              title="Localização HaircOre"
              src="https://maps.google.com/maps?q=Largo+de+Sao+Joao+do+Souto+14,+Braga,+Portugal&output=embed&z=17"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="map-embed"
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-foreground/10">
        <div className="container mx-auto px-6 flex flex-col items-center justify-center">
          <div className="font-serif text-3xl tracking-tight font-semibold mb-6">
            Hairc<span className="text-primary italic">O</span>re
          </div>
          <p className="text-background/50 text-sm font-light uppercase tracking-widest text-center">
            &copy; {new Date().getFullYear()} HaircOre. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

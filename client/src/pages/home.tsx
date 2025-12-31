import { motion } from "framer-motion";
import { Check, X, Phone, Menu, Star, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagnetizeButton } from "@/components/ui/magnetize-button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import logoImage from "@assets/527999808_122107899362958109_7407909558875464498_n_1767108924996.jpg";
import heroImage from "@assets/generated_images/happy_person_in_hot_shower_dark_theme.png";

// WhatsApp Icon Component (SVG)
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382C17.112 14.011 15.32 13.093 14.987 12.977C14.655 12.861 14.413 12.744 14.172 13.137C13.931 13.53 13.243 14.382 13.032 14.624C12.821 14.866 12.61 14.896 12.248 14.714C11.887 14.532 10.723 14.137 9.343 12.887C8.256 11.902 7.522 10.686 7.311 10.323C7.1 9.96 7.289 9.769 7.47 9.588C7.633 9.425 7.833 9.165 8.014 8.953C8.195 8.741 8.256 8.589 8.376 8.347C8.497 8.105 8.437 7.893 8.346 7.712C8.256 7.53 7.532 5.717 7.231 5.021C6.929 4.356 6.628 4.447 6.387 4.447C6.176 4.447 5.935 4.447 5.694 4.447C5.453 4.447 5.061 4.538 4.729 4.901C4.397 5.264 3.462 6.172 3.462 8.017C3.462 9.862 4.819 11.859 5.03 12.131C5.241 12.403 7.682 16.365 11.573 17.877C14.82 19.138 15.394 18.796 16.118 18.675C16.842 18.554 18.289 17.737 18.59 16.829C18.891 15.922 18.891 15.166 18.8 15.015C18.71 14.864 18.469 14.773 18.107 14.592H17.472V14.382ZM12.006 21.683C10.223 21.683 8.563 21.2 7.129 20.353L6.827 20.172L3 21.2L4.055 17.51L3.844 17.147C2.909 15.545 2.427 13.731 2.427 11.857C2.427 6.444 6.737 2.043 12.036 2.043C14.6 2.043 17.011 3.071 18.82 4.916C20.629 6.761 21.625 9.209 21.625 11.827C21.625 17.209 17.315 21.683 12.006 21.683Z" />
  </svg>
);

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/59164295101"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
    animate={{
      scale: [1, 1.1, 1],
      boxShadow: [
        "0 0 0 0 rgba(37, 211, 102, 0.7)",
        "0 0 0 20px rgba(37, 211, 102, 0)",
        "0 0 0 0 rgba(37, 211, 102, 0)"
      ]
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      repeatDelay: 3
    }}
  >
    <WhatsAppIcon className="w-8 h-8 md:w-10 md:h-10" />
  </motion.a>
);

const Navbar = () => (
  <nav className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-md border-b border-white/10">
    <div className="container mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img 
          src={logoImage} 
          alt="Evan Gas Logo" 
          className="h-10 md:h-12 w-auto object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <span className="hidden text-2xl font-heading font-bold text-white tracking-wider">EVAN GAS</span>
      </div>
      <Button 
        variant="default" 
        size="lg"
        className="bg-primary hover:bg-accent text-white font-bold uppercase tracking-wider text-sm md:text-base animate-pulse"
        onClick={() => window.location.href = 'tel:+59164295101'}
      >
        <Phone className="w-4 h-4 mr-2" />
        <span className="hidden sm:inline">Llamar Ahora</span>
        <span className="sm:hidden">Llamar</span>
      </Button>
    </div>
  </nav>
);

const Hero = () => {
    return (
        <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
            <div className="absolute inset-0 bg-black/60 z-0" />
            <img 
              src={heroImage} 
              className="w-full h-full object-cover opacity-60"
              alt="Person enjoying hot shower"
            />
        </div>

        <div className="container relative z-20 px-4 text-center">
            <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                ¡Agua Caliente <span className="text-primary">Garantizada</span> <br/> en La Paz!
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Venta e Instalación de Calefones. <br/>
                <span className="font-bold text-secondary">Precio Único: Equipo + Mano de Obra.</span> <br/>
                Sin sorpresas.
            </p>
            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex justify-center px-4"
            >
                <MagnetizeButton 
                className="bg-primary hover:bg-accent text-white text-lg md:text-xl px-6 md:px-8 py-8 h-auto rounded-full font-bold shadow-[0_0_30px_rgba(255,69,0,0.4)] border-2 border-transparent hover:border-white/20 transition-all w-full max-w-sm md:max-w-none whitespace-normal text-center leading-tight"
                onClick={() => window.open('https://wa.me/59164295101', '_blank')}
                icon={WhatsAppIcon as any}
                >
                SOLICITAR PRESUPUESTO WHATSAPP
                </MagnetizeButton>
            </motion.div>
            </motion.div>
        </div>
        </section>
    );
};

const Comparison = () => (
  <section className="py-20 bg-background relative">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Competitors */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-red-500/20 p-3 rounded-full">
              <X className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">Otras Empresas</h3>
          </div>
          <ul className="space-y-6">
            <li className="flex items-start gap-3 text-gray-400">
              <X className="w-5 h-5 text-red-500 mt-1 shrink-0" />
              <span>Cobran instalación aparte (costos ocultos)</span>
            </li>
            <li className="flex items-start gap-3 text-gray-400">
              <X className="w-5 h-5 text-red-500 mt-1 shrink-0" />
              <span>Sin repuestos originales</span>
            </li>
            <li className="flex items-start gap-3 text-gray-400">
              <X className="w-5 h-5 text-red-500 mt-1 shrink-0" />
              <span>Atención lenta y sin soporte post-venta</span>
            </li>
          </ul>
        </motion.div>

        {/* Evan Gas */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-secondary/10 p-8 rounded-2xl border-2 border-secondary relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">RECOMENDADO</div>
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-secondary/20 p-3 rounded-full">
              <Check className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-white">Evan Gas</h3>
          </div>
          <ul className="space-y-6">
            <li className="flex items-start gap-3 text-white font-medium">
              <Check className="w-5 h-5 text-secondary mt-1 shrink-0" />
              <span>Instalación GRATIS incluida en el precio</span>
            </li>
            <li className="flex items-start gap-3 text-white font-medium">
              <Check className="w-5 h-5 text-secondary mt-1 shrink-0" />
              <span>Garantía real de 3 años</span>
            </li>
            <li className="flex items-start gap-3 text-white font-medium">
              <Check className="w-5 h-5 text-secondary mt-1 shrink-0" />
              <span>Técnicos Certificados y expertos en gas</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

const PricingCard = ({ 
  title, 
  price, 
  oldPrice, 
  features, 
  highlight = false, 
  tag,
  description
}: { 
  title: string, 
  price: string, 
  oldPrice?: string, 
  features: string[], 
  highlight?: boolean,
  tag?: string,
  description?: string
}) => (
  <Card className={`relative border flex flex-col ${highlight ? 'border-primary bg-card shadow-[0_0_40px_rgba(255,69,0,0.15)] scale-105 z-10' : 'border-white/10 bg-card/50 hover:bg-card/80 transition-colors'}`}>
    {tag && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
        {tag}
      </div>
    )}
    <CardHeader className="text-center pb-2">
      <CardTitle className="text-2xl font-heading text-white">{title}</CardTitle>
      {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
    </CardHeader>
    <CardContent className="text-center flex-grow">
      {oldPrice && <p className="text-gray-500 line-through text-lg mb-1">{oldPrice}</p>}
      <p className={`text-4xl font-bold ${highlight ? 'text-primary' : 'text-white'} mb-6`}>{price}</p>
      <div className="space-y-3 text-left">
        {features.map((feature, i) => (
          <div key={i} className="flex items-center gap-2">
            <Check className={`w-5 h-5 ${highlight ? 'text-primary' : 'text-gray-400'}`} />
            <span className="text-gray-300">{feature}</span>
          </div>
        ))}
      </div>
    </CardContent>
    <CardFooter>
      {highlight ? (
        <MagnetizeButton 
          className="w-full font-bold uppercase tracking-wide px-4 text-xs lg:text-sm bg-primary hover:bg-accent text-white py-4 h-auto min-h-[4rem] whitespace-normal leading-tight"
          onClick={() => window.open('https://wa.me/59164295101', '_blank')}
          icon={WhatsAppIcon as any}
        >
          Reservar por WhatsApp
        </MagnetizeButton>
      ) : (
        <Button 
          className={`w-full font-bold uppercase tracking-wide px-4 text-xs lg:text-sm h-auto min-h-[4rem] whitespace-normal leading-tight ${highlight ? 'bg-primary hover:bg-accent text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          size="lg"
          onClick={() => window.open('https://wa.me/59164295101', '_blank')}
        >
          Reservar por WhatsApp
        </Button>
      )}
    </CardFooter>
  </Card>
);

const Pricing = () => (
  <section className="py-20 bg-gradient-to-b from-background to-black">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Precios Transparentes</h2>
        <p className="text-gray-400 text-lg">Sin costos ocultos. Lo que ves es lo que pagas.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
        <PricingCard 
          title="Económico"
          description="Ideal para 1 Ducha"
          oldPrice="3.890 Bs"
          price="3.440 Bs"
          features={["12 Litros de capacidad", "Instalación Incluida", "Garantía de 3 años"]}
        />
        <PricingCard 
          title="Familiar"
          description="Ideal para 2 Duchas"
          oldPrice="4.100 Bs"
          price="3.730 Bs"
          tag="MÁS VENDIDO"
          highlight={true}
          features={["16 Litros de capacidad", "Instalación Incluida", "Mayor potencia", "Garantía de 3 años"]}
        />
        <PricingCard 
          title="Alta Potencia"
          description="Jacuzzi / Casas Grandes"
          price="4.370 Bs"
          features={["20 Litros de capacidad", "Para demandas altas", "Instalación Especializada", "Garantía de 3 años"]}
        />
      </div>
    </div>
  </section>
);

const SocialProof = () => {
  const testimonials = [
    {
      name: "Carlos Mamani",
      label: "Cliente Verificado - La Paz",
      text: "Tenía miedo de instalar gas en casa, pero Evan me explicó todo. Servicio muy limpio, rápido y seguro. Ahora mis hijos se bañan con agua caliente sin preocupaciones."
    },
    {
      name: "Lucia Fernandez",
      label: "Cliente Verificado - El Alto",
      text: "Cambié mi ducha eléctrica por este calefón y la factura de luz bajó a la mitad. El agua sale hirviendo incluso en los días más fríos de El Alto. ¡Lo recomiendo!"
    },
    {
      name: "Roberto S.",
      label: "Cliente Verificado - Zona Sur",
      text: "Mi calefón antiguo falló en pleno invierno. Les escribí al WhatsApp y al día siguiente ya estaban instalando el nuevo. Atención de primera calidad."
    }
  ];

  const videos = [
    { id: "VCQBai_gLKo", title: "Adiós al Frío: 'Mis hijos felices'" },
    { id: "Aw1jGOXvgkA", title: "Mira Cómo Trabajamos: Instalación Segura" },
    { id: "lQtJBJ3Tv6Y", title: "Cliente Satisfecho: 'Rápido y Seguro'" }
  ];

  return (
    <section className="py-20 bg-background border-t border-white/5">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-12">Lo que dicen nuestros clientes</h2>
        
        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <div key={video.id} className={`flex flex-col gap-4 ${index === 1 ? 'md:scale-110 z-10' : ''}`}>
              <div className="aspect-[9/16] w-full bg-card/30 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <p className="text-white font-heading font-bold uppercase tracking-wider text-sm">{video.title}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
              <div key={i} className="bg-card p-6 rounded-xl border border-white/5 text-left flex flex-col h-full">
                  <div className="flex gap-1 text-primary mb-3">
                      <Star className="w-4 h-4 fill-primary" />
                      <Star className="w-4 h-4 fill-primary" />
                      <Star className="w-4 h-4 fill-primary" />
                      <Star className="w-4 h-4 fill-primary" />
                      <Star className="w-4 h-4 fill-primary" />
                  </div>
                  <p className="text-gray-300 text-sm mb-6 flex-grow italic">"{t.text}"</p>
                  <div className="flex items-center">
                    <UserCircle className="w-10 h-10 text-primary mr-4 shrink-0" />
                    <div>
                      <p className="text-white font-bold text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.label}</p>
                    </div>
                  </div>
              </div>
          ))}
        </div>

        {/* Google Review CTA */}
        <div className="mt-16 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="border-white/20 text-gray-300 hover:bg-white/5 hover:text-white transition-all font-bold tracking-wider rounded-full px-8 py-6 h-auto"
            onClick={() => window.open('https://share.google/ccH90bmEXzkGpc3aC', '_blank')}
          >
            <svg 
              className="w-5 h-5 mr-3" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            DEJAR UNA RESEÑA EN GOOGLE
          </Button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-black border-t border-white/10 text-center md:text-left">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-heading font-bold text-white mb-4">EVAN GAS</h3>
            <p className="text-gray-500 text-sm">Expertos en soluciones de agua caliente para el hogar paceño.</p>
        </div>
        <div className="col-span-1 md:col-span-3 grid md:grid-cols-3 gap-8">
            <div>
                <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contacto</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                    <li>Av. 6 de Agosto, La Paz, Bolivia</li>
                    <li>Tel: +591 64295101</li>
                    <li>ventas@evangas.com</li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Servicios</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                    <li>Venta de Calefones</li>
                    <li>Instalación Garantizada</li>
                    <li>Mantenimiento</li>
                    <li>Repuestos</li>
                </ul>
            </div>
             <div>
                <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Horario</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                    <li>Lun - Vie: 8:00 - 18:00</li>
                    <li>Sáb: 9:00 - 13:00</li>
                    <li>Dom: Cerrado</li>
                </ul>
            </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-600 text-sm">
        <p>&copy; 2025 Evan Gas. Todos los derechos reservados.</p>
        <p>Diseñado con 🔥 en La Paz</p>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Comparison />
      <Pricing />
      <SocialProof />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

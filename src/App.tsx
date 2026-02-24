import React, { useState } from 'react';

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { 
  Briefcase, 
  Clock, 
  Target, 
  Heart, 
  Brain, 
  Users, 
  BookOpen, 
  Check, 
  X, 
  ChevronDown, 
  ArrowRight,
  Compass
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6 py-20 max-w-5xl mx-auto">
      <FadeIn>
        <div className="inline-block mb-6 px-3 py-1 border border-black/10 rounded-full text-xs font-medium tracking-widest uppercase text-black/60">
          E-book Vida Alinhada
        </div>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-8 text-balance">
          Você não está cansado de trabalhar.<br />
          <span className="text-black/40">Está cansado de trabalhar sem propósito.</span>
        </h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="text-lg md:text-xl text-black/60 max-w-2xl mx-auto mb-12 leading-relaxed">
          Um sistema de realinhamento mental para pessoas disciplinadas que querem crescer sem perder a fé, a família e a paz.
        </p>
      </FadeIn>
      <FadeIn delay={0.3}>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <a href="https://www.instagram.com/pabloveros/p/DTWWfJKjG4C/?img_index=2" className="bg-[#111] text-white px-8 py-4 rounded-lg font-medium hover:bg-black/80 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            Quero alinhar minha mente
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#sistema" className="text-[#111] px-8 py-4 rounded-lg font-medium hover:bg-black/5 transition-colors w-full sm:w-auto justify-center flex">
            Entender como funciona
          </a>
        </div>
      </FadeIn>
    </section>
  );
}

function Problem() {
  const problems = [
    { icon: Briefcase, title: "Você conquista." },
    { icon: Target, title: "Você cresce." },
    { icon: Clock, title: "Você produz." },
    { icon: Heart, title: "Mas não sente paz." },
  ];

  return (
    <section className="py-24 px-6 bg-white border-y border-black/5">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16 text-center text-balance">
            A maioria das pessoas não está perdida por falta de esforço — <span className="text-black/40">está perdida por falta de direção.</span>
          </h2>
        </FadeIn>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {problems.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-black/70" strokeWidth={1.5} />
                </div>
                <p className="font-medium text-lg">{item.title}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="text-center max-w-2xl mx-auto p-8 bg-[#FAFAFA] rounded-2xl border border-black/5">
            <p className="text-xl text-black/70 leading-relaxed">
              Mente cansada, culpa constante e um sucesso que parece vazio. <br/><br/>
              <strong className="text-black font-semibold">O problema não é o seu esforço. É o seu desalinhamento.</strong>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="py-32 px-6 bg-[#111] text-white">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-sm font-medium tracking-widest uppercase text-white/50 mb-12">Manifesto</h2>
        </FadeIn>
        <div className="space-y-6 text-2xl md:text-4xl font-serif italic text-white/80">
          <FadeIn delay={0.1}><p>Não acredito em sucesso vazio.</p></FadeIn>
          <FadeIn delay={0.2}><p>Não acredito em prosperidade sem propósito.</p></FadeIn>
          <FadeIn delay={0.3}><p>Não acredito em sacrificar a família por dinheiro.</p></FadeIn>
          <FadeIn delay={0.4}><p className="text-white not-italic font-sans font-semibold mt-12 text-3xl md:text-5xl tracking-tight">Acredito em crescer com Deus no centro.</p></FadeIn>
        </div>
      </div>
    </section>
  );
}

function Product() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto" id="sistema">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="aspect-[3/4] bg-zinc-100 rounded-2xl border border-black/5 flex items-center justify-center relative overflow-hidden shadow-2xl shadow-black/5">
            {/* Mockup Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200"></div>
            <div className="w-3/4 h-4/5 bg-white shadow-xl shadow-black/10 rounded-r-xl border-l-4 border-[#111] flex flex-col justify-between p-8 relative z-10 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-black/40 mb-2">Pablo Veros</p>
                <h3 className="text-3xl font-bold tracking-tight leading-none">Vida<br/>Alinhada</h3>
              </div>
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center">
                <Compass className="w-4 h-4 text-black/40" />
              </div>
            </div>
          </div>
        </FadeIn>
        
        <div>
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              Não é um curso.<br/>
              Não é motivação.<br/>
              <span className="text-black/40">É um reset mental estruturado.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-black/60 mb-10 leading-relaxed">
              Um guia prático e direto ao ponto para quem não tem tempo a perder, mas precisa urgentemente recalcular a rota.
            </p>
          </FadeIn>
          
          <ul className="space-y-6">
            {[
              "Programa de 30 a 60 dias",
              "Capítulos curtos e diretos",
              "Aplicação imediata na rotina",
              "Leitura flexível para quem tem pouco tempo"
            ].map((item, i) => (
              <FadeIn key={i} delay={0.2 + (i * 0.1)}>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-black/5 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-black" strokeWidth={3} />
                  </div>
                  <span className="text-lg font-medium text-black/80">{item}</span>
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Transformation() {
  const rows = [
    { before: "Mente cansada e acelerada", after: "Mente alinhada e presente" },
    { before: "Sucesso que parece vazio", after: "Sucesso com propósito claro" },
    { before: "Culpa constante ao descansar", after: "Paz consciente e intencional" },
    { before: "Excesso de expectativa", after: "Gratidão prática diária" },
  ];

  return (
    <section className="py-24 px-6 bg-white border-y border-black/5">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16 text-center">
            A mudança que você vai experimentar
          </h2>
        </FadeIn>
        
        <div className="bg-[#FAFAFA] rounded-2xl border border-black/5 overflow-hidden">
          <div className="grid grid-cols-2 border-b border-black/5 bg-black/5 p-6">
            <div className="font-semibold text-black/50 uppercase tracking-widest text-xs">Como você vive hoje</div>
            <div className="font-semibold text-black uppercase tracking-widest text-xs pl-6 border-l border-black/10">Com a Vida Alinhada</div>
          </div>
          
          <div className="divide-y divide-black/5">
            {rows.map((row, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="grid grid-cols-2 p-6 items-center">
                  <div className="text-black/60 pr-6">{row.before}</div>
                  <div className="font-medium text-black pl-6 border-l border-black/5 flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    {row.after}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function System() {
  const steps = [
    {
      num: "01",
      title: "Diagnóstico Mental",
      desc: "Identifique exatamente onde sua energia está vazando e por que o cansaço não passa."
    },
    {
      num: "02",
      title: "Reestruturação de Perspectiva",
      desc: "Ajuste a forma como você enxerga seu trabalho, suas metas e sua relação com o tempo."
    },
    {
      num: "03",
      title: "Aplicação Prática",
      desc: "Integre sua fé e seus valores na sua rotina profissional sem perder a produtividade."
    }
  ];

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16 text-center">
          Como o sistema funciona
        </h2>
      </FadeIn>
      
      <div className="grid md:grid-cols-3 gap-8 relative">
        <div className="hidden md:block absolute top-8 left-12 right-12 h-px bg-black/10 z-0"></div>
        
        {steps.map((step, i) => (
          <FadeIn key={i} delay={i * 0.2}>
            <div className="relative z-10 bg-[#FAFAFA] border border-black/5 p-8 rounded-2xl h-full">
              <div className="w-16 h-16 bg-white border border-black/10 rounded-xl flex items-center justify-center text-xl font-bold mb-6 shadow-sm">
                {step.num}
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-black/60 leading-relaxed">{step.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function FaithAndPurpose() {
  return (
    <section className="py-24 px-6 bg-zinc-900 text-white text-center">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <BookOpen className="w-8 h-8 text-white/40 mx-auto mb-8" strokeWidth={1.5} />
          <h2 className="text-2xl md:text-3xl font-serif italic text-white/90 mb-12 leading-relaxed">
            "Buscai primeiro o Reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas."
            <span className="block text-sm font-sans not-italic text-white/50 mt-6 tracking-widest uppercase">Mateus 6:33</span>
          </h2>
        </FadeIn>
        
        <div className="grid sm:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
          <FadeIn delay={0.1}>
            <h4 className="font-semibold mb-2">Prosperidade com Deus</h4>
            <p className="text-sm text-white/60">Crescer sem perder a essência.</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h4 className="font-semibold mb-2">Equilíbrio Emocional</h4>
            <p className="text-sm text-white/60">Paz que excede o entendimento.</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <h4 className="font-semibold mb-2">Vida com Significado</h4>
            <p className="text-sm text-white/60">Trabalho como vocação, não fardo.</p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ForWhom() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        <FadeIn>
          <div className="bg-white border border-black/5 p-8 rounded-2xl shadow-sm">
            <h3 className="text-sm font-bold tracking-widest uppercase text-black/40 mb-8">Para quem é</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-black/80 font-medium">Quem busca crescimento com Deus no centro</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-black/80 font-medium">Quem quer viver e trabalhar com propósito</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-black/80 font-medium">Pessoas disciplinadas que se sentem estagnadas mentalmente</span>
              </li>
            </ul>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <div className="bg-[#FAFAFA] border border-black/5 p-8 rounded-2xl">
            <h3 className="text-sm font-bold tracking-widest uppercase text-black/40 mb-8">Para quem não é</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-black/60">Quem busca atalhos vazios e fórmulas mágicas</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-black/60">Quem quer apenas motivação superficial</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-black/60">Quem acredita que sucesso financeiro é a única métrica de vida</span>
              </li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section className="py-24 px-6 bg-white border-y border-black/5">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-12 items-center">
        <FadeIn className="md:col-span-2">
          <div className="aspect-[4/5] bg-zinc-200 rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
            <img 
              src="/download.jpg" 
              alt="Pablo Veros" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
          </div>
        </FadeIn>
        
        <div className="md:col-span-3">
          <FadeIn>
            <h2 className="text-3xl font-semibold tracking-tight mb-6">Quem é Pablo Veros</h2>
          </FadeIn>
          <div className="space-y-4 text-lg text-black/70 leading-relaxed">
            <FadeIn delay={0.1}>
              <p>
                Sou Pablo Veros, e há anos carrego no coração o desejo de ajudar pessoas a encontrarem paz, direção e propósito.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p>
                Durante muito tempo observei uma dor silenciosa — a dor de trabalhar sem sentido, de não conseguir aproveitar a família, de viver preocupado com tudo, menos consigo mesmo. Hoje entendo que não se trata apenas de sucesso financeiro, mas de viver alinhado — com Deus, com seus valores e com aquilo que realmente importa.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p>
                Sou cristão, músico na casa do Senhor, e acredito profundamente que prosperidade não é apenas ter mais, mas saber se manter firme — sem perder a cabeça, sem se afastar de Deus, e sem esquecer quem você é.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p>
                Venho do interior paulista, de um lar simples, o que me ensinou que, por mais que possamos conquistar, o mais valioso continua sendo aquilo que o dinheiro não compra: fé, família e caráter.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <p className="font-medium text-black mt-6">
                Se você chegou até aqui, talvez esteja buscando algo além do comum — e é exatamente sobre isso que vamos caminhar juntos.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Isso é religioso demais?",
      a: "Não. É um sistema altamente aplicável. A base tem princípios cristãos, mas a estrutura é focada em realinhamento mental, rotina e clareza de propósito."
    },
    {
      q: "É um livro motivacional?",
      a: "Não. Motivação acaba no dia seguinte. Este e-book é um reset estruturado com passos lógicos para você aplicar na sua vida."
    },
    {
      q: "É sobre como ganhar dinheiro?",
      a: "Não. É sobre como não perder a si mesmo, sua família e sua fé enquanto você constrói sua vida profissional e financeira."
    },
    {
      q: "Funciona para quem já é bem-sucedido?",
      a: "Especialmente para esses. A dor do sucesso vazio é uma das mais silenciosas. Se você já conquistou muito mas sente que perdeu a paz, este material foi feito para você."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-semibold tracking-tight mb-12 text-center">Perguntas Frequentes</h2>
      </FadeIn>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="border border-black/10 rounded-xl overflow-hidden bg-white">
              <button 
                className="w-full text-left px-6 py-5 font-medium flex justify-between items-center hover:bg-[#FAFAFA] transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 text-black/40 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-black/60 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-32 px-6 text-center bg-[#111] text-white" id="checkout">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-8 text-balance">
            Se você trabalha muito, mas quer trabalhar com sentido, comece aqui.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-xl text-white/60 mb-12">
            O realinhamento que sua mente precisa para voltar a ter paz.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a 
            href="https://www.instagram.com/pabloveros/p/DTWWfJKjG4C/?img_index=2"
            className="bg-white text-[#111] px-10 py-5 rounded-xl font-semibold text-lg hover:bg-white/90 transition-colors shadow-2xl shadow-white/10 flex items-center justify-center gap-3 mx-auto w-fit"
          >
            Iniciar meu realinhamento
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="mt-6 text-sm text-white/40 flex items-center justify-center gap-2">
            <Check className="w-4 h-4" /> Acesso imediato ao e-book
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 px-6 text-center border-t border-black/5 text-sm text-black/40">
      <p>© {new Date().getFullYear()} Pablo Veros. Todos os direitos reservados.</p>
    </footer>
  );
}

function StickyCTA() {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Show after scrolling past the hero section (approx 500px)
    if (latest > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-0 right-0 px-6 z-50 flex justify-center pointer-events-none"
        >
          <a 
            href="https://www.instagram.com/pabloveros/p/DTWWfJKjG4C/?img_index=2"
            className="pointer-events-auto bg-[#111] text-white px-8 py-4 rounded-full font-medium hover:bg-black/80 transition-all shadow-2xl shadow-black/40 flex items-center justify-center gap-3 w-full max-w-sm text-sm border border-white/10 backdrop-blur-md"
          >
            Quero alinhar minha mente
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="min-h-screen selection:bg-black selection:text-white pb-24">
      <Hero />
      <Problem />
      <Manifesto />
      <Product />
      <Transformation />
      <System />
      <FaithAndPurpose />
      <ForWhom />
      <Author />
      <FAQ />
      <CTA />
      <Footer />
      <StickyCTA />
    </div>
  );
}

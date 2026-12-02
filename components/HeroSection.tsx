'use client';

import { FeatureCard } from '@/components/FeatureCard';
import { ThemeWrapper } from '@/components/ThemeWrapper';
import { AnimatedText } from '@/components/AnimatedText';

export function HeroSection() {
  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 20a6 6 0 0 0-12 0"></path>
          <circle cx="12" cy="10" r="4"></circle>
          <circle cx="12" cy="12" r="10"></circle>
        </svg>
      ),
      title: 'Portfólio',
      description: 'Quer saber mais sobre minha pessoa? Aqui mostro minhas especialidades, formação e o que espero encontrar como programador.',
      href: '#portfolio',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 6v5a2 2 0 0 1-2 2h-2"></path>
          <path d="M4 14v5a2 2 0 0 0 2 2h12"></path>
          <path d="M7 14v7"></path>
          <path d="M9 8v8"></path>
          <path d="M11 2v20"></path>
          <path d="M13 8v8"></path>
          <path d="M15 14v7"></path>
          <path d="M17 6v5"></path>
        </svg>
      ),
      title: 'Projetos',
      description: 'Apresento os meus trabalhos, onde sempre irei atualizar os projetos em andamento.',
      href: '#projetos',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 26 30" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 10h.01"></path>
          <path d="M22 10h.01"></path>
          <path d="M14 5h.01"></path>
          <path d="M14 15h.01"></path>
          <path d="M9 13c-1.34 0-4.2.26-5 1.5a3 3 0 0 0 0 3C5 19 9 19 10.5 19"></path>
          <path d="M17.5 19c1.5 0 5.5 0 6.5-1.5a3 3 0 0 0 0-3c-.8-1.24-3.66-1.5-5-1.5"></path>
        </svg>
      ),
      title: 'Quer falar Comigo?',
      description: "Na aba 'Contato' você encontrará meu telefone, e-mail e minhas redes-sociais para me contatar ou deixar uma Mensagem para eu Ver.",
      href: '#contato',
    },
  ];

  return (
    <ThemeWrapper>
      <section id="inicio" className="scroll-mt-24 relative py-24 sm:py-32">
        <div className="container flex flex-col items-center justify-center space-y-10 text-center">
          <span className="eyebrow">Portfólio · {new Date().getFullYear()}</span>

          <h1 className="max-w-4xl text-4xl font-pixel font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              <AnimatedText text="Mostrando minha experiência em" mode="drop" />
            <br />
            <span className="text-primary">
              <AnimatedText text="programação" />
            </span>
          </h1>

          <p className="surface max-w-3xl p-6 text-lg leading-relaxed text-muted-foreground">
            Somente um jovem de 25 anos que sempre foi fascinado pela tecnologia, e depois
            de ver diversos programas práticos, jogos complexos e sites cheios de funções
            resultou nesta curiosidade de se perguntar:{' '}
            <span className="text-foreground">Como funciona? Como foi criado?</span>
          </p>

          <div className="mt-4 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="surface surface-hover p-6 text-left">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  {feature.icon}
                </div>
                <h3 className="mb-2 font-pixel text-lg text-foreground">{feature.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <a
                  href={feature.href}
                  className="text-sm font-medium text-primary hover:text-amber-300 transition-colors"
                >
                  Explorar →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ThemeWrapper>
  );
}
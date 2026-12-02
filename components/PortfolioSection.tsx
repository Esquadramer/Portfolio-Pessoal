'use client';

import { ThemeWrapper } from '@/components/ThemeWrapper';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const educationItems = [
  "Ensino Superior - ADS: Concluindo na Uninter, Centro - São José dos Pinhais / PR",
  "Ensino Médio: Concluído no Colégio Chico Mendes, São José dos Pinhais / PR",
  "Curso Técnico em Informática Profissional: Concluído na Cedaspy, Curitiba Pinheirinho / PR",
  "Curso Técnico em Mecânica Industrial: Concluído na Cebrac, Centro - São José dos Pinhais / PR",
  "Curso Técnico em Bombeiro Civil Classe III: Concluído no Padilha Treinamentos, Guatupê - São José dos Pinhais /PR",
  "Curso extra-curricular / Office Profissional: Concluído na Datamix, Centro - São José dos Pinhais / PR",
  "Curso extra-curricular / Operador de Empilhadeira: Concluído no ASM Treinamentos, Pinheirinho - Curitiba / PR",
  "Curso extra-curricular / Ajuste e Processo de Injetoras: Concluído na Feltan, São Marcos - São José dos Pinhais / PR",
];

const skills = [
  "Análise e Desenvolvimento de Sistemas",
  "Linguagem de Programação: CSS, HTML, Javascript, PlantUML e Python",
  "Banco de Dados: MySQL, DBdesigner, Node.js",
  "React (Next.js) e TypeScript",
  "Tailwind CSS e arquitetura de componentes",
  "Desenvolvimento de APIs RESTful",
  "Testes e práticas de Clean Code",
  "Word, Excel e PowerPoint: Avançado",
  "Informática em Geral: Avançado",
  "Sistemas Operacionais: Windows XP/7/8/10/11 e Linux",
  "Marketing Pessoal e Profissional",
  "Ambiente Web",
  "Administração Financeira",
  "Photoshop",
  "Design Gráfico",
  "Desenvolvimento de Sites",
  "Computação em Nuvem",
  "Produção de Documentos Profissionais",
  "Manutenção e Configuração de Micros",
  "Desenvolvimento de Jogos",
  "Operador de Empilhadeira, Rebocador e Transpaleteira",
  "NR 11 e NR-12",
  "Bombeiro Civil Profissional Classe 3",
  "Prevenção e combate a incêndio",
  "Análise de riscos",
  "Resgate Técnico",
  "Primeiros Socorros",
  "SCI e Áreas Remotas",
  "NR-20 e NR-23",
  "Treinamento de Trocador de Molde",
];

const certificates = [
  "/certificados/Certificado - CEDASPY.jpg",
  "/certificados/Certificado - DATAMIX.jpg",
  "/certificados/Certificado - GR.jpg",
  "/certificados/Certificado - CEBRAC.jpg",
  "/certificados/Certificado - FELTAN.jpg",
  "/certificados/Certificado - ASM.jpg",
  "/certificados/Certificado - BC.jpg",
  "/certificados/Certificado - ESTAGIO.jpg",
  "/certificados/Certificado - AREAS REMOTAS.jpg",
  "/certificados/Certificado - Padilha.jpg",
  "/certificados/Certificado - PROEPE.jpg",
];

export function PortfolioSection() {
  const [showModal, setShowModal] = useState(false);
  const [showCertificatesModal, setShowCertificatesModal] = useState(false);
  const [currentCertificateIndex, setCurrentCertificateIndex] = useState(0);

  const nextCertificate = () =>
    setCurrentCertificateIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));

  const prevCertificate = () =>
    setCurrentCertificateIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));

  // Fecha modais com Esc
  const anyModalOpen = showModal || showCertificatesModal;
  useEffect(() => {
    if (!anyModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowModal(false);
        setShowCertificatesModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anyModalOpen]);

  // Navegação de certificados com setas do teclado
  useEffect(() => {
    if (!showCertificatesModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevCertificate();
      if (e.key === 'ArrowRight') nextCertificate();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showCertificatesModal]);

  return (
    <ThemeWrapper>
      <section id="portfolio" className="scroll-mt-24 relative py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-center space-y-10 text-center">
              <div className="space-y-3">
                <span className="eyebrow">Currículo</span>
                <h1 className="text-4xl font-pixel font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                  Formação
                </h1>
              </div>

              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Nascido e criado em São José dos Pinhais/Paraná, busco algum dia
                conseguir me profissionalizar na programação, me tornando um sênior fullstack.
              </p>

              {/* Card do perfil */}
              <div className="surface w-full max-w-4xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="text-left space-y-3">
                    <span className="eyebrow">Muito prazer</span>
                    <h2 className="text-2xl font-pixel text-foreground">
                      Sou Tiago de Freitas Machado
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Desenvolvedor fullstack em formação, com base em React, TypeScript e
                      arquitetura de componentes. Curioso por natureza, aprendo construindo.
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                    <Button
                      onClick={() => setShowModal(true)}
                      className="w-full max-w-[220px] bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      Especialidades
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/40 to-secondary/40 blur-xl opacity-60" />
                      <img
                        src="/icons/Eu.png"
                        alt="Tiago de Freitas Machado"
                        className="relative h-56 w-56 rounded-full object-cover border-2 border-primary/40 shadow-2xl"
                      />
                    </div>

                    <Button
                      onClick={() => setShowCertificatesModal(true)}
                      className="w-full max-w-[220px] bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary hover:text-secondary-foreground transition-colors"
                    >
                      Certificados
                    </Button>
                  </div>
                </div>
              </div>

              {/* Formação acadêmica */}
              <div className="surface w-full max-w-4xl p-8 text-left">
                <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                  <h2 className="font-pixel text-2xl text-foreground">
                    Formação Acadêmica e Cursos
                  </h2>
                  <span className="font-pixel text-xs text-muted-foreground">
                    {educationItems.length} itens
                  </span>
                </div>

                <ul className="space-y-3">
                  {educationItems.map((item, index) => (
                    <li
                      key={index}
                      className="group flex gap-3 rounded-lg border border-transparent px-3 py-3 transition-colors hover:border-border hover:bg-accent/50"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary group-hover:shadow-[0_0_8px_hsl(38_92%_58%_/_0.8)]" />
                      <span className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modal de Especialidades */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="skills-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="surface relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-card/95 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-primary"
                aria-label="Fechar"
              >
                ✕
              </button>

              <div className="mb-6 space-y-2 text-center">
                <span className="eyebrow">Skills</span>
                <h2 id="skills-title" className="font-pixel text-2xl text-foreground">
                  Minhas Especialidades
                </h2>
              </div>

              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {skills.map((skill, index) => (
                  <li
                    key={index}
                    className="rounded-lg border border-border/60 bg-accent/40 p-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}

        {/* Modal de Certificados */}
        {showCertificatesModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setShowCertificatesModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certs-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="surface relative w-full max-w-4xl bg-card/95 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowCertificatesModal(false)}
                className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-primary"
                aria-label="Fechar"
              >
                ✕
              </button>

              <div className="mb-6 space-y-2 text-center">
                <span className="eyebrow">Conquistas</span>
                <h2 id="certs-title" className="font-pixel text-2xl text-foreground">
                  Meus Certificados
                </h2>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={prevCertificate}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  aria-label="Certificado anterior"
                >
                  ←
                </button>

                <div className="flex flex-1 justify-center overflow-hidden rounded-lg border border-border/60 bg-black/40">
                  <img
                    src={certificates[currentCertificateIndex]}
                    alt={`Certificado ${currentCertificateIndex + 1}`}
                    className="max-h-[65vh] max-w-full object-contain"
                  />
                </div>

                <button
                  onClick={nextCertificate}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  aria-label="Próximo certificado"
                >
                  →
                </button>
              </div>

              <div className="mt-4 text-center font-pixel text-sm text-muted-foreground">
                <span className="text-primary">{currentCertificateIndex + 1}</span>
                {' / '}
                {certificates.length}
              </div>
            </motion.div>
          </div>
        )}
      </section>
    </ThemeWrapper>
  );
}
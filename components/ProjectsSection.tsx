'use client';

import { ThemeWrapper } from '@/components/ThemeWrapper';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  label: string;
  modalTitle: string;
  modalMessage: string;
  href: string;
  image: string;
  video?: string;
  download?: string;
}

const projects: Project[] = [
  {
    id: '1',
    label: "Mundo Endorfina",
    modalTitle: "Hora de Correr!!",
    modalMessage: "Aplicativo requisitado por cliente (Compartilhe suas corridas, acumule pontos e conquiste recompensas na melhor rede social para corredores)",
    href: "",
    image: "/images/4.gif",
    video: "/videos/Mundo Endorfina.mp4",
  },
  {
    id: '2',
    label: "Trabalhos Escolares",
    modalTitle: "Vale Nota ;)",
    modalMessage: "Aqui você vai encontrar meus trabalhos que são requisitados para conclusão de módulos, eles são básicos apenas para os alunos entender a lógica.",
    href: "https://trabalhos-plum.vercel.app",
    image: "/images/1.gif",
  },
  {
    id: '4',
    label: "Maquetes 3D",
    modalTitle: "Visualize seu lar aqui!!",
    modalMessage: "Aqui eu faço o modelo 3D do seu apartamento ou casa, colocando as medidas dos quartos como a personalizaação deles também.",
    href: "https://maquete3-d-tau.vercel.app",
    image: "/images/5.gif",
  },
  {
    id: '3',
    label: "Minhas Pixelarts",
    modalTitle: "Venha conhecer Minhas Criações!!",
    modalMessage: "Aqui eu irei mostrar todas minhas ideias para jogo em resolução pixelart, como MOBs, NPCs, Cenários e Decorações",
    href: "https://pixels-rust-two.vercel.app",
    image: "/images/3.gif",
  },
  {
    id: '5',
    label: "Fichamer",
    modalTitle: "Aventura-se Agora!!",
    modalMessage: "Uma Ficha para Fãs de D&D Edição 5 onde você vai poder aumentar a imersão na sua Mesa. (Clique no botão para ter uma demonstração Demo)",
    href: "https://fichamer-demo.vercel.app",
    image: "/images/2.gif",
  },
  {
    id: '6',
    label: "Prevalecer do Heroi",
    modalTitle: "O Rei precisa de você!!",
    modalMessage: "Aqui é um projeto meu que há uns 10 anos atrás (2015) eu tentei criar um jogo estilo RPG 2D de 4 direções, infelizmente ficou incabado somente com um gostinho do que poderia ser, Observação: não foi programado para os botões na tela. COMANDOS = (Movimento = ←,↑,↓,→) e (Ataque = Z)",
    href: "",
    image: "/images/6.gif",
    download: "/games/Prevalecer do Heroi.exe",
  },
  {
    id: '7',
    label: "Discursos",
    modalTitle: "Designações de Congregações",
    modalMessage: "Se você acabou esquecendo seu esboço ou o arquivo para seu dispositivo registre diretamente online nesse site os seus discursos e designações.",
    href: "https://discursos.vercel.app",
    image: "/images/7.gif",
  },
  {
    id: '8',
    label: "Nemesis of the World",
    modalTitle: "Sobreviva pelo maior tempo que conseguir!!",
    modalMessage: "Um projeto requisitado pela Uninter como conclusão do módulo de (Linguagem de Programação Aplicada) um jogo feito em Python 2D, não foi colocado o download do jogo porque excede o limite de MB no Github",
    href: "",
    image: "/images/8.gif",
    video: "/videos/NemesisoftheWord.mp4",
  },
  {
    id: '9',
    label: "Perfil Pessoal",
    modalTitle: "Perfil Personalizado a seu Gosto",
    modalMessage: "Quer ter um Perfil Online Personalizável? Me contate para conseguir o seu",
    href: "https://perfil-pessoal-one.vercel.app",
    image: "/images/9.gif",
  },
  {
    id: '10',
    label: "Aceita um jantar?",
    modalTitle: "Conhecendo a pessoa",
    modalMessage: "Aqui você pode conhecer mais sobre a pessoa e também responder um questionário sobre oque você gosta",
    href: "https://jantar-omega.vercel.app",
    image: "/images/10.gif",
  },
  {
    id: '11',
    label: "Temporizadores",
    modalTitle: "Momentos incriveis",
    modalMessage: "Pense em todos os momentos que vocês já teve, acha que lembra de todos?",
    href: "https://temporizadores-phi.vercel.app/",
    image: "/images/11.gif",
  },
  {
    id: '12',
    label: "Prático Gesto",
    modalTitle: "Faça um Gesto e aconteça algo",
    modalMessage: "Esse aplicativo vai fazer com que um sinal de mãos reconheça um comando, programado totalmente em Python nesse aplicativo você vai poder registrando com um endereço e especificando se é (PASTA), (URL) ou (APP).",
    href: "",
    image: "/images/12.gif",
    video: "/videos/(Prático Gestos).mp4",
  },
  {
    id: '13',
    label: "JWTerritórios",
    modalTitle: "Controle e Administração de Territórios",
    modalMessage: "Criado SOMENTE em (JAVA) esse APP é especificamente para a atribuição e controle de Territórios, sabendo qual está em (ANDAMENTO ou FINALIZADO) mostrando datas de quando foi entregue e quando terminou, mandando assim para o final da lista os que vai sendo Finalizados.",
    href: "",
    image: "/images/13.gif",
    video: "/videos/(JWTerritórios).mp4",
  },
  {
    id: '14',
    label: "Games Info",
    modalTitle: "Está perdido no Game?",
    modalMessage: "Esse site é focado em transmitir informações sobre os jogos de dificuldade, sendo Dicas/Segredos/Truques e etc",
    href: "https://jantar-omega.vercel.app",
    image: "/images/14.gif",
  },
];

export function ProjectsSection() {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setShowVideo(false);
    if (videoRef.current) videoRef.current.pause();
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setShowVideo(false);
    if (videoRef.current) videoRef.current.pause();
  };

  // Esc fecha o modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const handleDownload = () => {
    if (selectedProject?.download) {
      const link = document.createElement('a');
      link.href = selectedProject.download;
      link.download = selectedProject.download.split('/').pop() || 'game.exe';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleNavigate = () => {
    if (selectedProject?.href) {
      router.push(selectedProject.href);
    } else if (selectedProject?.video) {
      setShowVideo(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch((e) => console.error("Erro ao reproduzir vídeo:", e));
        }
      }, 100);
    } else if (selectedProject?.download) {
      handleDownload();
    }
  };

  const actionLabel = selectedProject
    ? selectedProject.href
      ? 'Visitar projeto →'
      : selectedProject.video
      ? showVideo
        ? 'Reproduzindo…'
        : 'Ver vídeo'
      : selectedProject.download
      ? 'Baixar jogo'
      : 'Em breve'
    : '';

  return (
    <ThemeWrapper>
      <section id="projetos" className="scroll-mt-24 relative py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-center space-y-10 text-center">
              <div className="space-y-3">
                <span className="eyebrow">Projetos</span>
                <h1 className="text-4xl font-pixel font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                  Bem-vindo aos meus Projetos
                </h1>
              </div>

              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                Veja os trabalhos nos quais estou trabalhando e também os já feitos.
              </p>

              <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleProjectClick(project)}
                    className="group relative h-40 overflow-hidden rounded-xl border border-border/60 bg-card text-left transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(38_92%_58%_/_0.2),0_20px_40px_-20px_hsl(38_92%_58%_/_0.3)]"
                  >
                    {/* Imagem de fundo com overlay */}
                    <div
                      className="absolute inset-0 opacity-40 transition-all duration-500 group-hover:scale-105 group-hover:opacity-70"
                      style={{
                        backgroundImage: `url(${project.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" />

                    {/* Conteúdo */}
                    <div className="relative flex h-full flex-col justify-end p-5">
                      <h3 className="font-pixel text-xl text-foreground transition-colors group-hover:text-primary">
                        {project.label}
                      </h3>
                      <span className="mt-1 text-xs text-muted-foreground">
                        Clique para ver detalhes →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={handleCloseModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`surface bg-card/95 w-full ${showVideo && selectedProject.video ? 'max-w-2xl' : 'max-w-md'}`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Capa */}
              <div
                className="relative h-32 w-full overflow-hidden rounded-t-xl"
                style={{
                  backgroundImage: `url(${selectedProject.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <button
                  onClick={handleCloseModal}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/70 text-muted-foreground backdrop-blur transition-colors hover:text-primary"
                  aria-label="Fechar"
                >
                  ✕
                </button>
              </div>

              <div className="p-6">
                <h2
                  id="project-title"
                  className="mb-3 font-pixel text-2xl text-foreground"
                >
                  {selectedProject.modalTitle}
                </h2>

                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.modalMessage}
                </p>

                {selectedProject.download && (
                  <div className="mb-4 rounded-lg border border-primary/30 bg-primary/5 p-3">
                    <p className="text-xs text-primary">
                      ⚠ Arquivo executável (.exe) para Windows. Após o download, execute-o para jogar.
                    </p>
                  </div>
                )}

                {showVideo && selectedProject.video && (
                  <div className="mb-4 overflow-hidden rounded-lg border border-border">
                    <video ref={videoRef} controls className="w-full">
                      <source src={selectedProject.video} type="video/mp4" />
                      Seu navegador não suporta o elemento de vídeo.
                    </video>
                  </div>
                )}

                <div className="flex justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={handleCloseModal}
                    className="border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  >
                    Fechar
                  </Button>

                  <Button
                    onClick={handleNavigate}
                    disabled={!selectedProject.href && !selectedProject.video && !selectedProject.download}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                  >
                    {actionLabel}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </section>
    </ThemeWrapper>
  );
}
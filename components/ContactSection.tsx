import { ThemeWrapper } from '@/components/ThemeWrapper';
import { Button } from '@/components/ui/button';

const contacts = [
  {
    label: 'E-mail',
    value: 'tiagofreitasmachado@hotmail.com',
    href: 'mailto:tiagofreitasmachado@hotmail.com',
  },
  {
    label: 'WhatsApp',
    value: '+55 (41) 98506-1032',
    href: 'https://wa.me/5541985061032',
  },
];

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tiagofreitasmachado/' },
  { label: 'Instagram', href: 'https://www.instagram.com/__freitasmachado.index__/' },
  { label: 'GitHub', href: 'https://github.com/Esquadramer' },
];

export function ContactSection() {
  return (
    <ThemeWrapper>
      <section id="contato" className="scroll-mt-24 relative py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center space-y-10 text-center">
            <div className="space-y-3">
              <span className="eyebrow">Contato</span>
              <h1 className="text-4xl font-pixel font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Vamos conversar?
              </h1>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Tem um projeto em mente, quer trocar ideia ou só dar um oi?
              Me chama em qualquer um dos canais abaixo.
            </p>

            {/* Cartões de contato direto */}
            <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="surface surface-hover group flex flex-col items-start p-5 text-left"
                >
                  <span className="eyebrow mb-2">{c.label}</span>
                  <span className="font-pixel text-sm text-foreground transition-colors group-hover:text-primary break-all">
                    {c.value}
                  </span>
                </a>
              ))}
            </div>

            {/* Redes sociais */}
            <div className="flex flex-col items-center gap-4 pt-4">
              <span className="eyebrow">Ou me encontre em</span>
              <div className="flex flex-wrap justify-center gap-3">
                {socials.map((s) => (
                  <Button
                    key={s.label}
                    asChild
                    variant="outline"
                    className="border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                  >
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            {/* Rodapé da seção */}
            <p className="pt-8 font-pixel text-xs text-muted-foreground/60">
              © {new Date().getFullYear()} Esquadramer · Feito com Next.js e café ☕
            </p>
          </div>
        </div>
      </section>
    </ThemeWrapper>
  );
}
"use client";

import { Curriculum } from "@/src/components/icons";
import { OnlineStatus } from "@/src/components/ui/online-status";


export const TopMenu = () => {

  return (
    <>
      {/* Mobile */}
      <nav className="md:hidden fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md flex justify-between items-center p-5">
        <a href="#top" className="flex items-center gap-2">
            <OnlineStatus />
          <span className="font-mono text-sm tracking-tight text-foreground uppercase">
            caua_osp<span className="text-accent">.dev</span>
          </span>
        </a>

        <a
          className="flex gap-2 p-2 items-center border-b border-border bg-muted-foreground/5 rounded-sm text-muted-foreground hover:cursor-pointer hover:bg-accent/10 hover:text-accent hover:border-accent"
          href="/curriculum-vitae/curriculo-cauapaiva.pdf"
          rel="noopener noreferrer"
        >
            <Curriculum width={18} height={18}/>
            <div>currículo</div>
        </a>
      </nav>

      {/* Desktop */}
      <nav className="hidden md:block fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <OnlineStatus />

            <span className="font-mono text-sm tracking-tight text-foreground uppercase">
              caua_osp<span className="text-accent">.dev</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#resumo" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Resumo
            </a>
            <a href="#stack" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Stacks
            </a>
            <a href="#experiencias" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Experiências
            </a>
            <a href="#projetos" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Projetos
            </a>
            <a
              className="flex gap-2 p-2 items-center border-b border-border bg-muted-foreground/5 rounded-sm text-muted-foreground hover:cursor-pointer hover:bg-accent/10 hover:text-accent hover:border-accent"
              href="/curriculum-vitae/curriculo-cauapaiva.pdf"
              rel="noopener noreferrer"
            >
              <Curriculum width={18} height={18}/>
              <div>currículo</div>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

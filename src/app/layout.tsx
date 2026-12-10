import { TopMenu } from "../components/layout";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>
          Cauã Paiva | Desenvolvedor Full Stack (Next.js, TypeScript, C#/.NET,
          Python)
        </title>
        <meta
          name="description"
          content="Desenvolvedor Full Stack de Fortaleza, CE, com experiência em produtos financeiros. Next.js, TypeScript, C#/.NET e Python. Disponível para trabalho remoto."
        />
        <link
          rel="icon"
          href="/images/code-svgrepo-green.svg"
          type="image/svg+xml"
        />
      </head>
      <body>
        <div>
          <TopMenu />
          {children}
        </div>
      </body>
    </html>
  );
}

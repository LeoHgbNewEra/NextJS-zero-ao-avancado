import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meu Site - Aprendendo NextJS",
  description: "Entre em contato com o sujeito programador!",
  keywords: ['HTML', 'CSS', 'JavaScript', 'Programação'],
  openGraph: {
    title: 'Aprendendo Next JS com Sujeito',
    images: ['']
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true
    }
  }
};

export default function Contatos(){
  return(
    <main>
      <h1>Página de contatos</h1>
      <span>(xx) </span>
    </main>
  )
}
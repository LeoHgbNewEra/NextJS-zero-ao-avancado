interface PageDetailProps {
  params: {
    id: string;
  };
}

async function getData(id: string) {
  const res = await fetch("https://api.github.com/users/LeoHgbNewEra/repos");
  return res.json();
}

export default async function RepositorioId({ params }: PageDetailProps) {
  const data = await getData(params.id);

  return (
    <div>
      <h1>Página detalhes do repositorio {params.id}</h1>
    </div>
  );
}

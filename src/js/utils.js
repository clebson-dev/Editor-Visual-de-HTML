export const nestingColors = [
    { bg: '#e2e1e1ff', border: '#b5b9beff' },
    { bg: '#f0f9ff', border: '#bae6fd' },
    { bg: '#f0fdf4', border: '#bbf7d0' },
    { bg: '#fefce8', border: '#fde047' },
    { bg: '#fff7ed', border: '#fed7aa' },
    { bg: '#fdf2f8', border: '#fbcfe8' },
    { bg: '#efe3fcff', border: '#d5affdff' },
];

export const initialHtml = `
<main>
    <article>
        <header>
            <h1>Brasil Lança Novo Satélite de Monitoramento Ambiental</h1>
            <p>Publicado em <time datetime="2025-09-19">19 de setembro de 2025</time></p>
        </header>
        <figure>
            <img src="https://placehold.co/150x100" alt="Representação artística do novo satélite em órbita">
            <figcaption>Ilustração do satélite Amazônia-2 em órbita da Terra.</figcaption>
        </figure>
        <p>
            O Brasil celebrou hoje o lançamento bem-sucedido do satélite <strong>Amazônia-2</strong>, 
            que irá aprimorar o monitoramento do desmatamento e das mudanças climáticas
            na região amazônica.
        </p>
        <blockquote>
            <p>"Este é um passo gigante para a soberania do Brasil na proteção de nossos biomas."</p>
            <footer>— Presidente da Agência Espacial</footer>
        </blockquote>
        <footer>
            <p>Tópicos Relacionados:</p>
            <ul>
                <li><a href="#">Tecnologia</a></li>
                <li><a href="#">Meio Ambiente</a></li>
                <li><a href="#">Satélites</a></li>
            </ul>
        </footer>
    </article>
</main>
`;

export function getDefaultTextForTag(tag) {
    const defaults = { p: 'Lorem ipsum dolor sit amet.', h1: 'Título Principal', h2: 'Subtítulo', button: 'Clique aqui', span: 'Texto span', li: 'Item da lista', label: 'Rótulo do campo', th: 'Cabeçalho', td: 'Dado' };
    return defaults[tag] || '';
}
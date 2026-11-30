
document.addEventListener('DOMContentLoaded', () => {

    const noticias = {
        futebol: {
            categoria: 'FUTEBOL',
            titulo: 'Futebol: a paixão que conecta milhões de torcedores',
            introducao: 'Muito além das quatro linhas, o futebol reúne histórias, rivalidades, emoção e uma legião de apaixonados pelo esporte.',
            imagem: 'img/futebol.jpg',
            alt: 'Imagem ilustrativa de futebol',
            secoes: [
                {
                    titulo: 'Muito além das quatro linhas',
                    texto: 'O futebol é uma modalidade que ultrapassa o campo de jogo. Sua história é marcada por tradições, clubes, comunidades e diferentes gerações de torcedores que encontram no esporte uma forma de conexão.'
                },
                {
                    titulo: 'Estratégia, técnica e emoção',
                    texto: 'Cada partida reúne planejamento tático, habilidade individual, trabalho em equipe e decisões que podem transformar o resultado de um jogo. Esses elementos ajudam a explicar o fascínio que o futebol desperta em diferentes partes do mundo.'
                },
                {
                    titulo: 'Um esporte que conecta pessoas',
                    texto: 'Seja nas arquibancadas, nas quadras improvisadas ou nos campos profissionais, o futebol continua sendo uma expressão cultural e esportiva presente no cotidiano de milhões de pessoas.'
                }
            ]
        },

        basquete: {
            categoria: 'BASQUETE',
            titulo: 'Basquete: velocidade, estratégia e grandes jogadas',
            introducao: 'Conheça os elementos que tornam o basquete uma modalidade dinâmica, técnica e emocionante.',
            imagem: 'img/basquete.jpg',
            alt: 'Imagem ilustrativa de basquete',
            secoes: [
                {
                    titulo: 'Um jogo de ritmo intenso',
                    texto: 'O basquete é conhecido pela movimentação constante, pelas transições rápidas e pela necessidade de decisões em poucos segundos. Cada posse de bola pode representar uma oportunidade de pontuação.'
                },
                {
                    titulo: 'Técnica e trabalho coletivo',
                    texto: 'Arremessos, passes, dribles e movimentação defensiva fazem parte da construção de uma equipe competitiva. A comunicação entre os jogadores é fundamental para o desenvolvimento das jogadas.'
                },
                {
                    titulo: 'Estratégia dentro da quadra',
                    texto: 'O posicionamento dos atletas, a leitura do adversário e a escolha das jogadas tornam o basquete uma modalidade que combina capacidade física, raciocínio e precisão.'
                }
            ]
        },

        automobilismo: {
            categoria: 'AUTOMOBILISMO',
            titulo: 'Automobilismo: tecnologia e precisão em alta velocidade',
            introducao: 'Engenharia, desempenho e habilidade fazem parte do universo das competições sobre rodas.',
            imagem: 'img/automobilismo.jpg',
            alt: 'Imagem ilustrativa de automobilismo',
            secoes: [
                {
                    titulo: 'A engenharia por trás das pistas',
                    texto: 'O automobilismo reúne diferentes áreas da engenharia e da tecnologia. Aerodinâmica, motores, pneus e sistemas eletrônicos influenciam diretamente o desempenho dos veículos nas pistas.'
                },
                {
                    titulo: 'Precisão e habilidade dos pilotos',
                    texto: 'Além da tecnologia, a capacidade de concentração, a leitura do traçado e o controle do veículo são características importantes para quem compete em provas de velocidade.'
                },
                {
                    titulo: 'Evolução constante',
                    texto: 'As competições também funcionam como ambientes de desenvolvimento tecnológico, nos quais equipes buscam soluções para melhorar eficiência, segurança e desempenho.'
                }
            ]
        }
    };

    const parametros = new URLSearchParams(window.location.search);
    const idNoticia = parametros.get('id');
    const noticia = noticias[idNoticia];

    if (!noticia) {
        document.getElementById('articleCategory').textContent = 'NOTÍCIA NÃO ENCONTRADA';
        document.getElementById('articleTitle').textContent = 'Conteúdo indisponível';
        document.getElementById('articleIntro').textContent =
            'Não encontramos essa notícia. Volte ao portal e escolha outro destaque.';
        document.getElementById('articleImage').style.display = 'none';
        document.getElementById('articleBody').innerHTML = '';
        document.title = 'Notícia não encontrada | Portal de Esportes';
        return;
    }

    document.title = `${noticia.titulo} | Portal de Esportes`;

    document.getElementById('articleCategory').textContent = noticia.categoria;
    document.getElementById('articleTitle').textContent = noticia.titulo;
    document.getElementById('articleIntro').textContent = noticia.introducao;

    const imagem = document.getElementById('articleImage');
    imagem.src = noticia.imagem;
    imagem.alt = noticia.alt;

    const corpo = document.getElementById('articleBody');

    noticia.secoes.forEach(secao => {
        const titulo = document.createElement('h2');
        titulo.textContent = secao.titulo;

        const paragrafo = document.createElement('p');
        paragrafo.textContent = secao.texto;

        corpo.appendChild(titulo);
        corpo.appendChild(paragrafo);
    });

});

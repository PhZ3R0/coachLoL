const contents = {
  "quem-sou-eu": `
  
       
        <div class="card">
               <div id="whoami">
        <img src="images.jpg" class="profile-img" alt="">
        <h1>Olá meu nome é Zero</h1>
        <p>"Jogo desde 2016 e sou Mono Kha'Zix, alcancei o Mestre em 2023 com a bagagem de 3 anos no competitivo Tier 3.
            Após anos refinando minha leitura de jogo na Jungle, hoje transformo essa experiência em metodologia para
            alunos. Vamos ajustar sua gameplay, dominar a selva e buscar o seu próximo elo juntos."</p>
    </div>
        </div>
    `,
  "meus-gatos": `
  <div class="card">
  <h2>MEUS GATOS</h2>
        <p>Faço tudo por eles, pagando aulas cmg vc não só sobe de elo mas tbm me ajuda a comprar ração :D.</p>
            <img src="gatos.png" style="width:500px; height:auto; border-radius:10px;padding-top:20px;">
            </div>
            
            
    `,
  "sessao-avulsa": `
        <h2>SESSÃO AVULSA</h2>
        <div class="card">
<h1>Primeira aula</h1>
        <div class="boardvod board">
            <p>Entrevista</p>
            <p>
                - Faço um perfil do jogador vendo seus mains e suas builds, depois vejo algumas métricas como
                farm/placar de visão/kda</p>
        </div>
        <div class="boardvod board">

            <p>Análide de VOD - 40 min</p>
            <p>
                Aqui eu vejo o aluno jogar e presto atenção tanto em conceitos de jogo quanto em vicios/comportamentos
                que podem estar prejudicando o desempenho do mesmo.
                Após do jogo eu começo citando os pontos na ordem que aparecem no jogo explicando com detalhes os pontos
                a serem corrigidos e enaltecendo os pontos positivos do aluno.
                Depois disso passo pro plano de ação
            </p>
        </div>
        <div class="boardvod board">
            <p>Plano de Ação</p>
            <p>
                Aqui eu foco em passar de 3 a 5 pontos pro aluno melhorar, com o foco em que ele melhore apenas esses
                pontos e nisso passo também alguns treinos téoricos/práticos que encaixem nas necessidades do aluno
            </p>
        </div>
        <p>É só entrar em contato e agendar uma aula no horario que ficar melhor pra você</p>
        </div>
    `,
};
changeContent("quem-sou-eu");
function changeContent(key) {
  const displayArea = document.getElementById("content-area");

  // Adiciona uma transição suave (opcional)
  displayArea.style.opacity = 0;

  setTimeout(() => {
    displayArea.innerHTML = contents[key];
    displayArea.style.opacity = 1;
  }, 200);
}

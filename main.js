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
<h1 style="text-align: center;">Formatos de Análise</h1>
    <div id="selectbox">
        <section class="link-card">
            <h1>VOD Review</h1>
            <p>Vejo seu VOD e analiso seus erros apontando onde você pode melhorar e indicando desde pontos como
                mecânica até pontos de macro game.</p>
            <a class="link-card price" href="https://discord.com/users/418531891575259138"
                target="_blank">R$30</a></a>
        </section>
        <section class="link-card">
            <h1>LIVE Review</h1>
            <p>Vejo sua live e além de erros do seu jogo eu indico pontos de melhoria em seu comportamento e potenciais
                vícios ao jogo</p>
            <a class="link-card price" href="https://discord.com/users/418531891575259138"
                target="_blank">R$45</a></a>
        </section>
        <section class="link-card">
            <h1>Early Review</h1>
            <p>Vejo seu early game e analiso os principais pontos que estão impedindo você de sair do começo de jogo com
                vantagem.</p>
            <a class="link-card price" href="https://discord.com/users/418531891575259138"
                target="_blank">R$10</a></a>
        </section>
        <h3 style="color: crimson; position: absolute; left: 53.5%; bottom: 10%;">PROMOÇÃO</h3>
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

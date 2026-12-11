class Chao {
    constructor(id, imagem, x, y, largura, altura) {
        this.id = id;
        this.imagem = imagem;
        this.x = x;
        this.y = y;
        this.largura = largura;
        this.altura = altura;
    }

    desenhar(context) {
        context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
    }
}


class Caixa {
    constructor(id, imagem, x, y, largura, altura) {
        this.id = id;
        this.imagem = imagem;
        this.x = x;
        this.y = y;
        this.largura = largura;
        this.altura = altura;
    }

    desenhar(context) {
        context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
    }
}


class Jogo {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.context = this.canvas.getContext("2d");

        this.chaoImg = null;
        this.caixaImg = null;

        this.instanciaCaixa = null;
        this.instanciaChao = null;

        this.pilha=[];

        this.operacao = new Operacao(this);  // instancia operacao


    }


    criarElementos() {
        //instanciamos  o Chão
        this.instanciaChao = new Chao(1, this.chaoImg, 240, 252, 378, 180);
        
        
    }

    desenharElementos() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);    //pega o context do canva, aquilo do livro (não sei bem essa parte do codigo) ***********************************
        if (this.instanciaChao){                                                
            this.instanciaChao.desenhar(this.context);                          //faz a instancia desse chão chamar o desenhar passando o context como parametro
        }
        
        // Desenha todas as caixas da pilha, da base para o topo
        //pseudo => Equanto o i for menor doque a quantidade da pilha (lenghth) desenha e depois soma 1
        //fica assim, mas depois vou ver se consigo usar o size etc
        for (let i = 0; i < this.pilha.length; i++) {      
            this.pilha[i].desenhar(this.context);
        }
        
    }


    iniciarDesenho() {                              //teste do onload
        if (this.chaoImg) {        //se a imagem do chão tiver sido carregada e a imagem da caixa
            this.criarElementos();                  //faça essa instancia criarElemento
            this.desenharElementos();               //depos de criar as instancias com criarElementos, desenhamos elemento
        }
    }


    iniciar() {
        //intanciando a imagem do CHAO
        const chaoImg = new Image();  

        chaoImg.onload = () => {              //trechinho do codigo para carregar a imagem do CHAO
            this.chaoImg = chaoImg;           //para essa intancia colocamos a imagem do CHAO
            this.iniciarDesenho();            //faz a instancia chamar aquele metodo iniciarDesenho, porque o onload é para iniciar com a imagem ja carregada
        };

        chaoImg.onerror = () => {
            console.log("Erro ao carregar o chão!");
        };

        chaoImg.src = "chao.png";

        //intanciando a imagem do CAIXA
        const caixaImg = new Image();

        caixaImg.onload = () => {           //trechinho do codigo para carregar a imagem do CHAO
            this.caixaImg = caixaImg;       //para essa intancia colocamos a imagem do CHAO
        };

        caixaImg.onerror = () => {
            console.log("Erro ao carregar a caixa!");
        };

        caixaImg.src = "caixa.png";
        
    }
}


// quando ocorre o apertar do botão push ou pop (estou fazendo o push primeiro) ele chama a operação
class Operacao {
    constructor(jogo) {
        this.jogo = jogo;
        this.emAndamento = false;
    }

    push() {
        if (this.emAndamento) {                        //iniciamos o atributo emAndamento falso, quando ele for verdadeiro vai entrar aqui e retornar
            return;
        }



        if (!this.jogo.caixaImg) {
            console.log("Imagem da caixa ainda não carregou!");
            return;
        }



        this.emAndamento = true;                       //se o atributo emAndamento for falso, mudamos para verdadeiro
 

        // Índice que esta nova caixa vai ocupar
        const indice = this.jogo.pilha.length;  //pega o indice atual que é lido pelo length na pilha
        const id = indice + 1;               //o id da nova caixa vai ser o indice + 1



        // Cria a caixa surgindo no topo, alinhada horizontalmente com o centro do chão
        const caixinha = new Caixa(id, this.jogo.caixaImg, 364, 100, 128, 128);
        this.jogo.pilha.push(caixinha);

       // calculo agora não é só para uma caixinha, agora temos que calcular a proxima, e a proxima etc
        const baseY = 236;                              // Posição final da primeira caixa dentro da pilha
        const espaco_entre_caixas = 70;                         // quanto cada caixa acima sobe em relação à anterior
        const destinoY = baseY - (indice * espaco_entre_caixas);
        const velocidade = 5;                           // velocidade que a caixa vai descer

        const animar = () => {                          //pedacinho onde vamos animar
            if (caixinha.y < destinoY) {                   //se a caixa não chegar no destino
                caixinha.y += velocidade;                  //caixa vai receber 3 no eixo y

                if (caixinha.y > destinoY) {               //se a caixa passar do destino
                    caixinha.y = destinoY;                 //caixa vai receber o valor do destino 
                }
 
                this.jogo.desenharElementos();          //a intancia jogo chamara o metodo desenharElemento

                requestAnimationFrame(animar);         //requestAnimationFrame com o parametro animar
            } else { 
                this.emAndamento = false;               //se a caixa ja esta no destino emAndamento atualiza para false
            }
        };

        animar();                                       //chama animar
    }
}


const jogo = new Jogo("canvas");  // instancia um jogo
jogo.iniciar();


// Evento do botão PUSH
document.getElementById("botaozinhoPush").addEventListener("click", () => {
    jogo.operacao.push();
});

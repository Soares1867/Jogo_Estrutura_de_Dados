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

        this.operacao = new Operacao(this);  // instancia operacao
    }


    criarElementos() {
    this.instanciaChao = new Chao(1, this.chaoImg, 240, 252, 378, 180);
    // Começa em cima (y = 20) e centraliza melhor no x
    this.instanciaCaixa = new Caixa(1, this.caixaImg, 364, 100, 128, 128);
}

    desenharElementos() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);    //pega o context do canva, aquilo do livro *********************************************************
        this.instanciaChao.desenhar(this.context);                              //faz a instancia desse chão chamar o desenhar passando o context como parametro
        this.instanciaCaixa.desenhar(this.context);                             //faz a instancia desse caixa chamar o desenhar passando o context como parametro
    }


    iniciarDesenho() {                              //teste do onload
        if (this.chaoImg && this.caixaImg) {        //se a imagem do chão tiver sido carregada e a imagem da caixa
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

        //intanciando a imagem do CHAO
        const caixaImg = new Image();

        caixaImg.onload = () => {           //trechinho do codigo para carregar a imagem do CHAO
            this.caixaImg = caixaImg;       //para essa intancia colocamos a imagem do CHAO
            this.iniciarDesenho();    //faz a instancia chamar aquele metodo iniciarDesenho, porque o onload é para iniciar com a imagem ja carregada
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
        if (this.emAndamento) {
            return;
        }

        this.emAndamento = true;

        const caixa = this.jogo.instanciaCaixa;

        // Posição final da caixa dentro da pilha
        const destinoY = 236;

        const velocidade = 3;

        const animar = () => {
            if (caixa.y < destinoY) {
                caixa.y += velocidade;

                if (caixa.y > destinoY) {
                    caixa.y = destinoY;
                }

                this.jogo.desenharElementos();

                requestAnimationFrame(animar);
            } else {
                this.emAndamento = false;
            }
        };

        animar();
    }
}


const jogo = new Jogo("canvas");  // instancia um jogo
jogo.iniciar();


// Evento do botão PUSH
document.getElementById("botaozinhoPush").addEventListener("click", () => {
    jogo.operacao.push();
});

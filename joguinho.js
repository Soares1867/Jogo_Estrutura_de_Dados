/*================ CLASSE CHÃO =============
//desenhar
*/

class Chao {
    //construtor que deve receber como parametro essas informações
    constructor(id, imagem, x, y, largura, altura) {
        this.id = id;
        this.imagem = imagem;
        this.x = x;
        this.y = y;
        this.largura = largura;
        this.altura = altura;
    }

    //metodo desenhar, pega o conexto usado no canvas
    desenhar(context) {
        context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
    }
}


/*================ CLASSE CAIXA =============
//desenhar
*/

class Caixa {
    //construtor que deve receber como parametro essas informações
    constructor(id, imagem, x, y, largura, altura,  popUpAtivo=false) { 
        this.id = id;
        this.imagem = imagem;
        this.x = x;
        this.y = y;
        this.largura = largura;
        this.altura = altura;
        this.popUpAtivo = popUpAtivo;//todo popUp de descrição começam falsol (amarelos), quando verdadeiro fica azul, pois foi selecionado para push
    }

    //metodo desenhar, pega o conexto usado no canvas
    desenhar(context) {
        context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
    }
}


/*================ CLASSE JOGO =============
//criarElemento
//estoque
//desenharElemento
//iniciarDesenho
//iniciar
*/

class Jogo {
    constructor(canvasId) {
        //metodo desenhar, pega o conexto usado no canvas
        this.canvas = document.getElementById(canvasId);  //o canvas vai ganharo id canvas
        this.context = this.canvas.getContext("2d");      //o context vai ganhar o contexto do canvas, 2d

        this.chaoImg = null;                              //imagem do chão ainda em null
        this.caixaImg = null;                             //imagem da  caixa ainda em null

        this.instanciaCaixa = null;                       //a instancia caixa ainda em null
        this.instanciaChao = null;                        //a instancia chão ainda em null

        this.pilha=[];                                    //a pilha real que recebe push, vai ser colocada nesse aray, ainda vazio
        this.pilhaEstoque=[];                             //a pilha estoque ainda vazia, mas ela vai ganhar as caixas que ainda não tiveram push

        this.operacao = new Operacao(this);              // instancia operacao

    }


    criarElementos() {
        //instanciamos  o Chão, recebendo os parametros
        this.instanciaChao = new Chao(1, this.chaoImg, 140, 282, 378, 180);
        //chama o estoque
        this.estoque();  
    }


    estoque(){
        let posicaoEstoque=0.5;
        for(let j=0;j<4;j++){
            // Cria as instancias da caixas, como vai de 0 a 4, criará 4 caixas para o estoque
            const caixinha = new Caixa(j, this.caixaImg, 752, posicaoEstoque, 128, 128);  
            posicaoEstoque+=125; 
            //da push nessa caixa criada
            this.pilhaEstoque.push(caixinha);
        }
    }


    desenharElementos() {
        //aqui desenha oque vemos na tela, primeiro ele apaga o desenho anterior
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        //se tiver a instanciaChão
        if (this.instanciaChao){                                                
            this.instanciaChao.desenhar(this.context);           //faz a instancia desse chão chamar o metodo desenhar passando o context como parametro
        }
        
        // Desenha todas as caixas da pilha, da base para o topo
        //pseudo => Equanto o i for menor doque a quantidade da pilha (lenghth) desenha e depois soma 1
        for (let i = 0; i < this.pilha.length; i++) {      
            this.pilha[i].desenhar(this.context);
        }
        
        // Desenha todas as caixas do estoque
        for (let i = 0; i < this.pilhaEstoque.length; i++) {
            if (this.pilhaEstoque[i]!=null){ //se o estoque de pilhas não estiver fazio  
                this.pilhaEstoque[i].desenhar(this.context);
            }
        }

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

        //intanciando a imagem do CAIXA
        const caixaImg = new Image();

        caixaImg.onload = () => {           //trechinho do codigo para carregar a imagem da caixa
            this.caixaImg = caixaImg;       //para essa intancia colocamos a imagem da caixa
            this.iniciarDesenho();
        };

        caixaImg.onerror = () => {
            console.log("Erro ao carregar a caixa!");
        };

        caixaImg.src = "caixa.png";
    }


    proximaFase() {
        this.pilha = [];
        this.pilhaEstoque = [];
        this.operacao.caixasRemovidas = [];
        this.operacao.indicesRemovidos = [];
        this.operacao.emAndamento = false;

        document.getElementById("A").classList.remove("verde", "azul");
        document.getElementById("B").classList.remove("verde", "azul");
        document.getElementById("C").classList.remove("verde", "azul");
        document.getElementById("D").classList.remove("verde", "azul");

        this.estoque();
        this.desenharElementos();
    }
}


/*================ CLASSE OPERAÇÃO =============
//push
//pop
//selecao
//remove
//gabarito
*/

// quando ocorre o apertar do botão push ou pop (estou fazendo o push primeiro) ele chama a operação
class Operacao {
    constructor(jogo) {
        this.jogo = jogo;
        this.emAndamento = false;

        this.caixasRemovidas = [];
        this.indicesRemovidos = [];
    }

    push() {
        if (this.emAndamento) {                        //iniciamos o atributo emAndamento falso, quando ele for verdadeiro vai entrar aqui e retornar
            return;
        }

        if (!this.jogo.caixaImg) {
            console.log("Imagem da caixa ainda não carregou!");
            return;
        }

        let indiceSelecionado =-1;
        for (let i = 0; i < this.jogo.pilhaEstoque.length; i++) {
            if (this.jogo.pilhaEstoque[i] != null && this.jogo.pilhaEstoque[i].popUpAtivo === true) {
                indiceSelecionado = i;
                break;
            }
        }
        // Se nenhum popUp foi selecionado, não faz o push
        if (indiceSelecionado === -1) {
            return;
        }

        const caixaSelecionada = this.jogo.pilhaEstoque[indiceSelecionado];
        
        this.caixasRemovidas.push(caixaSelecionada);
        this.indicesRemovidos.push(indiceSelecionado);
        this.emAndamento = true;

 

        // Índice que esta nova caixa vai ocupar
        const indice = this.jogo.pilha.length;  //pega o indice atual que é lido pelo length na pilha
        const id = caixaSelecionada.id + 1;                  //o id da nova caixa vai ser o indice + 1



        // Cria a caixa surgindo no topo, alinhada horizontalmente com o centro do chão
        const caixinha = new Caixa(id, this.jogo.caixaImg, 264, 40, 128, 128);
        this.jogo.pilha.push(caixinha);
        this.remover(indiceSelecionado);



       // calculo agora não é só para uma caixinha, agora temos que calcular a proxima, e a proxima etc
        const baseY = 266;                              // Posição final da primeira caixa dentro da pilha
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
                caixaSelecionada.popUpAtivo = false;
                if (indiceSelecionado === 0) document.getElementById("A").classList.add("verde");
                if (indiceSelecionado === 1) document.getElementById("B").classList.add("verde");
                if (indiceSelecionado === 2) document.getElementById("C").classList.add("verde");
                if (indiceSelecionado === 3) document.getElementById("D").classList.add("verde");
                this.emAndamento = false;               //se a caixa ja esta no destino emAndamento atualiza para false
            
                if (this.jogo.pilha.length === 4) {
                        this.gabarito();
                }
            }
            
        };
        

        animar();                                       //chama animar
    }


    pop() {
        if (this.jogo.pilha.length === 0){
            return;
        }

        const caixinha = this.jogo.pilha.pop();

        const caixaOriginal = this.caixasRemovidas.pop();
        const indiceOriginal = this.indicesRemovidos.pop();

        this.jogo.pilhaEstoque[indiceOriginal] = caixaOriginal;

        if (indiceOriginal === 0) document.getElementById("A").classList.remove("verde", "azul");
        if (indiceOriginal === 1) document.getElementById("B").classList.remove("verde", "azul");
        if (indiceOriginal === 2) document.getElementById("C").classList.remove("verde", "azul");
        if (indiceOriginal === 3) document.getElementById("D").classList.remove("verde", "azul");

        this.jogo.desenharElementos();

        return caixinha;
    }


    selecao(idCSS) {
        for (let i = 0; i < this.jogo.pilhaEstoque.length; i++) {
            let botao;

            if (i === 0) {
                botao = document.getElementById("A");
            } else if (i === 1) {
                botao = document.getElementById("B");
            } else if (i === 2) {
                botao = document.getElementById("C");
            } else if (i === 3) {
                botao = document.getElementById("D");
            }

            // Se a posição estiver vazia, pula para a próxima
            if (this.jogo.pilhaEstoque[i] == null) {
                continue;
            }

            if (i === idCSS) {
                this.jogo.pilhaEstoque[i].popUpAtivo = true;
                botao.classList.add("azul");
            } else {
                this.jogo.pilhaEstoque[i].popUpAtivo = false;
                botao.classList.remove("azul");
            }
        }
    }


    remover(indiceSelecionado){//poderia usar o this.jogo.pilhaEstoque.splice(indiceSelecionado, 1);, splice tirar o objeto do array, mas quer criar o codigo, sem tercerizar (tirando o pop/push)
        const aux = [];                                               //array auxiliar
        let indiceAux = 0;                                            //inidice Do auxiliar

        for (let i = 0; i < this.jogo.pilhaEstoque.length; i++) {     //enquanto chegar no limite do estoque
            if (i !== indiceSelecionado) {                            //se o indice for igua ao selecionado
                aux[indiceAux] = this.jogo.pilhaEstoque[i];           //o auxiliar receberá o objeto do estoque, se não só pulará e testará o indice adiante                                 
            }else{
                aux[indiceAux]=null;
            }
            indiceAux++; 
        }

        this.jogo.pilhaEstoque = aux;                                 //atualiza a pilhaEstoque, ela se tornará a auxiliar
        this.jogo.desenharElementos();                                //desenha tudo sem a caixa que foi removida e dada push
    }
    

    gabarito(){
        let errou = false;

        if (this.jogo.pilha[0].id !== 1) {
            errou = true;
        }
        if (this.jogo.pilha[1].id !== 2) {
            errou = true;
        }
        if (this.jogo.pilha[2].id !== 4) {
            errou = true;
        }
        if (this.jogo.pilha[3].id !== 3) {
            errou = true;
        }

        if (errou) {
            alert("PopUp de erro: ordem incorreta na pilha!"); // troque aqui pelo seu popUp de erro
        } else {
            alert("PopUp de acerto: gabarito correto! Ao apertar OK, voce será direcionado para a proxima fase."); // troque aqui pelo seu popUp de acerto
            this.jogo.proximaFase();
        }
    }

}


/*================ CLASSE ROTEIRO =============
// Guarda as fases do roteiro e controla qual fase está ativa
*/
class Roteiro{
    constructor(){
        this.roteiro=null;
    }

    roteiro1(){
        /*
        const fase[11, 12, 13, 14];
        faseAtual=11;
        for(let faseAtual=11; faseAtual<=14; faseAtual++){
            const jogo = new Jogo("canvas");  // instancia um jogo
            jogo.iniciar(faseAtual);

            if(faseAtual=== 11){

            }
                
            if(faseAtual===12){
                popUp para colocar e ver resposta
                popUp para ir para a proxima fase
                colocar um 4 push aqui para a fase ja começar com o push (ordenar)
                textoDesafio html inner: "Desafio 2: (...) As caixas estão dispostas: id x (...)"
            }  


            if(faseAtual===13){
                colocar um 4 push aqui para a fase ja começar com o push (ordenar)
                textoDesafio html inner: "Desafio 3: (...) As caixas estão dispostas: id x (...)"
            }


            if(faseAtual===14){
                colocar um 4 push aqui para a fase ja começar com o push (ordenar)
                textoDesafio html inner: "Desafio 4: (...) As caixas estão dispostas: id x (...)"
            }

            faseAtual++;

        }
        */
    }

    roteiro2(){
        //const fase[21, 22, 23, 24];
        //faseAtual=21;
        //const jogo = new Jogo("canvas");  // instancia um jogo
        //jogo.iniciar();
        //
    }
}


/*=======================  EVENTOS  =================*/

const jogo = new Jogo("canvas");  // instancia um jogo     //x
jogo.iniciar();                                            //x

/*
click para roteiro 1{
    ao apertar
    const roteiro1 = new Roteiro;
    roteiro.roteiro1();
    
}


click para roteiro 2{
    ao apertar
    const roteiro2 = new Roteiro;
    roteiro.roteiro2();
    
}
*/


// Evento do botão PUSH
document.getElementById("botaozinhoPush").addEventListener("click", () => {
    jogo.operacao.push();
});


// Evento dos botãos popUp
document.getElementById("A").addEventListener("click", () => {
    jogo.operacao.selecao(0);
});


// Evento dos botãos popUp
document.getElementById("B").addEventListener("click", () => {
    jogo.operacao.selecao(1);
});


// Evento dos botãos popUp
document.getElementById("C").addEventListener("click", () => {
    jogo.operacao.selecao(2);
});


// Evento dos botãos popUp
document.getElementById("D").addEventListener("click", () => {
    jogo.operacao.selecao(3);
});


// Evento do botão POP
document.getElementById("botaozinhoPop").addEventListener("click", () => {
    jogo.operacao.pop();
});







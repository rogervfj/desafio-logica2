function calcularRank(vitorias,derrotas){
    let saldo = vitorias - derrotas
    return saldo
}

let quantidadeVitorias = 35;
let quantidadeDerrotas = 2
let heroi = "Detoneitor"
let saldoVitorias = calcularRank(quantidadeVitorias,quantidadeDerrotas)
let nivel =" "


switch(true){
        case saldoVitorias > 0 && saldoVitorias < 11:
            nivel = "Ferro";
            break;
        case saldoVitorias >= 11 && saldoVitorias < 21: 
            nivel = "Bronze";
            break;
        case saldoVitorias >= 21 && saldoVitorias < 51:
            nivel = "Prata";
            break;
        case saldoVitorias >= 51 && saldoVitorias < 81:
            nivel = "Ouro";
            break;
        case saldoVitorias >= 81 && saldoVitorias < 91:
            nivel = "Diamante";
            break;
        case saldoVitorias >= 91 && saldoVitorias < 101:
            nivel = "Lendário";
            break;
        case saldoVitorias > 100 :
            nivel = "Imortal";
            break;
        default:
            // Se saldo for 0 ou negativo, não tem nível
            console.log("O herói : "+heroi+" tem saldo "+saldoVitorias+ " portanto não tem nível ");
}
console.log("O herói : " +heroi+ " tem saldo " +saldoVitorias+ " e está no nível " +nivel);


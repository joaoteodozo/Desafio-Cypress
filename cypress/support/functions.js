export function gerarCelular() {
    let numeros = [];
    for (let i = 0; i < 11; i++) {
        numeros += Math.floor(Math.random() * 10);
    }
    return numeros;
}

export function gerarCEP() {
    const numero = Math.floor(Math.random() * 100000000)
    const cep = String(numero).padStart(8, '0')
    return cep.slice(0, 5) + '-' + cep.slice(5)
}

export function gerarNumeroCartao() {
    let numeros = [];
    for (let i = 0; i < 16; i++) {
        numeros += Math.floor(Math.random() * 10);
    }
    return numeros;
}

export function gerarCVC() {
    let numeros = [];
    for (let i = 0; i < 3; i++) {
        numeros += Math.floor(Math.random() * 10);
    }
    return numeros;
}
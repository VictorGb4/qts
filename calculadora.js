  function calcularDesconto(preco, percentual){
    if(percentual < 0){
        throw new Error('Percentual inválido');
    }
    return preco - (preco * (percentual/100));
  }

  Module.exports = { calcularDesconto };
  
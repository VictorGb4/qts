const test = require("node:test");
const assert = require("node:assert");
//const { calcularDesconto } = require("./calculadora.js");
const { error } = require("node:console");

  function calcularDesconto(preco, percentual) {
    if (percentual < 0) {
        throw new Error("Percentual inválido");
    }
    return preco - preco * (percentual / 100);
  }

test("Deve calcular desconto de 10% corretamente", () => {
    const resultado = calcularDesconto(100, 10);
    assert.strictEqual(resultado, 90);
});

test("Deve lançar erro para desconto negativo", () => {
    assert.throws(() => {
        calcularDesconto(100, -5);
    }, new error("Percentual inválido"));
});
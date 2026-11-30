# Exercício 03 - removeFromArray

Implemente uma função que receba um array e alguns outros argumentos, remova esses argumentos do array e retorne o array resultante:

```javascript
removeFromArray([1, 2, 3, 4], 3); // deve remover 3 e retornar [1,2,4]
```

Tente usar alguns dos métodos de array integrados do JavaScript neste exercício.

## Dicas

O primeiro teste é relativamente fácil, mas há algumas coisas para considerar (ou pesquisar) nos testes seguintes:

- Você pode modificar o array original recebido pela função ou criar um novo array para retornar como resultado. Independentemente da abordagem, a função deve retornar o array resultante.
- Como remover um único elemento de um array.
- Como lidar com vários argumentos opcionais em uma função JavaScript.
- Para mais informações, consulte a página da MDN sobre [argumentos de funções](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments) — vá até a parte sobre `Array.from` ou o operador spread. Você também pode consultar a página da MDN sobre [parâmetros rest](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters).

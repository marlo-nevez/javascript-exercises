# Exercício 06 - tempConversion

Escreva duas funções para converter temperaturas de Fahrenheit para Celsius e vice-versa:

```javascript
convertToCelsius(32) // de Fahrenheit para Celsius; deve retornar 0

convertToFahrenheit(0) // de Celsius para Fahrenheit; deve retornar 32
```

Como somos humanos, queremos que a temperatura resultante seja arredondada para uma casa decimal: por exemplo, `convertToCelsius(100)` deve retornar `37.8`, e não `37.77777777777778`.

Este exercício pede que você crie mais de uma função, então a seção `module.exports` do arquivo JavaScript principal será um pouco diferente desta vez. Não se preocupe: vamos agrupar as duas funções em um único objeto para exportá-las.

## Dicas

- Você pode encontrar as fórmulas relevantes na [Wikipédia](https://en.wikipedia.org/wiki/Conversion_of_units_of_temperature).
- Tente pesquisar por conta própria como arredondar um número para uma casa decimal em JavaScript. Se tiver dificuldade, consulte [esta página](https://stackoverflow.com/q/7342957/5433628).
    
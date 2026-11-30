# Exercício 01 - repeatString

Escreva uma função que simplesmente repita uma string um número determinado de vezes:

```javascript
repeatString('hey', 3) // retorna 'heyheyhey'
```

Esta função receberá dois argumentos, `string` e `num`. Se `num` for um número negativo, retorne a string `'ERROR'`.

Use loops para implementar `repeatString`, em vez de usar o método integrado `String.prototype.repeat`, que possui o mesmo comportamento.

*Observação:* Os exercícios seguintes não fornecerão os argumentos como este faz — a partir de agora, você precisará fornecê-los. Portanto, leia atentamente o README de cada exercício para saber quais tipos de argumentos serão esperados.

## Dicas

- Quais entradas a função precisa para alcançar seu objetivo?
- Como você pode construir a string final iterativamente, usando uma das entradas para controlar a repetição?

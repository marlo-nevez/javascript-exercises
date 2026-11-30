# Exercício 04 - sumAll

Implemente uma função que receba dois números inteiros positivos e retorne a soma de todos os números inteiros entre eles, incluindo os próprios números:

```javascript
sumAll(1, 4) // retorna a soma de 1 + 2 + 3 + 4, que é 10
```

Se a função receber argumentos inválidos (como números negativos, números não inteiros, strings etc. — qualquer valor que não seja um número inteiro positivo), deverá retornar a string `'ERROR'`.

## Dicas

- Como garantir que você some todos os números inteiros no intervalo correto, independentemente da ordem dos argumentos?
- Pense no valor inicial da soma. Como garantir que todos os números, do menor argumento ao maior (incluindo ambos), sejam adicionados a ela?
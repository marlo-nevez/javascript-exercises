# Exercício 05 - leapYears

Crie uma função que determine se um ano informado é bissexto. Os anos bissextos são definidos pelas seguintes regras:

> Anos bissextos são divisíveis por quatro (como 1984 e 2004). No entanto, anos divisíveis por 100 não são bissextos (como 1800 e 1900), a menos que também sejam divisíveis por 400 (como 1600 e 2000, que de fato foram anos bissextos). (Sim, é tudo um pouco confuso.)
>
> -- [Learn to Program](https://pine.fm/LearnToProgram/chap_06.html), de Chris Pine

```javascript
leapYears(2000); // é bissexto: retorna true
leapYears(1985); // não é bissexto: retorna false
```

Ainda está confuso? Consulte esta [explicação sobre anos bissextos](https://www.calendar-12.com/leap_year), com exemplos.

## Dicas

- Use uma instrução `if` e o operador `&&` para garantir que todas as condições sejam atendidas corretamente.

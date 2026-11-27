# Exercícios de JavaScript

Esses exercícios de JavaScript foram criados para complementar o conteúdo de JavaScript do [The Odin Project](https://www.theodinproject.com/) (TOP). Eles só devem ser feitos quando forem indicados durante o curso do currículo.

> [!IMPORTANT]
> Incentivamos você a praticar suas habilidades com Git fazendo commits das alterações e enviando-as para seu próprio fork. Porém, **NÃO** abra um Pull Request para enviar suas soluções e fazê-las serem mescladas neste repositório ou para mostrar sua solução. Se mesclássemos suas alterações, os exercícios deixariam de estar disponíveis da maneira pretendida para novos estudantes, além de uma solicitação de PR gerar trabalho adicional para nós, pois precisaríamos fechá-la sem realizar o merge.

## Contribuindo

Se você tiver uma sugestão para melhorar um exercício, uma ideia para um novo exercício ou encontrar um problema em algum exercício, sinta-se à vontade para abrir uma issue após ler atentamente nosso [guia de contribuição](https://github.com/TheOdinProject/javascript-exercises/blob/main/CONTRIBUTING.md).

## Como usar estes exercícios

1. Faça um fork e clone este repositório. Para aprender como criar um fork de um repositório, consulte a documentação do GitHub sobre [como fazer um fork de um repositório](https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo#forking-a-repository).
   - Cópias de repositórios em sua máquina são chamadas de clones. Se precisar de ajuda para clonar o repositório no ambiente local, consulte a documentação do GitHub sobre [como clonar um repositório](https://docs.github.com/pt/repositories/creating-and-managing-repositories/cloning-a-repository).
1. **Instalação do npm:** Você já deve ter instalado o npm na lição [Installing Node.js](https://www.theodinproject.com/paths/foundations/courses/foundations/lessons/installing-node-js). Caso queira verificar, digite `npm --version` no terminal. Se aparecer `Command 'npm' not found, but can be installed with:`, **não siga as instruções do terminal** para instalar com `apt-get`, pois isso causa problemas de permissão. Em vez disso, **volte à lição de instalação** e instale o Node com o NVM seguindo as instruções fornecidas lá.
1. **Instalação do Jest:** Depois de clonar este repositório em sua máquina local e instalar o npm, **entre** no diretório recém-criado (`cd javascript-exercises`) e execute `npm install`. Isso instalará o Jest e configurará a plataforma de testes com base em nossas configurações predefinidas. (Observação: se aparecerem avisos de que pacotes estão desatualizados ou apresentam vulnerabilidades, você poderá ignorá-los com segurança nestes exercícios.)
1. Cada exercício inclui o seguinte:
   - Um arquivo Markdown com a descrição da tarefa, um arquivo JavaScript vazio (ou quase vazio) e um conjunto de testes.
   - Um diretório `solutions` que contém uma solução de exemplo e o mesmo arquivo de testes com todos os testes habilitados.

   Para concluir um exercício, você precisará acessar o diretório dele com `cd <caminho até o arquivo>` no terminal e executar `npm test exerciseName.spec.js`. Por exemplo, para acessar o primeiro exercício de Foundations, "helloWorld", execute `cd foundations/data_types_and_conditionals/01_helloWorld` e depois `npm test helloWorld.spec.js`. Isso executará o arquivo de testes e mostrará o resultado. Quando você executar um teste pela primeira vez, ele falhará. Isso é proposital! Você deve abrir o arquivo do exercício e escrever o código necessário para fazer o teste passar.
1. Alguns exercícios têm condições de teste definidas no arquivo spec como `test.skip` em vez de `test`. Isso é intencional. Quando todos os casos `test` estiverem passando, altere o próximo `test.skip` para `test` e teste seu código novamente. Repita esse processo até que todas as condições sejam atendidas. **Todos os testes devem passar ao mesmo tempo**, e não deve haver nenhuma ocorrência de `test.skip` no arquivo spec quando você terminar um exercício.
1. Depois de concluir um exercício com sucesso, consulte o diretório `solutions` dentro de cada exercício.
   - Não consulte a solução de um exercício antes de concluí-lo!
   - Se sua solução diferir da solução do TOP (mas ainda atender aos requisitos do exercício), isso é totalmente válido. A solução fornecida é apenas um exemplo e sempre existem várias abordagens possíveis. Sinta-se à vontade para perguntar no nosso Discord caso não entenda alguma parte da solução de exemplo.

> [!IMPORTANT]
> Não envie suas soluções para este repositório, pois qualquer PR nesse sentido será fechado sem ser mesclado.

O primeiro exercício, `helloWorld`, explicará todo o processo detalhadamente.

## Depuração

Para depurar funções, você pode executar os testes no terminal do depurador do Visual Studio Code. Abra-o clicando no ícone "Run and Debug" à esquerda ou pressionando <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd> e, em seguida, clicando em JavaScript Debug Terminal. Você poderá definir pontos de interrupção da mesma forma que faria no depurador do Chrome DevTools. Execute `npm test exerciseName.spec.js` para executar seu código até o ponto de interrupção e avançar pelo código conforme necessário. **OBSERVAÇÃO**: Para usar o depurador, você **DEVE** executar o script no terminal do depurador, não em um terminal bash ou zsh.

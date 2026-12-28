# Classificador de Nível de Herói

Programa em JavaScript que recebe o nome e a quantidade de experiência (XP) de cada herói e mostra em qual nível ele está.

Projeto feito como desafio de código da [DIO](https://www.dio.me/). O enunciado original está em [desafio01.md](desafio01.md).

## Níveis

| XP | Nível |
|---|---|
| Até 1.000 | Ferro |
| 1.001 a 2.000 | Bronze |
| 2.001 a 5.000 | Prata |
| 5.001 a 7.000 | Ouro |
| 7.001 a 8.000 | Platina Diamante |
| 8.001 a 9.000 | Ascendente |
| 9.001 a 10.000 | Imortal |
| 10.001 ou mais | Radiante |

### Ajustes em relação ao enunciado

O enunciado deixava dois casos sem nível definido:

- **De 5.001 a 6.000 de XP:** Prata terminava em 5.000 e Ouro começava em 6.001. Aqui, essa faixa conta como Ouro.
- **Exatamente 1.000 de XP:** Ferro era "menos do que 1.000" e Bronze começava em 1.001. Aqui, 1.000 conta como Ferro.

## Como executar

É preciso ter o [Git](https://git-scm.com/) e o [Node.js](https://nodejs.org/) instalados.

```bash
git clone https://github.com/ErasmoDev17/projeto-desafio-DIO.git
cd projeto-desafio-DIO
node classificador-heroi.js
```

## Exemplo de saída

```
O herói de nome **Superman** está no nível de **Ferro**
O herói de nome **Batman** está no nível de **Bronze**
O herói de nome **Wonder Woman** está no nível de **Ouro**
O herói de nome **Flash** está no nível de **Imortal**
O herói de nome **Green Lantern** está no nível de **Radiante**
```

Para testar outros heróis, altere os nomes e os valores de XP na lista `herois`, no início do arquivo `classificador-heroi.js`.

## Conceitos praticados

- **Variáveis:** armazenam os heróis, o XP e o nível
- **Operadores:** comparam o XP com o limite de cada nível
- **Laço de repetição:** o `for` percorre a lista de heróis
- **Estrutura de decisão:** o `if / else if / else` define o nível

## Autor

Feito por [ErasmoDev17](https://github.com/ErasmoDev17).
// Desafio: Classificador de Nível de Herói

// 1. Variáveis: Lista de heróis, cada um com nome e XP
const heroes = [
  { name: "Superman", xp: 850 },
  { name: "Batman", xp: 1500 },
  { name: "Wonder Woman", xp: 5500 },
  { name: "Flash", xp: 9800 },
  { name: "Green Lantern", xp: 12000 }
];

// 2. Laço de repetição: passa por cada herói da lista
for (let i = 0; i < heroes.length; i++) {
  const nome = heroes[i].name;
  const xp = heroes[i].xp;
  let nivel;

  // 3. Estrutura de decisão; descobre o nível pelo XP
  if (xp <= 1000) {
    nivel = "Ferro";
  } else if (xp <= 2000) {
    nivel = "Bronze";
  } else if (xp <= 5000) {
    nivel = "Prata";
  } else if (xp <= 7000) {
    nivel = "Ouro";
  } else if (xp <= 8000) {
    nivel = "Platina Diamante";
  } else if (xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }

  // 4. Saída
  console.log(`O herói de nome **${nome}** está no nível de **${nivel}**`);
}
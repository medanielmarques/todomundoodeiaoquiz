export interface Question {
  id: number
  question: string
  image?: string
  options: string[]
  answer: string
  curiosity: string
}

export const quizData: Question[] = [
  {
    id: 1,
    question: "Qual o nome do bairro onde o Chris mora?",
    image: "placeholder.png",
    options: ["Harlem", "Bed-Stuy", "Queens", "Bronx"],
    answer: "Bed-Stuy",
    curiosity:
      "Bed-Stuy é a abreviação de Bedford-Stuyvesant, um bairro histórico no Brooklyn.",
  },
  {
    id: 2,
    question: "Quanto o Julius gastou em 'nada' de acordo com ele mesmo?",
    image: "placeholder.png",
    options: ["R$ 0,00", "R$ 0,05", "R$ 0,10", "Uma fortuna"],
    answer: "R$ 0,05",
    curiosity:
      "Julius é famoso por saber exatamente quanto custa cada centavo desperdiçado.",
  },
  {
    id: 3,
    question: "Qual é o bordão clássico da Rochelle quando ela está irritada?",
    image: "placeholder.png",
    options: [
      "Eu não preciso disso, meu marido tem dois empregos!",
      "Cala a boca, Chris!",
      "Vou te bater até você ficar branco!",
      "Garoto, eu vou te dar um tapa!",
    ],
    answer: "Eu não preciso disso, meu marido tem dois empregos!",
    curiosity:
      "Rochelle se orgulha muito da ética de trabalho do Julius e de seus dois empregos.",
  },
  {
    id: 4,
    question: "Quem é o melhor amigo do Chris na escola?",
    image: "placeholder.png",
    options: ["Greg", "Caruso", "Joey", "Terry"],
    answer: "Greg",
    curiosity: "Greg é o único amigo branco do Chris na Corleone Junior High.",
  },
  {
    id: 5,
    question: "O que o Caruso faz com o Chris quase todos os dias?",
    image: "placeholder.png",
    options: [
      "Dá dinheiro",
      "Pede ajuda no dever",
      "Chama ele de nomes e bate nele",
      "Convida para sair",
    ],
    answer: "Chama ele de nomes e bate nele",
    curiosity:
      "Caruso é o valentão da escola que atormenta o Chris constantemente.",
  },
]

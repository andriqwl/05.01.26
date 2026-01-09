const friends = ["Mango", "Poly", "Kiwi", "Ajax"];

const result = friends.join(", ");
console.log(result);

let string = "";
for (const friend of friends) {
  string += friend + ", ";
}
console.log(string);

const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];

cards.splice(2, 1);

cards.splice(0, 0, "Карточка-6");

const index = cards.indexOf("Карточка-4");
cards.splice(index, 1, "Оновлена карточка");

console.log(cards);

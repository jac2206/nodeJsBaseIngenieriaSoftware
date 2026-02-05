import { getPerson, createPerson } from "./service/person.js";
import { createInterface } from "readline/promises";
import { stdin as input, stdout as output } from "process";

const rl = createInterface({ input, output });

const getName = async () => {
const name = await rl.question("Ingrese su nombre: ");
  const lastName = await rl.question("Ingrese su apellido: ");
  const person = await createPerson(name, lastName);
  console.log(`Hola ${person.name} ${person.lastName} 👋`);
  rl.close();
};

getName();

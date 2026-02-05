export const getPerson = async () => {
  return {
    name: "Julian",
    lastName: "Arango"
  };
};

export const createPerson = async (name, lastName) => {
  return {
    name,
    lastName
  };
};

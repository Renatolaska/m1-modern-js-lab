import { users } from "./data.js";

const findUserById = (id) => {
  const user = users.find(({ id: userId }) => userId === id);

  if (!user) {
    return "Error: User not found";
  }

  const { name, email } = user;
  return `User Found: ${name} (${email})`;
};

console.log(findUserById(1));
console.log(findUserById(99));
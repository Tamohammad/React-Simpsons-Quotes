// تابع کمکی برای بررسی اینکه آیا id تکراری است یا نه
const isIdTaken = (data, id) => {
  return data.some((character) => character.id === id);
};

const generateUniqueID = (data) => {
  let id;

  while (true) {
    id = Math.round(Math.random() * 100000);
    if (!isIdTaken(data, id)) break;
  }

  return id;
};

export const addIDs = (data) => {
  return data.map((character) => {
    const id = generateUniqueID(data);
    return { ...character, id, liked: false };
  });
};

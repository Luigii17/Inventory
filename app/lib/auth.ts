export async function getCurrentUser() {
  // Retornamos directamente el usuario dummy sincronizado con tu seed
  // Sin consultar a Prisma para evitar buscar un modelo 'user' que no existe en tu schema
  return {
    id: "81fbddbf-371e-4172-b3fa-5cb0470a84a9",
    name: "Luis Herrera",
    email: "luis@example.com",
  };
}

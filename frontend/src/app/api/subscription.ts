import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Your NestJS URL
});

export const upgradeSubscription = async (tier: string, token: string) => {
  return api.post(
    '/subscription/upgrade',
    { tier: tier.toUpperCase() }, // Prisma expects uppercase (GOLD, SILVER)
    {
      headers: {
        Authorization: `Bearer ${token}`, // Send Keycloak Token
      },
    }
  );
};
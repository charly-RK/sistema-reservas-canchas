export const prisma: any = {
  $transaction: jest.fn(async (callbackOrPromises: any) => {
    if (typeof callbackOrPromises === 'function') {
      return callbackOrPromises(prisma);
    }
    return Promise.all(callbackOrPromises);
  }),
  $disconnect: jest.fn(),
  usuario: {
    findUnique: jest.fn(),
    create: jest.fn(),
    deleteMany: jest.fn(),
  },
  reserva: {
    findFirst: jest.fn(),
    findUnique: jest.fn(),
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    deleteMany: jest.fn(),
  },
  cancha: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    deleteMany: jest.fn(),
  },
  pago: {
    create: jest.fn(),
    deleteMany: jest.fn(),
  },
};

import { prisma } from '../prisma';

export interface ProcessPaymentDTO {
    reserva_id: number;
    monto?: number;
    metodo?: 'TARJETA' | 'EFECTIVO' | string;
}

export class PagoService {
    async processPayment(data: ProcessPaymentDTO) {
        return await prisma.$transaction(async (tx: any) => {
            const reservation = await tx.reserva.findUnique({ where: { id: data.reserva_id } });
            if (!reservation) {
                throw new Error('Reserva no encontrada');
            }

            if (reservation.estado === 'CANCELADA') {
                throw new Error('No se puede pagar por una reserva cancelada');
            }

            // Registrar el pago
            const payment = await tx.pago.create({
                data: {
                    reserva_id: data.reserva_id,
                    monto: data.monto,
                    metodo: data.metodo,
                    estado: 'COMPLETADO',
                },
            });

            // Actualizar estado de la reserva
            await tx.reserva.update({
                where: { id: data.reserva_id },
                data: { estado: 'CONFIRMADA' },
            });

            return payment;
        });
    }
}

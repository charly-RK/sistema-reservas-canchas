import { prisma } from '../prisma';
import { CorreoService } from './correo.service';

export interface CreateReservationDTO {
    usuario_id?: number;
    cancha_id: number;
    fecha_inicio: string | Date;
    fecha_fin: string | Date;
}

export class ReservacionService {
    constructor(private readonly emailService: CorreoService = new CorreoService()) {}

    async create(data: CreateReservationDTO) {
        const startDate = new Date(data.fecha_inicio);
        const endDate = new Date(data.fecha_fin);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            throw new Error('Fechas de reserva inválidas.');
        }

        if (startDate > endDate) {
            throw new Error('La fecha de inicio debe ser anterior a la fecha de fin.');
        }

        // Check for conflicting reservations using atomic transaction
        const reservation = await prisma.$transaction(async (tx: any) => {
            const conflict = await tx.reserva.findFirst({
                where: {
                    cancha_id: data.cancha_id,
                    estado: { not: 'CANCELADA' },
                    fecha_inicio: { lt: endDate },
                    fecha_fin: { gt: startDate },
                },
            });

            if (conflict) {
                throw new Error('La cancha ya está reservada para este horario.');
            }

            return tx.reserva.create({
                data: {
                    usuario_id: data.usuario_id,
                    cancha_id: data.cancha_id,
                    fecha_inicio: startDate,
                    fecha_fin: endDate,
                    estado: 'PENDIENTE',
                },
                include: {
                    usuario: true,
                    cancha: true,
                },
            });
        });

        // Enviar correo de confirmación
        try {
            const duracionHoras = Math.max(1, (new Date(reservation.fecha_fin).getTime() - new Date(reservation.fecha_inicio).getTime()) / (1000 * 60 * 60));
            const totalPrice = reservation.cancha ? reservation.cancha.precio_hora * duracionHoras : 0;

            await this.emailService.enviarConfirmacionReserva({
                userEmail: reservation.usuario?.email || '',
                userName: reservation.usuario?.nombre || '',
                courtName: reservation.cancha?.nombre || '',
                courtType: reservation.cancha?.tipo || '',
                startDate: new Date(reservation.fecha_inicio),
                endDate: new Date(reservation.fecha_fin),
                totalPrice,
            });
        } catch (emailError) {
            console.error('Error enviando correo de confirmación:', emailError);
        }

        return reservation;
    }

    async getByUser(userId: number) {
        return prisma.reserva.findMany({
            where: { usuario_id: userId },
            include: { cancha: true },
        });
    }

    async getAll() {
        return prisma.reserva.findMany({
            include: {
                usuario: { select: { id: true, nombre: true, email: true } },
                cancha: true,
                pago: true,
            },
        });
    }

    async cancel(id: number) {
        const reservation = await prisma.reserva.findUnique({ where: { id } });
        if (!reservation) {
            throw new Error('Reserva no encontrada');
        }

        return prisma.reserva.update({
            where: { id },
            data: { estado: 'CANCELADA' },
        });
    }
}

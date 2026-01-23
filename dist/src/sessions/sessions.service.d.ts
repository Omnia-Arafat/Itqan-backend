import { PrismaService } from '../prisma.service';
import { Session, Prisma } from '@prisma/client';
export declare class SessionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.SessionCreateInput): Promise<Session>;
    findAll(): Promise<Session[]>;
    findOne(id: string): Promise<Session | null>;
    update(id: string, data: Prisma.SessionUpdateInput): Promise<Session>;
    remove(id: string): Promise<Session>;
    getAttendance(sessionId: string): Promise<{
        id: string;
        sessionId: string;
        userId: string;
        status: string;
        createdAt: Date;
    }[]>;
    markAttendance(sessionId: string, userId: string, status: string): Promise<{
        id: string;
        sessionId: string;
        userId: string;
        status: string;
        createdAt: Date;
    }>;
    startLiveSession(halaqaId: string): Promise<Session>;
    endLiveSession(sessionId: string): Promise<Session>;
    findByHalaqa(halaqaId: string): Promise<Session[]>;
}

import { SessionsService } from './sessions.service';
import { Prisma } from '@prisma/client';
export declare class SessionsController {
    private readonly sessionsService;
    constructor(sessionsService: SessionsService);
    create(createSessionDto: Prisma.SessionCreateInput): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateSessionDto: Prisma.SessionUpdateInput): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getAttendance(id: string): Promise<{
        id: string;
        sessionId: string;
        userId: string;
        status: string;
        createdAt: Date;
    }[]>;
    startLiveSession(halaqaId: string): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    endLiveSession(id: string): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findByHalaqa(halaqaId: string): Promise<{
        id: string;
        halaqaId: string;
        date: Date;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    markAttendance(id: string, body: {
        userId: string;
        status: string;
    }): Promise<{
        id: string;
        sessionId: string;
        userId: string;
        status: string;
        createdAt: Date;
    }>;
}

import { JoinRequest } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateJoinRequestDto } from './dto/create-join-request.dto';
import { UpdateJoinRequestDto } from './dto/update-join-request.dto';
export declare class JoinRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createJoinRequestDto: CreateJoinRequestDto): Promise<JoinRequest>;
    findAll(role?: string, userId?: string): Promise<JoinRequest[]>;
    findOne(id: string): Promise<JoinRequest | null>;
    update(id: string, updateJoinRequestDto: UpdateJoinRequestDto): Promise<JoinRequest>;
    remove(id: string): Promise<JoinRequest>;
    approve(id: string, halaqaId?: string): Promise<JoinRequest>;
}

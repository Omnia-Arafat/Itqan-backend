import { JoinRequestsService } from './join-requests.service';
import { CreateJoinRequestDto } from './dto/create-join-request.dto';
import { UpdateJoinRequestDto } from './dto/update-join-request.dto';
export declare class JoinRequestsController {
    private readonly joinRequestsService;
    constructor(joinRequestsService: JoinRequestsService);
    create(createJoinRequestDto: CreateJoinRequestDto): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(role?: string, userId?: string): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateJoinRequestDto: UpdateJoinRequestDto): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    approve(id: string, halaqaId?: string): Promise<{
        id: string;
        studentId: string;
        teacherId: string | null;
        halaqaId: string | null;
        status: string;
        message: string | null;
        response: string | null;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

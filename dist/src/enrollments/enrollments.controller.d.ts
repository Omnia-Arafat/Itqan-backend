import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
export declare class EnrollmentsController {
    private readonly enrollmentsService;
    constructor(enrollmentsService: EnrollmentsService);
    create(createEnrollmentDto: CreateEnrollmentDto, req: any): Promise<{
        id: string;
        userId: string;
        halaqaId: string;
        status: string;
        createdAt: Date;
    }>;
    findMy(req: any): Promise<{
        id: string;
        userId: string;
        halaqaId: string;
        status: string;
        createdAt: Date;
    }[]>;
    remove(id: string, req: any): Promise<{
        id: string;
        userId: string;
        halaqaId: string;
        status: string;
        createdAt: Date;
    }>;
}

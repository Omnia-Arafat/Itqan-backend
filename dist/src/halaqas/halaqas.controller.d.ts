import { HalaqasService } from './halaqas.service';
import { CreateHalaqaDto } from './dto/create-halaqa.dto';
import { UpdateHalaqaDto } from './dto/update-halaqa.dto';
export declare class HalaqasController {
    private readonly halaqasService;
    constructor(halaqasService: HalaqasService);
    create(createHalaqaDto: CreateHalaqaDto): import(".prisma/client").Prisma.Prisma__HalaqaClient<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(search?: string, teacherId?: string, academyId?: string): Promise<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateHalaqaDto: UpdateHalaqaDto): Promise<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}

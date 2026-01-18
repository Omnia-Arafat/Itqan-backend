import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { QuranService } from './quran.service';
import { QuranController } from './quran.controller';

@Module({
  imports: [HttpModule],
  controllers: [QuranController],
  providers: [QuranService],
  exports: [QuranService],
})
export class QuranModule {}

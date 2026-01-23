import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AcademiesModule } from './academies/academies.module';
import { HalaqasModule } from './halaqas/halaqas.module';
import { SessionsModule } from './sessions/sessions.module';
import { ProgressModule } from './progress/progress.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { QuranModule } from './quran/quran.module';
import { JoinRequestsModule } from './join-requests/join-requests.module';
import { AcademyApplicationsModule } from './academy-applications/academy-applications.module';
import { AcademyInvitationsModule } from './academy-invitations/academy-invitations.module';
import { AcademySettingsModule } from './academy-settings/academy-settings.module';

@Module({
  imports: [
    AuthModule, 
    UsersModule, 
    AcademiesModule, 
    HalaqasModule, 
    SessionsModule, 
    ProgressModule, 
    EnrollmentsModule, 
    QuranModule, 
    JoinRequestsModule,
    AcademyApplicationsModule,
    AcademyInvitationsModule,
    AcademySettingsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

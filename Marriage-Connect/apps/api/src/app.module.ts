import { Module } from '@nestjs/common';
import { ProfilesController } from './profiles.controller';
import { InterestsController } from './interests.controller';
import { HealthController } from './health.controller';
import { DemoStore } from './demo.store';

@Module({
  controllers: [ProfilesController, InterestsController, HealthController],
  providers: [DemoStore],
})
export class AppModule {}

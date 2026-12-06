import { Body, Controller, Get, Headers, Param, Post, BadRequestException } from '@nestjs/common';
import { DemoStore } from './demo.store';
@Controller('interests')
export class InterestsController {
  constructor(private readonly store: DemoStore) {}
  // DEMO ONLY: replace x-demo-user with authenticated JWT subject before deployment.
  @Get('incoming') incoming(@Headers('x-demo-user') userId?: string) {
    if (!userId) throw new BadRequestException('Authentication required');
    return this.store.incoming(userId);
  }
  @Post(':profileId') send(@Param('profileId') profileId: string, @Headers('x-demo-user') userId?: string) {
    if (!userId) throw new BadRequestException('Authentication required');
    return this.store.sendInterest(userId, profileId);
  }
  @Post(':interestId/accept') accept(@Param('interestId') id: string, @Headers('x-demo-user') userId?: string) {
    if (!userId) throw new BadRequestException('Authentication required');
    return this.store.accept(id, userId);
  }
}

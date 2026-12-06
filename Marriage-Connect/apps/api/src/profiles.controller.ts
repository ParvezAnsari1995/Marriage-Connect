import { Controller, Get, Query } from '@nestjs/common';
import { DemoStore } from './demo.store';
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly store: DemoStore) {}
  @Get() list(@Query('excludeUserId') excludeUserId?: string) {
    return this.store.listProfiles(excludeUserId);
  }
}

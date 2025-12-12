import {
  BadRequestException,
  Controller,
  Get,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ActivityService } from './activity.service';

@Controller('activity')
@UseGuards(JwtAuthGuard)
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}
  @Get()
  getForProject(
    @Query('projectId') projectId: string,
    @Request() req: { user: { userId: string } },
  ) {
    if (!projectId) throw new BadRequestException('projectId is required');
    return this.activityService.findForProject(projectId, req.user.userId);
  }
}

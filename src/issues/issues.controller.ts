import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { IssuesService } from './issues.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('issues')
@UseGuards(JwtAuthGuard)
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Get()
  findForProject(
    @Query('projectId') projectId: string,
    @Request() req: { user: { userId: string } },
  ) {
    if (!projectId) throw new BadRequestException('projectId is required');
    return this.issuesService.findByProject(projectId, req.user.userId);
  }

  // GET /issues/:id
  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.issuesService.findOneForUser(id, req.user.userId);
  }

  @Post()
  create(
    @Body() dto: CreateIssueDto,
    @Request() req: { user: { userId: string; email: string } },
  ) {
    return this.issuesService.create({ ...dto, ownerId: req.user.userId });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateIssueDto,
    @Request() req: { user: { userId: string } },
  ) {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('At least one field is required');
    }
    return this.issuesService.updateForUser(id, req.user.userId, dto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.issuesService.deleteForUser(id, req.user.userId);
  }
}

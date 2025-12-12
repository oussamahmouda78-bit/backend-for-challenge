import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { IssuePriority, IssueStatus } from '../schemas/issue.schema';

export class CreateIssueDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn(['todo', 'in_progress', 'done'])
  status: IssueStatus;

  @IsIn(['low', 'medium', 'high'])
  priority: IssuePriority;

  @IsString()
  @IsNotEmpty()
  projectId: string;
}

import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import type { IssuePriority, IssueStatus } from '../schemas/issue.schema';

export class UpdateIssueDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(['todo', 'in_progress', 'done'])
  status?: IssueStatus;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: IssuePriority;
}

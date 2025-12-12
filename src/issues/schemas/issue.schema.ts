import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type IssueDocument = HydratedDocument<Issue>;

export type IssueStatus = 'todo' | 'in_progress' | 'done';
export type IssuePriority = 'low' | 'medium' | 'high';

@Schema({ timestamps: true })
export class Issue {
  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({
    required: true,
    enum: ['todo', 'in_progress', 'done'],
    default: 'todo',
  })
  status: IssueStatus;

  @Prop({
    required: true,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  })
  priority: IssuePriority;

  @Prop({ required: true })
  projectId: string; 
    
  @Prop({ required: true })
  ownerId: string;
;
}

export const IssueSchema = SchemaFactory.createForClass(Issue);

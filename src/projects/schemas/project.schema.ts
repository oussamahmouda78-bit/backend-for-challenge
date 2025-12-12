/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  description?: string;

  // المالك (user.id من الـ token)
  @Prop({ required: true })
  ownerId: string;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);

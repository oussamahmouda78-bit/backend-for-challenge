import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ActivityDocument = HydratedDocument<Activity>;
@Schema({ timestamps: true })
export class Activity {
  @Prop({ required: true })
  ownerId: string;

  @Prop({ required: true })
  projectId: string;

  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  message: string;

  @Prop()
  entityId?: string;
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);

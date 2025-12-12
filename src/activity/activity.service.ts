import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Activity } from './schemas/activity.schema';
import type { Model } from 'mongoose';
import type { ActivityDocument } from './schemas/activity.schema';

@Injectable()
export class ActivityService {
  constructor(
    @InjectModel(Activity.name) private activityModel: Model<ActivityDocument>,
  ) {}
  log(data: {
    ownerId: string;
    projectId: string;
    action: string;
    message: string;
    entityId?: string;
  }) {
    const doc = new this.activityModel(data);
    return doc.save();
  }
  findForProject(projectId: string, ownerId: string) {
    return this.activityModel
      .find({ projectId, ownerId })
      .sort({ createdAt: -1 })
      .limit(50)
      .exec();
  }
}

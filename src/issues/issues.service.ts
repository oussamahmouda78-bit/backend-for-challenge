import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Issue } from './schemas/issue.schema';
import { ActivityService } from '../activity/activity.service';
import type { Model } from 'mongoose';
import type { IssueDocument } from './schemas/issue.schema';
import type { CreateIssueDto } from './dto/create-issue.dto';
import type { UpdateIssueDto } from './dto/update-issue.dto';

@Injectable()
export class IssuesService {
  constructor(
    @InjectModel(Issue.name) private issueModel: Model<IssueDocument>,
    private activityService: ActivityService,
  ) {}

  async create(data: CreateIssueDto & { ownerId: string }) {
    const created = await new this.issueModel(data).save();

    await this.activityService.log({
      ownerId: data.ownerId,
      projectId: created.projectId,
      action: 'issue.created',
      message: `Created issue: ${created.title}`,
      entityId: created._id.toString(),
    });

    return created;
  }

  findByProject(projectId: string, ownerId: string) {
    return this.issueModel
      .find({ projectId, ownerId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOneForUser(id: string, ownerId: string) {
    const issue = await this.issueModel.findOne({ _id: id, ownerId }).exec();
    if (!issue) throw new NotFoundException('Issue not found');
    return issue;
  }

  async updateForUser(id: string, ownerId: string, dto: UpdateIssueDto) {
    const updated = await this.issueModel
      .findOneAndUpdate({ _id: id, ownerId }, dto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException('Issue not found');

    await this.activityService.log({
      ownerId,
      projectId: updated.projectId,
      action: 'issue.updated',
      message: `Updated issue: ${updated.title}`,
      entityId: updated._id.toString(),
    });

    return updated;
  }

  async deleteForUser(id: string, ownerId: string) {
    const deleted = await this.issueModel
      .findOneAndDelete({ _id: id, ownerId })
      .exec();

    if (!deleted) throw new NotFoundException('Issue not found');

    await this.activityService.log({
      ownerId,
      projectId: deleted.projectId,
      action: 'issue.deleted',
      message: `Deleted issue: ${deleted.title}`,
      entityId: deleted._id.toString(),
    });

    return { deleted: true, id };
  }
}

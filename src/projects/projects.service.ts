import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Project } from './schemas/project.schema';
import { ActivityService } from '../activity/activity.service';
import type { Model } from 'mongoose';
import type { ProjectDocument } from './schemas/project.schema';
import type { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name)
    private projectModel: Model<ProjectDocument>,
    private activityService: ActivityService,
  ) {}

  async create(data: { name: string; description?: string; ownerId: string }) {
    const project = await new this.projectModel(data).save();

    await this.activityService.log({
      ownerId: data.ownerId,
      projectId: project._id.toString(),
      action: 'project.created',
      message: `Created project: ${project.name}`,
      entityId: project._id.toString(),
    });

    return project;
  }

  findAllForUser(ownerId: string) {
    return this.projectModel.find({ ownerId }).sort({ createdAt: -1 }).exec();
  }

  async findOneForUser(id: string, ownerId: string) {
    const project = await this.projectModel
      .findOne({ _id: id, ownerId })
      .exec();

    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async updateForUser(id: string, ownerId: string, dto: UpdateProjectDto) {
    const updated = await this.projectModel
      .findOneAndUpdate({ _id: id, ownerId }, dto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException('Project not found');

    await this.activityService.log({
      ownerId,
      projectId: updated._id.toString(),
      action: 'project.updated',
      message: `Updated project: ${updated.name}`,
      entityId: updated._id.toString(),
    });

    return updated;
  }

  async deleteForUser(id: string, ownerId: string) {
    const deleted = await this.projectModel
      .findOneAndDelete({ _id: id, ownerId })
      .exec();

    if (!deleted) throw new NotFoundException('Project not found');

    await this.activityService.log({
      ownerId,
      projectId: deleted._id.toString(),
      action: 'project.deleted',
      message: `Deleted project: ${deleted.name}`,
      entityId: deleted._id.toString(),
    });

    return { deleted: true, id };
  }
}

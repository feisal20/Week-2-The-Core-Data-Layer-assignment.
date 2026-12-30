import {
  Injectable, NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import slugify from 'slugify';
import { UsersService } from '../users/users.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';
import { Community, CommunityDocument } from './schemas/community.schema';
import { Membership, MembershipDocument } from './schemas/membership.schema';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private readonly communityModel: Model<CommunityDocument>,
    @InjectModel(Membership.name)
    private readonly membershipModel: Model<MembershipDocument>,
    private readonly usersService: UsersService,
  ) {}

  async create(dto: CreateCommunityDto) {
    await this.usersService.findById(dto.createdBy);
    const slug = slugify(dto.name, { lower: true, strict: true, trim: true });
    const community = await this.communityModel.create({
      name: dto.name,
      description: dto.description ?? '',
      slug,
      createdBy: new Types.ObjectId(dto.createdBy),
    });

    try {
      await this.membershipModel.create({
        communityId: community._id,
        userId: new Types.ObjectId(dto.createdBy),
        role: 'admin',
      });
    } catch (error) {
      await this.communityModel.findByIdAndDelete(community._id).exec();
      throw error;
    }

    return community;
  }

  async findAll(search?: string) {
    const query = search?.trim()
      ? this.communityModel.find({ $text: { $search: search.trim() } })
      : this.communityModel.find();
    return query.sort({ createdAt: -1 }).exec();
  }

  async findById(id: string) {
    const community = await this.communityModel.findById(id).exec();
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }

  async update(id: string, dto: UpdateCommunityDto) {
    const update: Record<string, unknown> = { ...dto };
    if (dto.name) update.slug = slugify(dto.name, { lower: true, strict: true, trim: true });
    const community = await this.communityModel
      .findByIdAndUpdate(id, update, { new: true, runValidators: true })
      .exec();
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }

  async addMember(communityId: string, userId: string) {
    await this.findById(communityId);
    await this.usersService.findById(userId);
    return this.membershipModel.create({
      communityId: new Types.ObjectId(communityId),
      userId: new Types.ObjectId(userId),
      role: 'member',
    });
  }
}

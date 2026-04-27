import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { RolesService } from '../roles/roles.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>,
    private readonly rolesService: RolesService
  ) {}

  async create(payload: CreateUserDto) {
    const role = await this.rolesService.findByName(payload.roleName);
    if (!role) throw new NotFoundException(`Role not found: ${payload.roleName}`);

    const user = this.userRepo.create({
      email: payload.email,
      displayName: payload.displayName,
      passwordHash: await bcrypt.hash(payload.password, 10),
      role,
      roleId: role.id
    });

    const saved = await this.userRepo.save(user);
    return this.sanitize(saved);
  }

  async findAll() {
    const users = await this.userRepo.find();
    return users.map((user) => this.sanitize(user));
  }

  async findPaginated(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
    const [users, total] = await this.userRepo.findAndCount({
      skip: (safePage - 1) * safeLimit,
      take: safeLimit
    });

    return {
      data: users.map((user) => this.sanitize(user)),
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit))
      }
    };
  }

  async findOne(id: string) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.sanitize(user);
  }

  findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async update(id: string, payload: UpdateUserDto) {
    const existing = await this.userRepo.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('User not found');

    if (payload.email) existing.email = payload.email;
    if (payload.displayName) existing.displayName = payload.displayName;
    if (payload.password) existing.passwordHash = await bcrypt.hash(payload.password, 10);

    if (payload.roleName) {
      const role = await this.rolesService.findByName(payload.roleName);
      if (!role) throw new NotFoundException(`Role not found: ${payload.roleName}`);
      existing.role = role;
      existing.roleId = role.id;
    }

    const updated = await this.userRepo.save(existing);
    return this.sanitize(updated);
  }

  async remove(id: string) {
    await this.userRepo.delete(id);
    return { success: true };
  }

  private sanitize(user: UserEntity) {
    const { passwordHash, ...safe } = user;
    return safe;
  }
}

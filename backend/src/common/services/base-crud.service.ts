import { DeepPartial, FindOptionsWhere, Repository } from 'typeorm';

export class BaseCrudService<T extends { id: string }> {
  constructor(protected readonly repository: Repository<T>) {}

  async create(payload: DeepPartial<T>) {
    const created = this.repository.create(payload);
    return this.repository.save(created);
  }

  findAll() {
    return this.repository.find();
  }

  async findPaginated(page = 1, limit = 10) {
    const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
    const [data, total] = await this.repository.findAndCount({
      skip: (safePage - 1) * safeLimit,
      take: safeLimit
    });

    return {
      data,
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit))
      }
    };
  }

  async findOne(id: string) {
    return this.repository.findOne({ where: { id } as FindOptionsWhere<T> });
  }

  async update(id: string, payload: DeepPartial<T>) {
    await this.repository.update(id, payload as any);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
    return { success: true };
  }
}

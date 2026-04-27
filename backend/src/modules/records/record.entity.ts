import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'records' })
export class RecordEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column({ default: '' })
  description!: string;

  @Column({ name: 'category_id' })
  categoryId!: string;

  @Column({ name: 'department_id' })
  departmentId!: string;

  @Column({ default: 'active' })
  status!: string;
}

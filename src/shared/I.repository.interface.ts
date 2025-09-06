export interface IRepository<K> {
  getAll(): Promise<K[]>;
  getOne(id: string): Promise<K | undefined>;
  create(t: K): Promise<K>;
  update(idOrEntity: K | string): Promise<K>;
  delete(id: string): Promise<boolean>;
  findBy(filter: Partial<K>): Promise<K[]>;
}

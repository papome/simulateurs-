/** Registre générique (cartes, composants, moteurs) : permet d'étendre sans modifier l'application. */
export class Registry<T extends { id: string }> {
  private items = new Map<string, T>();
  constructor(private readonly label: string) {}

  register(item: T): void {
    if (this.items.has(item.id)) throw new Error(`${this.label} déjà enregistré : ${item.id}`);
    this.items.set(item.id, item);
  }
  get(id: string): T | undefined { return this.items.get(id); }
  has(id: string): boolean { return this.items.has(id); }
  list(): T[] { return [...this.items.values()]; }
}

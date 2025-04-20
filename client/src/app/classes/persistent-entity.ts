export class PersistentEntity<T> {
    public set value(v: T | undefined) {
        try {
            localStorage.setItem(this.key, JSON.stringify(v));
        } catch {
            localStorage.removeItem(this.key);
        }
    }

    public get value(): T | undefined {
        try {
            const currentValue = JSON.parse(localStorage.getItem(this.key) || "");
            return currentValue;
        } catch {
            return undefined;
        }
    }

    constructor(private key: string, entity: T) {
        this.value = this.value ?? entity;
    }
}
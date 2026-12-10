export type TBool<inBool extends boolean, IfTrue, IfFalse> = inBool extends true ? IfTrue : IfFalse;
export type DeepKeyOf<T> = T extends object
    ? { [K in keyof T]-?: K extends string ? K | DeepKeyOf<T[K]> : never }[keyof T]
    : never;
type DeepValueOf<T, K extends string> = T extends object
    ? { [P in keyof T]: P extends K ? T[P] : DeepValueOf<T[P], K> }[keyof T]
    : never;

export const updateDeepKey = <T>(value: T, key: string, next: unknown): T => {
    if(Array.isArray(value)) return value.map(child => updateDeepKey(child, key, next)) as T;
    if(!value || typeof value != "object") return value;
    return Object.fromEntries(Object.entries(value).map(([childKey, child]) => [
        childKey,
        childKey == key ? next : updateDeepKey(child, key, next)
    ])) as T;
};

export type Replace<T, K extends keyof T, V> = Omit<T, K> & V;

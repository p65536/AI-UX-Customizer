// Loaded via @require. Only the members used by the script are declared.
declare class TurndownService {
    constructor(options?: object);
    addRule(key: string, rule: object): this;
    turndown(input: string | HTMLElement): string;
}

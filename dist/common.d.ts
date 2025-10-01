/** prettier width: 400 */
interface Offset {
    offset: number;
    adjustment: number;
}
type SizeOptimizer = (buffer: Buffer, offset: number) => number;
export declare class OffsetIndicator {
    size: number;
    sizeOptimizer?: SizeOptimizer | undefined;
    readonly offsets: Offset[];
    constructor(size: number, sizeOptimizer?: SizeOptimizer | undefined);
    addOffset(offset: number, adjustment?: number): this;
}
export declare const offsetsIndicators: Map<string, OffsetIndicator>;
export {};

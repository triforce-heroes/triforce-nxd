/** prettier width: 400 */
interface Offset {
  offset: number;
  adjustment: number;
}

type SizeOptimizer = (buffer: Buffer, offset: number) => number;

export class OffsetIndicator {
  public readonly offsets: Offset[] = [];

  public constructor(
    public size: number,
    public sizeOptimizer?: SizeOptimizer,
  ) {}

  public addOffset(offset: number, adjustment = 0) {
    this.offsets.push({
      offset,
      adjustment,
    });

    return this;
  }
}

export const offsetsIndicators = new Map<string, OffsetIndicator>([
  [
    "ability",
    new OffsetIndicator(
      68,
      (buffer, offset) => buffer.readUInt32LE(offset + 0x28) * 4,
    )
      .addOffset(8)
      .addOffset(12, -4)
      .addOffset(16, -8),
  ],
  ["achievement", new OffsetIndicator(28).addOffset(24)],
  ["battleobjective", new OffsetIndicator(16).addOffset(4)],
  ["battlesignal", new OffsetIndicator(16).addOffset(4, -4).addOffset(8)],
  [
    "bgmmode",
    new OffsetIndicator(24).addOffset(4, -4).addOffset(12, -12).addOffset(16),
  ],
  [
    "book",
    new OffsetIndicator(44)
      .addOffset(4, -4)
      .addOffset(20)
      .addOffset(24, -4)
      .addOffset(28, -8),
  ],
  [
    "c_mes_id_sample",
    new OffsetIndicator(24).addOffset(4).addOffset(8, -4).addOffset(12, -8),
  ],
  ["captionfreeword", new OffsetIndicator(12).addOffset(4, -4).addOffset(8)],
  ["chapter", new OffsetIndicator(16).addOffset(4, -4).addOffset(12)],
  ["charaname", new OffsetIndicator(24).addOffset(4, -4).addOffset(8)],
  [
    "collection",
    new OffsetIndicator(44)
      .addOffset(4, -4)
      .addOffset(20)
      .addOffset(24, -4)
      .addOffset(28, -8),
  ],
  ["deepdungeon", new OffsetIndicator(12).addOffset(4).addOffset(8, -4)],
  [
    "gossip",
    new OffsetIndicator(
      48,
      (buffer, offset) => buffer.readUInt32LE(offset + 0x20) * 8,
    )
      .addOffset(12)
      .addOffset(16, -4),
  ],
  ["guide", new OffsetIndicator(48).addOffset(4, -4).addOffset(36)],
  [
    "item",
    new OffsetIndicator(48)
      .addOffset(4)
      .addOffset(8, -4)
      .addOffset(12, -8)
      .addOffset(16, -12)
      .addOffset(20, -16),
  ],
  [
    "job",
    new OffsetIndicator(64)
      .addOffset(4, -4)
      .addOffset(8)
      .addOffset(12, -4)
      .addOffset(16, -8)
      .addOffset(20, -12),
  ],
  [
    "jobcommand",
    new OffsetIndicator(36)
      .addOffset(8)
      .addOffset(12, -4)
      .addOffset(16, -8)
      .addOffset(24, -24),
  ],
  [
    "journal",
    new OffsetIndicator(40).addOffset(4, -4).addOffset(16).addOffset(20, -4),
  ],
  ["land", new OffsetIndicator(20).addOffset(8).addOffset(12, -4)],
  ["landscapeheight", new OffsetIndicator(8).addOffset(4)],
  ["loreaffiliation", new OffsetIndicator(16).addOffset(4, -4).addOffset(12)],
  [
    "loredictionarycategory",
    new OffsetIndicator(16).addOffset(4, -4).addOffset(12),
  ],
  ["lorenamealias", new OffsetIndicator(12).addOffset(4, -4).addOffset(8)],
  ["novel00", new OffsetIndicator(8).addOffset(4)],
  ["novel01", new OffsetIndicator(8).addOffset(4)],
  ["novel02", new OffsetIndicator(8).addOffset(4)],
  ["novel03", new OffsetIndicator(8).addOffset(4)],
  ["novel04", new OffsetIndicator(8).addOffset(4)],
  [
    "placename",
    new OffsetIndicator(20).addOffset(4, -4).addOffset(12).addOffset(16, -4),
  ],
  [
    "poachitem",
    new OffsetIndicator(56)
      .addOffset(4, -4)
      .addOffset(8)
      .addOffset(12, -4)
      .addOffset(16, -8)
      .addOffset(20, -12)
      .addOffset(24, -16),
  ],
  [
    "profit",
    new OffsetIndicator(40)
      .addOffset(4)
      .addOffset(8, -4)
      .addOffset(12, -8)
      .addOffset(16, -12)
      .addOffset(20, -16)
      .addOffset(24, -20)
      .addOffset(28, -24),
  ],
  ["profitbonusitem", new OffsetIndicator(12).addOffset(4, -4).addOffset(8)],
  ["profitclientname", new OffsetIndicator(8).addOffset(4)],
  ["speaker", new OffsetIndicator(8).addOffset(4)],
  [
    "systembonusitem",
    new OffsetIndicator(24).addOffset(4).addOffset(8, -4).addOffset(20, -20),
  ],
  [
    "systembonusspecialitem",
    new OffsetIndicator(24).addOffset(4, -4).addOffset(20),
  ],
  [
    "telemetryachievement",
    new OffsetIndicator(64)
      .addOffset(4, -4)
      .addOffset(16, -16)
      .addOffset(44, -44)
      .addOffset(48)
      .addOffset(52, -4),
  ],
  [
    "town",
    new OffsetIndicator(52).addOffset(4).addOffset(16, -16).addOffset(24, -24),
  ],
  ["ui", new OffsetIndicator(8).addOffset(4)],
  ["uichronicleperiod", new OffsetIndicator(40).addOffset(8, -8).addOffset(28)],
  ["uielementattribute", new OffsetIndicator(12).addOffset(4)],
  ["uiitemcategory", new OffsetIndicator(32).addOffset(4).addOffset(8, -4)],
  ["uijobabilityhelp", new OffsetIndicator(12).addOffset(4, -4).addOffset(8)],
  [
    "uistatuseffect",
    new OffsetIndicator(36).addOffset(4, -4).addOffset(12).addOffset(16, -4),
  ],
  [
    "uistatuseffectcategory",
    new OffsetIndicator(24).addOffset(4).addOffset(8, -4).addOffset(12, -8),
  ],
]);

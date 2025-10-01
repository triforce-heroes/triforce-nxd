import { BufferBuilder } from "@triforce-heroes/triforce-core/BufferBuilder";
import { BufferConsumer } from "@triforce-heroes/triforce-core/BufferConsumer";

import { offsetsIndicators } from "@/common";
import { extract } from "@/Extract";

interface SourceKey {
  id: number;
  offset: number;
}

export function rebuild(
  source: Buffer,
  key: string,
  replacements: Map<string, string>,
) {
  const offsetsIndicator = offsetsIndicators.get(key);

  if (offsetsIndicator === undefined) {
    throw new Error(`Unknown key: ${key}`);
  }

  const sourceMessages = extract(source, key);

  const sourceConsumer = new BufferConsumer(source);
  const sourceHeader = sourceConsumer.read(0x24);
  const sourceEntries = sourceConsumer.readUnsignedInt32();

  sourceConsumer.skipPadding(0x30);

  const builder = new BufferBuilder();

  builder.push(sourceHeader);
  builder.writeUnsignedInt32(sourceEntries);
  builder.pad(0x30);

  const sourceKeys = new Map<number, SourceKey>();
  const sourceKeysOffset = sourceConsumer.byteOffset;

  for (let entryIndex = 0; entryIndex < sourceEntries; entryIndex++) {
    const sourceOffset = sourceConsumer.byteOffset;

    sourceKeys.set(entryIndex, {
      id: sourceConsumer.readUnsignedInt32(),
      offset: sourceOffset + sourceConsumer.readUnsignedInt32(),
    });
  }

  const sourceOffset = [...sourceKeys.values()].at(-1)!.offset;

  sourceConsumer.seek(sourceKeysOffset);
  builder.push(sourceConsumer.read(sourceEntries * 0x08));

  const messageOffset = sourceOffset + offsetsIndicator.size;
  const messageBuilder = new BufferBuilder();
  const messagePointer = new Map<string, number>();

  for (let entryIndex = 0; entryIndex < sourceEntries; entryIndex++) {
    const entryOffset = builder.length;
    const entryBuffer = sourceConsumer.read(
      offsetsIndicator.size +
        (offsetsIndicator.sizeOptimizer?.(
          sourceConsumer.buffer,
          sourceConsumer.byteOffset,
        ) ?? 0),
    );

    for (const offsetIndicator of offsetsIndicator.offsets) {
      const entryKey = `${sourceKeys.get(entryIndex)!.id}:${offsetIndicator.offset}`;
      const entryMessage =
        replacements.get(entryKey) ?? sourceMessages.get(entryKey)!;

      if (!messagePointer.has(entryMessage)) {
        messagePointer.set(entryMessage, messageOffset + messageBuilder.length);
        messageBuilder.writeNullTerminatedString(entryMessage);
      }

      entryBuffer.writeUInt32LE(
        messagePointer.get(entryMessage)! -
          entryOffset -
          offsetIndicator.offset -
          offsetIndicator.adjustment,
        offsetIndicator.offset,
      );
    }

    builder.push(entryBuffer);
  }

  builder.push(messageBuilder.build());

  return builder.build();
}

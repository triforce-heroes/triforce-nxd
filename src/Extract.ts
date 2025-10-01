import { BufferConsumer } from "@triforce-heroes/triforce-core/BufferConsumer";

import type { OffsetIndicator } from "@/common";

import { offsetsIndicators } from "@/common";

function extractMessages(
  consumer: BufferConsumer,
  offsetsIndicator: OffsetIndicator,
  entriesInfos: Map<number, number>,
) {
  const messages = new Map<string, string>();

  for (const [entryId, entryOffset] of entriesInfos) {
    for (const offsetIndicator of offsetsIndicator.offsets) {
      consumer.seek(entryOffset + offsetIndicator.offset);
      consumer
        .skip(consumer.readUnsignedInt32() + offsetIndicator.adjustment)
        .back(4);

      const message = consumer.readNullTerminatedString();

      if (message.length > 0) {
        messages.set(`${entryId}:${offsetIndicator.offset}`, message);
      }
    }
  }

  return messages;
}

function extractType1(
  consumer: BufferConsumer,
  offsetsIndicator: OffsetIndicator,
) {
  const entriesOffset = consumer.readUnsignedInt32();
  const entriesCount = consumer.readUnsignedInt32();

  consumer.skipPadding(entriesOffset);

  const entriesInfos = new Map<number, number>();

  for (let entryIndex = 0; entryIndex < entriesCount; entryIndex++) {
    const consumerOffset = consumer.byteOffset;

    const entryId = consumer.readUnsignedInt32();
    const entryOffset = consumer.readUnsignedInt32();

    entriesInfos.set(entryId, consumerOffset + entryOffset);
  }

  return extractMessages(consumer, offsetsIndicator, entriesInfos);
}

export function extract(data: Buffer, key: string) {
  const offsetsIndicator = offsetsIndicators.get(key);

  if (offsetsIndicator === undefined) {
    throw new Error(`Unknown key: ${key}`);
  }

  const consumer = new BufferConsumer(data);

  BufferConsumer.assert(consumer.readString(4), "NXDF", "Invalid NXDF file.");
  BufferConsumer.assert(
    consumer.readUnsignedInt32(),
    1,
    "Unsupported NXDF version.",
  );

  const type = consumer.readByte();

  consumer.skipPadding(32);

  if (type === 1) {
    return extractType1(consumer, offsetsIndicator);
  }

  throw new Error("Unsupported NXDF type.");
}

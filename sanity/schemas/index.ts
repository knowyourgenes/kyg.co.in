import type { SchemaTypeDefinition } from "sanity";
import { homepage } from "./homepage";
import { topic } from "./topic";
import { article } from "./article";
import { quickAnswer } from "./quickAnswer";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homepage, topic, article, quickAnswer],
};

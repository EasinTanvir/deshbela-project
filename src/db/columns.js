import { customType } from "drizzle-orm/pg-core";

export const isoTime = customType({
  dataType() {
    return "timestamp with time zone";
  },
  toDriver(value) {
    return value;
  },
  fromDriver(value) {
    return new Date(value).toISOString();
  },
});

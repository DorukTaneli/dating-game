// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import {
    pgTable,
    serial,
    text,
} from "drizzle-orm/pg-core";


export const traits = pgTable("traits", {
    id: serial("id").primaryKey(),
    content: text("content").notNull(),
});

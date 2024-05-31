// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import {
    pgTable,
    serial,
    integer,
    text,
    index,
} from "drizzle-orm/pg-core";


export const traits = pgTable("traits", {
    id: serial("id").primaryKey(),
    content: text("content").notNull(),
    game_id: integer("game_id").notNull().references(() => games.id),
}, (table) => {
    return {
        idx_traits_game_id: index("idx_traits_game_id").on(table.game_id),
    };
});

export const games = pgTable("games", {
    id: serial("id").primaryKey(),
});
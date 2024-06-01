// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import {
    pgTable,
    serial,
    integer,
    text,
    index,
} from "drizzle-orm/pg-core";


export const trait = pgTable("trait", {
    id: serial("id").primaryKey(),
    content: text("content").notNull(),
    gameId: integer("game_id").notNull().references(() => game.id),
}, (table) => {
    return {
        idx_trait_game_id: index("idx_traits_game_id").on(table.gameId),
    };
});

export const game = pgTable("game", {
    id: serial("id").primaryKey(),
});

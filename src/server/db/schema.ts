// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import {
    pgTable,
    serial,
    integer,
    text,
    index, boolean,
} from "drizzle-orm/pg-core";

export const game = pgTable("game", {
    id: serial("id").primaryKey(),
    password: text("password"),
});

export const turn = pgTable("turn", {
    id: serial("id").primaryKey(),
    gameId: integer("game_id").notNull().unique().references(() => game.id),
    playerId: integer("player_id").notNull().references(() => player.id),
}, (table) => {
    return {
        idx_turn_game_id: index("idx_turn_game_id").on(table.gameId),
    };
});

export const player = pgTable("player", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    nickname: text("nickname").notNull(),
    gameId: integer("game_id").notNull().references(() => game.id),
}, (table) => {
    return {
        idx_player_user_id: index("idx_player_user_id").on(table.userId),
        idx_player_game_id: index("idx_player_game_id").on(table.gameId),
    };
});

export const partner = pgTable("partner", {
    id: serial("id").primaryKey(),
    playerId: integer("player_id").notNull().references(() => player.id),
}, (table) => {
    return {
        idx_partner_player_id: index("idx_partner_player_id").on(table.playerId),
    };
});

export const current_partner = pgTable("current_partner", {
    id: serial("id").primaryKey(),
    playerId: integer("player_id").notNull().unique().references(() => player.id),
    partnerId: integer("partner_id").notNull().references(() => partner.id),
}, (table) => {
    return {
        idx_current_partner_player_id: index("idx_current_partner_player_id").on(table.playerId),
    };
});

export const trait = pgTable("trait", {
    id: serial("id").primaryKey(),
    content: text("content").notNull(),
    picked: boolean("picked").notNull().default(false),
    gameId: integer("game_id").notNull().references(() => game.id),
    playerId: integer("player_id").notNull().references(() => player.id),
    partnerId: integer("partner_id").references(() => partner.id),
}, (table) => {
    return {
        idx_trait_game_id: index("idx_traits_game_id").on(table.gameId),
        idx_trait_player_id: index("idx_traits_player_id").on(table.playerId),
        idx_trait_partner_id: index("idx_traits_partner_id").on(table.partnerId),
    };
});

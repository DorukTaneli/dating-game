'use server'

import {db} from "~/server/db";
import {eq, sql} from "drizzle-orm";
import {game, player, current_partner, trait} from "~/server/db/schema";
import type {Game} from "~/server/game/Game";
import {type PlayerState} from "~/server/game/GameState";

export async function insertGame(password: string | null): Promise<Game> {
    const [createdGame] = await db.insert(game).values({password: password}).returning();
    if (createdGame == null) {
        throw new Error('Failed to create game');
    }
    return createdGame;
}

export async function getGame(gameId: number): Promise<Game | null> {
    const [selectedGame] = await db.select().from(game).where(eq(game.id, gameId));
    return selectedGame!;
}

export async function selectGameState(gameId: number): Promise<PlayerState[]> {
    return db
        .select({
            nickname: player.nickname,
            partnerTraits: sql<string[]>`ARRAY_AGG(${trait.content})`
        })
        .from(game)
        .innerJoin(player, eq(player.gameId, game.id))
        .innerJoin(current_partner, eq(current_partner.playerId, player.id))
        .innerJoin(trait, eq(trait.partnerId, current_partner.partnerId))
        .where(eq(game.id, gameId))
        .groupBy(player.nickname);
}

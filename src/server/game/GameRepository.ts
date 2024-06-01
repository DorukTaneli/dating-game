'use server'

import {db} from "~/server/db";
import {game, user_game} from "~/server/db/schema";
import type {Game} from "~/server/game/Game";
import {eq} from "drizzle-orm";

export async function createGameInDb(password: string | null, userId: string): Promise<Game> {
    const [createdGame] = await db.insert(game).values({password: password}).returning();
    if (createdGame == null) {
        throw new Error('Failed to create game');
    }
    await db.insert(user_game).values({userId: userId, gameId: createdGame.id});
    return createdGame;
}

export async function checkGameAndPassword(gameId: number, password: string | null, ): Promise<boolean> {
    const [gameToCheck] = await db.select().from(game).where(eq(game.id, gameId));
    if (gameToCheck == null) {
        return false;
    }
    return gameToCheck.password === password;
}

export async function joinGameInDb(gameId: number, userId: string): Promise<number> {
    const [joinedGameId] = await db.insert(user_game).values({userId: userId, gameId: gameId}).returning({gameId: user_game.gameId});
    if (joinedGameId == null) {
        throw new Error('Failed to join game');
    }
    return joinedGameId.gameId;
}

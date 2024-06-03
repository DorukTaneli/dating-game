'use server'

import {db} from "~/server/db";
import {player} from "~/server/db/schema";
import {type Player} from "~/server/player/Player";
import {eq, and} from "drizzle-orm";


export async function insertPlayer(gameId: number, userId: string, nickname: string): Promise<Player> {
    const [insertedPlayer] = await db.insert(player).values({gameId: gameId, userId: userId, nickname: nickname}).returning();
    if (insertedPlayer == null) {
        throw new Error('Failed to insert player');
    }
    return insertedPlayer;
}

export async function selectPlayer(gameId: number, userId: string): Promise<Player | null> {
    const [selectedPlayer] = await db.select().from(player).where(
        and(
            eq(player.gameId, gameId),
            eq(player.userId, userId)
        )
    );
    if (selectedPlayer == null) {
        return null;
    }
    return selectedPlayer;
}

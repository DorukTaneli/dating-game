export class Trait {
    id: number;
    content: string;
    gameId: number;

    public constructor(id: number, content: string, gameId: number) {
        this.id = id;
        this.content = content;
        this.gameId = gameId;
    }
}

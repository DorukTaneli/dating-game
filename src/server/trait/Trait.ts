export class Trait {
    id: number;
    content: string;
    game_id: number;

    public constructor(id: number, content: string, game_id: number) {
        this.id = id;
        this.content = content;
        this.game_id = game_id;
    }
}
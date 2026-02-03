import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function ask(question: string): Promise<string> {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    const name1 = await ask("Player 1 name: ");
    const symbol1 = await ask("Player 1 symbol: ");

    if (symbol1 === "_") throw new Error("Symbol '_' is not allowed");

    let symbol2: string;
    do {
        symbol2 = await ask("Player 2 symbol: ");
        if (symbol2 === symbol1) console.log("Symbols must be unique");
    } while (symbol2 === symbol1 || symbol2 === "_");

    const name2 = await ask("Player 2 name: ");

    const game = new TicTacToe(
        new Player(name1, symbol1),
        new Player(name2, symbol2)
    );

    let gameOver = false;
    game.board.display();

    while (!gameOver) {
        const player = game.players[game.currentPlayerIndex];
        try {
            const move = await ask(`${player.name} (${player.symbol}) move: `);
            gameOver = game.playMove(move);
            game.board.display();
        } catch (err: any) {
            console.log("❌ Error:", err.message);
        }
    }

    rl.close();
}

main();
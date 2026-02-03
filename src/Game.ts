class TicTacToe {
    board = new Board();
    players: Player[];
    currentPlayerIndex = 0;
    diagonalLockOwner: string | null = null;

    constructor(player1: Player, player2: Player) {
        this.players = [player1, player2];
    }

    private parseMove(move: string): [number, number] {
        const rowMap: any = { A: 0, B: 1, C: 2 };
        const col = parseInt(move[1]) - 1;
        const row = rowMap[move[0]];

        if (row === undefined || col < 0 || col > 2) {
            throw new Error("Invalid coordinate");
        }
        return [row, col];
    }

    private checkDiagonalLock(player: Player): void {
        const g = this.board.grid;
        const s = player.symbol;

        const mainDiag = g[0][0] === s && g[2][2] === s;
        const antiDiag = g[0][2] === s && g[2][0] === s;

        if ((mainDiag || antiDiag) && g[1][1] === "_") {
            this.diagonalLockOwner = s;
        }
    }

    private checkWin(symbol: string): boolean {
        const g = this.board.grid;

        for (let i = 0; i < 3; i++) {
            if (g[i].every(c => c === symbol)) return true;
            if (g.every(r => r[i] === symbol)) return true;
        }

        if (g[0][0] === symbol && g[1][1] === symbol && g[2][2] === symbol) return true;
        if (g[0][2] === symbol && g[1][1] === symbol && g[2][0] === symbol) return true;

        return false;
    }

    playMove(move: string): boolean {
        const player = this.players[this.currentPlayerIndex];
        const [row, col] = this.parseMove(move.toUpperCase());

        if (this.board.grid[row][col] !== "_") {
            throw new Error("Cell already occupied");
        }

        if (
            row === 1 && col === 1 &&
            this.diagonalLockOwner &&
            this.diagonalLockOwner !== player.symbol
        ) {
            throw new Error("Center cell is locked for this player");
        }

        this.board.grid[row][col] = player.symbol;
        this.checkDiagonalLock(player);

        if (this.checkWin(player.symbol)) {
            this.board.display();
            console.log(`🎉 ${player.name} wins!`);
            return true;
        }

        if (this.board.isFull()) {
            this.board.display();
            console.log("🤝 Game ends in a draw!");
            return true;
        }

        this.currentPlayerIndex = 1 - this.currentPlayerIndex;
        return false;
    }
}
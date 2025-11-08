const sqlite3 = require("sqlite3").verbose();
const path = require("path");

class Database {
    constructor() {
        this.db = null;
    }

    connect() {
        return new Promise((resolve, reject) => {
            const dbpath = path.join(__dirname, "database.sqlite");
            this.db = new sqlite3.Database(dbpath, (err) => {
                if (err) {
                    console.error('Erro ao conectar com o banco:', err.message);
                    reject(err);
                } else {
                    console.log('Conectado ao SQLite.');
                    this.createTables();
                    resolve();
                }
            });
        });
    }

    createTables() {
        const userTable = `
            CREATE TABLE IF NOT EXISTS users(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                senha TEXT NOT NULL
            );
        `;
        this.db.run(userTable, (err) => {
            if (err) {
                console.error('Erro ao criar tabela:', err);
            } else {
                console.log('Tabela users verificada/criada.');
            }
        });
    }

    async insertInto(nome, email, senha) {
        return new Promise((resolve, reject) => {
            const userInsertInto = `INSERT INTO users(nome, email, senha) VALUES (?, ?, ?)`;
            
            this.db.run(userInsertInto, [nome, email, senha], function(err) {
                if (err) {
                    console.error('Erro ao inserir usuário:', err);
                    reject(err);
                } else {
                    console.log('Usuário inserido com ID:', this.lastID);
                    resolve({ id: this.lastID });
                }
            });
        });
    }

    


    getAllUsers() {
    return new Promise((resolve, reject) => {
        this.db.all("SELECT nome, email, senha FROM users", [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}
}

module.exports = Database;
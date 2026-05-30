import { createCodeSnippetSchemaType } from "@/schemas/codeSnippet";
import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("codeSnippet.db");

type TableExistsRow = {
    count: number;
};

type CodeTableColumn = {
    cid: number;
    name: string;
    type: string;
    notnull: number;
    dflt_value: string | null;
    pk: number;
};

export const createDB = () => {
    db.execSync(`
    CREATE TABLE IF NOT EXISTS code (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NULL,
      code TEXT NOT NULL,
      language TEXT NOT NULL,
      tags TEXT,
      isFavorite INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);


    console.log("create table successfully");
};

export const addCodeSnippet = (data: createCodeSnippetSchemaType) => {
    return db.runSync(
        `
      INSERT INTO code (
        title, description, code, language, tags
      ) VALUES (?, ?, ?, ?, ?);
    `,
        data.title,
        data.description ?? null,
        data.code,
        data.language,
        data.tag,
    );
};

export const deleteCodeSnippet = (id: number) => {
    return db.runSync(
        `
      DELETE FROM code WHERE id = ?;
    `,
        id,
    );
};

export const updateCodeSnippet = (
    data: createCodeSnippetSchemaType,
    id: number,
) => {
    return db.runSync(
        `
      UPDATE code
      SET title = ?,
          description = ?,
          code = ?,
          language = ?,
          tags = ?,
          updated_at = datetime('now')
      WHERE id = ?;
    `,
        data.title,
        data.description ?? null,
        data.code,
        data.language,
        data.tag,
        id,
    );
};

export const getAllCodeSnippet = async () => {
    const allCode = await db.getAllAsync(`SELECT * FROM code;`);
    console.log('get all codes');
    console.log(allCode);
    return allCode;
};

export const getCodeSnippetId = (id: number) => {
    return db.getFirstSync(`SELECT * FROM code WHERE id = ?;`, id);
};

export const deleteTable = () => {
    db.execSync(`DROP TABLE IF EXISTS code;`);
    console.log("delete the table");
};

export const deleteData = () => {
    db.runSync(`DELETE FROM code;`);
    console.log("delete the data from table");
};

export const isTableExist = () => {
    const result = db.getFirstSync<TableExistsRow>(`
    SELECT COUNT(*) AS count
    FROM sqlite_master
    WHERE type = 'table' AND name = 'code';
  `);

    return (result?.count ?? 0) > 0;
};

export const getTableColumnName = () => {
    return db.getAllSync<CodeTableColumn>(`PRAGMA table_info('code');`);
};

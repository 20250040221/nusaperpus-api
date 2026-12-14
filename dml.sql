-- DML: Data Manipulation Language (SQLite)

-- INSERT
INSERT INTO "Book" ("isbn", "title", "author", "stock", "updatedAt")
VALUES ('9786020000001', 'Laskar Pelangi', 'Andrea Hirata', 3, CURRENT_TIMESTAMP);

-- SELECT
SELECT * FROM "Book";

-- UPDATE
UPDATE "Book"
SET "stock" = 5
WHERE "isbn" = '9786020000001';

-- DELETE
DELETE FROM "Book"
WHERE "isbn" = '9786020000001';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { Book, EBook } = require('./script.js');

test('Book хранит название и автора и возвращает их в описании', () => {
  const book = new Book('Капитанская дочка', 'Александр Пушкин');
  assert.equal(book.title, 'Капитанская дочка');
  assert.equal(book.author, 'Александр Пушкин');
  assert.equal(book.getInfo(), 'Капитанская дочка — Александр Пушкин');
});

test('переименование меняет описание одной книги и сохраняет автора', () => {
  const first = new Book('Черновик', 'Автор');
  const second = new Book('Другая книга', 'Другой автор');
  first.changeTitle('Готовая книга');
  assert.equal(first.getInfo(), 'Готовая книга — Автор');
  assert.equal(first.author, 'Автор');
  assert.equal(second.getInfo(), 'Другая книга — Другой автор');
});

test('EBook наследуется от Book, сохраняет формат и имя файла', () => {
  const book = new EBook('Учебник', 'Иванов', 'epub');
  assert.ok(book instanceof Book);
  assert.ok(book instanceof EBook);
  assert.equal(book.format, 'epub');
  assert.equal(book.getInfo(), 'Учебник — Иванов');
  assert.equal(book.getFileName(), 'Учебник.epub');
});

test('унаследованное переименование обновляет имя электронного файла', () => {
  const book = new EBook('Эскиз', 'Петров', 'pdf');
  book.changeTitle('Новое издание');
  assert.equal(book.getFileName(), 'Новое издание.pdf');
  assert.equal(book.getInfo(), 'Новое издание — Петров');
  assert.equal(book.format, 'pdf');
});

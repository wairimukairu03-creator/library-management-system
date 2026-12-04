import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1. Seed Users (LIBRARIAN + PATRON)
  const librarianPassword = await bcrypt.hash('Librarian123!', 10);
  const patronPassword = await bcrypt.hash('Patron123!', 10);

  await prisma.user.upsert({
    where: { email: 'librarian@library.com' },
    update: {},
    create: {
      email: 'librarian@library.com',
      name: 'Head Librarian',
      password: librarianPassword,
      role: Role.LIBRARIAN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'patron@library.com' },
    update: {},
    create: {
      email: 'patron@library.com',
      name: 'Regular Patron',
      password: patronPassword,
      role: Role.PATRON,
    },
  });

  // 2. Seed 4 Genres
  const genreNames = ['Science Fiction', 'Fantasy', 'Software Engineering', 'History'];
  const genres: Record<string, number> = {};

  for (const name of genreNames) {
    const genre = await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    genres[name] = genre.id;
  }

  // 3. Seed 16 Books across all 4 Genres
  const books = [
    { title: 'Dune', author: 'Frank Herbert', isbn: '9780441172719', totalCopies: 5, genre: 'Science Fiction' },
    { title: 'Neuromancer', author: 'William Gibson', isbn: '9780441569595', totalCopies: 3, genre: 'Science Fiction' },
    { title: 'Foundation', author: 'Isaac Asimov', isbn: '9780553293357', totalCopies: 4, genre: 'Science Fiction' },
    { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', isbn: '9780441478125', totalCopies: 2, genre: 'Science Fiction' },

    { title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780547928227', totalCopies: 6, genre: 'Fantasy' },
    { title: 'The Name of the Wind', author: 'Patrick Rothfuss', isbn: '9780756404741', totalCopies: 4, genre: 'Fantasy' },
    { title: 'Mistborn: The Final Empire', author: 'Brandon Sanderson', isbn: '9780765350381', totalCopies: 5, genre: 'Fantasy' },
    { title: 'A Wizard of Earthsea', author: 'Ursula K. Le Guin', isbn: '9780547773742', totalCopies: 3, genre: 'Fantasy' },

    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', totalCopies: 7, genre: 'Software Engineering' },
    { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', isbn: '9781449373320', totalCopies: 5, genre: 'Software Engineering' },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt & David Thomas', isbn: '9780135957059', totalCopies: 4, genre: 'Software Engineering' },
    { title: 'Refactoring', author: 'Martin Fowler', isbn: '9780134757599', totalCopies: 3, genre: 'Software Engineering' },

    { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', isbn: '9780062316097', totalCopies: 6, genre: 'History' },
    { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', isbn: '9780393354324', totalCopies: 4, genre: 'History' },
    { title: 'The Silk Roads', author: 'Peter Frankopan', isbn: '9781101912379', totalCopies: 3, genre: 'History' },
    { title: 'SPQR: A History of Ancient Rome', author: 'Mary Beard', isbn: '9781631492228', totalCopies: 4, genre: 'History' },
  ];

  for (const b of books) {
    await prisma.book.upsert({
      where: { isbn: b.isbn },
      update: {},
      create: {
        title: b.title,
        author: b.author,
        isbn: b.isbn,
        totalCopies: b.totalCopies,
        availableCopies: b.totalCopies,
        genreId: genres[b.genre],
      },
    });
  }

  console.log('Seeded 2 users, 4 genres, and 16 books successfully.');


  // 4. Seed Study Spaces
  const spaces = [
    { name: 'Quiet Study Room A', capacity: 2, description: 'Silent individual or pair study room' },
    { name: 'Quiet Study Room B', capacity: 2, description: 'Silent study room with power outlets' },
    { name: 'Group Collaboration Pod', capacity: 6, description: 'Equipped with whiteboard and display screen' },
    { name: 'Research Computer Desk #4', capacity: 1, description: 'High-speed workstation for digital archives' },
  ];

  for (const s of spaces) {
    await prisma.space.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  console.log('Seeded 4 study spaces successfully.'); 
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


import books from '@/data/books';
export function GET(request) {
  const genre = new URL(request.url).searchParams.get('genre');
  return Response.json(genre ? books.filter(b => b.genre === genre) : books);
}

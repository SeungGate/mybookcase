# 나의 책장

첨부된 example-book을 기반으로 확장한 Next.js 프로젝트입니다.

## 실행

Node.js 20.9 이상에서 프로젝트 폴더로 이동해 실행합니다.

```bash
npm ci
npm run dev
```

http://localhost:3000 에 접속합니다.

```bash
npm run lint -- app components data
npm run build
npm start
```

## 기능

- 원본 도서 10권과 장르별 카드 표시
- 제목 검색, 장르 필터, 읽음 상태 변경, 별점 수정
- 책 추가·삭제 및 브라우저 localStorage 저장
- 읽은 책 수와 진행률 자동 계산
- 기본 도서 상세 페이지 /books/1 및 없는 도서 404
- /api/books 및 /api/books?genre=novel
- 페이지별 제목과 generateStaticParams

## 파일

- data/books.js : 원본 도서 데이터
- data/genres.js : 장르 목록
- components/BookShelf.js : 공유 상태 및 저장
- components/GenreSection.js, BookCard.js : 장르별 카드
- components/BookForm.js, StarRating.js : 입력과 별점
- app/books/[id]/page.js : 상세 페이지
- app/api/books/route.js : 도서 API

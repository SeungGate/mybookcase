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

추가한 책과 수정 사항은 현재 브라우저에 저장됩니다. 상세 페이지와 API는 원본 도서 데이터를 사용합니다. 직접 추가한 책에는 상세 링크가 없습니다. 상세 소개는 원본에 줄거리가 없어 저자와 장르를 이용한 안내 문구로 표시합니다.

404 응답을 위해 원본의 cacheComponents 및 partialPrefetching 설정을 사용하지 않습니다. 원본 폴더는 수정하지 않았습니다.

## 검증

Next.js 16.4.6 빌드 및 ESLint 통과. 홈·상세 응답, 없는 도서 404, 장르 API 필터를 확인했습니다.

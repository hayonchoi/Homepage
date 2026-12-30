# STEP Lab 홈페이지 — hayonlab.com

`main` 브랜치에 변경사항을 올리면 **1~2분 뒤 자동으로 https://hayonlab.com 에 반영**됩니다.
(GitHub → **Actions** 탭에서 배포 진행 상황을 볼 수 있어요. 초록 체크 ✅ = 배포 완료)

## 내용 수정하기 (가장 쉬운 방법: GitHub 웹에서)

1. GitHub 저장소에서 아래 표의 파일을 연다
2. 오른쪽 위 연필 아이콘 ✏️ 클릭 → 수정
3. **Commit changes** 클릭 → 끝. 1~2분 후 사이트에 반영

| 바꾸고 싶은 것 | 파일 | 수정할 부분 |
|---|---|---|
| 뉴스 추가 | `src/pages/News.tsx` | 맨 위 `newsItems` 목록 맨 앞에 `{ ... },` 항목 하나 복사해서 추가 |
| 논문 추가 | `src/pages/Publications.tsx` | `publicationsData` 목록에 항목 추가 (`id`는 겹치지 않게) |
| 학생/멤버 | `src/pages/People.tsx` | `students` 목록. `role`은 `"Ph.D. student"`, `"M.S. Student"`, `"Intern Researcher"` 중 하나 |
| 교수 약력·수상 | `src/pages/People.tsx` | `education`, `awards` 목록 |
| 사진 갤러리 | `src/pages/PhotoGallery.tsx` | `sections` → `photos` 목록 |
| 연구 분야 | `src/pages/Research.tsx` | `researchAreas` 목록 |
| 협력 기관 | `src/pages/Collaborations.tsx` | `collaborators` 목록 |
| 메인 화면 문구 | `src/pages/Home.tsx` | 소식은 `News.tsx` 목록에서 자동으로 가져옴 |
| 영상 | `src/components/FilmPlayer.tsx` | `films` 목록. 파일은 `public/films` 폴더 |
| 첫 화면 배경 영상 | `public/films/hero-city.mp4` | 휴대폰용은 `hero-city-small.mp4`, 정지 화면은 `hero-city.jpg` |
| 연락처 / 학생·기업 안내 | `src/pages/Contact.tsx` | `lookingFor`, `partnerTopics` 목록 |
| 메뉴 / 하단 | `src/components/layout/Navbar.tsx`, `Footer.tsx` | |

### 사진 추가하기
1. GitHub에서 `public` 폴더(갤러리 사진은 `public/gallery`)로 이동 → **Add file → Upload files**
2. 파일 이름은 영어·숫자·하이픈만 (예: `student-hong-gildong.jpg`). 가능하면 1MB 이하로 줄여서 올리기
3. 코드에서는 이렇게 사용: `` `${BASE}student-hong-gildong.jpg` `` (갤러리는 `` `${import.meta.env.BASE_URL}gallery/파일명.jpg` ``)

### 수정할 때 주의
- 항목 사이 쉼표 `,` 와 따옴표 `"` 를 빠뜨리지 않기 (가장 흔한 실수)
- 따옴표 안에 `"` 를 쓰려면 `'` 로 바꾸기
- 배포가 실패하면 (Actions 탭에 빨간 ❌) 사이트는 **이전 버전 그대로 유지**됩니다. 실패한 커밋을 열어 오타를 고치고 다시 commit 하면 돼요.

## 내 컴퓨터에서 미리보기 (선택)

처음 한 번:
```
npm install
```
미리보기 (브라우저가 자동으로 열림, 저장하면 바로 반영):
```
npm run dev
```

## 구조

```
src/pages/        각 페이지 (내용은 대부분 파일 맨 위 목록에 있음)
src/components/   메뉴, 하단, UI 부품
public/           이미지·로고 등 파일 (CNAME = 도메인 설정, 지우지 마세요)
.github/workflows/deploy.yml   자동 배포 설정
```

- 호스팅: GitHub Pages (무료)
- 도메인: `hayonlab.com` 은 **Replit 에서 구매** (Replit → Research Hub 앱 → Domains → hayonlab.com → Manage 에서 DNS 관리). 2027-05-16 만료, 자동연장 켜져 있음 ($11.50/년)
  - DNS 설정: A 레코드 `@` → 185.199.108.153 / 109.153 / 110.153 / 111.153, CNAME `www` → hayonchoi.github.io (바꾸지 마세요)
- 기술: React + Vite + Tailwind CSS

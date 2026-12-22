# ApplyFlow Day 05 — URL 및 마감일시 검증 — 개발 일지

> 기록일: 2026-12-22 (12월 21~22일 작업). 상태: 부분 완료. Windows PowerShell, H:\applyflow, main, Next.js 16.4.6, TypeScript, Supabase.
> 공유된 대화와 터미널 출력 기준. 예제는 재실행하지 않았다.

## 1. 기존 기반 및 작업 범위

시작 커밋 `332eb34` (main, origin/main), 작업 트리 clean. Day 04 필수 회사명·직무 검증 및 폼 상태 기반을 이어서 작업했다. 시작 테스트 40/40. AF-404-03-03 URL, AF-404-03-04 마감일시가 이번 범위다.

## 2. URL 검증

기존 `validatePostingUrl` 구현을 확인하고 T-41~60을 추가했다. null/undefined/빈 문자열은 null, 문자열은 trim 후 최대 2048자, HTTP/HTTPS 절대 URL만 허용한다. 내부 공백·제어문자·역슬래시·인증정보·잘못된 호스트를 거부한다. 원본 정규화 문자열을 반환한다. 2047/2048/2049 경계 검사 완료. `https://example.com/` 길이는 20, 2048까지 추가할 길이는 2028이다. 처음 보조 함수만 추가했을 때 unused 경고가 있었고 T-58~60 추가 후 해소됐다.

## 3. 마감일시 검증

Supabase `public.applications.deadline_at`: timestamptz, nullable YES, default NULL, precision 6. 첫 SQL 조회는 연결 시간 초과, 재시도 성공. 원인은 확정되지 않았다. 로컬 SQL 파일 및 supabase 폴더 없음. 기존 목록 formatDate는 Asia/Seoul 표시를 유지했다. 서버 정책: 명시적 시간대 필수, 과거 날짜 허용, 연도 1~9999, 오프셋 ±14:00, 소수 초 1~3자리, UTC ISO 반환. 이는 앱 정책이며 DB 자체의 제한이 아니다. `isLeapYear`, `getDaysInMonth`, `validateDeadlineAt`을 추가했다. nullish → 자료형 → trim → 정규식 → 달력 → 시간 → 오프셋 → Date 유효성 및 UTC 연도 → ISO 반환 순서다.

## 4. 오류 분석 및 수정

윤년 `% 0`은 NaN이므로 `year % 400 === 0` 등으로 수정. 월 검사에서 year와 month 혼동, 독립 표현식 결과 미사용으로 9개 중 8개 오류 발생 후 수정(9/9). `typeof value === null`, `|| undefined`, `.trim` 참조를 실제 비교 및 호출로 수정. `pattern.exec(typeof normalized)`는 문자열 "string"을 검사하므로 `pattern.exec(normalized)`로 수정; 저장 파일에서 재발 확인 후 재수정. 시·분·초 경계의 <=/>= 오류와 초 기본값 NaN, 중복된 이전 코드 및 return 제거. 오프셋 범위 OR/AND 오류, UTC 연도 범위 AND 오류 수정. T-63 배열/문자열 혼동, T-64 공백 누락, T-65 함수 호출 및 test 범위 누락 수정. T-67은 정상 날짜 반환과 오류 기대값 불일치; 실제 테스트 소스 미확인으로 원인 추정만 가능.

## 5. 실행 증거

URL 단계 60/60, 폼 35/35, TS/ESLint/diff check 0. 달력 12/12, 시간 및 달력 회귀 23/23, 오프셋/소수 초 20/20, UTC 8/8 + 연도 4/4 + 선택 입력 4/4. UTC 8개 종료 코드 미표시. T-61~65 추가 후 폼 40/40 (517.299ms), 전체 65/65 (413.8164ms), TS/ESLint 0. 최종 T-66 성공, T-67 실패: 폼 41/42 (431.7834ms), 전체 66/67 (380.8396ms), 둘 다 exit 1. T-68~71 미등록. 최종 수정 후 재실행, 빌드, 커밋은 확인되지 않았다.

## 6. 미완료 및 학습 방식 조정

피로와 일본어 병행 부담으로 여기서 종료하기로 했다. 100개 테스트는 제안 목표이지 필수 아님. 다음 시작은 T-67 수정 및 회귀 검사. 이후 필요한 날짜 검증 테스트만 추가하고 상태·메모·submission_id 및 통합 검증으로 진행. DB INSERT, 동시 제출, RLS 실제 쓰기 검증 미완료. Supabase 할당량 경고 미해결. 하루 한 분야 2~3시간 목표, 피곤하면 축소/휴식. ApplyFlow는 구현 중심, 이론과 코딩테스트는 필요한 경우만; 디자인 학습은 별도 날짜에 진행. 지속성이 우선이다.

## Git / files

- `lib/validations/application-create.ts`
- `tests/application-form.test.ts`
- `app/app/applications/page.tsx` (read only)
- `types/application.ts` (read only)

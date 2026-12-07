# nuua-planning-docs

외부 파트너 전달용 기획 문서. HTML 단일 파일 기준.

## 구성

| 경로 | 내용 |
| --- | --- |
| `docs/index.html` | 문서 목록 |
| `docs/trade-restriction/index.html` | 거래 제한 시간(23:50~00:10) 대응 기획정의서 (네이버 FE용), 초안 v0.2 |
| `tests/docs.spec.ts` | Playwright 문서 검수 |
| `.github/workflows/pages.yml` | 테스트 → GitHub Pages 배포 |

원문: Confluence "[협의] 거래제한 시간 대응안" v11 (https://nuuainc.atlassian.net/wiki/x/jACMGg)

## 로컬 보기

```bash
npm run serve
```

http://127.0.0.1:4173 접속.

## 테스트

```bash
npm install
npm test
```

- 로컬: 설치된 Google Chrome 사용 / CI: Playwright Chromium 사용
- 데스크톱(1280×800)·모바일(Pixel 7) 각각 검사
- 검사 항목: 스크립트 오류, 가로 스크롤, noindex 메타, 흐름도 4개 렌더링, 섹션 링크, 전체 화면 캡처(리포트 첨부)
- 외부 글꼴 요청은 테스트에서 차단

## 배포 (GitHub Pages)

- `main` push → 테스트 통과 시 `docs/` 폴더 배포
- PR → 테스트만 실행
- 최초 1회: 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정

### 보안 확인 필요

- GitHub Pages 사이트는 저장소가 비공개여도 **URL을 아는 누구나 열람 가능**(Enterprise Cloud의 접근 제한 Pages 제외)
- `noindex` 메타로 검색 노출만 차단, 접근 차단 아님
- 외부 비공개가 필요하면 Enterprise 접근 제한 Pages 또는 사내 호스팅 검토

## 다음 할 일

- 문서 스키마 정리: 표, 상태 배지(확정·제안·미정), 안내 문구(M), 확인 사항(Q), 흐름도 노드를 데이터로 분리하고 HTML은 렌더링만 담당

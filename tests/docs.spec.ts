import { test, expect, Page } from '@playwright/test';

const pages = [
  { path: '/', title: '기획 문서' },
  { path: '/trade-restriction/', title: '거래 제한 시간 대응 기획정의서', svgs: 4 },
];

async function open(page: Page, path: string) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // 외부 글꼴은 테스트에서 막음: 오프라인·사내망에서도 결과가 같도록
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.goto(path);
  return errors;
}

for (const p of pages) {
  test.describe(p.path, () => {
    test('스크립트 오류 없이 열림', async ({ page }) => {
      const errors = await open(page, p.path);
      await expect(page).toHaveTitle(p.title);
      expect(errors).toEqual([]);
    });

    test('가로 스크롤 없음', async ({ page }) => {
      await open(page, p.path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });

    test('검색 노출 차단 메타 있음', async ({ page }) => {
      await open(page, p.path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    });

    if (p.svgs) {
      test('흐름도·타임라인 렌더링', async ({ page }) => {
        await open(page, p.path);
        await expect(page.locator('figure svg')).toHaveCount(p.svgs);
        for (const id of ['fa', 'fb', 'fc', 'ft']) {
          const box = await page.locator(`#${id} svg`).boundingBox();
          expect(box?.height ?? 0).toBeGreaterThan(100);
        }
      });

      test('섹션 링크가 모두 본문을 가리킴', async ({ page }) => {
        await open(page, p.path);
        const missing = await page.$$eval('nav.scroll a', (as) =>
          as.map((a) => a.getAttribute('href')!).filter((h) => !document.querySelector(h)),
        );
        expect(missing).toEqual([]);
      });

      test('전체 화면 캡처', async ({ page }, info) => {
        await open(page, p.path);
        await info.attach('full-page', {
          body: await page.screenshot({ fullPage: true }),
          contentType: 'image/png',
        });
      });
    }
  });
}

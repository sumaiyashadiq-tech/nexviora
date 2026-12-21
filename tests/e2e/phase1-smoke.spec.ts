import { expect, test } from '@playwright/test';

test.describe('Phase 1 smoke & auth boundaries', () => {
  test('renders home page with all 6 required actions and Nexviora branding', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /Nexviora/i }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /^Sign up$/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /^Log in$/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Continue with Google/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Explore 12 Domains/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Start Aptitude Quiz/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Two Player Battle/i })).toBeVisible();
  });

  test('renders live Supabase /skills page and full 115-course study manual', async ({
    page,
  }) => {
    await page.goto('/skills');
    await expect(
      page.getByRole('heading', { name: /Skills Directory/i }),
    ).toBeVisible();

    await page.goto('/courses/library/salesforce-administration/manual');
    await expect(
      page.getByRole('heading', { name: /Complete Modules & Lessons/i }),
    ).toBeVisible();
  });

  test('filters published courses by track and opens course detail sessions', async ({
    page,
  }) => {
    await page.goto('/courses?track=ai_all');
    await expect(
      page.getByRole('heading', { name: /Explore Published Courses/i }),
    ).toBeVisible();

    const firstCourseLink = page.getByRole('link', { name: /View course outline/i }).first();
    await firstCourseLink.click();

    await expect(
      page.getByRole('heading', { name: /Course Curriculum/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Sign in to enroll/i }),
    ).toBeVisible();
  });

  test('redirects unauthenticated users away from protected student, instructor, and admin routes', async ({
    page,
  }) => {
    for (const protectedPath of [
      '/dashboard',
      '/instructor',
      '/admin',
      '/my-learning',
      '/courses/product-management/learn',
    ]) {
      await page.goto(protectedPath);
      await expect(page).toHaveURL(
        new RegExp(`/login\\?next=${encodeURIComponent(protectedPath)}`),
      );
    }
  });

  test('renders kit routes: 13 domains, Tanglish print guide, aptitude quiz, 2P battle, and terms', async ({
    page,
  }) => {
    await page.goto('/domains');
    await expect(
      page.getByRole('heading', { name: /Explore Learning Domains/i }),
    ).toBeVisible();

    await page.goto('/courses/data-analytics/guide');
    await expect(
      page.getByRole('heading', { name: /Simple Intro & Detailed Explanation \(Tanglish\)/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('radio', { name: /Detailed Exam PDF/i }),
    ).toBeChecked();
    await expect(
      page.getByRole('radio', { name: /Quick Summary/i }),
    ).toBeVisible();

    await page.goto('/quizzes');
    await expect(
      page.getByRole('heading', { name: /Practice Aptitude Quiz/i }),
    ).toBeVisible();

    await page.goto('/battle');
    await expect(
      page.getByRole('heading', { name: /Two-Player Course Battle/i }),
    ).toBeVisible();

    await page.goto('/terms');
    await expect(
      page.getByRole('heading', { name: /Terms, Rules & Privacy Summary/i }),
    ).toBeVisible();
  });

  test('renders upgraded login UI and 12-domain / 115-course library with shareable detail page', async ({
    page,
  }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /Welcome Back!/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Continue with Google/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Continue with Microsoft/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Continue with Phone Number/i })).toHaveCount(0);

    await page.goto('/domains');
    await expect(page.getByText(/115 Catalogue Courses/i)).toBeVisible();

    await page.goto('/courses/library/salesforce-administration');
    await expect(
      page.getByRole('heading', { level: 1, name: 'Salesforce Administration' }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: /Copy link/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /WhatsApp/i })).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Search Tamil tutorials on YouTube/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Search English tutorials on YouTube/i }),
    ).toBeVisible();

    await page.goto('/courses/data-analytics');
    await expect(
      page.getByRole('heading', { name: /Tamil Video Lessons \(YouTube\)/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /English Video Lessons \(YouTube\)/i }),
    ).toBeVisible();
    await expect(page.locator('#youtube-videos iframe')).toHaveCount(2);
  });

  test('signup page renders and Google OAuth preflight avoids raw 400 redirect', async ({
    page,
  }) => {
    await page.goto('/signup');
    await expect(
      page.getByRole('heading', { name: /Create your student account/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: /Continue with Google/i }),
    ).toBeVisible();

    await page.goto('/login', { waitUntil: 'networkidle' });
    await expect(page.getByText(/New to Nexviora\?/i)).toBeVisible();
    const [providersRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/auth/providers')),
      page.getByRole('button', { name: /Continue with Google/i }).click(),
    ]);
    expect(providersRes.status()).toBe(200);
    await expect(
      page.getByRole('alert').filter({ hasText: /Google Sign-In is not enabled yet/i }),
    ).toBeVisible();
  });
});

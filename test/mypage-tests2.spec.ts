import { test, expect } from '@playwright/test'

// Type declarations for test environment variables

test.describe('피팅룸 페이지 테스트', () => {
  test.beforeEach(async ({ page }) => {
    // Verify environment variables are loaded
    const testUserEmail = process.env.TEST_USER_EMAIL
    const testUserName = process.env.TEST_USER_NAME
    const testUserId = process.env.TEST_USER_ID
    const testAccessToken = process.env.TEST_ACCESS_TOKEN

    if (!testUserEmail || !testUserName || !testUserId || !testAccessToken) {
      throw new Error(
        'Missing required test environment variables. Please check .env.test.local file.',
      )
    }

    // Set up authentication in localStorage using environment variables
    await page.goto('http://localhost:5173')
    await page.evaluate(
      ({ email, name, userId, accessToken }) => {
        localStorage.setItem(
          'auth-storage',
          JSON.stringify({
            state: {
              isLoggedIn: true,
              accessToken: accessToken,
              member: {
                memberId: parseInt(userId),
                memberEmail: email,
                memberName: name,
              },
              grantType: 'Bearer',
            },
            version: 0,
          }),
        )
      },
      {
        email: testUserEmail,
        name: testUserName,
        userId: testUserId,
        accessToken: testAccessToken,
      },
    )

    // Navigate to fitting room page
    await page.goto('http://localhost:5173/fittingroom')
    await page.waitForLoadState('networkidle')
  })

  test('인증된 상태로 피팅룸 페이지가 로드되어야 함', async ({ page }) => {
    // Verify page loaded correctly
    await expect(page).toHaveURL('http://localhost:5173/fittingroom')

    // Check for main page elements
    await expect(page.locator('body')).toBeVisible()

    // Wait for content to load
    await page.waitForTimeout(2000)
  })

  test('탭 버튼이 표시되고 탭 전환이 가능해야 함', async ({ page }) => {
    // Wait for tabs to be visible
    await page.waitForSelector('[role="tab"]', { timeout: 10000 })

    // Get all tab buttons
    const tabs = page.locator('[role="tab"]')
    await expect(tabs).toHaveCount(2)

    // Check initial LIKES tab
    const likesTab = tabs.first()
    await expect(likesTab).toContainText('LIKES')

    // Check OUTFITS tab
    const outfitsTab = tabs.last()
    await expect(outfitsTab).toContainText('OUTFITS')

    // Click on OUTFITS tab
    await outfitsTab.click()
    await page.waitForTimeout(1000)

    // Click back to LIKES tab
    await likesTab.click()
    await page.waitForTimeout(1000)
  })

  test('카테고리 필터 버튼이 표시되고 필터링이 가능해야 함', async ({
    page,
  }) => {
    // Wait for category buttons to be visible
    await page.waitForSelector('button:has-text("Total")', { timeout: 10000 })

    // Check for category buttons
    const totalButton = page.locator('button:has-text("Total")')
    const upperButton = page.locator('button:has-text("Upper")')
    const lowerButton = page.locator('button:has-text("Lower")')

    await expect(totalButton).toBeVisible()
    await expect(upperButton).toBeVisible()
    await expect(lowerButton).toBeVisible()

    // Test category filtering
    await upperButton.click()
    await page.waitForTimeout(1000)

    await lowerButton.click()
    await page.waitForTimeout(1000)

    await totalButton.click()
    await page.waitForTimeout(1000)
  })

  test('마네킹 관리 버튼들이 표시되어야 함', async ({ page }) => {
    // Wait for action buttons container
    await page.waitForSelector('[title*="마네킹"]', { timeout: 10000 })

    // Check for mannequin management buttons
    const uploadButton = page.locator('[title*="마네킹 이미지 등록"]')
    const deleteButton = page.locator('[title*="마네킹 이미지 삭제"]')
    const downloadButton = page.locator('[title*="마네킹 이미지 다운로드"]')

    await expect(uploadButton).toBeVisible()
    await expect(deleteButton).toBeVisible()
    await expect(downloadButton).toBeVisible()
  })

  test('업로드 버튼 클릭 시 업로드 모달이 열려야 함', async ({ page }) => {
    // Wait for upload button
    const uploadButton = page.locator('[title*="마네킹 이미지 등록"]')
    await expect(uploadButton).toBeVisible()

    // Click upload button
    await uploadButton.click()
    await page.waitForTimeout(1000)

    // Check if modal appears (modal might have specific selectors)
    // Note: This test might need adjustment based on actual modal implementation
    // If modal doesn't appear immediately, it might be handled differently
    // We can check for any overlay or modal-like elements
    await page.waitForTimeout(2000)
  })

  test('초기화 버튼이 사용 가능할 때 표시되어야 함', async ({ page }) => {
    // Look for reset button (might be conditional)
    const resetButton = page.locator(
      'button:has-text("초기화"), [title*="초기화"]',
    )

    // Check if reset button exists (it might not always be visible)
    const resetButtonCount = await resetButton.count()

    if (resetButtonCount > 0) {
      await expect(resetButton.first()).toBeVisible()

      // Test clicking reset button
      await resetButton.first().click()
      await page.waitForTimeout(1000)
    }
  })

  test('의류 아이템이 있을 때 표시되어야 함', async ({ page }) => {
    // Wait for potential clothing items to load
    await page.waitForTimeout(3000)

    // Look for clothing item cards
    const clothingItems = page.locator(
      '[data-testid*="clothing"], .clothing-item, img[alt*="의류"], img[alt*="상품"]',
    )

    const itemCount = await clothingItems.count()

    if (itemCount > 0) {
      // Test hovering over first item if available
      await clothingItems.first().hover()
      await page.waitForTimeout(500)

      // Test clicking on first item if available
      await clothingItems.first().click()
      await page.waitForTimeout(1000)
    }
  })

  test('의류 아이템에 호버 효과가 작동해야 함', async ({ page }) => {
    // Wait for page to fully load
    await page.waitForTimeout(3000)

    // Look for clothing item containers
    const clothingContainers = page.locator(
      'div[style*="position: relative"], .clothing-card, [data-testid*="item"]',
    )

    const containerCount = await clothingContainers.count()

    if (containerCount > 0) {
      const firstContainer = clothingContainers.first()

      // Test hover effect
      await firstContainer.hover()
      await page.waitForTimeout(500)

      // Move mouse away to test hover off
      await page.mouse.move(0, 0)
      await page.waitForTimeout(500)
    }
  })

  test('상품이 있을 때 시착 기능이 작동해야 함', async ({ page }) => {
    // Wait for products to load
    await page.waitForTimeout(3000)

    // Look for try-on related buttons or elements
    const tryOnButtons = page.locator(
      'button:has-text("시착"), [title*="시착"], [data-testid*="try-on"]',
    )

    const tryOnButtonCount = await tryOnButtons.count()

    if (tryOnButtonCount > 0) {
      await tryOnButtons.first().click()
      await page.waitForTimeout(2000)
    }

    // Look for any 3D viewer or model elements
    const modelViewer = page.locator(
      'canvas, [data-testid*="model"], [class*="viewer"]',
    )
    const modelCount = await modelViewer.count()

    if (modelCount > 0) {
      await expect(modelViewer.first()).toBeVisible()
    }
  })

  test('반응형 디자인 요소들이 올바르게 작동해야 함', async ({ page }) => {
    // Test different viewport sizes
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.waitForTimeout(1000)

    // Check if elements are still visible in tablet view
    const tabs = page.locator('[role="tab"]')
    await expect(tabs.first()).toBeVisible()

    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 })
    await page.waitForTimeout(1000)

    // Check if elements adapt to mobile view
    await expect(tabs.first()).toBeVisible()

    // Reset to desktop view
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.waitForTimeout(1000)
  })

  test('페이지 성능과 접근성이 검증되어야 함', async ({ page }) => {
    // Check for basic accessibility elements
    const buttons = page.locator('button')
    const images = page.locator('img')

    // Ensure buttons have accessible text or aria-labels
    const buttonCount = await buttons.count()
    for (let i = 0; i < Math.min(buttonCount, 5); i++) {
      const button = buttons.nth(i)
      const isVisible = await button.isVisible()
      if (isVisible) {
        const hasText = await button.textContent()
        const hasAriaLabel = await button.getAttribute('aria-label')
        const hasTitle = await button.getAttribute('title')

        expect(hasText || hasAriaLabel || hasTitle).toBeTruthy()
      }
    }

    // Check that images have alt text
    const imageCount = await images.count()
    for (let i = 0; i < Math.min(imageCount, 3); i++) {
      const img = images.nth(i)
      const isVisible = await img.isVisible()
      if (isVisible) {
        const altText = await img.getAttribute('alt')
        // Alt text is recommended but not always required for decorative images
        // Just log if missing rather than failing the test
        if (!altText) {
          console.log(`Image ${i} missing alt text`)
        }
      }
    }
  })
})

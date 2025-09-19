import { test, expect } from '@playwright/test'
import { validateTestEnvironment, createTestAuthData } from './utils/env'

/**
 * 환경변수 로드 테스트
 * .env.test.local 파일의 환경변수가 제대로 로드되는지 확인
 */

test.describe('환경변수 검증 테스트', () => {
  test('환경변수가 올바르게 로드되는지 확인', () => {
    // 환경변수 검증 (오류 발생 시 테스트 실패)
    const env = validateTestEnvironment()

    // 각 환경변수가 비어있지 않은지 확인
    expect(env.TEST_USER_EMAIL).toBeTruthy()
    expect(env.TEST_USER_NAME).toBeTruthy()
    expect(env.TEST_USER_ID).toBeTruthy()
    expect(env.TEST_ACCESS_TOKEN).toBeTruthy()

    // 사용자 ID가 숫자로 변환 가능한지 확인
    const userId = Number(env.TEST_USER_ID)
    expect(userId).toBeGreaterThan(0)

    // 이메일 형식 간단 검증
    expect(env.TEST_USER_EMAIL).toMatch(/@/)

    // JWT 토큰 형식 간단 검증 (. 으로 구분된 3개 부분)
    const tokenParts = env.TEST_ACCESS_TOKEN.split('.')
    expect(tokenParts).toHaveLength(3)

    console.log('✅ 모든 환경변수가 올바르게 설정되었습니다.')
  })

  test('AUTH_DATA 객체가 올바르게 생성되는지 확인', () => {
    const authData = createTestAuthData()

    // 기본 구조 확인
    expect(authData).toHaveProperty('state')
    expect(authData).toHaveProperty('version')
    expect(authData.state).toHaveProperty('isLoggedIn', true)
    expect(authData.state).toHaveProperty('grantType', 'Bearer')
    expect(authData.state).toHaveProperty('accessToken')
    expect(authData.state).toHaveProperty('member')

    // member 객체 확인
    const member = authData.state.member
    expect(member).toHaveProperty('memberId')
    expect(member).toHaveProperty('memberEmail')
    expect(member).toHaveProperty('memberName')

    // 타입 확인
    expect(typeof member.memberId).toBe('number')
    expect(typeof member.memberEmail).toBe('string')
    expect(typeof member.memberName).toBe('string')
    expect(typeof authData.state.accessToken).toBe('string')

    console.log('✅ AUTH_DATA 객체가 올바르게 생성되었습니다.')
    console.log('사용자 정보:', {
      id: member.memberId,
      email: member.memberEmail,
      name: member.memberName,
      tokenPreview: authData.state.accessToken.substring(0, 20) + '...',
    })
  })
})

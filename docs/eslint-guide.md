# ESLint 설정 가이드

## 개요

이 프로젝트는 코드 품질과 일관성을 유지하기 위해 ESLint를 사용합니다. 두 개의 설정 파일을 통해 다양한 파일 형식을 지원합니다.

## 설정 파일 구조

### 1. `eslint.config.js` - 기본 설정

React + TypeScript 프로젝트의 기본 ESLint 설정입니다.

```javascript
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
])
```

### 2. `eslint.config.ts` - 확장 설정

JSON, Markdown, CSS 파일까지 지원하는 확장 설정입니다.

```typescript
import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import css from '@eslint/css'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  // JavaScript/TypeScript 파일
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.node },
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,

  // JSON 파일
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },

  // JSONC 파일
  {
    files: ['**/*.jsonc'],
    plugins: { json },
    language: 'json/jsonc',
    extends: ['json/recommended'],
  },

  // JSON5 파일
  {
    files: ['**/*.json5'],
    plugins: { json },
    language: 'json/json5',
    extends: ['json/recommended'],
  },

  // Markdown 파일
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/commonmark',
    extends: ['markdown/recommended'],
  },

  // CSS 파일
  {
    files: ['**/*.css'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
  },
])
```

## 사용된 플러그인

### 핵심 플러그인

- **@eslint/js**: JavaScript 기본 규칙
- **typescript-eslint**: TypeScript 지원
- **eslint-plugin-react**: React 규칙
- **eslint-plugin-react-hooks**: React Hooks 규칙
- **eslint-plugin-react-refresh**: Vite React 새로고침 지원

### 코드 품질 플러그인

- **eslint-plugin-jsx-a11y**: 접근성 검사
- **eslint-plugin-simple-import-sort**: import 문 정렬
- **eslint-config-prettier**: Prettier와 충돌 방지
- **eslint-plugin-prettier**: Prettier를 ESLint 규칙으로 실행

### 다양한 파일 형식 지원

- **@eslint/json**: JSON 파일 린팅
- **@eslint/markdown**: Markdown 파일 린팅
- **@eslint/css**: CSS 파일 린팅

## 주요 규칙 설명

### JavaScript/TypeScript 규칙

- **js/recommended**: JavaScript 기본 추천 규칙
- **typescript-eslint/recommended**: TypeScript 추천 규칙
- 타입 안전성, 변수 선언, 함수 사용법 등을 검사

### React 규칙

- **react-hooks/recommended-latest**: 최신 React Hooks 규칙
- **react-refresh/vite**: Vite에서 React 컴포넌트 새로고침 지원
- Hooks 사용법, 컴포넌트 최적화 등을 검사

### 코드 품질 규칙

- **jsx-a11y**: 접근성 위반사항 검사
- **simple-import-sort**: import 문 자동 정렬
- **prettier**: 코드 포맷팅 규칙

## 명령어 사용법

### 기본 명령어

```bash
# 전체 프로젝트 린트 검사
npm run lint

# 자동 수정 가능한 문제 해결
npm run lint:fix

# 특정 파일만 검사
npx eslint src/App.tsx

# 특정 디렉토리만 검사
npx eslint src/
```

### 고급 사용법

```bash
# 경고도 오류로 처리 (CI/CD에서 사용)
npx eslint . --max-warnings=0

# 특정 확장자만 검사
npx eslint . --ext .ts,.tsx

# 특정 규칙만 확인
npx eslint . --rule "react-hooks/rules-of-hooks: error"
```

## 무시 설정

### 글로벌 무시

`eslint.config.js`에서 `globalIgnores`를 통해 전역적으로 무시할 디렉토리를 설정:

```javascript
globalIgnores(['dist', 'build', 'coverage'])
```

### 파일별 무시

특정 파일에서 ESLint 규칙을 무시하려면:

```javascript
/* eslint-disable */
// 전체 파일에서 모든 규칙 무시

/* eslint-disable-next-line */
// 다음 줄만 무시

/* eslint-disable react-hooks/exhaustive-deps */
// 특정 규칙만 무시

// eslint-disable-next-line no-console
console.log('디버그 메시지')
```

## IDE 연동

### VS Code 설정

`.vscode/settings.json`:

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact",
    "json",
    "markdown"
  ]
}
```

### 다른 에디터

- **WebStorm**: 기본적으로 ESLint 지원
- **Sublime Text**: SublimeLinter-eslint 패키지 설치
- **Atom**: linter-eslint 패키지 설치

## 문제 해결

### 일반적인 오류

1. **'React' must be in scope when using JSX**

   ```bash
   # React 17+ 에서는 import React가 불필요하지만 설정이 필요할 수 있음
   ```

2. **Missing dependencies in useEffect**

   ```javascript
   // 의존성 배열에 모든 사용된 변수를 포함
   useEffect(() => {
     fetchData(userId)
   }, [userId]) // userId 추가
   ```

3. **Unexpected token 'export'**
   ```bash
   # package.json에 "type": "module" 확인
   # Node.js 버전이 ES 모듈을 지원하는지 확인
   ```

### 성능 최적화

1. **캐시 사용**

   ```bash
   npx eslint . --cache --cache-location .eslintcache
   ```

2. **특정 파일만 검사**

   ```bash
   # 변경된 파일만 검사
   git diff --name-only | xargs npx eslint
   ```

3. **병렬 처리**
   ```json
   {
     "scripts": {
       "lint:parallel": "eslint . --ext .ts,.tsx --max-warnings=0"
     }
   }
   ```

## 커스터마이징

### 프로젝트별 규칙 추가

```javascript
export default tseslint.config([
  // 기존 설정...
  {
    rules: {
      'no-console': 'warn',
      'prefer-const': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
])
```

### 환경별 설정

```javascript
export default tseslint.config([
  {
    files: ['**/*.test.{ts,tsx}'],
    env: {
      jest: true,
    },
    rules: {
      // 테스트 파일에서만 적용할 규칙
    },
  },
])
```

## 팀 협업 가이드

### 새 팀원 온보딩

1. Node.js 설치 (권장 버전 확인)
2. `npm install` 실행
3. IDE ESLint 플러그인 설치
4. `npm run lint` 실행하여 동작 확인

### 규칙 변경 시 주의사항

1. 팀원들과 사전 논의
2. 점진적 적용 (경고 → 오류)
3. 문서 업데이트
4. 마이그레이션 가이드 제공

### 코드 리뷰 체크포인트

- [ ] ESLint 검사 통과
- [ ] 자동 수정된 내용 확인
- [ ] 새로운 경고/오류 해결
- [ ] 접근성 규칙 준수

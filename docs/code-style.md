# 코드 스타일 가이드

이 문서는 프로젝트에서 사용하는 ESLint와 Prettier 설정에 대한 설명과 팀원들이 개발 환경을 설정하는 방법을 안내합니다.

## 📋 목차

- [개요](#개요)
- [ESLint 설정](#eslint-설정)
- [Prettier 설정](#prettier-설정)
- [개발 환경 설정](#개발-환경-설정)
- [사용 방법](#사용-방법)
- [Git Hooks](#git-hooks)

## 개요

이 프로젝트는 일관된 코드 품질과 스타일을 유지하기 위해 다음 도구들을 사용합니다:

- **ESLint**: JavaScript/TypeScript 코드 품질 검사
- **Prettier**: 코드 포맷팅 자동화
- **Husky**: Git hooks 관리
- **lint-staged**: 커밋 시 스테이징된 파일만 검사

## ESLint 설정

### 설정 파일

- `eslint.config.js`: 기본 ESLint 설정
- `eslint.config.ts`: TypeScript 프로젝트용 확장 설정

### 적용 규칙

- JavaScript/TypeScript 추천 규칙
- React 규칙 (React Hooks, React Refresh)
- JSON, Markdown, CSS 파일 지원
- TypeScript 타입 검사

### 지원 파일 형식

- JavaScript: `.js`, `.mjs`, `.cjs`
- TypeScript: `.ts`, `.tsx`, `.mts`, `.cts`
- React: `.jsx`, `.tsx`
- JSON: `.json`, `.jsonc`, `.json5`
- Markdown: `.md`
- CSS: `.css`

## Prettier 설정

`.prettierrc` 파일의 설정 내용:

```json
{
  "useTabs": false, // 탭 대신 스페이스 사용
  "printWidth": 80, // 한 줄 최대 길이
  "tabWidth": 2, // 들여쓰기 너비 (2 스페이스)
  "singleQuote": true, // 작은따옴표 사용
  "trailingComma": "all", // 마지막 요소 뒤 쉼표 추가
  "endOfLine": "lf", // LF 줄바꿈 사용
  "semi": false, // 세미콜론 생략
  "arrowParens": "always" // 화살표 함수 매개변수 괄호 항상 사용
}
```

## 개발 환경 설정

### 1. 의존성 설치

프로젝트 루트에서 다음 명령어를 실행:

```bash
npm install
```

### 2. IDE/에디터 설정

#### VS Code 권장 확장프로그램

- ESLint
- Prettier - Code formatter
- Auto Rename Tag
- Bracket Pair Colorizer

#### VS Code 설정 (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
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

### 3. 기타 에디터

각 에디터에서 ESLint와 Prettier 플러그인을 설치하고 저장 시 자동 포맷팅을 활성화하세요.

## 사용 방법

### npm 스크립트

```bash
# ESLint 검사 실행
npm run lint

# ESLint 자동 수정
npm run lint:fix

# Prettier 포맷팅 적용
npm run format

# Prettier 포맷팅 검사만 실행
npm run format:check
```

### 개발 워크플로

1. **코드 작성**: 일반적으로 코드를 작성합니다
2. **저장 시 포맷팅**: VS Code에서 저장하면 자동으로 Prettier가 적용됩니다
3. **커밋 전 검사**: Git 커밋 시 자동으로 lint-staged가 실행됩니다
4. **수동 검사**: 필요시 `npm run lint`로 전체 검사를 실행합니다

## Git Hooks

### Pre-commit Hook

커밋 전에 자동으로 실행되는 검사:

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

### lint-staged 설정

`package.json`의 lint-staged 설정:

```json
{
  "lint-staged": {
    "*.{js,cjs,mjs,ts,tsx,json,css,md}": ["prettier --write", "eslint --fix"]
  }
}
```

커밋 시 스테이징된 파일에 대해:

1. Prettier로 포맷팅 적용
2. ESLint로 자동 수정 가능한 문제 해결

### 주의사항

- 커밋 시 ESLint 검사에서 오류가 발생하면 커밋이 중단됩니다
- `--max-warnings=0` 옵션으로 경고도 오류로 처리됩니다
- 수정이 필요한 파일은 자동으로 스테이지에 추가됩니다

## 문제 해결

### 일반적인 문제들

1. **ESLint 오류로 커밋 실패**

   ```bash
   npm run lint:fix
   git add .
   git commit
   ```

2. **Prettier와 ESLint 충돌**
   - `eslint-config-prettier`가 설치되어 있어 충돌 방지됨
   - 충돌 시 Prettier 규칙이 우선됨

3. **파일 형식 오류**
   - `.gitattributes` 파일에서 줄바꿈 설정 확인
   - `endOfLine: "lf"` 설정 유지

### 추가 도움

- [ESLint 공식 문서](https://eslint.org/)
- [Prettier 공식 문서](https://prettier.io/)
- [Husky 공식 문서](https://typicode.github.io/husky/)

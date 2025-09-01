# Prettier 설정 가이드

## 개요

Prettier는 코드 포맷팅을 자동화하여 팀원들 간의 코드 스타일 일관성을 유지하는 도구입니다. 이 프로젝트에서는 `.prettierrc` 파일을 통해 통일된 포맷팅 규칙을 적용합니다.

## 설정 파일 구조

### `.prettierrc` 설정 내용

```json
{
  "useTabs": false,
  "printWidth": 80,
  "tabWidth": 2,
  "singleQuote": true,
  "trailingComma": "all",
  "endOfLine": "lf",
  "semi": false,
  "arrowParens": "always"
}
```

## 설정 옵션 상세 설명

### 1. `useTabs: false`

**탭 대신 스페이스 사용**

```javascript
// ✅ 적용된 스타일 (스페이스)
function example() {
  return 'hello'
}

// ❌ 적용되지 않는 스타일 (탭)
function example() {
  return 'hello'
}
```

### 2. `printWidth: 80`

**한 줄 최대 길이 80자**

```javascript
// ✅ 80자 이내
const message = 'This is a short message'

// ✅ 80자 초과 시 자동 줄바꿈
const longMessage =
  'This is a very long message that exceeds the print width limit'
```

### 3. `tabWidth: 2`

**들여쓰기 너비 2칸**

```javascript
// ✅ 2칸 들여쓰기
if (condition) {
  return true
}

// ❌ 4칸 들여쓰기 (적용되지 않음)
if (condition) {
  return true
}
```

### 4. `singleQuote: true`

**작은따옴표 사용**

```javascript
// ✅ 작은따옴표
const message = 'Hello World'
const html = '<div class="container">Content</div>'

// ❌ 큰따옴표 (자동 변환됨)
const message = "Hello World" → 'Hello World'
```

### 5. `trailingComma: "all"`

**가능한 모든 곳에 쉼표 추가**

```javascript
// ✅ 객체
const config = {
  name: 'project',
  version: '1.0.0', // 마지막 쉼표 추가
}

// ✅ 배열
const items = [
  'first',
  'second',
  'third', // 마지막 쉼표 추가
]

// ✅ 함수 매개변수
function example(
  param1,
  param2,
  param3, // 마지막 쉼표 추가
) {
  return true
}
```

### 6. `endOfLine: "lf"`

**LF 줄바꿈 문자 사용**

- Unix/Linux/macOS 표준
- Windows CRLF 자동 변환
- Git 저장소 일관성 유지

```bash
# Windows에서도 LF로 변환됨
line1\n
line2\n
```

### 7. `semi: false`

**세미콜론 생략**

```javascript
// ✅ 세미콜론 없음
const name = 'John'
const age = 25
console.log(name)

// ❌ 세미콜론 있음 (자동 제거됨)
const name = 'John';  → const name = 'John'
```

### 8. `arrowParens: "always"`

**화살표 함수 매개변수 괄호 항상 사용**

```javascript
// ✅ 매개변수 1개라도 괄호 사용
const single = (x) => x * 2

// ✅ 매개변수 여러 개
const multiple = (x, y) => x + y

// ❌ 매개변수 1개 괄호 없음 (자동 추가됨)
const single = x => x * 2  → (x) => x * 2
```

## 지원 파일 형식

Prettier는 다음 파일 형식을 지원합니다:

### JavaScript/TypeScript

- `.js`, `.jsx`, `.mjs`, `.cjs`
- `.ts`, `.tsx`, `.mts`, `.cts`

### 웹 기술

- `.css`, `.scss`, `.less`
- `.html`, `.vue`

### 데이터 형식

- `.json`, `.jsonc`
- `.yaml`, `.yml`

### 마크업

- `.md`, `.mdx`

### 기타

- `.graphql`, `.gql`
- `.xml`, `.svg`

## 명령어 사용법

### 기본 명령어

```bash
# 전체 프로젝트 포맷팅
npm run format

# 포맷팅 검사만 (변경하지 않음)
npm run format:check

# 특정 파일 포맷팅
npx prettier src/App.tsx --write

# 특정 디렉토리 포맷팅
npx prettier src/ --write
```

### 고급 사용법

```bash
# 특정 확장자만 포맷팅
npx prettier "**/*.{js,ts,jsx,tsx}" --write

# 포맷팅 후 변경된 파일 확인
npx prettier . --write --list-different

# 포맷팅이 필요한 파일만 확인
npx prettier . --check
```

## IDE 연동

### VS Code 설정

`.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "prettier.configPath": "./.prettierrc",
  "prettier.requireConfig": true,
  "editor.formatOnPaste": true
}
```

### 파일별 포맷터 설정

```json
{
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### WebStorm 설정

1. `Settings` → `Languages & Frameworks` → `JavaScript` → `Prettier`
2. `Prettier package` 경로 설정
3. `Run for files` 패턴 설정: `{**/*,*}.{js,ts,jsx,tsx,css,json}`
4. `On save` 체크

## 무시 설정

### .prettierignore 파일

```
# 의존성
node_modules/
dist/
build/

# 생성된 파일
*.min.js
*.bundle.js

# 환경 설정
.env*

# 특정 파일
legacy-code.js
```

### 인라인 무시

```javascript
// prettier-ignore
const uglyCode = {
  a:1,b:2,c:3
}

/* prettier-ignore */
const matrix = [
  1, 0, 0,
  0, 1, 0,
  0, 0, 1
]

// prettier-ignore-start
function unformatted() {
  const a = 1
  const b = 2
}
// prettier-ignore-end
```

## ESLint와의 통합

### 설정된 통합 방식

프로젝트에서는 다음 패키지들을 통해 ESLint와 Prettier를 통합합니다:

1. **eslint-config-prettier**: ESLint 포맷팅 규칙 비활성화
2. **eslint-plugin-prettier**: Prettier를 ESLint 규칙으로 실행

### package.json 설정

```json
{
  "devDependencies": {
    "eslint-config-prettier": "^10.1.8",
    "eslint-plugin-prettier": "^5.5.4"
  }
}
```

### 충돌 해결 우선순위

1. **Prettier 규칙**: 코드 포맷팅 (스타일)
2. **ESLint 규칙**: 코드 품질 (로직)

## Git Hooks 연동

### Pre-commit Hook

커밋 전에 자동으로 Prettier 적용:

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

### lint-staged 설정

```json
{
  "lint-staged": {
    "*.{js,cjs,mjs,ts,tsx,json,css,md}": ["prettier --write", "eslint --fix"]
  }
}
```

## 트러블슈팅

### 일반적인 문제

1. **VS Code에서 포맷팅이 안 됨**

   ```json
   // settings.json에 추가
   {
     "prettier.requireConfig": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode"
   }
   ```

2. **줄바꿈 문자 문제 (Windows)**

   ```bash
   # Git 설정으로 해결
   git config --global core.autocrlf false
   git config --global core.eol lf
   ```

3. **파일이 포맷팅되지 않음**
   ```bash
   # .prettierignore 확인
   # 파일 확장자가 지원되는지 확인
   npx prettier --check src/problem-file.js
   ```

### 성능 최적화

1. **캐시 사용**

   ```bash
   npx prettier . --write --cache
   ```

2. **특정 파일만 처리**
   ```bash
   # 변경된 파일만 포맷팅
   git diff --name-only | xargs npx prettier --write
   ```

## 팀 협업 가이드

### 새 팀원 온보딩

1. Prettier 확장프로그램 설치
2. `.prettierrc` 파일 확인
3. `npm run format` 명령어 테스트
4. IDE 설정에서 저장 시 포맷팅 활성화

### 코드 리뷰 체크포인트

- [ ] 일관된 들여쓰기 (2칸 스페이스)
- [ ] 작은따옴표 사용
- [ ] 세미콜론 생략
- [ ] 80자 줄 길이 준수
- [ ] 마지막 쉼표 존재

### 설정 변경 시 주의사항

1. 팀원들과 사전 협의
2. 기존 코드 일괄 포맷팅
3. 문서 업데이트
4. IDE 설정 가이드 제공

## 추가 리소스

- [Prettier 공식 문서](https://prettier.io/)
- [Prettier Playground](https://prettier.io/playground/)
- [VS Code Prettier 확장](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Prettier 옵션 가이드](https://prettier.io/docs/en/options.html)

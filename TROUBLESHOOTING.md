# 결제 요청 생성 실패 문제 해결 가이드

## 1. 환경 변수 확인

`.env.local` 파일이 프로젝트 루트에 있는지 확인하고, 다음 내용이 포함되어 있는지 확인하세요:

```env
TOSS_SECRET_KEY=test_sk_d46qoPOB89P5lXzJxglgrZmM75y0
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**중요**: 
- `.env.local` 파일은 Git에 커밋되지 않습니다 (`.gitignore`에 포함됨)
- 환경 변수를 변경한 후에는 개발 서버를 재시작해야 합니다

## 2. 개발 서버 재시작

환경 변수를 변경한 경우:

```bash
# 서버 중지 (Ctrl+C)
# 그 다음 다시 시작
npm run dev
```

## 3. 브라우저 콘솔 확인

결제 버튼을 클릭한 후 브라우저 개발자 도구(F12)의 콘솔 탭에서 오류 메시지를 확인하세요:

- `결제 요청 시작:` - 요청이 시작되었는지 확인
- `결제 요청 성공:` - 요청이 성공했는지 확인
- `결제 오류:` - 오류가 발생했는지 확인

## 4. 서버 로그 확인

터미널에서 서버 로그를 확인하세요:

- `결제 요청 생성 시작:` - API 요청이 시작되었는지 확인
- `Toss Payments API 오류:` - Toss Payments API에서 오류가 발생했는지 확인
- `결제 요청 생성 성공:` - 요청이 성공했는지 확인

## 5. 일반적인 오류 및 해결 방법

### 오류: "TOSS_SECRET_KEY가 설정되지 않았습니다"

**해결 방법**:
1. 프로젝트 루트에 `.env.local` 파일 생성
2. 위의 환경 변수 내용 추가
3. 개발 서버 재시작

### 오류: "결제 요청 생성 실패" (400 Bad Request)

**가능한 원인**:
- 필수 파라미터 누락 (amount, orderId, orderName)
- 잘못된 금액 형식

**해결 방법**:
- 서버 로그에서 상세 오류 메시지 확인
- Toss Payments API 문서 확인

### 오류: "결제 요청 생성 실패" (401 Unauthorized)

**가능한 원인**:
- 잘못된 시크릿 키
- 환경 변수가 제대로 로드되지 않음

**해결 방법**:
1. `.env.local` 파일의 `TOSS_SECRET_KEY` 확인
2. 개발 서버 재시작
3. 서버 로그에서 환경 변수가 제대로 로드되었는지 확인

### 오류: "결제 위젯 URL을 받을 수 없습니다"

**가능한 원인**:
- Toss Payments API 응답 형식이 예상과 다름
- 결제 요청은 성공했지만 위젯 URL이 응답에 없음

**해결 방법**:
- 브라우저 콘솔에서 `결제 요청 성공:` 로그 확인
- 응답 데이터 구조 확인
- Toss Payments API 문서에서 응답 형식 확인

## 6. Toss Payments API 테스트

테스트 환경에서 사용할 수 있는 정보:

- **테스트 시크릿 키**: `test_sk_d46qoPOB89P5lXzJxglgrZmM75y0`
- **테스트 클라이언트 키**: `test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq`

## 7. 추가 디버깅

더 자세한 로그를 보려면:

1. 브라우저 개발자 도구 → Network 탭
2. `/api/payments` 요청 클릭
3. Response 탭에서 서버 응답 확인

## 8. Toss Payments 문서 참고

- [Toss Payments 개발자 문서](https://docs.tosspayments.com/)
- [API 레퍼런스](https://docs.tosspayments.com/reference)

## 9. 여전히 문제가 해결되지 않는 경우

1. 서버 로그 전체 내용 확인
2. 브라우저 콘솔의 전체 오류 메시지 확인
3. Toss Payments 고객 지원팀에 문의


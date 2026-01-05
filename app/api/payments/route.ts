import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // 환경 변수 확인
    const secretKey = process.env.TOSS_SECRET_KEY
    if (!secretKey) {
      console.error('TOSS_SECRET_KEY 환경 변수가 설정되지 않았습니다.')
      return NextResponse.json(
        { error: '결제 서버 설정 오류: TOSS_SECRET_KEY가 설정되지 않았습니다.' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { amount, orderId, orderName, customerName, customerEmail } = body

    // 필수 파라미터 검증
    if (!amount || !orderId || !orderName) {
      return NextResponse.json(
        { error: '필수 파라미터가 누락되었습니다. (amount, orderId, orderName)' },
        { status: 400 }
      )
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

    // Authorization 헤더 생성
    const authHeader = `Basic ${Buffer.from(`${secretKey}:`).toString('base64')}`

    console.log('결제 요청 생성 시작:', { orderId, orderName, amount })

    // Toss Payments 결제 요청 생성 API 호출
    const response = await fetch('https://api.tosspayments.com/v1/payments', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        orderId,
        orderName,
        customerName: customerName || '고객',
        customerEmail: customerEmail || 'customer@example.com',
        successUrl: `${baseUrl}/payments/success?orderId=${orderId}`,
        failUrl: `${baseUrl}/payments/fail?orderId=${orderId}`,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Toss Payments API 오류:', {
        status: response.status,
        statusText: response.statusText,
        error: data,
      })
      return NextResponse.json(
        { 
          error: data.message || data.error?.message || '결제 요청 생성 실패',
          code: data.code || data.error?.code,
          details: data,
        },
        { status: response.status }
      )
    }

    console.log('결제 요청 생성 성공:', { orderId, checkoutUrl: data.checkout?.url || data.nextRedirectPcUrl })
    return NextResponse.json(data)
  } catch (error) {
    console.error('결제 요청 생성 오류:', error)
    return NextResponse.json(
      { 
        error: '서버 오류가 발생했습니다.',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}


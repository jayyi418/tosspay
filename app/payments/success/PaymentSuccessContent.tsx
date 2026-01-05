'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function PaymentSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [paymentInfo, setPaymentInfo] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const paymentKey = searchParams.get('paymentKey')
    const orderId = searchParams.get('orderId')
    const amount = searchParams.get('amount')

    if (paymentKey && orderId && amount) {
      // 결제 확인 API 호출
      fetch('/api/payments/confirm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paymentKey,
          orderId,
          amount: parseInt(amount),
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            console.error('결제 확인 오류:', data.error)
          } else {
            setPaymentInfo(data)
          }
          setIsLoading(false)
        })
        .catch((error) => {
          console.error('결제 확인 오류:', error)
          setIsLoading(false)
        })
    } else {
      setIsLoading(false)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {isLoading ? (
          <div className="py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">결제 정보를 확인하는 중...</p>
          </div>
        ) : paymentInfo ? (
          <>
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              결제가 완료되었습니다
            </h1>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">주문번호</span>
                  <span className="font-medium">{paymentInfo.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">주문명</span>
                  <span className="font-medium">{paymentInfo.orderName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">결제금액</span>
                  <span className="font-bold text-blue-600">
                    {paymentInfo.totalAmount?.toLocaleString()}원
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">결제수단</span>
                  <span className="font-medium">{paymentInfo.method}</span>
                </div>
                {paymentInfo.approvedAt && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">결제일시</span>
                    <span className="font-medium">
                      {new Date(paymentInfo.approvedAt).toLocaleString('ko-KR')}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-3">
              <Link
                href="/"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                홈으로 돌아가기
              </Link>
              <button
                onClick={() => router.back()}
                className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
              >
                이전 페이지로
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              결제가 완료되었습니다
            </h1>
            <p className="text-gray-600 mb-6">
              결제 정보를 불러오는 중 오류가 발생했습니다.
            </p>
            <Link
              href="/"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              홈으로 돌아가기
            </Link>
          </>
        )}
      </div>
    </div>
  )
}


'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { XCircle } from 'lucide-react'
import Link from 'next/link'

export default function PaymentFailContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const errorCode = searchParams.get('code')
  const errorMessage = searchParams.get('message')
  const orderId = searchParams.get('orderId')

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <XCircle className="w-16 h-16 text-red-500 mx-auto" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          결제에 실패했습니다
        </h1>
        <div className="bg-red-50 rounded-lg p-4 mb-6 text-left">
          <div className="space-y-2 text-sm">
            {errorCode && (
              <div className="flex justify-between">
                <span className="text-gray-600">에러 코드</span>
                <span className="font-medium text-red-600">{errorCode}</span>
              </div>
            )}
            {errorMessage && (
              <div>
                <span className="text-gray-600 block mb-1">에러 메시지</span>
                <span className="font-medium text-red-600">{errorMessage}</span>
              </div>
            )}
            {orderId && (
              <div className="flex justify-between">
                <span className="text-gray-600">주문번호</span>
                <span className="font-medium">{orderId}</span>
              </div>
            )}
          </div>
        </div>
        <p className="text-gray-600 mb-6">
          결제 처리 중 문제가 발생했습니다.
          <br />
          다시 시도하거나 다른 결제 수단을 이용해주세요.
        </p>
        <div className="space-y-3">
          <button
            onClick={() => router.back()}
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            다시 시도하기
          </button>
          <Link
            href="/"
            className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  )
}


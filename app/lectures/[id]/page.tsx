'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { lectures } from '@/constants/lectures'
import Toast from '@/components/Toast'
import { loadTossPayments } from '@tosspayments/tosspayments-sdk'

export default function LectureDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const lecture = lectures.find((l) => l.id === params.id)

  if (!lecture) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">강의를 찾을 수 없습니다</h1>
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            목록으로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  const handlePayment = async () => {
    setIsLoading(true)

    try {
      // 고유한 주문 ID 생성
      const orderId = `order-${lecture.id}-${Date.now()}`
      // 고객 키 생성 (실제로는 사용자 ID를 사용해야 함)
      const customerKey = `customer-${Date.now()}`
      
      console.log('결제 요청 시작:', { orderId, amount: lecture.price, title: lecture.title })

      // Toss Payments 클라이언트 키 (결제위젯 연동 키 사용)
      const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || 'test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm'
      
      // Toss Payments SDK 로드
      const tossPayments = await loadTossPayments(clientKey)
      
      // 결제 인스턴스 생성
      const payment = tossPayments.payment({ customerKey })
      
      // 결제 요청
      await payment.requestPayment({
        method: 'CARD',
        amount: {
          currency: 'KRW',
          value: lecture.price,
        },
        orderId,
        orderName: lecture.title,
        successUrl: `${window.location.origin}/payments/success?orderId=${orderId}`,
        failUrl: `${window.location.origin}/payments/fail?orderId=${orderId}`,
        customerEmail: 'customer@example.com', // 실제로는 사용자 정보를 가져와야 함
        customerName: '홍길동', // 실제로는 사용자 정보를 가져와야 함
        card: {
          useEscrow: false,
          flowMode: 'DEFAULT',
          useCardPoint: false,
          useAppCardOnly: false,
        },
      })
    } catch (error) {
      console.error('결제 오류:', error)
      const errorMessage = error instanceof Error 
        ? error.message 
        : '결제 처리 중 오류가 발생했습니다.'
      setToastMessage(errorMessage)
      setShowToast(true)
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header with Back Button */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              <span>뒤로가기</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image */}
              <div className="bg-white rounded-lg overflow-hidden mb-6 shadow-sm">
                <img
                  src={lecture.imageUrl}
                  alt={lecture.title}
                  className="w-full h-96 object-cover"
                />
              </div>

              {/* Title & Description */}
              <div className="bg-white rounded-lg p-8 shadow-sm mb-6">
                {lecture.tag && (
                  <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {lecture.tag}
                  </span>
                )}
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {lecture.title}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {lecture.description}
                </p>
              </div>

              {/* Curriculum */}
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">커리큘럼</h2>
                <ul className="space-y-4">
                  {lecture.curriculum?.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium mr-4 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar - Payment Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-lg sticky top-20">
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <h3 className="text-lg font-medium text-gray-500 mb-2">강의 가격</h3>
                  <p className="text-3xl font-bold text-blue-600">
                    {lecture.price.toLocaleString()}원
                  </p>
                </div>
                <button
                  onClick={handlePayment}
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200"
                >
                  {isLoading ? '처리 중...' : '결제하기'}
                </button>
                <p className="text-sm text-gray-500 text-center mt-4">
                  안전한 결제 시스템으로 보호됩니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast
        message={toastMessage || '결제 시스템 연동 예정'}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  )
}


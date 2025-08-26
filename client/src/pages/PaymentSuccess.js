import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, ArrowRight, Home, BookOpen } from 'lucide-react';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get payment details from location state or use defaults
  const paymentDetails = location.state?.paymentDetails || {
    courseTitle: 'Advanced Learning Platform',
    amount: 299.00,
    email: 'user@example.com'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Payment Successful!
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          Thank you for your purchase! Your payment has been processed successfully.
        </p>

        {/* Payment Details */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Details</h2>
          <div className="space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600">Course:</span>
              <span className="font-medium text-gray-900">{paymentDetails.courseTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-medium text-green-600">${paymentDetails.amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium text-gray-900">{paymentDetails.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium text-gray-900">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">What's Next?</h3>
          <ul className="text-left space-y-2 text-blue-800">
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
              Check your email for course access instructions
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
              Access your course materials immediately
            </li>
            <li className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
              Start learning at your own pace
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => navigate('/courses')}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Browse More Courses
          </button>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            Go to Dashboard
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <Home className="w-5 h-5 mr-2" />
            Return Home
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            A confirmation email has been sent to <strong>{paymentDetails.email}</strong>
          </p>
          <p className="mt-2">
            If you have any questions, please contact our support team
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
  
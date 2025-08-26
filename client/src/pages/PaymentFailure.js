import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { XCircle, RefreshCw, Home, CreditCard, HelpCircle } from 'lucide-react';

const PaymentFailure = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get payment details from location state or use defaults
  const paymentDetails = location.state?.paymentDetails || {
    courseTitle: 'Advanced Learning Platform',
    amount: 299.00,
    errorMessage: 'Payment processing failed'
  };

  const commonIssues = [
    'Insufficient funds in your account',
    'Card has expired or is invalid',
    'Incorrect CVV or card details',
    'Card issuer declined the transaction',
    'Network or processing error'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Failure Icon */}
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-600" />
        </div>

        {/* Failure Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Payment Failed
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          We're sorry, but we couldn't process your payment. Please try again or contact support if the problem persists.
        </p>

        {/* Error Details */}
        <div className="bg-red-50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-red-900 mb-4">Payment Details</h2>
          <div className="space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-red-700">Course:</span>
              <span className="font-medium text-red-900">{paymentDetails.courseTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-700">Amount:</span>
              <span className="font-medium text-red-900">${paymentDetails.amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-red-700">Error:</span>
              <span className="font-medium text-red-900">{paymentDetails.errorMessage}</span>
            </div>
          </div>
        </div>

        {/* Common Issues */}
        <div className="bg-orange-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-orange-900 mb-3">Common Issues</h3>
          <ul className="text-left space-y-2 text-orange-800">
            {commonIssues.map((issue, index) => (
              <li key={index} className="flex items-center">
                <XCircle className="w-4 h-4 mr-2 text-orange-600" />
                {issue}
              </li>
            ))}
          </ul>
        </div>

        {/* Troubleshooting Tips */}
        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Troubleshooting Tips</h3>
          <ul className="text-left space-y-2 text-blue-800">
            <li className="flex items-center">
              <HelpCircle className="w-4 h-4 mr-2 text-blue-600" />
              Double-check your card details
            </li>
            <li className="flex items-center">
              <HelpCircle className="w-4 h-4 mr-2 text-blue-600" />
              Ensure your card has sufficient funds
            </li>
            <li className="flex items-center">
              <HelpCircle className="w-4 h-4 mr-2 text-blue-600" />
              Try a different payment method
            </li>
            <li className="flex items-center">
              <HelpCircle className="w-4 h-4 mr-2 text-blue-600" />
              Contact your bank if the issue persists
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => navigate('/payment')}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Try Payment Again
          </button>
          
          <button
            onClick={() => navigate('/courses')}
            className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center"
          >
            <CreditCard className="w-5 h-5 mr-2" />
            Choose Different Course
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <Home className="w-5 h-5 mr-2" />
            Return Home
          </button>
        </div>

        {/* Support Information */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            Need help? Contact our support team at{' '}
            <a href="mailto:support@learningplatform.com" className="text-blue-600 hover:underline">
              support@learningplatform.com
            </a>
          </p>
          <p className="mt-2">
            Or call us at <strong>1-800-LEARN-HELP</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
  
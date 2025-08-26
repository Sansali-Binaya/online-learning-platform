import React from 'react';
import PaymentForm from '../components/PaymentForm/PaymentForm';

const PaymentTestPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Form Test Page
          </h1>
          <p className="text-gray-600">
            Use this page to test your PaymentForm component UI and functionality
          </p>
        </div>
        
        <PaymentForm />
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>This is a test environment. No real payments will be processed.</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentTestPage;

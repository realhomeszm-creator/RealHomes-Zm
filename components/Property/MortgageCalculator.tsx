import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  price: number;
}

export const MortgageCalculator: React.FC<Props> = ({ price }) => {
  const [loanAmount, setLoanAmount] = useState(price * 0.9); // Default 10% down
  const [downPayment, setDownPayment] = useState(price * 0.1);
  const [interestRate, setInterestRate] = useState(15); // High interest in ZM context
  const [loanTerm, setLoanTerm] = useState(20);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    calculateMortgage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loanAmount, interestRate, loanTerm]);

  const calculateMortgage = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    setMonthlyPayment(isFinite(monthly) ? monthly : 0);
  };

  const handleDownPaymentChange = (val: number) => {
    setDownPayment(val);
    setLoanAmount(price - val);
  };

  const data = [
    { name: 'Principal', value: loanAmount },
    { name: 'Interest', value: (monthlyPayment * loanTerm * 12) - loanAmount },
  ];

  const COLORS = ['#22c55e', '#facc15'];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mt-4">
      <h3 className="text-lg font-bold mb-4 dark:text-white">Mortgage Estimator</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Down Payment (ZMW)</label>
            <input 
              type="number" 
              value={downPayment}
              onChange={(e) => handleDownPaymentChange(Number(e.target.value))}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded p-2 text-sm dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Interest Rate (%)</label>
            <input 
              type="range" 
              min="1" 
              max="30" 
              step="0.5"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
            <div className="text-right text-sm font-medium dark:text-white">{interestRate}%</div>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Loan Term (Years)</label>
             <input 
              type="range" 
              min="5" 
              max="30" 
              step="1"
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
            <div className="text-right text-sm font-medium dark:text-white">{loanTerm} Years</div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => `ZMW ${val.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-2">
            <p className="text-gray-500 text-xs">Estimated Monthly Payment</p>
            <p className="text-2xl font-bold text-brand-600">ZMW {Math.round(monthlyPayment).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

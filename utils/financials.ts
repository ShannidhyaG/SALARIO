
/**
 * Salario Corporate Leave Policy:
 * 1. First 4 leaves are paid (Free).
 * 2. Deductions start from the 5th leave.
 * 3. Slab-based deductions:
 *    - Salary 10k-40k: 100 per day
 *    - Salary 41k-90k: 250 per day
 *    - Salary > 90k: 500 per day
 */
export const calculateLeaveDeduction = (salary: number, leaves: number): number => {
  if (leaves <= 4) return 0;
  const chargeableDays = leaves - 4;
  
  let ratePerDay = 0;
  if (salary <= 40000) ratePerDay = 100;
  else if (salary <= 90000) ratePerDay = 250;
  else ratePerDay = 500;

  return chargeableDays * ratePerDay;
};

export const calculateTax = (salary: number, leaveDeduction: number): number => {
  const taxableIncome = Math.max(0, salary - leaveDeduction);
  return Math.round(taxableIncome * 0.10); // Standard 10% tax
};

export const calculateNetPay = (salary: number, leaves: number): number => {
  const leaveDeduction = calculateLeaveDeduction(salary, leaves);
  const tax = calculateTax(salary, leaveDeduction);
  return Math.max(0, salary - leaveDeduction - tax);
};

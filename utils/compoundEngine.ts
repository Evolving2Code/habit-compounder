export interface CompoundInput {
  initialInvestment: number;
  monthlyContribution: number;
  growthRate: number;
  years: number;
  compoundingFrequency: 'monthly' | 'annually';
}

export interface DataPoint {
  year: number;
  totalValue: number;
  totalContributions: number;
  interestEarned: number;
}

export function calculateCompounding({
  initialInvestment,
  monthlyContribution,
  growthRate,
  years,
  compoundingFrequency,
}: CompoundInput): DataPoint[] {
  const data: DataPoint[] = [];
  const ratePerPeriod = growthRate / 100 / (compoundingFrequency === 'monthly' ? 12 : 1);
  const totalPeriods = years * (compoundingFrequency === 'monthly' ? 12 : 1);
  
  let currentBalance = initialInvestment;
  let totalContributions = initialInvestment;

  data.push({
    year: 0,
    totalValue: Math.round(currentBalance),
    totalContributions: Math.round(totalContributions),
    interestEarned: 0,
  });

  for (let i = 1; i <= totalPeriods; i++) {
    if (compoundingFrequency === 'monthly') {
      currentBalance += monthlyContribution;
      totalContributions += monthlyContribution;
      currentBalance *= (1 + ratePerPeriod);
    } else {
      totalContributions += monthlyContribution * 12;
      currentBalance += (monthlyContribution * 12);
      if (i % 1 === 0) {
        currentBalance *= (1 + ratePerPeriod);
      }
    }

    const isYearEnd = compoundingFrequency === 'monthly' ? i % 12 === 0 : true;
    if (isYearEnd) {
      const currentYear = compoundingFrequency === 'monthly' ? i / 12 : i;
      const interestEarned = currentBalance - totalContributions;

      data.push({
        year: currentYear,
        totalValue: Math.round(currentBalance),
        totalContributions: Math.round(totalContributions),
        interestEarned: Math.round(interestEarned),
      });
    }
  }

  return data;
}

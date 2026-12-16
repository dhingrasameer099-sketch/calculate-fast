/**
 * Calculate Fast - Mathematical Calculation Engine
 * High-precision algorithms, rounding safety, and financial formula implementations.
 */

const MathEngine = {
  // Number and Currency formatters
  formatCurrency(amount, symbol = '$') {
    if (isNaN(amount) || !isFinite(amount)) return `${symbol}0.00`;
    return symbol + Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  },

  formatInr(amount) {
    if (isNaN(amount) || !isFinite(amount)) return '₹0';
    return '₹' + Math.round(Number(amount)).toLocaleString('en-IN');
  },

  formatNumber(val, maxDecimals = 2) {
    if (isNaN(val) || !isFinite(val)) return '0';
    return Number(val).toLocaleString('en-US', {
      maximumFractionDigits: maxDecimals
    });
  },

  formatPercent(val, maxDecimals = 2) {
    if (isNaN(val) || !isFinite(val)) return '0%';
    return Number(val).toFixed(maxDecimals) + '%';
  },

  // 1. Home Loan & Mortgage Calculator (RBI Reducing Balance & Income Tax Sections 24b/80C)
  calculateMortgage({
    homePrice = 5000000,
    downPaymentPercent = 20,
    interestRate = 8.5,
    loanTermYears = 20,
    propertyTaxYear = 0,
    homeInsuranceYear = 0,
    pmiYear = 0
  }) {
    const downPayment = (homePrice * downPaymentPercent) / 100;
    const principal = Math.max(0, homePrice - downPayment);
    const monthlyRate = interestRate > 0 ? (interestRate / 100) / 12 : 0;
    const totalMonths = loanTermYears * 12;

    // Standard RBI-mandated Monthly Reducing Balance EMI
    let monthlyPI = 0;
    if (monthlyRate > 0 && totalMonths > 0) {
      monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else if (totalMonths > 0) {
      monthlyPI = principal / totalMonths;
    }

    const totalPayments = monthlyPI * totalMonths;
    const totalInterest = Math.max(0, totalPayments - principal);

    // Amortization schedule sample (Years 1 to 5, 10, 15, 20, 25, 30)
    let balance = principal;
    const schedule = [];
    let firstYearInterest = 0;
    let firstYearPrincipal = 0;

    for (let yr = 1; yr <= loanTermYears; yr++) {
      let yrInterest = 0;
      let yrPrincipal = 0;
      for (let m = 1; m <= 12; m++) {
        const intPayment = balance * monthlyRate;
        const princPayment = monthlyPI - intPayment;
        yrInterest += intPayment;
        yrPrincipal += princPayment;
        balance = Math.max(0, balance - princPayment);
      }
      if (yr === 1) {
        firstYearInterest = yrInterest;
        firstYearPrincipal = yrPrincipal;
      }
      if (yr <= 5 || yr === 10 || yr === 15 || yr === 20 || yr === 25 || yr === loanTermYears) {
        schedule.push({
          year: yr,
          principalPaid: Math.round(yrPrincipal),
          interestPaid: Math.round(yrInterest),
          remainingBalance: Math.round(balance)
        });
      }
    }

    // Indian Income Tax Deductions:
    // Section 24(b): Max ₹2,00,000/yr deduction on home loan interest (self-occupied)
    // Section 80C: Max ₹1,50,000/yr deduction on home loan principal repayment
    const sec24bEligible = Math.min(200000, Math.round(firstYearInterest));
    const sec80cEligible = Math.min(150000, Math.round(firstYearPrincipal));
    const totalAnnualTaxDeduction = sec24bEligible + sec80cEligible;
    const annualTaxSaved = Math.round(totalAnnualTaxDeduction * 0.312); // 30% slab + 4% cess

    const monthlyTax = (Number(propertyTaxYear) || 0) / 12;
    const monthlyInsurance = (Number(homeInsuranceYear) || 0) / 12;
    const monthlyPmi = (downPaymentPercent < 20 && Number(pmiYear) > 0) ? (Number(pmiYear) / 12) : 0;
    const totalMonthlyPayment = Math.round(monthlyPI + monthlyTax + monthlyInsurance + monthlyPmi);

    const piPercent = totalPayments > 0 ? (principal / totalPayments) * 100 : 0;
    const interestPercent = totalPayments > 0 ? (totalInterest / totalPayments) * 100 : 0;
    const taxPercent = totalMonthlyPayment > 0 ? (monthlyTax / totalMonthlyPayment) * 100 : 0;
    const insPercent = totalMonthlyPayment > 0 ? (monthlyInsurance / totalMonthlyPayment) * 100 : 0;
    const pmiPercent = totalMonthlyPayment > 0 ? (monthlyPmi / totalMonthlyPayment) * 100 : 0;

    return {
      totalMonthlyPayment,
      monthlyEMI: Math.round(monthlyPI),
      monthlyPI: Math.round(monthlyPI),
      monthlyTax: Math.round(monthlyTax),
      monthlyInsurance: Math.round(monthlyInsurance),
      monthlyPmi: Math.round(monthlyPmi),
      downPayment: Math.round(downPayment),
      principal: Math.round(principal),
      totalInterest: Math.round(totalInterest),
      totalPayments: Math.round(totalPayments),
      totalCost: Math.round(principal + totalInterest + (monthlyTax + monthlyInsurance + monthlyPmi) * totalMonths),
      taxBenefits: {
        sec24bInterestDeduction: sec24bEligible,
        sec80cPrincipalDeduction: sec80cEligible,
        totalDeduction: totalAnnualTaxDeduction,
        estimatedTaxSaved: annualTaxSaved
      },
      breakdown: {
        piPercent,
        interestPercent,
        taxPercent,
        insPercent,
        pmiPercent
      },
      schedule
    };
  },

  // 2. Indian Mutual Fund SIP & Wealth Planner (SEBI & AMFI Compliant Engine)
  calculateSip({
    monthlyInvestment = 5000,
    expectedReturnRate = 12,
    timePeriodYears = 15,
    timePeriodMonths = 0,
    stepUpPercent = 0,
    timing = 'beginning',
    inflationRate = 6.0
  }) {
    const P_base = Math.max(0, Number(monthlyInvestment) || 0);
    const r_annual = Math.max(0, Number(expectedReturnRate) || 0);
    const i = (r_annual / 100) / 12; // Monthly rate of return (r / 12 / 100)

    const years = Math.max(0, Math.floor(Number(timePeriodYears) || 0));
    const extraMonths = Math.max(0, Math.min(11, Math.floor(Number(timePeriodMonths) || 0)));
    const totalMonths = Math.max(1, (years * 12) + extraMonths);
    const totalDurationYears = totalMonths / 12;

    const stepUp = Math.max(0, Number(stepUpPercent) || 0) / 100;
    const isBeginning = timing !== 'end'; // default beginning-of-month (Annuity Due)

    let totalInvested = 0;
    let maturityValue = 0;

    const yearlyBreakdown = [];
    let currentYearInvested = 0;

    for (let k = 1; k <= totalMonths; k++) {
      const yearIndex = Math.floor((k - 1) / 12) + 1;
      const monthlyP = P_base * Math.pow(1 + stepUp, yearIndex - 1);

      // Compounding duration in months for installment k:
      // Beginning-of-month (Annuity Due): compounds for (totalMonths - k + 1) months
      // End-of-month (Ordinary Annuity): compounds for (totalMonths - k) months
      const compoundingMonths = isBeginning ? (totalMonths - k + 1) : (totalMonths - k);

      const fv_k = i > 0
        ? monthlyP * Math.pow(1 + i, compoundingMonths)
        : monthlyP;

      totalInvested += monthlyP;
      maturityValue += fv_k;
      currentYearInvested += monthlyP;

      // End of each full year or final month
      if (k % 12 === 0 || k === totalMonths) {
        const currentYearNum = Math.ceil(k / 12);
        // Portfolio balance up to month k
        let balanceAtMonthK = 0;
        let investedUpToK = 0;
        for (let j = 1; j <= k; j++) {
          const yJ = Math.floor((j - 1) / 12) + 1;
          const pJ = P_base * Math.pow(1 + stepUp, yJ - 1);
          const compJ = isBeginning ? (k - j + 1) : (k - j);
          balanceAtMonthK += (i > 0 ? pJ * Math.pow(1 + i, compJ) : pJ);
          investedUpToK += pJ;
        }

        yearlyBreakdown.push({
          year: currentYearNum,
          month: k,
          monthlyInstallment: Math.round(monthlyP),
          yearlyInvested: Math.round(currentYearInvested),
          cumulativeInvested: Math.round(investedUpToK),
          cumulativeWealth: Math.round(balanceAtMonthK),
          cumulativeReturns: Math.round(Math.max(0, balanceAtMonthK - investedUpToK))
        });
        currentYearInvested = 0;
      }
    }

    const estimatedReturns = Math.max(0, maturityValue - totalInvested);
    const investedPercent = maturityValue > 0 ? (totalInvested / maturityValue) * 100 : 100;
    const returnsPercent = maturityValue > 0 ? (estimatedReturns / maturityValue) * 100 : 0;
    const wealthMultiple = totalInvested > 0 ? (maturityValue / totalInvested) : 1;

    // Inflation Adjusted Future Value (Real Purchasing Power)
    const infRate = Math.max(0, Number(inflationRate) || 0) / 100;
    const inflationAdjustedValue = infRate > 0 && totalDurationYears > 0
      ? maturityValue / Math.pow(1 + infRate, totalDurationYears)
      : maturityValue;
    const purchasingPowerLoss = Math.max(0, maturityValue - inflationAdjustedValue);

    // Multi-Scenario Comparison (Conservative 8%, Moderate 12%, Aggressive 15%)
    const calculateScenario = (scenRate) => {
      const scenI = (scenRate / 100) / 12;
      let scenMat = 0;
      for (let k = 1; k <= totalMonths; k++) {
        const yIndex = Math.floor((k - 1) / 12) + 1;
        const mP = P_base * Math.pow(1 + stepUp, yIndex - 1);
        const compM = isBeginning ? (totalMonths - k + 1) : (totalMonths - k);
        scenMat += (scenI > 0 ? mP * Math.pow(1 + scenI, compM) : mP);
      }
      return {
        rate: scenRate,
        maturityValue: Math.round(scenMat),
        estimatedReturns: Math.round(Math.max(0, scenMat - totalInvested)),
        multiple: totalInvested > 0 ? (scenMat / totalInvested).toFixed(1) : '1.0'
      };
    };

    const scenarios = {
      conservative: calculateScenario(8),
      moderate: calculateScenario(12),
      aggressive: calculateScenario(15),
      current: {
        rate: r_annual,
        maturityValue: Math.round(maturityValue),
        estimatedReturns: Math.round(estimatedReturns),
        multiple: wealthMultiple.toFixed(1)
      }
    };

    // Estimated Capital Gains Tax Impact (Section 112A for Equity MFs, Finance Act 2024)
    // Long-Term Capital Gains (>12 mo): 12.5% on gains exceeding ₹1.25 Lakhs
    const estimatedTaxableGain = Math.max(0, estimatedReturns - 125000);
    const estimatedLtcgTax = Math.round(estimatedTaxableGain * 0.125 * 1.04);
    const estimatedPostTaxMaturity = Math.round(maturityValue - estimatedLtcgTax);

    return {
      monthlyInvestment: P_base,
      expectedReturnRate: r_annual,
      timePeriodYears: years,
      timePeriodMonths: extraMonths,
      totalMonths,
      totalDurationYears,
      stepUpPercent: stepUp * 100,
      timing: isBeginning ? 'beginning' : 'end',
      timingLabel: isBeginning ? 'Beginning of Month (Annuity Due)' : 'End of Month (Ordinary Annuity)',
      totalInvested: Math.round(totalInvested),
      maturityValue: Math.round(maturityValue),
      estimatedReturns: Math.round(estimatedReturns),
      investedPercent: Number(investedPercent.toFixed(1)),
      returnsPercent: Number(returnsPercent.toFixed(1)),
      wealthMultiple: Number(wealthMultiple.toFixed(2)),
      monthlyEquivalentAvg: Math.round(maturityValue / totalMonths),
      inflationRate: infRate * 100,
      inflationAdjustedValue: Math.round(inflationAdjustedValue),
      purchasingPowerLoss: Math.round(purchasingPowerLoss),
      scenarios,
      yearlyData: yearlyBreakdown, // backwards compatible alias
      yearlyBreakdown,
      taxEstimate: {
        exemptLimit: 125000,
        taxableGains: Math.round(estimatedTaxableGain),
        estimatedTax: estimatedLtcgTax,
        postTaxMaturity: estimatedPostTaxMaturity
      }
    };
  },

  // 3. Loan EMI Calculator (RBI Reducing Balance Mandate)
  calculateLoanEmi({
    loanAmount = 500000,
    interestRate = 10.5,
    tenureYears = 5
  }) {
    const principal = Math.max(0, Number(loanAmount) || 0);
    const totalMonths = Math.max(1, (Number(tenureYears) || 1) * 12);
    const monthlyRate = (Math.max(0, Number(interestRate) || 0) / 100) / 12;

    let emi = 0;
    if (monthlyRate > 0 && totalMonths > 0) {
      emi = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else if (totalMonths > 0) {
      emi = principal / totalMonths;
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = Math.max(0, totalPayment - principal);
    const principalPercent = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;
    const interestPercent = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

    // Amortization schedule by year
    let balance = principal;
    const schedule = [];
    const numYears = Math.ceil(totalMonths / 12);
    for (let yr = 1; yr <= numYears; yr++) {
      let yrInterest = 0;
      let yrPrincipal = 0;
      for (let m = 1; m <= 12; m++) {
        const intPayment = balance * monthlyRate;
        const princPayment = emi - intPayment;
        yrInterest += intPayment;
        yrPrincipal += princPayment;
        balance = Math.max(0, balance - princPayment);
      }
      schedule.push({
        year: yr,
        principalPaid: Math.round(yrPrincipal),
        interestPaid: Math.round(yrInterest),
        remainingBalance: Math.round(balance)
      });
    }

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalPercent,
      interestPercent,
      schedule
    };
  },

  // 4. Compound Interest & Fixed Deposit Calculator (RBI Master Direction on Rupee Deposits)
  calculateCompoundInterest({
    principal = 100000,
    monthlyDeposit = 0,
    interestRate = 7.1,
    compoundingFrequency = 4, // 1=annual (PPF/NSC), 4=quarterly (Indian Bank FD default), 12=monthly, 365=daily
    years = 5
  }) {
    const P = Math.max(0, Number(principal) || 0);
    const PMT = Math.max(0, Number(monthlyDeposit) || 0);
    const r = Math.max(0, Number(interestRate) || 0) / 100;
    const n = Math.max(1, Number(compoundingFrequency) || 4);
    const t = Math.max(1, Number(years) || 1);

    // Initial deposit compounded with frequency n: P * (1 + r/n)^(n*t)
    const principalMaturity = P * Math.pow(1 + (r / n), n * t);

    // Periodic deposits compounded
    let depositMaturity = 0;
    const totalDepositsCount = t * 12;
    for (let m = 1; m <= totalDepositsCount; m++) {
      const remainingYears = (totalDepositsCount - m + 1) / 12;
      depositMaturity += PMT * Math.pow(1 + (r / n), n * remainingYears);
    }

    const totalMaturity = P > 0 || PMT > 0 ? (principalMaturity + depositMaturity) : 0;
    const totalDeposits = P + (PMT * totalDepositsCount);
    const totalInterest = Math.max(0, totalMaturity - totalDeposits);

    const depositPercent = totalMaturity > 0 ? (totalDeposits / totalMaturity) * 100 : 100;
    const interestPercent = totalMaturity > 0 ? (totalInterest / totalMaturity) * 100 : 0;

    // Milestone schedule
    const schedule = [];
    for (let yr = 1; yr <= t; yr++) {
      const pMat = P * Math.pow(1 + (r / n), n * yr);
      let dMat = 0;
      const mCount = yr * 12;
      for (let m = 1; m <= mCount; m++) {
        const remY = (mCount - m + 1) / 12;
        dMat += PMT * Math.pow(1 + (r / n), n * remY);
      }
      const yrBalance = pMat + dMat;
      const yrDeposited = P + (PMT * mCount);
      schedule.push({
        year: yr,
        deposited: Math.round(yrDeposited),
        interest: Math.round(Math.max(0, yrBalance - yrDeposited)),
        balance: Math.round(yrBalance)
      });
    }

    // Indian TDS rules under Section 194A:
    // TDS threshold ₹40,000/yr for individuals (₹50,000 for senior citizens)
    const annualInterestAvg = t > 0 ? (totalInterest / t) : 0;
    const tdsApplicable = annualInterestAvg > 40000;

    return {
      finalBalance: Math.round(totalMaturity),
      totalDeposits: Math.round(totalDeposits),
      totalInterest: Math.round(totalInterest),
      depositPercent: Number(depositPercent.toFixed(1)),
      interestPercent: Number(interestPercent.toFixed(1)),
      compoundingFrequency: n,
      compoundingLabel: n === 4 ? 'Quarterly (Indian Bank FD - RBI Mandate)' : (n === 1 ? 'Annually (PPF / Post Office)' : (n === 12 ? 'Monthly' : (n === 2 ? 'Half-Yearly' : 'Daily'))),
      annualInterestAvg: Math.round(annualInterestAvg),
      tdsApplicable,
      schedule
    };
  },

  // 5. Car Lease & Auto Loan Calculator (Indian Auto Loan vs Corporate Lease)
  calculateCarLease({
    vehiclePrice = 1500000,
    downPayment = 200000,
    tradeIn = 0,
    leaseTermMonths = 36,
    moneyFactor = 0.0035, // ~8.4% APR
    residualPercent = 50,
    loanInterestRate = 9.0
  }) {
    const price = Math.max(0, Number(vehiclePrice) || 0);
    const down = Math.max(0, Number(downPayment) || 0);
    const trade = Math.max(0, Number(tradeIn) || 0);
    const months = Math.max(1, Number(leaseTermMonths) || 36);
    const mf = Math.max(0, Number(moneyFactor) || 0);
    const resPct = Math.max(10, Math.min(90, Number(residualPercent) || 50));

    const netCapCost = Math.max(0, price - down - trade);
    const residualValue = (price * resPct) / 100;
    const depreciationFee = months > 0 ? (netCapCost - residualValue) / months : 0;
    const financeFee = (netCapCost + residualValue) * mf;
    const monthlyLease = Math.max(0, depreciationFee + financeFee);
    const totalLeaseCost = down + trade + (monthlyLease * months);

    // Comparative Indian Auto Loan (Reducing Balance)
    const loanRateAnnual = Number(loanInterestRate) || (mf * 2400);
    const loanMonthlyRate = (loanRateAnnual / 100) / 12;
    let loanEmi = 0;
    if (loanMonthlyRate > 0 && months > 0) {
      loanEmi = netCapCost * (loanMonthlyRate * Math.pow(1 + loanMonthlyRate, months)) / (Math.pow(1 + loanMonthlyRate, months) - 1);
    } else if (months > 0) {
      loanEmi = netCapCost / months;
    }
    const totalLoanCost = down + trade + (loanEmi * months);

    // Corporate Lease Tax Saving estimate (Under Section 17(2), tax shield at 30% slab)
    const annualTaxSavings = Math.round((monthlyLease * 12) * 0.312);

    return {
      monthlyPayment: Math.round(monthlyLease),
      depreciationFee: Math.round(depreciationFee),
      financeFee: Math.round(financeFee),
      residualValue: Math.round(residualValue),
      totalLeaseCost: Math.round(totalLeaseCost),
      equivalentApr: Number((mf * 2400).toFixed(2)),
      loanEmi: Math.round(loanEmi),
      totalLoanCost: Math.round(totalLoanCost),
      corporateTaxSavingYearly: annualTaxSavings
    };
  },

  // 6. BMI Calculator
  calculateBmi({
    unitSystem = 'metric',
    weightKg = 70,
    heightCm = 175,
    weightLbs = 154,
    heightFt = 5,
    heightIn = 9
  }) {
    let bmi = 0;
    let weight = 0;
    let heightM = 0;

    if (unitSystem === 'metric') {
      weight = Number(weightKg);
      heightM = Number(heightCm) / 100;
      if (heightM > 0) bmi = weight / (heightM * heightM);
    } else {
      const totalInches = (Number(heightFt) * 12) + Number(heightIn);
      weight = Number(weightLbs);
      if (totalInches > 0) {
        bmi = (703 * weight) / (totalInches * totalInches);
        heightM = (totalInches * 2.54) / 100;
      }
    }

    let category = 'Normal weight';
    let colorClass = 'emerald';
    let advice = 'You maintain a healthy weight for your height. Keep up a balanced diet and regular physical activity.';

    if (bmi < 18.5) {
      category = 'Underweight';
      colorClass = 'amber';
      advice = 'Your BMI suggests you may be underweight. Consider consulting a nutritionist to ensure you are meeting caloric needs.';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal weight';
      colorClass = 'emerald';
      advice = 'Great news! Your BMI falls within the optimal healthy weight range according to WHO guidelines.';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      colorClass = 'amber';
      advice = 'Your BMI is in the overweight category. Moderate regular exercise and balanced nutrient-dense meals can help.';
    } else {
      category = 'Obese';
      colorClass = 'rose';
      advice = 'Your BMI falls into the obesity classification. Consult a healthcare provider for personalized medical and fitness guidance.';
    }

    // Healthy weight range for height
    const minHealthyKg = 18.5 * (heightM * heightM);
    const maxHealthyKg = 24.9 * (heightM * heightM);

    return {
      bmi: Number(bmi.toFixed(1)),
      category,
      colorClass,
      advice,
      minHealthyWeight: unitSystem === 'metric' ? `${minHealthyKg.toFixed(1)} kg` : `${(minHealthyKg * 2.20462).toFixed(1)} lbs`,
      maxHealthyWeight: unitSystem === 'metric' ? `${maxHealthyKg.toFixed(1)} kg` : `${(maxHealthyKg * 2.20462).toFixed(1)} lbs`
    };
  },

  // 7. Calorie & TDEE Calculator
  calculateCalorieTdee({
    gender = 'male',
    age = 30,
    weightKg = 75,
    heightCm = 178,
    activityFactor = 1.375, // light exercise
    goal = 'maintain' // 'cut', 'maintain', 'bulk'
  }) {
    // Mifflin-St Jeor formula
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    bmr += (gender === 'male' ? 5 : -161);

    const tdee = Math.round(bmr * activityFactor);

    let targetCalories = tdee;
    if (goal === 'cut') targetCalories = Math.max(1200, Math.round(tdee - 500));
    else if (goal === 'bulk') targetCalories = Math.round(tdee + 350);

    // Standard macronutrient distribution (30% Protein, 40% Carbs, 30% Fat)
    const proteinGrams = Math.round((targetCalories * 0.30) / 4);
    const carbGrams = Math.round((targetCalories * 0.40) / 4);
    const fatGrams = Math.round((targetCalories * 0.30) / 9);

    return {
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      macros: {
        protein: proteinGrams,
        carbs: carbGrams,
        fat: fatGrams
      }
    };
  },

  // 8. Percentage Calculator
  calculatePercentage({ mode = 'what-is', val1 = 15, val2 = 200 }) {
    const a = Number(val1);
    const b = Number(val2);

    if (mode === 'what-is') {
      // What is X% of Y?
      const result = (a / 100) * b;
      return {
        primary: this.formatNumber(result),
        label: `${a}% of ${b}`,
        secondary1: `Difference: ${this.formatNumber(b - result)}`,
        secondary2: `Ratio: ${(result / (b || 1)).toFixed(3)}`
      };
    } else if (mode === 'is-what-percent') {
      // X is what percent of Y?
      if (b === 0) return { primary: '0%', label: 'Divide by zero' };
      const percent = (a / b) * 100;
      return {
        primary: this.formatPercent(percent),
        label: `${a} out of ${b}`,
        secondary1: `Decimal: ${(a / b).toFixed(4)}`,
        secondary2: `Fraction: ${a}/${b}`
      };
    } else {
      // Percentage increase / decrease from X to Y
      if (a === 0) return { primary: '0%', label: 'Base is zero' };
      const diff = b - a;
      const percentChange = (diff / Math.abs(a)) * 100;
      const isIncrease = diff >= 0;
      return {
        primary: (isIncrease ? '+' : '') + this.formatPercent(percentChange),
        label: isIncrease ? 'Percentage Increase' : 'Percentage Decrease',
        secondary1: `Absolute Change: ${this.formatNumber(diff)}`,
        secondary2: `Multiplier: ${(b / a).toFixed(2)}x`
      };
    }
  },

  // 9. Fraction Calculator
  calculateFractions({
    whole1 = 0,
    num1 = 1,
    den1 = 2,
    whole2 = 0,
    num2 = 3,
    den2 = 4,
    op = '+'
  }) {
    if (den1 === 0 || den2 === 0) {
      return { error: 'Denominator cannot be zero' };
    }

    // Convert mixed to improper
    const sign1 = whole1 < 0 ? -1 : 1;
    const improperNum1 = sign1 * (Math.abs(whole1) * den1 + num1);
    const sign2 = whole2 < 0 ? -1 : 1;
    const improperNum2 = sign2 * (Math.abs(whole2) * den2 + num2);

    let resNum = 0;
    let resDen = den1 * den2;

    if (op === '+') {
      resNum = (improperNum1 * den2) + (improperNum2 * den1);
    } else if (op === '-') {
      resNum = (improperNum1 * den2) - (improperNum2 * den1);
    } else if (op === '*') {
      resNum = improperNum1 * improperNum2;
      resDen = den1 * den2;
    } else if (op === '/') {
      if (improperNum2 === 0) return { error: 'Cannot divide by zero' };
      resNum = improperNum1 * den2;
      resDen = den1 * improperNum2;
    }

    // Simplify fraction
    const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const divisor = gcd(resNum, resDen);
    let simpNum = resNum / divisor;
    let simpDen = resDen / divisor;

    if (simpDen < 0) {
      simpNum = -simpNum;
      simpDen = -simpDen;
    }

    const decimalValue = simpNum / simpDen;

    // Convert to mixed number
    const whole = Math.trunc(simpNum / simpDen);
    const remNum = Math.abs(simpNum % simpDen);

    return {
      improperFraction: `${simpNum}/${simpDen}`,
      mixedNumber: whole !== 0 && remNum !== 0 ? `${whole} ${remNum}/${simpDen}` : (remNum === 0 ? `${whole}` : `${simpNum}/${simpDen}`),
      decimalValue: decimalValue.toFixed(4),
      operation: op
    };
  },

  // 10. Tip & Bill Split Calculator
  calculateTip({
    billAmount = 85.00,
    tipPercent = 18,
    peopleCount = 3,
    roundUp = false
  }) {
    const bill = Math.max(0, Number(billAmount));
    const tipRate = Math.max(0, Number(tipPercent)) / 100;
    const people = Math.max(1, parseInt(peopleCount) || 1);

    let tipAmount = bill * tipRate;
    let totalBill = bill + tipAmount;

    if (roundUp) {
      totalBill = Math.ceil(totalBill);
      tipAmount = totalBill - bill;
    }

    const perPerson = totalBill / people;
    const tipPerPerson = tipAmount / people;

    return {
      tipAmount,
      totalBill,
      perPerson,
      tipPerPerson,
      effectiveTipPercent: bill > 0 ? (tipAmount / bill) * 100 : 0
    };
  },

  // 11. Age & Milestone Calculator
  calculateAge({ birthDateStr = '1995-06-15', referenceDateStr = null }) {
    const birthDate = new Date(birthDateStr);
    const refDate = referenceDateStr ? new Date(referenceDateStr) : new Date();

    if (isNaN(birthDate.getTime())) {
      return { error: 'Invalid birth date' };
    }

    let years = refDate.getFullYear() - birthDate.getFullYear();
    let months = refDate.getMonth() - birthDate.getMonth();
    let days = refDate.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(refDate.getFullYear(), refDate.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const diffMs = refDate - birthDate;
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

    // Weekday born
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const bornDay = weekdays[birthDate.getDay()];

    // Next birthday countdown
    let nextBday = new Date(refDate.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBday < refDate) {
      nextBday = new Date(refDate.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate());
    }
    const daysToNextBday = Math.ceil((nextBday - refDate) / (1000 * 60 * 60 * 24));

    return {
      years,
      months,
      days,
      totalDays,
      totalHours,
      bornDay,
      daysToNextBday
    };
  },

  // 12. Discount & Sales Tax Calculator
  calculateDiscount({
    originalPrice = 120,
    discountPercent = 25,
    couponDollars = 10,
    taxPercent = 8.5
  }) {
    const original = Math.max(0, Number(originalPrice));
    const discountAmt = (original * Math.max(0, Number(discountPercent))) / 100;
    const priceAfterDiscount = Math.max(0, original - discountAmt - Math.max(0, Number(couponDollars)));
    const taxAmt = (priceAfterDiscount * Math.max(0, Number(taxPercent))) / 100;
    const finalPrice = priceAfterDiscount + taxAmt;
    const totalSavings = original - priceAfterDiscount;

    return {
      finalPrice,
      totalSavings,
      discountAmt,
      taxAmt,
      effectiveSavingsPercent: original > 0 ? (totalSavings / original) * 100 : 0
    };
  },

  // 13. Salary & Wage Converter
  calculateSalary({
    amount = 35,
    frequency = 'hourly', // 'hourly', 'weekly', 'monthly', 'annual'
    hoursPerWeek = 40,
    weeksPerYear = 52
  }) {
    const val = Math.max(0, Number(amount));
    const hours = Math.max(1, Number(hoursPerWeek));
    const weeks = Math.max(1, Number(weeksPerYear));
    const annualHours = hours * weeks;

    let annual = 0;
    if (frequency === 'hourly') annual = val * annualHours;
    else if (frequency === 'weekly') annual = val * weeks;
    else if (frequency === 'monthly') annual = val * 12;
    else annual = val;

    const hourly = annual / annualHours;
    const weekly = annual / weeks;
    const biweekly = weekly * 2;
    const monthly = annual / 12;

    return {
      hourly,
      weekly,
      biweekly,
      monthly,
      annual
    };
  },

  // 14. Data Storage & Download Calculator
  calculateDataStorage({
    size = 25,
    fromUnit = 'GB',
    isBinary = true,
    internetSpeedMbps = 100
  }) {
    const base = isBinary ? 1024 : 1000;
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const power = units.indexOf(fromUnit);

    const totalBytes = Number(size) * Math.pow(base, power);

    const conversions = {};
    units.forEach((u, idx) => {
      conversions[u] = totalBytes / Math.pow(base, idx);
    });

    // Download time in seconds = (Bytes * 8) / (Speed in bps)
    const speedBps = internetSpeedMbps * 1000000;
    const downloadSeconds = speedBps > 0 ? (totalBytes * 8) / speedBps : 0;

    const formatDuration = (sec) => {
      if (sec < 60) return `${Math.ceil(sec)} seconds`;
      if (sec < 3600) return `${Math.floor(sec / 60)}m ${Math.ceil(sec % 60)}s`;
      const hrs = Math.floor(sec / 3600);
      const mins = Math.floor((sec % 3600) / 60);
      return `${hrs}h ${mins}m`;
    };

    return {
      conversions,
      downloadTimeFormatted: formatDuration(downloadSeconds),
      totalBytes
    };
  },

  // 15. Unit & Metric Conversion Engine
  convertUnit({
    category = 'length',
    value = 10,
    fromUnit = 'm',
    toUnit = 'ft'
  }) {
    const val = Number(value);

    // Temperature is non-linear
    if (category === 'temperature') {
      let celsius = val;
      if (fromUnit === 'F') celsius = (val - 32) * (5 / 9);
      else if (fromUnit === 'K') celsius = val - 273.15;

      let result = celsius;
      if (toUnit === 'F') result = (celsius * (9 / 5)) + 32;
      else if (toUnit === 'K') result = celsius + 273.15;

      const equivalents = {
        C: Number(celsius.toFixed(2)),
        F: Number(((celsius * (9 / 5)) + 32).toFixed(2)),
        K: Number((celsius + 273.15).toFixed(2))
      };

      return {
        result: Number(result.toFixed(4)),
        fromUnit,
        toUnit,
        formula: `${val} °${fromUnit} = ${Number(result.toFixed(2))} °${toUnit}`,
        equivalents
      };
    }

    // Linear conversions using base units
    const rates = {
      length: { // base: meter
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        mi: 1609.344,
        yd: 0.9144,
        ft: 0.3048,
        in: 0.0254
      },
      volume: { // base: liter
        l: 1,
        ml: 0.001,
        gal: 3.785411784,
        qt: 0.946352946,
        pt: 0.473176473,
        cup: 0.2365882365,
        floz: 0.0295735295625,
        m3: 1000
      },
      weight: { // base: kilogram
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        lb: 0.45359237,
        oz: 0.028349523125,
        ton: 907.18474,
        t: 1000
      },
      area: { // base: square meter
        sqm: 1,
        sqkm: 1000000,
        sqft: 0.09290304,
        sqyd: 0.83612736,
        acre: 4046.8564224,
        hectare: 10000
      },
      speed: { // base: m/s
        mps: 1,
        kmh: 0.277777778,
        mph: 0.44704,
        knot: 0.514444444
      }
    };

    const catRates = rates[category] || rates.length;
    const baseValue = val * (catRates[fromUnit] || 1);
    const result = baseValue / (catRates[toUnit] || 1);

    const equivalents = {};
    Object.keys(catRates).forEach(u => {
      equivalents[u] = Number((baseValue / catRates[u]).toFixed(6));
    });

    return {
      result: Number(result.toFixed(6)),
      fromUnit,
      toUnit,
      formula: `1 ${fromUnit} = ${((catRates[fromUnit] || 1) / (catRates[toUnit] || 1)).toFixed(6)} ${toUnit}`,
      equivalents
    };
  },

  // 16. Global Currency Conversion Engine
  calculateCurrency({
    amount = 100,
    fromCode = 'USD',
    toCode = 'EUR'
  }) {
    const list = window.WORLD_CURRENCIES || [];
    const from = list.find(c => c.code === fromCode) || { rateToUSD: 1.0, symbol: '$', code: 'USD', name: 'US Dollar' };
    const to = list.find(c => c.code === toCode) || { rateToUSD: 1.0, symbol: '$', code: 'USD', name: 'US Dollar' };

    const amt = Math.max(0, Number(amount) || 0);
    const inUSD = amt / (from.rateToUSD || 1);
    const result = inUSD * (to.rateToUSD || 1);
    const rateDirect = (to.rateToUSD || 1) / (from.rateToUSD || 1);
    const rateInverse = rateDirect > 0 ? 1 / rateDirect : 0;

    return {
      result,
      from,
      to,
      rateDirect,
      rateInverse,
      formula: `1 ${from.code} = ${rateDirect.toFixed(4)} ${to.code}`
    };
  },

  // 17. Indian Income Tax Engine (New Regime vs Old Regime)
  calculateIncomeTax({
    financialYear = '2025-26', // '2025-26' (current, FA 2025), '2024-25' (FA No. 2 2024), '2026-27' (Income-tax Act 2025)
    taxYear,
    grossAnnualIncome,
    grossIncome,
    isSalaried,
    employmentType,
    ageGroup = 'general', // 'general' (<60), 'senior' (60-80), 'superSenior' (>80)
    // Old Regime Deductions
    sec80C,
    deductions80C,
    sec80D,
    deductions80D,
    sec80CCD1B,
    deductions80CCD1B,
    sec24b,
    deductions24b,
    hraExemption = 0,
    otherDeductions = 0,
    // New Regime Specific
    employerNPS = 0
  } = {}) {
    const gross = Math.max(0, Number(grossAnnualIncome !== undefined ? grossAnnualIncome : (grossIncome !== undefined ? grossIncome : 1200000)) || 0);
    const salaried = isSalaried !== undefined
      ? Boolean(isSalaried)
      : (employmentType === undefined || employmentType === 'salaried' || employmentType === true);

    const yearKey = String(taxYear || financialYear || '2025-26').trim();
    const isFY2425 = yearKey === '2024-25';
    const isTY2627 = yearKey === '2026-27';

    let statutoryTitle = 'Income-tax Act, 1961 (as amended by Finance Act, 2025)';
    let regimeTitleNew = 'New Tax Regime (Section 115BAC)';
    let stdDedStatute = 'Section 16(ia)';
    let rebateStatute = 'Section 87A';

    if (isFY2425) {
      statutoryTitle = 'Income-tax Act, 1961 (as amended by Finance (No. 2) Act, 2024)';
      regimeTitleNew = 'New Tax Regime (Section 115BAC)';
      stdDedStatute = 'Section 16(ia)';
      rebateStatute = 'Section 87A';
    } else if (isTY2627) {
      statutoryTitle = 'Income-tax Act, 2025 (in force 1 April 2026, as amended by Finance Act, 2026)';
      regimeTitleNew = 'Standard Tax Schedule (Schedule II, Section 13)';
      stdDedStatute = 'Section 19 (Income-tax Act, 2025)';
      rebateStatute = 'Chapter III (Income-tax Act, 2025)';
    }

    // --- 1. NEW TAX REGIME ---
    const stdDedNew = salaried ? 75000 : 0;
    const totalDedNew = stdDedNew + Math.max(0, Number(employerNPS) || 0);
    const taxableIncomeNew = Math.max(0, gross - totalDedNew);

    let taxBeforeRebateNew = 0;
    const slabBreakdownNew = [];
    let rebate87ANew = 0;

    if (isFY2425) {
      // FY 2024-25 / AY 2025-26 Slabs (Finance (No. 2) Act, 2024)
      if (taxableIncomeNew > 1500000) {
        const taxable = taxableIncomeNew - 1500000;
        const slabTax = taxable * 0.30;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: 'Above ₹15,00,000', rate: '30%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 1200000) {
        const taxable = Math.min(taxableIncomeNew - 1200000, 300000);
        const slabTax = taxable * 0.20;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹12,00,001 - ₹15,00,000', rate: '20%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 1000000) {
        const taxable = Math.min(taxableIncomeNew - 1000000, 200000);
        const slabTax = taxable * 0.15;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹10,00,001 - ₹12,00,000', rate: '15%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 700000) {
        const taxable = Math.min(taxableIncomeNew - 700000, 300000);
        const slabTax = taxable * 0.10;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹7,00,001 - ₹10,00,000', rate: '10%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 300000) {
        const taxable = Math.min(taxableIncomeNew - 300000, 400000);
        const slabTax = taxable * 0.05;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹3,00,001 - ₹7,00,000', rate: '5%', amount: taxable, tax: slabTax });
      }
      slabBreakdownNew.unshift({ slab: 'Up to ₹3,00,000', rate: '0%', amount: Math.min(taxableIncomeNew, 300000), tax: 0 });

      // Section 87A Rebate New Regime (FY 2024-25: Limit ₹7 Lakhs, max ₹25,000)
      if (taxableIncomeNew <= 700000) {
        rebate87ANew = taxBeforeRebateNew;
      } else {
        const excessIncome = taxableIncomeNew - 700000;
        if (taxBeforeRebateNew > excessIncome) {
          rebate87ANew = taxBeforeRebateNew - excessIncome;
        }
      }
    } else {
      // FY 2025-26 (AY 2026-27) & Tax Year 2026-27 (Finance Act 2025 / Schedule II Income-tax Act 2025)
      if (taxableIncomeNew > 2400000) {
        const taxable = taxableIncomeNew - 2400000;
        const slabTax = taxable * 0.30;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: 'Above ₹24,00,000', rate: '30%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 2000000) {
        const taxable = Math.min(taxableIncomeNew - 2000000, 400000);
        const slabTax = taxable * 0.25;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹20,00,001 - ₹24,00,000', rate: '25%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 1600000) {
        const taxable = Math.min(taxableIncomeNew - 1600000, 400000);
        const slabTax = taxable * 0.20;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹16,00,001 - ₹20,00,000', rate: '20%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 1200000) {
        const taxable = Math.min(taxableIncomeNew - 1200000, 400000);
        const slabTax = taxable * 0.15;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹12,00,001 - ₹16,00,000', rate: '15%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 800000) {
        const taxable = Math.min(taxableIncomeNew - 800000, 400000);
        const slabTax = taxable * 0.10;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹8,00,001 - ₹12,00,000', rate: '10%', amount: taxable, tax: slabTax });
      }
      if (taxableIncomeNew > 400000) {
        const taxable = Math.min(taxableIncomeNew - 400000, 400000);
        const slabTax = taxable * 0.05;
        taxBeforeRebateNew += slabTax;
        slabBreakdownNew.unshift({ slab: '₹4,00,001 - ₹8,00,000', rate: '5%', amount: taxable, tax: slabTax });
      }
      slabBreakdownNew.unshift({ slab: 'Up to ₹4,00,000', rate: '0%', amount: Math.min(taxableIncomeNew, 400000), tax: 0 });

      // Rebate under Section 87A / Chapter III (Limit ₹12,00,000, max ₹60,000) & Marginal Relief
      if (taxableIncomeNew <= 1200000) {
        rebate87ANew = taxBeforeRebateNew;
      } else {
        const excessIncome = taxableIncomeNew - 1200000;
        if (taxBeforeRebateNew > excessIncome) {
          rebate87ANew = taxBeforeRebateNew - excessIncome;
        }
      }
    }
    const taxAfterRebateNew = Math.max(0, taxBeforeRebateNew - rebate87ANew);

    // Surcharge & Marginal Relief (New Regime)
    let surchargeRateNew = 0;
    let thresholdNew = 0;
    let prevSurchargeRateNew = 0;
    if (taxableIncomeNew > 20000000) {
      surchargeRateNew = 0.25; thresholdNew = 20000000; prevSurchargeRateNew = 0.15;
    } else if (taxableIncomeNew > 10000000) {
      surchargeRateNew = 0.15; thresholdNew = 10000000; prevSurchargeRateNew = 0.10;
    } else if (taxableIncomeNew > 5000000) {
      surchargeRateNew = 0.10; thresholdNew = 5000000; prevSurchargeRateNew = 0.00;
    }

    let surchargeNew = taxAfterRebateNew * surchargeRateNew;
    let marginalReliefSurchargeNew = 0;
    if (thresholdNew > 0) {
      const taxAtThreshold = taxAfterRebateNew - ((taxableIncomeNew - thresholdNew) * 0.30);
      const surchargeAtThreshold = taxAtThreshold * prevSurchargeRateNew;
      const totalPayableAtThreshold = taxAtThreshold + surchargeAtThreshold;
      const maxAllowedPayable = totalPayableAtThreshold + (taxableIncomeNew - thresholdNew);
      const payableWithRawSurcharge = taxAfterRebateNew + surchargeNew;
      if (payableWithRawSurcharge > maxAllowedPayable) {
        marginalReliefSurchargeNew = payableWithRawSurcharge - maxAllowedPayable;
        surchargeNew = Math.max(0, surchargeNew - marginalReliefSurchargeNew);
      }
    }
    surchargeNew = Math.round(surchargeNew);

    const cessNew = Math.round((taxAfterRebateNew + surchargeNew) * 0.04);
    const totalTaxNew = Math.round(taxAfterRebateNew + surchargeNew + cessNew);
    const netTakeHomeNew = Math.max(0, gross - totalTaxNew);

    // --- 2. OLD TAX REGIME ---
    const stdDedOld = salaried ? 50000 : 0;
    const input80C = sec80C !== undefined ? sec80C : (deductions80C !== undefined ? deductions80C : 150000);
    const input80D = sec80D !== undefined ? sec80D : (deductions80D !== undefined ? deductions80D : 25000);
    const input80CCD = sec80CCD1B !== undefined ? sec80CCD1B : (deductions80CCD1B !== undefined ? deductions80CCD1B : 50000);
    const input24b = sec24b !== undefined ? sec24b : (deductions24b !== undefined ? deductions24b : 0);

    const capped80C = Math.min(150000, Math.max(0, Number(input80C) || 0));
    const capped80D = Math.min(100000, Math.max(0, Number(input80D) || 0));
    const capped80CCD1B = Math.min(50000, Math.max(0, Number(input80CCD) || 0));
    const capped24b = Math.min(200000, Math.max(0, Number(input24b) || 0));
    const validHra = Math.max(0, Number(hraExemption) || 0);
    const validOther = Math.max(0, Number(otherDeductions) || 0);

    const totalDedOld = stdDedOld + capped80C + capped80D + capped80CCD1B + capped24b + validHra + validOther;
    const taxableIncomeOld = Math.max(0, gross - totalDedOld);

    let exemptionLimitOld = 250000;
    if (ageGroup === 'senior') exemptionLimitOld = 300000;
    else if (ageGroup === 'superSenior') exemptionLimitOld = 500000;

    let taxBeforeRebateOld = 0;
    const slabBreakdownOld = [];

    if (taxableIncomeOld > 1000000) {
      const taxable = taxableIncomeOld - 1000000;
      const slabTax = taxable * 0.30;
      taxBeforeRebateOld += slabTax;
      slabBreakdownOld.unshift({ slab: 'Above ₹10,00,000', rate: '30%', amount: taxable, tax: slabTax });
    }
    if (taxableIncomeOld > 500000) {
      const taxable = Math.min(taxableIncomeOld - 500000, 500000);
      const slabTax = taxable * 0.20;
      taxBeforeRebateOld += slabTax;
      slabBreakdownOld.unshift({ slab: '₹5,00,001 - ₹10,00,000', rate: '20%', amount: taxable, tax: slabTax });
    }
    if (taxableIncomeOld > exemptionLimitOld) {
      const taxable = Math.min(taxableIncomeOld - exemptionLimitOld, 500000 - exemptionLimitOld);
      if (taxable > 0) {
        const slabTax = taxable * 0.05;
        taxBeforeRebateOld += slabTax;
        slabBreakdownOld.unshift({ slab: `₹${(exemptionLimitOld + 1).toLocaleString('en-IN')} - ₹5,00,000`, rate: '5%', amount: taxable, tax: slabTax });
      }
    }
    slabBreakdownOld.unshift({ slab: `Up to ₹${exemptionLimitOld.toLocaleString('en-IN')}`, rate: '0%', amount: Math.min(taxableIncomeOld, exemptionLimitOld), tax: 0 });

    let rebate87AOld = 0;
    if (taxableIncomeOld <= 500000) {
      rebate87AOld = Math.min(taxBeforeRebateOld, 12500);
    }
    const taxAfterRebateOld = Math.max(0, taxBeforeRebateOld - rebate87AOld);

    // Surcharge & Marginal Relief (Old Regime)
    let surchargeRateOld = 0;
    let thresholdOld = 0;
    let prevSurchargeRateOld = 0;
    if (taxableIncomeOld > 50000000) {
      surchargeRateOld = 0.37; thresholdOld = 50000000; prevSurchargeRateOld = 0.25;
    } else if (taxableIncomeOld > 20000000) {
      surchargeRateOld = 0.25; thresholdOld = 20000000; prevSurchargeRateOld = 0.15;
    } else if (taxableIncomeOld > 10000000) {
      surchargeRateOld = 0.15; thresholdOld = 10000000; prevSurchargeRateOld = 0.10;
    } else if (taxableIncomeOld > 5000000) {
      surchargeRateOld = 0.10; thresholdOld = 5000000; prevSurchargeRateOld = 0.00;
    }

    let surchargeOld = taxAfterRebateOld * surchargeRateOld;
    let marginalReliefSurchargeOld = 0;
    if (thresholdOld > 0) {
      const taxAtThreshold = taxAfterRebateOld - ((taxableIncomeOld - thresholdOld) * 0.30);
      const surchargeAtThreshold = taxAtThreshold * prevSurchargeRateOld;
      const totalPayableAtThreshold = taxAtThreshold + surchargeAtThreshold;
      const maxAllowedPayable = totalPayableAtThreshold + (taxableIncomeOld - thresholdOld);
      const payableWithRawSurcharge = taxAfterRebateOld + surchargeOld;
      if (payableWithRawSurcharge > maxAllowedPayable) {
        marginalReliefSurchargeOld = payableWithRawSurcharge - maxAllowedPayable;
        surchargeOld = Math.max(0, surchargeOld - marginalReliefSurchargeOld);
      }
    }
    surchargeOld = Math.round(surchargeOld);

    const cessOld = Math.round((taxAfterRebateOld + surchargeOld) * 0.04);
    const totalTaxOld = Math.round(taxAfterRebateOld + surchargeOld + cessOld);
    const netTakeHomeOld = Math.max(0, gross - totalTaxOld);

    const difference = Math.abs(totalTaxOld - totalTaxNew);
    const betterRegime = totalTaxNew <= totalTaxOld ? 'new' : 'old';

    return {
      financialYear: yearKey,
      statutoryTitle,
      regimeTitleNew,
      stdDedStatute,
      rebateStatute,
      grossAnnualIncome: gross,
      newRegime: {
        standardDeduction: stdDedNew,
        totalDeductions: totalDedNew,
        taxableIncome: taxableIncomeNew,
        taxBeforeRebate: taxBeforeRebateNew,
        rebate87A: rebate87ANew,
        surcharge: surchargeNew,
        marginalReliefSurcharge: marginalReliefSurchargeNew,
        cess: cessNew,
        totalTax: totalTaxNew,
        effectiveRate: gross > 0 ? (totalTaxNew / gross) * 100 : 0,
        monthlyTakeHome: Math.round(netTakeHomeNew / 12),
        annualTakeHome: netTakeHomeNew,
        slabs: slabBreakdownNew
      },
      oldRegime: {
        standardDeduction: stdDedOld,
        deductions80C: capped80C,
        deductions80D: capped80D,
        deductions80CCD1B: capped80CCD1B,
        deductions24b: capped24b,
        hraExemption: validHra,
        otherDeductions: validOther,
        totalDeductions: totalDedOld,
        taxableIncome: taxableIncomeOld,
        taxBeforeRebate: taxBeforeRebateOld,
        rebate87A: rebate87AOld,
        surcharge: surchargeOld,
        marginalReliefSurcharge: marginalReliefSurchargeOld,
        cess: cessOld,
        totalTax: totalTaxOld,
        effectiveRate: gross > 0 ? (totalTaxOld / gross) * 100 : 0,
        monthlyTakeHome: Math.round(netTakeHomeOld / 12),
        annualTakeHome: netTakeHomeOld,
        slabs: slabBreakdownOld
      },
      comparison: {
        betterRegime,
        taxSavings: difference,
        percentageSaved: Math.max(totalTaxOld, totalTaxNew) > 0 ? (difference / Math.max(totalTaxOld, totalTaxNew)) * 100 : 0
      }
    };
  },

  // 18. Indian Pension & Retirement Engine (EPF + EPS-95 + NPS)
  calculatePension({
    currentAge = 28,
    retirementAge = 58,
    monthlyBasicSalary = 50000,
    annualSalaryHike = 7,
    epfInterestRate = 8.25,
    existingEpfBalance = 200000,
    monthlyNpsContribution = 5000,
    npsExpectedReturn = 10.0,
    existingNpsBalance = 50000,
    npsAnnuityPercent = 40,
    annuityReturnRate = 6.5
  }) {
    const ageNow = Math.max(18, Math.min(70, Number(currentAge) || 28));
    const ageRetire = Math.max(ageNow + 1, Math.min(75, Number(retirementAge) || 58));
    const yearsToRetire = ageRetire - ageNow;
    const months = yearsToRetire * 12;

    const epsWageCeiling = 15000;
    const epfAnnualRate = (Number(epfInterestRate) || 8.25) / 100;
    const salaryHikeRate = (Number(annualSalaryHike) || 0) / 100;

    let currentBasic = Math.max(0, Number(monthlyBasicSalary) || 0);
    let epfBalance = Math.max(0, Number(existingEpfBalance) || 0);
    let totalEmployeeEpfContrib = 0;
    let totalEmployerEpfContrib = 0;
    let totalEpfInterestEarned = 0;

    const yearlyEpfBreakdown = [];

    for (let yr = 1; yr <= yearsToRetire; yr++) {
      let yearEmployeeContrib = 0;
      let yearEmployerContrib = 0;
      const yearStartBalance = epfBalance;

      for (let m = 1; m <= 12; m++) {
        const empContrib = currentBasic * 0.12;
        const epsMonthly = Math.min(currentBasic, epsWageCeiling) * 0.083333;
        const employerTotal = currentBasic * 0.12;
        const employerEpf = employerTotal - epsMonthly;

        yearEmployeeContrib += empContrib;
        yearEmployerContrib += employerEpf;
        epfBalance += (empContrib + employerEpf);
      }

      totalEmployeeEpfContrib += yearEmployeeContrib;
      totalEmployerEpfContrib += yearEmployerContrib;

      const yearInterest = (yearStartBalance + (yearEmployeeContrib + yearEmployerContrib) / 2) * epfAnnualRate;
      epfBalance += yearInterest;
      totalEpfInterestEarned += yearInterest;

      yearlyEpfBreakdown.push({
        year: yr,
        age: ageNow + yr,
        basicSalary: Math.round(currentBasic),
        employeeContrib: Math.round(yearEmployeeContrib),
        employerContrib: Math.round(yearEmployerContrib),
        interestEarned: Math.round(yearInterest),
        closingBalance: Math.round(epfBalance)
      });

      currentBasic *= (1 + salaryHikeRate);
    }

    // EPS calculation
    // Under EPS-95 Para 6(a), membership and contributions cease at age 58
    const epsContributoryYears = Math.max(0, Math.min(yearsToRetire, 58 - currentAge));
    const eligibleYears = Math.min(epsContributoryYears, 35);
    const isSuperannuated = (Number(retirementAge) || 58) >= 58;
    const bonusYears = (eligibleYears >= 20 && isSuperannuated) ? 2 : 0;
    // 35 years represents the standard 50% salary replacement benchmark cap (35/70)
    const pensionableService = Math.min(35, eligibleYears + bonusYears);
    const pensionableSalary = Math.min(Number(monthlyBasicSalary) || 0, epsWageCeiling);

    let monthlyEpsPension = 0;
    const isEpsEligible = eligibleYears >= 10 && pensionableSalary > 0;
    if (isEpsEligible) {
      monthlyEpsPension = Math.round((pensionableSalary * pensionableService) / 70);
      monthlyEpsPension = Math.max(1000, monthlyEpsPension);
    }

    // NPS calculation
    const npsMonthlyRate = ((Number(npsExpectedReturn) || 10) / 100) / 12;
    let npsCorpus = Math.max(0, Number(existingNpsBalance) || 0);
    npsCorpus = npsCorpus * Math.pow(1 + npsMonthlyRate, months);

    const mNps = Math.max(0, Number(monthlyNpsContribution) || 0);
    if (npsMonthlyRate > 0 && mNps > 0) {
      const fvMonthly = mNps * (Math.pow(1 + npsMonthlyRate, months) - 1) / npsMonthlyRate * (1 + npsMonthlyRate);
      npsCorpus += fvMonthly;
    }
    const totalNpsInvested = (Number(existingNpsBalance) || 0) + (mNps * months);
    const npsWealthGained = Math.max(0, npsCorpus - totalNpsInvested);

    const rawAnnuityPct = (npsAnnuityPercent !== undefined && npsAnnuityPercent !== null && !isNaN(Number(npsAnnuityPercent)))
      ? Number(npsAnnuityPercent)
      : 40;
    const annuityRatio = Math.max(0, Math.min(100, rawAnnuityPct)) / 100;
    const npsAnnuityCorpus = npsCorpus * annuityRatio;
    const npsLumpSum = npsCorpus * (1 - annuityRatio);

    const annualAnnuityRate = (Number(annuityReturnRate) || 6.5) / 100;
    const monthlyNpsPension = Math.round((npsAnnuityCorpus * annualAnnuityRate) / 12);

    const totalRetirementCorpus = Math.round(epfBalance + npsLumpSum);
    const totalMonthlyPension = Math.round(monthlyEpsPension + monthlyNpsPension);

    return {
      summary: {
        retirementAge: ageRetire,
        yearsToRetire,
        totalRetirementCorpus,
        totalMonthlyPension,
        epfMaturityCorpus: Math.round(epfBalance),
        npsTotalCorpus: Math.round(npsCorpus),
        npsTaxFreeLumpSum: Math.round(npsLumpSum),
        monthlyEpsPension,
        monthlyNpsPension
      },
      epf: {
        finalBalance: Math.round(epfBalance),
        totalEmployeeContrib: Math.round(totalEmployeeEpfContrib),
        totalEmployerContrib: Math.round(totalEmployerEpfContrib),
        totalInterestEarned: Math.round(totalEpfInterestEarned),
        currentInterestRate: epfInterestRate,
        schedule: yearlyEpfBreakdown
      },
      eps: {
        monthlyPension: monthlyEpsPension,
        pensionableSalary,
        pensionableService,
        eligible: isEpsEligible,
        guaranteedByGovt: true
      },
      nps: {
        totalCorpus: Math.round(npsCorpus),
        totalInvested: Math.round(totalNpsInvested),
        wealthGain: Math.round(npsWealthGained),
        lumpSumAmount: Math.round(npsLumpSum),
        lumpSumPercent: Math.round((1 - annuityRatio) * 100),
        annuityAmount: Math.round(npsAnnuityCorpus),
        annuityPercent: Math.round(annuityRatio * 100),
        monthlyPension: monthlyNpsPension,
        annuityRate: annuityReturnRate
      }
    };
  },

  // 19. Word & Character Counter Engine
  calculateWordCount(text = '') {
    const raw = String(text || '');
    const trimmed = raw.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(w => w.length > 0).length : 0;
    const charsWithSpaces = raw.length;
    const charsNoSpaces = raw.replace(/\s/g, '').length;
    
    // Sentences: split on period, exclamation, or question mark followed by space or newline or end
    const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+(\s|$)/g) || [trimmed]).length : 0;
    
    // Paragraphs: count non-empty line blocks
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter(p => p.trim().length > 0).length : 0;
    
    // Average reading speed: 225 words per minute
    const readingTimeSec = Math.round((words / 225) * 60);
    const readingTimeText = words === 0 ? '0 sec' : (readingTimeSec < 60 ? `${Math.max(1, readingTimeSec)} sec` : `${Math.floor(readingTimeSec / 60)} min ${readingTimeSec % 60} sec`);
    
    // Average speaking speed: 130 words per minute
    const speakingTimeSec = Math.round((words / 130) * 60);
    const speakingTimeText = words === 0 ? '0 sec' : (speakingTimeSec < 60 ? `${Math.max(1, speakingTimeSec)} sec` : `${Math.floor(speakingTimeSec / 60)} min ${speakingTimeSec % 60} sec`);

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTimeText,
      speakingTimeText
    };
  }
};

if (typeof window !== 'undefined') {
  window.MathEngine = MathEngine;
}

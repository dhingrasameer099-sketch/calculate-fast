/**
 * Calculate Fast - Data Registry
 * Complete definitions for categories, calculators, world currencies, formulas, and presets.
 */

const CATEGORIES = [
  {
    id: 'financial',
    name: 'Financial Calculators',
    slug: 'financial',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    description: 'SEBI, RBI & Income Tax compliant tools: Mutual fund SIP, Section 115BAC Income Tax, Home Loan EMI, Pension (EPF/EPS/NPS), FD compound interest, and Car Lease vs Auto Loan.',
    count: 8
  },
  {
    id: 'math',
    name: 'Math Calculators',
    slug: 'math',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><line x1="8" y1="12" x2="16" y2="12"></line><line x1="12" y1="8" x2="12" y2="16"></line></svg>`,
    description: 'Precision standard paper-tape arithmetic, scientific trigonometry, logarithms, roots, exponents, and fraction simplification.',
    count: 3
  },
  {
    id: 'health',
    name: 'Health & Fitness Calculators',
    slug: 'health',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    description: 'World Health Organization (WHO) Body Mass Index (BMI), Basal Metabolic Rate (BMR), and Total Daily Energy Expenditure (TDEE) macro planning.',
    count: 2
  },
  {
    id: 'datetime',
    name: 'Date & Time Calculators',
    slug: 'datetime',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>`,
    description: 'Accurate chronological age calculator, total days lived, milestone countdown, and days until your next birthday accounting for Gregorian leap years.',
    count: 1
  },
  {
    id: 'percentage',
    name: 'Percentage & Educational Calculators',
    slug: 'percentage',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`,
    description: 'Comprehensive 3-in-1 percentage calculations, percentage increase or decrease ratios, and sale discount savings with sales tax.',
    count: 2
  },
  {
    id: 'converters',
    name: 'Converters',
    slug: 'converters',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`,
    description: 'NIST-standard instant metric and imperial unit conversions for Length, Weight, Temperature, Area, Volume, and Speed.',
    count: 6
  },
  {
    id: 'tools',
    name: 'Other Tools',
    slug: 'tools',
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    description: 'Real-time Word & Character Counter, restaurant tip & bill splitter, hourly to annual salary wage converter, and digital data storage bandwidth calculator.',
    count: 4
  }
];

// Comprehensive Currencies of Every Country Worldwide (ISO 4217)
const WORLD_CURRENCIES = [
  // Major Global Currencies
  { code: 'USD', name: 'US Dollar', symbol: '$', country: 'United States', flag: '🇺🇸', rateToUSD: 1.0, region: 'Americas', isPopular: true },
  { code: 'EUR', name: 'Euro', symbol: '€', country: 'Eurozone (Germany, France, Italy, Spain, etc.)', flag: '🇪🇺', rateToUSD: 0.923, region: 'Europe', isPopular: true },
  { code: 'GBP', name: 'British Pound', symbol: '£', country: 'United Kingdom', flag: '🇬🇧', rateToUSD: 0.791, region: 'Europe', isPopular: true },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', country: 'India', flag: '🇮🇳', rateToUSD: 83.52, region: 'Asia & Pacific', isPopular: true },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', country: 'United Arab Emirates', flag: '🇦🇪', rateToUSD: 3.6725, region: 'Middle East', isPopular: true },
  { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', country: 'Saudi Arabia', flag: '🇸🇦', rateToUSD: 3.751, region: 'Middle East', isPopular: true },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', country: 'Canada', flag: '🇨🇦', rateToUSD: 1.385, region: 'Americas', isPopular: true },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', country: 'Australia', flag: '🇦🇺', rateToUSD: 1.524, region: 'Asia & Pacific', isPopular: true },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', country: 'Japan', flag: '🇯🇵', rateToUSD: 152.35, region: 'Asia & Pacific', isPopular: true },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', country: 'Switzerland', flag: '🇨🇭', rateToUSD: 0.882, region: 'Europe', isPopular: true },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', country: 'China', flag: '🇨🇳', rateToUSD: 7.234, region: 'Asia & Pacific', isPopular: true },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', country: 'Singapore', flag: '🇸🇬', rateToUSD: 1.332, region: 'Asia & Pacific', isPopular: true },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', country: 'New Zealand', flag: '🇳🇿', rateToUSD: 1.674, region: 'Asia & Pacific', isPopular: true },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', country: 'Hong Kong', flag: '🇭🇰', rateToUSD: 7.785, region: 'Asia & Pacific', isPopular: true },
  { code: 'QAR', name: 'Qatari Riyal', symbol: 'ر.ق', country: 'Qatar', flag: '🇶🇦', rateToUSD: 3.64, region: 'Middle East', isPopular: true },
  { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'د.ك', country: 'Kuwait', flag: '🇰🇼', rateToUSD: 0.308, region: 'Middle East', isPopular: true },
  { code: 'BHD', name: 'Bahraini Dinar', symbol: '.د.ب', country: 'Bahrain', flag: '🇧🇭', rateToUSD: 0.377, region: 'Middle East', isPopular: true },
  { code: 'OMR', name: 'Omani Rial', symbol: 'ر.ع.', country: 'Oman', flag: '🇴🇲', rateToUSD: 0.385, region: 'Middle East', isPopular: true },

  // Asia & Pacific
  { code: 'AFN', name: 'Afghan Afghani', symbol: '؋', country: 'Afghanistan', flag: '🇦🇫', rateToUSD: 68.5, region: 'Asia & Pacific' },
  { code: 'AMD', name: 'Armenian Dram', symbol: '֏', country: 'Armenia', flag: '🇦🇲', rateToUSD: 387.5, region: 'Asia & Pacific' },
  { code: 'AZN', name: 'Azerbaijani Manat', symbol: '₼', country: 'Azerbaijan', flag: '🇦🇿', rateToUSD: 1.70, region: 'Asia & Pacific' },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', country: 'Bangladesh', flag: '🇧🇩', rateToUSD: 119.5, region: 'Asia & Pacific' },
  { code: 'BND', name: 'Brunei Dollar', symbol: 'B$', country: 'Brunei', flag: '🇧🇳', rateToUSD: 1.33, region: 'Asia & Pacific' },
  { code: 'BTN', name: 'Bhutanese Ngultrum', symbol: 'Nu.', country: 'Bhutan', flag: '🇧🇹', rateToUSD: 83.52, region: 'Asia & Pacific' },
  { code: 'FJD', name: 'Fijian Dollar', symbol: 'FJ$', country: 'Fiji', flag: '🇫🇯', rateToUSD: 2.25, region: 'Asia & Pacific' },
  { code: 'GEL', name: 'Georgian Lari', symbol: '₾', country: 'Georgia', flag: '🇬🇪', rateToUSD: 2.74, region: 'Asia & Pacific' },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', country: 'Indonesia', flag: '🇮🇩', rateToUSD: 15720.0, region: 'Asia & Pacific' },
  { code: 'KHR', name: 'Cambodian Riel', symbol: '៛', country: 'Cambodia', flag: '🇰🇭', rateToUSD: 4080.0, region: 'Asia & Pacific' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', country: 'South Korea', flag: '🇰🇷', rateToUSD: 1380.0, region: 'Asia & Pacific', isPopular: true },
  { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', country: 'Kazakhstan', flag: '🇰🇿', rateToUSD: 488.0, region: 'Asia & Pacific' },
  { code: 'LAK', name: 'Lao Kip', symbol: '₭', country: 'Laos', flag: '🇱🇦', rateToUSD: 21950.0, region: 'Asia & Pacific' },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', country: 'Sri Lanka', flag: '🇱🇰', rateToUSD: 293.0, region: 'Asia & Pacific' },
  { code: 'MMK', name: 'Burmese Kyat', symbol: 'K', country: 'Myanmar', flag: '🇲🇲', rateToUSD: 2100.0, region: 'Asia & Pacific' },
  { code: 'MNT', name: 'Mongolian Tögrög', symbol: '₮', country: 'Mongolia', flag: '🇲🇳', rateToUSD: 3390.0, region: 'Asia & Pacific' },
  { code: 'MOP', name: 'Macanese Pataca', symbol: 'MOP$', country: 'Macau', flag: '🇲🇴', rateToUSD: 8.02, region: 'Asia & Pacific' },
  { code: 'MVR', name: 'Maldivian Rufiyaa', symbol: 'Rf', country: 'Maldives', flag: '🇲🇻', rateToUSD: 15.42, region: 'Asia & Pacific' },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', country: 'Malaysia', flag: '🇲🇾', rateToUSD: 4.38, region: 'Asia & Pacific' },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: 'रू', country: 'Nepal', flag: '🇳🇵', rateToUSD: 133.6, region: 'Asia & Pacific' },
  { code: 'PGK', name: 'Papua New Guinea Kina', symbol: 'K', country: 'Papua New Guinea', flag: '🇵🇬', rateToUSD: 3.96, region: 'Asia & Pacific' },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', country: 'Philippines', flag: '🇵🇭', rateToUSD: 58.2, region: 'Asia & Pacific' },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨', country: 'Pakistan', flag: '🇵🇰', rateToUSD: 277.8, region: 'Asia & Pacific' },
  { code: 'SBD', name: 'Solomon Islands Dollar', symbol: 'SI$', country: 'Solomon Islands', flag: '🇸🇧', rateToUSD: 8.45, region: 'Asia & Pacific' },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', country: 'Thailand', flag: '🇹🇭', rateToUSD: 33.7, region: 'Asia & Pacific' },
  { code: 'TJS', name: 'Tajikistani Somoni', symbol: 'SM', country: 'Tajikistan', flag: '🇹🇯', rateToUSD: 10.65, region: 'Asia & Pacific' },
  { code: 'TMT', name: 'Turkmenistani Manat', symbol: 'TMT', country: 'Turkmenistan', flag: '🇹🇲', rateToUSD: 3.50, region: 'Asia & Pacific' },
  { code: 'TOP', name: 'Tongan Paʻanga', symbol: 'T$', country: 'Tonga', flag: '🇹🇴', rateToUSD: 2.38, region: 'Asia & Pacific' },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', country: 'Taiwan', flag: '🇹🇼', rateToUSD: 32.1, region: 'Asia & Pacific' },
  { code: 'UZS', name: 'Uzbekistani Som', symbol: "so'm", country: 'Uzbekistan', flag: '🇺🇿', rateToUSD: 12820.0, region: 'Asia & Pacific' },
  { code: 'VND', name: 'Vietnamese Đồng', symbol: '₫', country: 'Vietnam', flag: '🇻🇳', rateToUSD: 25350.0, region: 'Asia & Pacific' },
  { code: 'VUV', name: 'Vanuatu Vatu', symbol: 'VT', country: 'Vanuatu', flag: '🇻🇺', rateToUSD: 119.5, region: 'Asia & Pacific' },
  { code: 'WST', name: 'Samoan Tala', symbol: 'T', country: 'Samoa', flag: '🇼🇸', rateToUSD: 2.76, region: 'Asia & Pacific' },

  // Middle East
  { code: 'ILS', name: 'Israeli New Shekel', symbol: '₪', country: 'Israel', flag: '🇮🇱', rateToUSD: 3.73, region: 'Middle East' },
  { code: 'IQD', name: 'Iraqi Dinar', symbol: 'ع.د', country: 'Iraq', flag: '🇮🇶', rateToUSD: 1310.0, region: 'Middle East' },
  { code: 'IRR', name: 'Iranian Rial', symbol: '﷼', country: 'Iran', flag: '🇮🇷', rateToUSD: 42105.0, region: 'Middle East' },
  { code: 'JOD', name: 'Jordanian Dinar', symbol: 'د.ا', country: 'Jordan', flag: '🇯🇴', rateToUSD: 0.709, region: 'Middle East' },
  { code: 'LBP', name: 'Lebanese Pound', symbol: 'L£', country: 'Lebanon', flag: '🇱🇧', rateToUSD: 89500.0, region: 'Middle East' },
  { code: 'YER', name: 'Yemeni Rial', symbol: '﷼', country: 'Yemen', flag: '🇾🇪', rateToUSD: 250.0, region: 'Middle East' },

  // Europe
  { code: 'ALL', name: 'Albanian Lek', symbol: 'L', country: 'Albania', flag: '🇦🇱', rateToUSD: 91.2, region: 'Europe' },
  { code: 'BAM', name: 'Bosnia Convertible Mark', symbol: 'KM', country: 'Bosnia and Herzegovina', flag: '🇧🇦', rateToUSD: 1.80, region: 'Europe' },
  { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', country: 'Bulgaria', flag: '🇧🇬', rateToUSD: 1.80, region: 'Europe' },
  { code: 'BYN', name: 'Belarusian Ruble', symbol: 'Br', country: 'Belarus', flag: '🇧🇾', rateToUSD: 3.28, region: 'Europe' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', country: 'Czech Republic', flag: '🇨🇿', rateToUSD: 23.45, region: 'Europe' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', country: 'Denmark', flag: '🇩🇰', rateToUSD: 6.89, region: 'Europe' },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', country: 'Hungary', flag: '🇭🇺', rateToUSD: 376.0, region: 'Europe' },
  { code: 'ISK', name: 'Icelandic Króna', symbol: 'kr', country: 'Iceland', flag: '🇮🇸', rateToUSD: 138.5, region: 'Europe' },
  { code: 'MDL', name: 'Moldovan Leu', symbol: 'L', country: 'Moldova', flag: '🇲🇩', rateToUSD: 17.9, region: 'Europe' },
  { code: 'MKD', name: 'Macedonian Denar', symbol: 'ден', country: 'North Macedonia', flag: '🇲🇰', rateToUSD: 56.8, region: 'Europe' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', country: 'Norway', flag: '🇳🇴', rateToUSD: 10.95, region: 'Europe' },
  { code: 'PLN', name: 'Polish Złoty', symbol: 'zł', country: 'Poland', flag: '🇵🇱', rateToUSD: 4.02, region: 'Europe' },
  { code: 'RON', name: 'Romanian Leu', symbol: 'lei', country: 'Romania', flag: '🇷🇴', rateToUSD: 4.59, region: 'Europe' },
  { code: 'RSD', name: 'Serbian Dinar', symbol: 'дин.', country: 'Serbia', flag: '🇷🇸', rateToUSD: 108.2, region: 'Europe' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', country: 'Russia', flag: '🇷🇺', rateToUSD: 97.2, region: 'Europe' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', country: 'Sweden', flag: '🇸🇪', rateToUSD: 10.68, region: 'Europe' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', country: 'Turkey', flag: '🇹🇷', rateToUSD: 34.3, region: 'Europe' },
  { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', country: 'Ukraine', flag: '🇺🇦', rateToUSD: 41.3, region: 'Europe' },

  // Americas
  { code: 'ARS', name: 'Argentine Peso', symbol: '$', country: 'Argentina', flag: '🇦🇷', rateToUSD: 992.0, region: 'Americas' },
  { code: 'AWG', name: 'Aruban Florin', symbol: 'ƒ', country: 'Aruba', flag: '🇦🇼', rateToUSD: 1.80, region: 'Americas' },
  { code: 'BBD', name: 'Barbadian Dollar', symbol: '$', country: 'Barbados', flag: '🇧🇧', rateToUSD: 2.0, region: 'Americas' },
  { code: 'BMD', name: 'Bermudian Dollar', symbol: '$', country: 'Bermuda', flag: '🇧🇲', rateToUSD: 1.0, region: 'Americas' },
  { code: 'BOB', name: 'Bolivian Boliviano', symbol: 'Bs.', country: 'Bolivia', flag: '🇧🇴', rateToUSD: 6.91, region: 'Americas' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', country: 'Brazil', flag: '🇧🇷', rateToUSD: 5.76, region: 'Americas', isPopular: true },
  { code: 'BSD', name: 'Bahamian Dollar', symbol: '$', country: 'Bahamas', flag: '🇧🇸', rateToUSD: 1.0, region: 'Americas' },
  { code: 'BZD', name: 'Belize Dollar', symbol: 'BZ$', country: 'Belize', flag: '🇧🇿', rateToUSD: 2.0, region: 'Americas' },
  { code: 'CLP', name: 'Chilean Peso', symbol: '$', country: 'Chile', flag: '🇨🇱', rateToUSD: 955.0, region: 'Americas' },
  { code: 'COP', name: 'Colombian Peso', symbol: '$', country: 'Colombia', flag: '🇨🇴', rateToUSD: 4410.0, region: 'Americas' },
  { code: 'CRC', name: 'Costa Rican Colón', symbol: '₡', country: 'Costa Rica', flag: '🇨🇷', rateToUSD: 512.0, region: 'Americas' },
  { code: 'CUP', name: 'Cuban Peso', symbol: '$', country: 'Cuba', flag: '🇨🇺', rateToUSD: 24.0, region: 'Americas' },
  { code: 'DOP', name: 'Dominican Peso', symbol: 'RD$', country: 'Dominican Republic', flag: '🇩🇴', rateToUSD: 60.1, region: 'Americas' },
  { code: 'GTQ', name: 'Guatemalan Quetzal', symbol: 'Q', country: 'Guatemala', flag: '🇬🇹', rateToUSD: 7.72, region: 'Americas' },
  { code: 'GYD', name: 'Guyanese Dollar', symbol: 'GY$', country: 'Guyana', flag: '🇬🇾', rateToUSD: 209.0, region: 'Americas' },
  { code: 'HNL', name: 'Honduran Lempira', symbol: 'L', country: 'Honduras', flag: '🇭🇳', rateToUSD: 25.1, region: 'Americas' },
  { code: 'HTG', name: 'Haitian Gourde', symbol: 'G', country: 'Haiti', flag: '🇭🇹', rateToUSD: 131.5, region: 'Americas' },
  { code: 'JMD', name: 'Jamaican Dollar', symbol: 'J$', country: 'Jamaica', flag: '🇯🇲', rateToUSD: 158.0, region: 'Americas' },
  { code: 'KYD', name: 'Cayman Islands Dollar', symbol: '$', country: 'Cayman Islands', flag: '🇰🇾', rateToUSD: 0.833, region: 'Americas' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', country: 'Mexico', flag: '🇲🇽', rateToUSD: 20.05, region: 'Americas', isPopular: true },
  { code: 'NIO', name: 'Nicaraguan Córdoba', symbol: 'C$', country: 'Nicaragua', flag: '🇳🇮', rateToUSD: 36.8, region: 'Americas' },
  { code: 'PAB', name: 'Panamanian Balboa', symbol: 'B/.', country: 'Panama', flag: '🇵🇦', rateToUSD: 1.0, region: 'Americas' },
  { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/.', country: 'Peru', flag: '🇵🇪', rateToUSD: 3.77, region: 'Americas' },
  { code: 'PYG', name: 'Paraguayan Guaraní', symbol: '₲', country: 'Paraguay', flag: '🇵🇾', rateToUSD: 7920.0, region: 'Americas' },
  { code: 'SRD', name: 'Surinamese Dollar', symbol: '$', country: 'Suriname', flag: '🇸🇷', rateToUSD: 35.2, region: 'Americas' },
  { code: 'TTD', name: 'Trinidad & Tobago Dollar', symbol: 'TT$', country: 'Trinidad and Tobago', flag: '🇹🇹', rateToUSD: 6.78, region: 'Americas' },
  { code: 'UYU', name: 'Uruguayan Peso', symbol: '$U', country: 'Uruguay', flag: '🇺🇾', rateToUSD: 41.5, region: 'Americas' },
  { code: 'VES', name: 'Venezuelan Bolívar', symbol: 'Bs.', country: 'Venezuela', flag: '🇻🇪', rateToUSD: 42.5, region: 'Americas' },
  { code: 'XCD', name: 'East Caribbean Dollar', symbol: 'EC$', country: 'Antigua, Dominica, Grenada, St Lucia', flag: '🇦🇬', rateToUSD: 2.70, region: 'Americas' },

  // Africa
  { code: 'AOA', name: 'Angolan Kwanza', symbol: 'Kz', country: 'Angola', flag: '🇦🇴', rateToUSD: 915.0, region: 'Africa' },
  { code: 'BIF', name: 'Burundian Franc', symbol: 'FBu', country: 'Burundi', flag: '🇧🇮', rateToUSD: 2920.0, region: 'Africa' },
  { code: 'BWP', name: 'Botswana Pula', symbol: 'P', country: 'Botswana', flag: '🇧🇼', rateToUSD: 13.5, region: 'Africa' },
  { code: 'CDF', name: 'Congolese Franc', symbol: 'FC', country: 'DR Congo', flag: '🇨🇩', rateToUSD: 2850.0, region: 'Africa' },
  { code: 'CVE', name: 'Cape Verdean Escudo', symbol: '$', country: 'Cape Verde', flag: '🇨🇻', rateToUSD: 101.8, region: 'Africa' },
  { code: 'DJF', name: 'Djiboutian Franc', symbol: 'Fdj', country: 'Djibouti', flag: '🇩🇯', rateToUSD: 177.7, region: 'Africa' },
  { code: 'DZD', name: 'Algerian Dinar', symbol: 'د.ج', country: 'Algeria', flag: '🇩🇿', rateToUSD: 133.5, region: 'Africa' },
  { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', country: 'Egypt', flag: '🇪🇬', rateToUSD: 48.9, region: 'Africa' },
  { code: 'ERN', name: 'Eritrean Nakfa', symbol: 'Nfk', country: 'Eritrea', flag: '🇪🇷', rateToUSD: 15.0, region: 'Africa' },
  { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', country: 'Ethiopia', flag: '🇪🇹', rateToUSD: 122.0, region: 'Africa' },
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: 'GH₵', country: 'Ghana', flag: '🇬🇭', rateToUSD: 16.3, region: 'Africa' },
  { code: 'GMD', name: 'Gambian Dalasi', symbol: 'D', country: 'Gambia', flag: '🇬🇲', rateToUSD: 70.5, region: 'Africa' },
  { code: 'GNF', name: 'Guinean Franc', symbol: 'FG', country: 'Guinea', flag: '🇬🇳', rateToUSD: 8630.0, region: 'Africa' },
  { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', country: 'Kenya', flag: '🇰🇪', rateToUSD: 129.0, region: 'Africa' },
  { code: 'KMF', name: 'Comorian Franc', symbol: 'CF', country: 'Comoros', flag: '🇰🇲', rateToUSD: 454.0, region: 'Africa' },
  { code: 'LRD', name: 'Liberian Dollar', symbol: '$', country: 'Liberia', flag: '🇱🇷', rateToUSD: 194.0, region: 'Africa' },
  { code: 'LSL', name: 'Lesotho Loti', symbol: 'L', country: 'Lesotho', flag: '🇱🇸', rateToUSD: 17.65, region: 'Africa' },
  { code: 'LYD', name: 'Libyan Dinar', symbol: 'LD', country: 'Libya', flag: '🇱🇾', rateToUSD: 4.84, region: 'Africa' },
  { code: 'MAD', name: 'Moroccan Dirham', symbol: 'د.م.', country: 'Morocco', flag: '🇲🇦', rateToUSD: 9.85, region: 'Africa' },
  { code: 'MGA', name: 'Malagasy Ariary', symbol: 'Ar', country: 'Madagascar', flag: '🇲🇬', rateToUSD: 4620.0, region: 'Africa' },
  { code: 'MRU', name: 'Mauritanian Ouguiya', symbol: 'UM', country: 'Mauritania', flag: '🇲🇷', rateToUSD: 39.8, region: 'Africa' },
  { code: 'MUR', name: 'Mauritian Rupee', symbol: '₨', country: 'Mauritius', flag: '🇲🇺', rateToUSD: 46.5, region: 'Africa' },
  { code: 'MWK', name: 'Malawian Kwacha', symbol: 'MK', country: 'Malawi', flag: '🇲🇼', rateToUSD: 1735.0, region: 'Africa' },
  { code: 'MZN', name: 'Mozambican Metical', symbol: 'MT', country: 'Mozambique', flag: '🇲🇿', rateToUSD: 63.9, region: 'Africa' },
  { code: 'NAD', name: 'Namibian Dollar', symbol: 'N$', country: 'Namibia', flag: '🇳🇦', rateToUSD: 17.65, region: 'Africa' },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', country: 'Nigeria', flag: '🇳🇬', rateToUSD: 1675.0, region: 'Africa' },
  { code: 'RWF', name: 'Rwandan Franc', symbol: 'FRw', country: 'Rwanda', flag: '🇷🇼', rateToUSD: 1365.0, region: 'Africa' },
  { code: 'SCR', name: 'Seychellois Rupee', symbol: '₨', country: 'Seychelles', flag: '🇸🇨', rateToUSD: 13.9, region: 'Africa' },
  { code: 'SDG', name: 'Sudanese Pound', symbol: 'SDG', country: 'Sudan', flag: '🇸🇩', rateToUSD: 601.0, region: 'Africa' },
  { code: 'SLE', name: 'Sierra Leonean Leone', symbol: 'Le', country: 'Sierra Leone', flag: '🇸🇱', rateToUSD: 22.8, region: 'Africa' },
  { code: 'SOS', name: 'Somali Shilling', symbol: 'Sh', country: 'Somalia', flag: '🇸🇴', rateToUSD: 571.0, region: 'Africa' },
  { code: 'SSP', name: 'South Sudanese Pound', symbol: 'SS£', country: 'South Sudan', flag: '🇸🇸', rateToUSD: 1300.0, region: 'Africa' },
  { code: 'SZL', name: 'Swazi Lilangeni', symbol: 'E', country: 'Eswatini', flag: '🇸🇿', rateToUSD: 17.65, region: 'Africa' },
  { code: 'TND', name: 'Tunisian Dinar', symbol: 'د.ت', country: 'Tunisia', flag: '🇹🇳', rateToUSD: 3.09, region: 'Africa' },
  { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', country: 'Tanzania', flag: '🇹🇿', rateToUSD: 2680.0, region: 'Africa' },
  { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', country: 'Uganda', flag: '🇺🇬', rateToUSD: 3670.0, region: 'Africa' },
  { code: 'XAF', name: 'Central African CFA', symbol: 'FCFA', country: 'Cameroon, Gabon, Congo, Chad, CAR', flag: '🇨🇲', rateToUSD: 605.0, region: 'Africa' },
  { code: 'XOF', name: 'West African CFA', symbol: 'CFA', country: 'Senegal, Ivory Coast, Mali, Benin, Togo', flag: '🇸🇳', rateToUSD: 605.0, region: 'Africa' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', country: 'South Africa', flag: '🇿🇦', rateToUSD: 17.65, region: 'Africa', isPopular: true },
  { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', country: 'Zambia', flag: '🇿🇲', rateToUSD: 26.8, region: 'Africa' },
  { code: 'ZWG', name: 'Zimbabwe Gold', symbol: 'ZiG', country: 'Zimbabwe', flag: '🇿🇼', rateToUSD: 27.2, region: 'Africa' }
];

const CALCULATORS = [
  {
    id: 'standard',
    slug: 'standard',
    title: 'Standard Tape Calculator',
    shortTitle: 'Standard Tape',
    category: 'math',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>`,
    description: 'Modern tape arithmetic calculator with memory store, continuous paper roll history, and keyboard hotkeys.',
    tags: ['math', 'tape', 'arithmetic', 'basic', 'sum', 'add', 'subtract', 'multiply', 'divide'],
    formulaTitle: 'Basic Arithmetic Operations',
    formulaText: 'Standard operator precedence (BODMAS / PEMDAS) evaluated with high floating-point precision: a + b, a - b, a × b, a ÷ b.',
    faqs: [
      { q: 'How does the tape feature work?', a: 'Every calculation you submit is appended to the running paper roll on the right. You can inspect your steps, copy individual totals, or clear the tape anytime.' },
      { q: 'Can I use my computer keyboard?', a: 'Yes! Use numbers 0-9, +, -, *, /, Enter for equals, Backspace to delete, and Escape to clear.' }
    ]
  },
  {
    id: 'income-tax',
    slug: 'income-tax',
    title: 'Income Tax Calculator (New vs Old Regime)',
    shortTitle: 'Income Tax',
    category: 'financial',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line><line x1="12" y1="14" x2="12" y2="18"></line><line x1="8" y1="16" x2="16" y2="16"></line></svg>`,
    description: 'Calculate Indian income tax under the latest New Tax Regime (Section 115BAC) and Old Tax Regime with side-by-side comparison, Section 87A rebate, and deduction optimization.',
    tags: ['income tax', 'tax calculator', 'new regime', 'old regime', 'section 115bac', '87a rebate', '80c', '80d', 'hra', 'salary tax', 'itr'],
    formulaTitle: 'Indian Income Tax Slabs & Section 115BAC Provisions',
    formulaText: 'New Regime: 0–3L (0%), 3L–7L (5%), 7L–10L (10%), 10L–12L (15%), 12L–15L (20%), >15L (30%) + ₹75,000 Standard Deduction & Section 87A Full Rebate up to ₹7,00,000 taxable income.\nOld Regime: 0–2.5L (0%), 2.5L–5L (5%), 5L–10L (20%), >10L (30%) + ₹50,000 Standard Deduction + 80C (₹1.5L), 80D (₹25k-1L), 24b (₹2L), HRA & Section 87A rebate up to ₹5,00,000.',
    faqs: [
      { q: 'What is the default tax regime for FY 2024-25 and FY 2025-26?', a: 'The New Tax Regime under Section 115BAC is the default regime in India. However, taxpayers can still choose the Old Tax Regime if their total eligible deductions (80C, 80D, HRA, home loan interest) exceed the threshold.' },
      { q: 'Is there zero tax up to ₹7.75 Lakhs in the New Tax Regime?', a: 'Yes! For salaried individuals, a standard deduction of ₹75,000 is deducted from gross salary. If the remaining net taxable income is ₹7,00,000 or less, Section 87A provides a 100% tax rebate (up to ₹25,000), resulting in zero net income tax.' },
      { q: 'How does the calculator compare New vs Old Tax Regime?', a: 'Our engine computes your tax liability under both regimes concurrently, analyzes your deductions, and gives you an explicit recommendation showing exactly how much money you save by choosing the optimal regime.' }
    ]
  },
  {
    id: 'pension',
    slug: 'pension',
    title: 'Pension & Retirement Calculator (EPF, EPS & NPS)',
    shortTitle: 'Pension & EPF/NPS',
    category: 'financial',
    badge: 'Featured',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path><circle cx="12" cy="12" r="10"></circle></svg>`,
    description: 'Estimate your monthly retirement pension and lumpsum wealth across Indian pension systems: Employees\' Provident Fund (EPF 8.25%), Employees\' Pension Scheme (EPS-95), and National Pension System (NPS).',
    tags: ['pension', 'epf', 'eps', 'nps', 'retirement', 'provident fund', 'pfrda', 'epfo', 'annuity', 'superannuation'],
    formulaTitle: 'EPF Compounding & EPS-95 Statutory Pension Formula',
    formulaText: 'EPF Corpus = Monthly Contrib (12% Employee + 3.67% Employer) Compounded Annually at 8.25% p.a.\nEPS Monthly Pension = (Pensionable Salary × Pensionable Service) / 70 (capped at ₹15,000 basic ceiling, with 2 bonus years for 20+ yrs service).\nNPS Pension = Total Corpus at 60 → Min 40% Annuity (Monthly Pension = Annuity Corpus × Rate / 12) + 60% Tax-Free Lump Sum.',
    faqs: [
      { q: 'What is the difference between EPF and EPS under EPFO?', a: 'Of the employer\'s 12% contribution, 8.33% goes toward the Employees\' Pension Scheme (EPS) to provide a lifelong monthly pension from age 58, while 3.67% (plus employee\'s full 12%) goes into the EPF interest-earning lump sum corpus.' },
      { q: 'How is EPS pension calculated at retirement?', a: 'Under the EPS-95 rules, Monthly Pension = (Pensionable Salary × Pensionable Service) / 70. The statutory pensionable salary is capped at ₹15,000/month. If you complete 20 or more years of service, 2 bonus years are added.' },
      { q: 'What are the rules for NPS withdrawal at age 60?', a: 'Under PFRDA regulations, you can withdraw up to 60% of your accumulated NPS corpus as a 100% tax-free lump sum. The remaining minimum 40% must be invested in an annuity to receive guaranteed monthly pension payouts.' }
    ]
  },
  {
    id: 'mortgage',
    slug: 'mortgage',
    title: 'Home Loan & Mortgage Calculator India (RBI & Tax Benefits)',
    shortTitle: 'Home Loan EMI',
    category: 'financial',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    description: 'Calculate home loan EMI per Reserve Bank of India (RBI) monthly reducing balance rules with Section 24(b) interest deduction (up to ₹2 Lakhs) and Section 80C principal deduction (up to ₹1.5 Lakhs).',
    tags: ['home loan', 'mortgage', 'emi', 'housing loan', 'rbi', 'section 24b', 'section 80c', 'tax benefit', 'amortization', 'interest'],
    formulaTitle: 'RBI Monthly Reducing Balance Formula & Indian Tax Deductions',
    formulaText: '1. Monthly Home Loan EMI:\n   EMI = P × [ r(1 + r)^n ] / [ (1 + r)^n – 1 ]\n   Where P = Principal Loan, r = Monthly Interest Rate (Annual Rate / 12 / 100), n = Tenure in Months.\n\n2. Section 24(b) Income Tax Deduction:\n   Claim up to ₹2,00,000 per financial year against interest paid on home loan for a self-occupied property.\n\n3. Section 80C Principal Repayment Deduction:\n   Claim up to ₹1,50,000 per financial year against principal repayment component under the Old Tax Regime.',
    faqs: [
      { q: 'What method do Indian banks use to calculate Home Loan EMI?', a: 'Per Reserve Bank of India (RBI) guidelines, scheduled commercial banks and housing finance companies (HFCs) must calculate home loan interest using the Monthly Reducing Balance method, where interest is charged only on the outstanding principal at the start of each month.' },
      { q: 'What income tax benefits are available on home loans in India?', a: 'Under the Income Tax Act, borrowers can claim: 1) Section 24(b): Up to ₹2,00,000 per year on home loan interest paid for a self-occupied property. 2) Section 80C: Up to ₹1,50,000 per year for principal repayment (under the Old Tax Regime).' },
      { q: 'Are there prepayment penalties on home loans in India?', a: 'As per RBI Master Directions, banks and housing finance companies cannot levy any prepayment penalty or foreclosure charges on floating-rate individual home loans.' }
    ]
  },
  {
    id: 'currency',
    slug: 'currency',
    title: 'Global Currency Converter (RBI Reference Rates)',
    shortTitle: 'Currency Converter',
    category: 'financial',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><line x1="12" y1="18" x2="12" y2="6"></line></svg>`,
    description: 'Instant conversion between 150+ world currencies with mid-market reference rates, inverse cross rates, and FEMA Liberalised Remittance Scheme (LRS) guidance.',
    tags: ['currency', 'exchange', 'forex', 'dollar', 'euro', 'rupee', 'inr', 'dirham', 'pound', 'yen', 'lrs', 'rbi'],
    formulaTitle: 'Mid-Market Cross Rate Formula & FEMA Guidelines',
    formulaText: 'Target Amount = (Base Amount / Base Currency USD Rate) × Target Currency USD Rate\nInverse Rate = 1 / Direct Rate.\nLiberalised Remittance Scheme (LRS): Under FEMA regulations, resident individuals can remit up to USD 250,000 per financial year overseas for permitted transactions.',
    faqs: [
      { q: 'Are all recognized countries included in the converter?', a: 'Yes! We support 150+ currencies across the Americas, Europe, Asia, Africa, Middle East, and Oceania with active conversion rates.' },
      { q: 'What is the Indian FEMA limit for sending money abroad?', a: 'Under the RBI Liberalised Remittance Scheme (LRS), resident individuals can freely remit up to USD 250,000 (or equivalent) per financial year for overseas education, travel, medical treatment, or investment.' }
    ]
  },
  {
    id: 'sip',
    slug: 'sip',
    title: 'SIP Calculator India – Calculate Mutual Fund SIP Returns',
    shortTitle: 'SIP Calculator India',
    category: 'financial',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`,
    description: 'Calculate future mutual fund SIP returns in India. Features Annuity Due and Ordinary Annuity timing, annual step-up top-up, inflation-adjusted purchasing power, capital gains tax guidance, and multi-scenario comparison under SEBI/AMFI guidelines.',
    tags: ['sip', 'sip calculator', 'mutual funds', 'amfi', 'sebi', 'step up sip', 'equity funds', 'nifty 50', 'compound interest', 'wealth', 'wealth creation', 'inflation adjusted'],
    formulaTitle: 'Indian Mutual Fund SIP Mathematical Formulations (SEBI & AMFI Benchmark)',
    formulaText: '1. Beginning-of-Month SIP (Annuity Due):\n   M = P × [((1 + i)^n – 1) / i] × (1 + i)\n   Where P = Monthly investment, i = Monthly return rate (r / 12 / 100), n = Total monthly instalments. Used for standard Indian auto-debit dates (1st–10th) where instalments compound for the full month.\n\n2. End-of-Month SIP (Ordinary Annuity):\n   M = P × [((1 + i)^n – 1) / i]\n   Where instalments are credited at the close of each monthly cycle.\n\n3. Annual Step-Up SIP:\n   Monthly instalment for year y: P(y) = P_1 × (1 + s)^(y – 1), where s = annual step-up percentage. Each instalment compounds across its remaining tenure.\n\n4. Inflation-Adjusted Future Value (Purchasing Power):\n   Real FV = M / (1 + inflation_rate)^T, where T = total years (n / 12), benchmarking standard 6.0% p.a. Indian CPI.',
    faqs: [
      { q: 'What is the difference between Beginning-of-Month and End-of-Month SIP?', a: 'In India, most mutual fund SIPs are scheduled via NACH mandate at the start or early days of the month (e.g. 1st, 5th, or 10th). This corresponds to an Annuity Due model where your money compounds from day one of that month. An End-of-Month (Ordinary Annuity) assumption invests at month-end, earning returns starting only in the following month.' },
      { q: 'Is SIP investment guaranteed to deliver positive returns?', a: 'No. As per SEBI and AMFI guidelines, mutual fund investments are subject to market risks. SIP is a disciplined investment methodology (Rupee Cost Averaging) that mitigates market timing risk, but it does NOT guarantee fixed returns. Actual returns depend on market cycles, NAV fluctuations, and fund performance.' },
      { q: 'How does an Annual Step-Up (Top-Up) SIP work?', a: 'A Step-Up SIP increases your monthly contribution by a specified percentage (e.g. 10%) every year in line with your annual salary increment. Over a 15-to-20-year horizon, even a 5% to 10% annual step-up can significantly boost your total maturity corpus compared to a flat SIP.' },
      { q: 'How are Mutual Fund SIP returns taxed in India?', a: 'Under the Finance Act 2024:\n• Equity Mutual Funds (>65% domestic equity): Long-Term Capital Gains (LTCG, held > 12 months) are taxed at 12.5% on gains exceeding ₹1.25 Lakhs per financial year (Section 112A). Short-Term Capital Gains (STCG, held ≤ 12 months) are taxed at 20% (Section 111A).\n• Debt Mutual Funds: Taxed at your applicable income tax slab rate (Section 50AA).\n• Note: In a SIP, each monthly instalment has its own 12-month holding clock (FIFO principle).' },
      { q: 'What costs and charges reduce actual investor returns?', a: 'Actual mutual fund returns are net of Total Expense Ratio (TER, ranging from 0.5% to 2.25% p.a.), stamp duty (0.005% on purchase), exit loads (typically 1% if redeemed within 1 year), and Securities Transaction Tax (STT, 0.001% on equity redemption).' },
      { q: 'Why is inflation adjustment important in retirement planning?', a: 'Due to inflation, ₹50 Lakhs in 15 or 20 years will not buy the same basket of goods and services it buys today. At an average Indian CPI inflation of 6.0% p.a., prices double approximately every 12 years. Our calculator computes your real purchasing power so you can target an adequate inflation-hedged corpus.' }
    ]
  },
  {
    id: 'loan',
    slug: 'loan',
    title: 'Loan EMI Calculator (RBI Reducing Balance Method)',
    shortTitle: 'Loan EMI',
    category: 'financial',
    badge: 'Featured',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><line x1="12" y1="18" x2="12" y2="6"></line></svg>`,
    description: 'Calculate Equated Monthly Installment (EMI) for personal, car, and education loans using the RBI-mandated monthly reducing balance method with milestone amortization schedule.',
    tags: ['loan', 'emi', 'car loan', 'personal loan', 'interest', 'debt', 'rbi', 'reducing balance'],
    formulaTitle: 'RBI-Mandated Monthly Reducing Balance Formula',
    formulaText: 'EMI = [ P × r × (1 + r)^n ] / [ (1 + r)^n – 1 ]\nWhere P = Loan Amount, r = Monthly Interest Rate (Annual Rate / 12 / 100), n = Tenure in Months.\nOutstanding Balance after month m: B_m = P(1 + r)^m – EMI × [ ((1 + r)^m – 1) / r ].',
    faqs: [
      { q: 'What is reducing balance EMI vs flat interest rate in India?', a: 'In a flat rate loan, interest is charged on the initial principal throughout the tenure, making it significantly more expensive. In the RBI-mandated reducing balance method, interest is calculated only on the remaining loan principal, reducing your interest burden as you make repayments.' },
      { q: 'Can Indian banks charge foreclosure penalties on floating loans?', a: 'No. Per Reserve Bank of India (RBI) notifications, banks and NBFCs cannot charge foreclosure or prepayment fees on floating-rate term loans sanctioned to individual borrowers.' }
    ]
  },
  {
    id: 'compound-interest',
    slug: 'compound-interest',
    title: 'Fixed Deposit (FD) & Compound Interest Calculator',
    shortTitle: 'FD & Compound Interest',
    category: 'financial',
    badge: 'Essential',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    description: 'Calculate compound interest and Bank Fixed Deposit (FD) maturity per RBI Master Directions (Quarterly compounding) and PPF (Annual compounding), with Section 194A TDS threshold alerts.',
    tags: ['fixed deposit', 'fd calculator', 'compound interest', 'savings', 'rbi', 'tds', 'section 194a', 'ppf', 'growth', 'deposit'],
    formulaTitle: 'RBI Quarterly Compounding & Discrete Compound Growth',
    formulaText: '1. Indian Bank Fixed Deposit (RBI Mandate - Quarterly Compounding):\n   A = P × (1 + r / 4)^(4 × t)\n\n2. Discrete Compounding with Periodic Additions:\n   A = P(1 + r/n)^(nt) + PMT × ∑ (1 + r/n)^(n × t_k)\n   Where n = 4 for Indian Bank FDs & RDs, n = 1 for PPF & Sukanya Samriddhi.\n\n3. Section 194A TDS Threshold:\n   10% TDS applies if total bank deposit interest in a financial year exceeds ₹40,000 (₹50,000 for senior citizens under Section 80TTB).',
    faqs: [
      { q: 'How often do Indian banks compound interest on Fixed Deposits?', a: 'Per Reserve Bank of India (RBI) Master Direction on Interest Rates on Deposits, Indian Scheduled Commercial Banks compound interest on domestic term deposits on a Quarterly basis (every 3 months).' },
      { q: 'When is TDS deducted on Bank Fixed Deposits under Indian rules?', a: 'Under Section 194A of the Income Tax Act, banks deduct 10% TDS if interest income across all branch deposits exceeds ₹40,000 in a financial year (₹50,000 for senior citizens). If your total income is below the taxable threshold, you can submit Form 15G (or Form 15H for senior citizens) to avoid TDS.' },
      { q: 'How does PPF compounding differ from Bank FDs?', a: 'Public Provident Fund (PPF) interest is calculated monthly on the minimum balance between the 5th and the last day of the month, but is compounded and credited Annually at the end of the financial year (March 31).' }
    ]
  },
  {
    id: 'lease',
    slug: 'lease',
    title: 'Car Lease & Auto Loan Comparison Calculator',
    shortTitle: 'Car Lease & Auto Loan',
    category: 'financial',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`,
    description: 'Compare Indian Auto Loan EMI (RBI reducing balance) versus Corporate Car Lease under Section 17(2) employer salary packaging to evaluate tax savings and monthly cash flow.',
    tags: ['car lease', 'auto loan', 'car emi', 'corporate lease', 'salary packaging', 'section 17(2)', 'tax benefit'],
    formulaTitle: 'Corporate Car Lease vs RBI Reducing Balance Auto Loan',
    formulaText: '1. Monthly Lease Rental = Depreciation Fee + Finance Fee\n   Depreciation = (Net Capitalized Cost – Residual Value) / Months\n   Finance Fee = (Net Capitalized Cost + Residual Value) × Money Factor\n\n2. Comparative Auto Loan EMI: EMI = P × [ r(1+r)^n ] / [ (1+r)^n – 1 ] (RBI Reducing Balance Method)\n\n3. Section 17(2) Corporate Tax Shield:\n   Annual Tax Saved ≈ Monthly Lease Rental × 12 × Tax Slab Rate (30% + 4% cess = 31.2%).',
    faqs: [
      { q: 'How does a corporate car lease save tax in India?', a: 'Under Rule 3 of Section 17(2) of the Indian Income Tax Act, lease rentals paid by an employer via salary sacrifice are deducted before calculating your taxable income. Only a modest statutory perquisite value (₹1,800 to ₹2,400/month depending on engine capacity) is added to your taxable income, saving up to 30%+ in income tax.' },
      { q: 'Should I choose an Auto Loan or a Car Lease in India?', a: 'If your employer offers a corporate car lease policy and you are in the 20% or 30% tax slab, a car lease offers substantial tax savings. If buying individually, an RBI-regulated reducing balance auto loan gives you full vehicle ownership with no corporate restrictions.' }
    ]
  },
  {
    id: 'scientific',
    slug: 'scientific',
    title: 'Scientific Calculator',
    shortTitle: 'Scientific',
    category: 'math',
    badge: 'Advanced',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg>`,
    description: 'Trigonometry (sin, cos, tan), logarithmic functions (log, ln), exponents, powers, roots, and mathematical constants.',
    tags: ['scientific', 'trig', 'sin', 'cos', 'tan', 'log', 'ln', 'exponent', 'pi', 'roots'],
    formulaTitle: 'Scientific & Transcendental Functions',
    formulaText: 'Real trigonometric functions in Degree and Radian modes, natural logarithms (base e), common logarithms (base 10), and factorial n! evaluations.',
    faqs: [
      { q: 'How do I switch between DEG and RAD mode?', a: 'Click the mode button located above the trigonometric keypads to toggle angle measurement instantly.' }
    ]
  },
  {
    id: 'percentage',
    slug: 'percentage',
    title: 'Percentage Calculator',
    shortTitle: 'Percentage',
    category: 'percentage',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`,
    description: 'All-in-one percentage tool: calculate percentage of values, proportion ratios, and percentage increases or decreases.',
    tags: ['percentage', 'percent', 'fraction', 'ratio', 'increase', 'decrease'],
    formulaTitle: 'Percentage Relations',
    formulaText: 'Percentage = (Value / Total) × 100\nPercentage Change = ((New Value - Old Value) / |Old Value|) × 100.',
    faqs: [
      { q: 'How is percentage change calculated?', a: 'Subtract the original value from the new value, divide the difference by the original value, then multiply by 100%.' }
    ]
  },
  {
    id: 'fractions',
    slug: 'fractions',
    title: 'Fraction Calculator',
    shortTitle: 'Fractions',
    category: 'math',
    badge: 'Essential',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><circle cx="12" cy="6" r="2"></circle><circle cx="12" cy="18" r="2"></circle></svg>`,
    description: 'Add, subtract, multiply, and divide fractions with automated common denominator finding and mixed number reduction.',
    tags: ['fraction', 'numerator', 'denominator', 'mixed number', 'math', 'reduce'],
    formulaTitle: 'Fraction Arithmetic',
    formulaText: 'a/b + c/d = (ad + bc) / bd\na/b × c/d = (ac) / (bd)\na/b ÷ c/d = (ad) / (bc)',
    faqs: [
      { q: 'Does this calculator reduce fractions automatically?', a: 'Yes! It calculates the greatest common divisor (GCD) and reduces the fraction to lowest terms, providing both improper fraction and mixed number outputs.' }
    ]
  },
  {
    id: 'bmi',
    slug: 'bmi',
    title: 'BMI & Body Composition Calculator',
    shortTitle: 'BMI Calculator',
    category: 'health',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"></circle><path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2"></path></svg>`,
    description: 'Check your Body Mass Index (BMI) using WHO classifications with metric or imperial measurements and healthy weight ranges.',
    tags: ['bmi', 'body mass', 'weight', 'health', 'fitness', 'obesity', 'underweight'],
    formulaTitle: 'WHO Body Mass Index Formula',
    formulaText: 'Metric: BMI = weight (kg) / [height (m)]²\nImperial: BMI = 703 × weight (lbs) / [height (inches)]²',
    faqs: [
      { q: 'What is a healthy BMI range?', a: 'According to the World Health Organization, a normal healthy BMI ranges between 18.5 and 24.9.' },
      { q: 'Does BMI distinguish between muscle and fat?', a: 'BMI does not differentiate between lean muscle mass and fat tissue. Very athletic or muscular individuals may register higher BMI scores.' }
    ]
  },
  {
    id: 'calorie',
    slug: 'calorie',
    title: 'Calorie & TDEE Macro Calculator',
    shortTitle: 'Calorie & TDEE',
    category: 'health',
    badge: 'Featured',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    description: 'Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) with macro targets for weight loss or muscle gain.',
    tags: ['calorie', 'tdee', 'bmr', 'macro', 'diet', 'nutrition', 'weight loss'],
    formulaTitle: 'Mifflin-St Jeor BMR Equation',
    formulaText: 'Men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5\nWomen: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161\nTDEE = BMR × Activity Factor.',
    faqs: [
      { q: 'What is TDEE?', a: 'TDEE stands for Total Daily Energy Expenditure—the total amount of calories you burn each day through basal metabolism, daily activities, and exercise.' }
    ]
  },
  {
    id: 'age',
    slug: 'age',
    title: 'Age & Milestone Countdown',
    shortTitle: 'Age Calculator',
    category: 'datetime',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>`,
    description: 'Discover your exact age in years, months, and days, total days lived, day of the week you were born, and days until your next birthday.',
    tags: ['age', 'birthday', 'date', 'milestone', 'days lived'],
    formulaTitle: 'Calendar Date Differential',
    formulaText: 'Calculates the exact elapsed chronological time accounting for variable month lengths and leap years.',
    faqs: [
      { q: 'Does this calculate leap years accurately?', a: 'Yes, full calendar Gregorian leap years are accounted for in day and milestone calculations.' }
    ]
  },
  {
    id: 'discount',
    slug: 'discount',
    title: 'Discount & Sales Tax Calculator',
    shortTitle: 'Discount & Tax',
    category: 'percentage',
    badge: 'Essential',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
    description: 'Calculate final checkout prices with percentage discounts, coupons, and local sales tax applied.',
    tags: ['discount', 'sale', 'shopping', 'tax', 'coupon', 'savings'],
    formulaTitle: 'Discount & Tax Formula',
    formulaText: 'Discounted Price = Original Price × (1 – Discount % / 100) – Coupon\nFinal Price = Discounted Price × (1 + Tax % / 100)',
    faqs: [
      { q: 'Is sales tax applied before or after the discount?', a: 'In standard retail, sales tax is applied to the discounted sale price.' }
    ]
  },
  {
    id: 'length-converter',
    slug: 'length-converter',
    title: 'Length & Distance Converter',
    shortTitle: 'Length Converter',
    category: 'converters',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"></line><line x1="6" y1="8" x2="6" y2="12"></line><line x1="10" y1="9" x2="10" y2="12"></line><line x1="14" y1="8" x2="14" y2="12"></line><line x1="18" y1="9" x2="18" y2="12"></line></svg>`,
    description: 'Convert length and distance between meters, feet, inches, kilometers, miles, centimeters, yards, and millimeters across metric and imperial systems.',
    tags: ['length converter', 'distance converter', 'meters to feet', 'feet to meters', 'inches to cm', 'miles to km', 'yards', 'millimeters'],
    formulaTitle: 'Standard Metric & Imperial Length Ratios',
    formulaText: '1 Meter (m) = 3.28084 Feet (ft)\n1 Inch (in) = 2.54 Centimeters (cm) exactly\n1 Mile (mi) = 1.609344 Kilometers (km)\n1 Yard (yd) = 0.9144 Meters',
    faqs: [
      { q: 'How many inches are in a foot?', a: 'There are exactly 12 inches in one foot (1 ft = 12 in = 30.48 cm).' },
      { q: 'How do I convert kilometers to miles?', a: 'Multiply the kilometer value by 0.621371 (e.g. 10 km × 0.621371 = 6.21371 miles).' }
    ]
  },
  {
    id: 'volume-converter',
    slug: 'volume-converter',
    title: 'Volume & Liquid Capacity Converter',
    shortTitle: 'Volume Converter',
    category: 'converters',
    badge: 'Essential',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2h10v3H7z"></path><path d="M10 5v5a7 7 0 0 0-4 6.3V20a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3.7A7 7 0 0 0 14 10V5"></path></svg>`,
    description: 'Convert volume and liquid capacity between liters, milliliters, US gallons, quarts, pints, cups, fluid ounces, and cubic meters.',
    tags: ['volume converter', 'liquid converter', 'liters to gallons', 'gallons to liters', 'milliliters', 'cups', 'fluid ounces', 'quarts', 'pints'],
    formulaTitle: 'Liquid Capacity & Volume Standards',
    formulaText: '1 US Liquid Gallon = 3.78541 Liters\n1 Liter (L) = 1,000 Milliliters (mL) = 0.001 m³\n1 US Cup = 236.588 mL\n1 US Fluid Ounce (fl oz) = 29.5735 mL',
    faqs: [
      { q: 'How many milliliters are in a liter?', a: 'There are exactly 1,000 milliliters in one liter (1 L = 1,000 mL).' },
      { q: 'How many cups are in a US gallon?', a: 'There are 16 US cups in one US gallon (4 quarts = 8 pints = 16 cups).' }
    ]
  },
  {
    id: 'weight-converter',
    slug: 'weight-converter',
    title: 'Weight & Mass Converter',
    shortTitle: 'Weight Converter',
    category: 'converters',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h12"></path><path d="M12 2v16"></path><path d="m3 7 3 5 3-5Z"></path><path d="m15 7 3 5 3-5Z"></path></svg>`,
    description: 'Convert weight and mass between kilograms, grams, milligrams, pounds (lbs), ounces (oz), and US/metric tons with NIST precision.',
    tags: ['weight converter', 'mass converter', 'kg to lbs', 'lbs to kg', 'grams to ounces', 'milligrams', 'metric tons', 'avoirdupois'],
    formulaTitle: 'NIST Standard Avoirdupois Mass Standards',
    formulaText: '1 Pound (lb) = 0.45359237 Kilograms (kg) exactly\n1 Kilogram (kg) = 2.20462 Pounds (lb) = 1,000 Grams (g)\n1 Ounce (oz) = 28.349523 Grams (g)\n1 Metric Ton (t) = 1,000 kg',
    faqs: [
      { q: 'How do you convert kilograms to pounds?', a: 'Multiply kilograms by 2.20462 (e.g. 70 kg × 2.20462 = 154.32 lbs).' },
      { q: 'How many ounces are in a pound?', a: 'There are exactly 16 avoirdupois ounces in one pound (1 lb = 16 oz).' }
    ]
  },
  {
    id: 'temperature-converter',
    slug: 'temperature-converter',
    title: 'Temperature Converter',
    shortTitle: 'Temperature',
    category: 'converters',
    badge: 'Science',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>`,
    description: 'Convert temperature scales between Celsius (°C), Fahrenheit (°F), and absolute thermodynamic Kelvin (K).',
    tags: ['temperature converter', 'celsius to fahrenheit', 'fahrenheit to celsius', 'kelvin', 'temp conversion', 'weather'],
    formulaTitle: 'Thermodynamic Temperature Formulas',
    formulaText: 'Fahrenheit: °F = (°C × 9/5) + 32\nCelsius: °C = (°F - 32) × 5/9\nKelvin: K = °C + 273.15',
    faqs: [
      { q: 'What temperature is the same in Celsius and Fahrenheit?', a: '-40 degrees is the unique intersection point where -40°C equals -40°F.' },
      { q: 'What is absolute zero?', a: 'Absolute zero is 0 Kelvin (-273.15°C or -459.67°F), the theoretical lowest possible temperature.' }
    ]
  },
  {
    id: 'area-converter',
    slug: 'area-converter',
    title: 'Area & Land Measurement Converter',
    shortTitle: 'Area Converter',
    category: 'converters',
    badge: 'Land',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>`,
    description: 'Convert land and surface areas between square meters, square feet, acres, hectares, square kilometers, and square yards.',
    tags: ['area converter', 'land converter', 'square feet to square meters', 'acres to hectares', 'sq ft', 'hectares', 'real estate area'],
    formulaTitle: 'Land Measure & Square Conversion Factors',
    formulaText: '1 Acre = 43,560 Square Feet = 4,046.86 Square Meters\n1 Hectare = 10,000 Square Meters = 2.47105 Acres\n1 Square Meter (m²) = 10.7639 Square Feet (ft²)',
    faqs: [
      { q: 'How many square feet are in an acre?', a: 'One acre equals exactly 43,560 square feet (approx. 4,046.86 m²).' },
      { q: 'What is the difference between an acre and a hectare?', a: 'A hectare is roughly 2.47 times larger than an acre (1 hectare = 10,000 m², whereas 1 acre ≈ 4,047 m²).' }
    ]
  },
  {
    id: 'speed-converter',
    slug: 'speed-converter',
    title: 'Speed & Velocity Converter',
    shortTitle: 'Speed Converter',
    category: 'converters',
    badge: 'Physics',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"></path><path d="m4.93 4.93 2.83 2.83"></path><path d="M2 12h4"></path><path d="m4.93 19.07 2.83-2.83"></path><circle cx="12" cy="12" r="3"></circle><path d="M19.07 4.93l-2.83 2.83"></path><path d="M22 12h-4"></path></svg>`,
    description: 'Convert speed and velocity between kilometers per hour (km/h), miles per hour (mph), meters per second (m/s), and nautical knots.',
    tags: ['speed converter', 'velocity converter', 'kmh to mph', 'mph to kmh', 'knots', 'meters per second', 'wind speed', 'car speed'],
    formulaTitle: 'Velocity & Speed Conversion Factors',
    formulaText: '1 Mile per hour (mph) = 1.609344 km/h = 0.44704 m/s\n1 Nautical Knot = 1.852 km/h = 1.15078 mph\n1 Meter per second (m/s) = 3.6 km/h = 2.23694 mph',
    faqs: [
      { q: 'How fast is 1 knot in mph and km/h?', a: '1 knot equals 1.852 km/h or approximately 1.15078 miles per hour (1 nautical mile per hour).' },
      { q: 'How do you convert km/h to mph?', a: 'Divide the km/h value by 1.609344 (or multiply by 0.621371).' }
    ]
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    title: 'Word Counter & Character Counter',
    shortTitle: 'Word Counter',
    category: 'tools',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    description: 'Instant word, character, sentence, and paragraph counter with reading time, speaking time, and case converter tools.',
    tags: ['word counter', 'character counter', 'text analyzer', 'words', 'letters', 'sentences', 'paragraphs', 'reading time', 'case converter'],
    formulaTitle: 'Text Metric Metrics & Reading Speed',
    formulaText: 'Words are split by whitespace boundaries; reading time is computed at 225 words per minute (wpm), and speaking time at 130 wpm.',
    faqs: [
      { q: 'Is my text private?', a: 'Yes! 100% of your text is processed locally in your browser. Nothing is ever uploaded or saved on any server.' },
      { q: 'What is the standard reading speed used?', a: 'We use the industry standard 225 words per minute for adult silent reading and 130 words per minute for speech.' }
    ]
  },
  {
    id: 'tip',
    slug: 'tip',
    title: 'Tip & Bill Split Calculator',
    shortTitle: 'Tip Splitter',
    category: 'tools',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>`,
    description: 'Quickly calculate the gratuity tip and divide the restaurant or bar bill evenly among group members.',
    tags: ['tip', 'bill split', 'restaurant', 'gratuity', 'dining'],
    formulaTitle: 'Tip & Split Calculation',
    formulaText: 'Tip Amount = Bill × (Tip % / 100)\nTotal Bill = Bill + Tip Amount\nPer Person = Total Bill / Number of People',
    faqs: [
      { q: 'What is a typical tipping percentage?', a: 'In the United States and Canada, 15% to 20% is the standard gratuity for good restaurant service.' }
    ]
  },
  {
    id: 'salary',
    slug: 'salary',
    title: 'Salary & Hourly Wage Converter',
    shortTitle: 'Salary Converter',
    category: 'tools',
    badge: 'Featured',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    description: 'Convert between hourly wages, weekly pay, bi-weekly paychecks, monthly earnings, and annual salary.',
    tags: ['salary', 'wage', 'hourly', 'paycheck', 'income', 'job'],
    formulaTitle: 'Standard Work Year Proportions',
    formulaText: 'Annual = Hourly Rate × Hours per Week × Weeks per Year (Standard: 52 weeks = 2,080 working hours).',
    faqs: [
      { q: 'How many work hours are in a standard year?', a: 'A standard full-time year with 40 hours per week across 52 weeks equals 2,080 working hours.' }
    ]
  },
  {
    id: 'data-storage',
    slug: 'data-storage',
    title: 'Data Storage & Download Time Calculator',
    shortTitle: 'Data Storage',
    category: 'tools',
    badge: 'Popular',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    description: 'Convert storage sizes (Bytes, KB, MB, GB, TB) in Decimal (1000) and Binary (1024) bases, with download time estimation.',
    tags: ['data', 'bytes', 'mb', 'gb', 'tb', 'storage', 'download', 'bandwidth'],
    formulaTitle: 'Digital Storage Units',
    formulaText: 'Binary: 1 KiB = 1,024 Bytes | 1 MiB = 1,024 KiB | 1 GiB = 1,024 MiB\nDecimal: 1 KB = 1,000 Bytes | 1 MB = 1,000 KB | 1 GB = 1,000 MB',
    faqs: [
      { q: 'Why do hard drives show less space than advertised?', a: 'Drive manufacturers use decimal notation (1 GB = 1,000,000,000 bytes), while operating systems measure capacity in binary (1 GiB = 1,073,741,824 bytes), creating an apparent ~7% difference.' }
    ]
  }
];

// Helper definitions for Converters and Other Tools submenus
const CONVERTER_UNITS = [
  { id: 'length', slug: 'length-converter', name: 'Length Converter', sub: 'Meters, feet, miles, inches, cm', icon: '📏' },
  { id: 'volume', slug: 'volume-converter', name: 'Volume Converter', sub: 'Liters, gallons, milliliters, cups', icon: '🧪' },
  { id: 'weight', slug: 'weight-converter', name: 'Weight Converter', sub: 'Kilograms, pounds, grams, ounces', icon: '⚖️' },
  { id: 'temperature', slug: 'temperature-converter', name: 'Temperature Converter', sub: 'Celsius, Fahrenheit, Kelvin', icon: '🌡️' },
  { id: 'area', slug: 'area-converter', name: 'Area Converter', sub: 'Sq meters, sq feet, acres, hectares', icon: '📐' },
  { id: 'speed', slug: 'speed-converter', name: 'Speed Converter', sub: 'km/h, mph, m/s, knots', icon: '⚡' }
];

const OTHER_TOOLS = [
  { slug: 'word-counter', name: 'Word Counter', sub: 'Real-time text words & reading time', icon: '📝' },
  { slug: 'word-counter', name: 'Character Counter', sub: 'Letters, spaces & paragraph metrics', icon: '🔤' },
  { slug: 'age', name: 'Age Calculator', sub: 'Exact age, days lived, next birthday', icon: '🎂' },
  { slug: 'tip', name: 'Tip & Bill Splitter', sub: 'Split bill and tax evenly among group', icon: '🧾' },
  { slug: 'salary', name: 'Salary Converter', sub: 'Hourly wage to annual gross salary', icon: '💼' },
  { slug: 'data-storage', name: 'Data Storage', sub: 'Bytes, GB, TB & download bandwidth', icon: '💾' }
];

// Central mapping for upgraded standalone calculator pages
const STANDALONE_CALCULATOR_PAGES = {
  'income-tax': '/income-tax',
  'sip': '/sip-calculator',
  'pension': '/pension-calculator',
  'loan': '/loan-calculator',
  'mortgage': '/mortgage-calculator',
  'compound-interest': '/compound-interest',
  'lease': '/lease-calculator',
  'salary': '/salary-calculator',
  'currency': '/currency-converter',
  'standard': '/standard-calculator',
  'scientific': '/scientific-calculator',
  'percentage': '/percentage-calculator',
  'fractions': '/fractions-calculator',
  'discount': '/discount-calculator',
  'calorie': '/calorie-calculator',
  'age': '/age-calculator',
  'length-converter': '/length-converter',
  'volume-converter': '/volume-converter',
  'weight-converter': '/weight-converter',
  'temperature-converter': '/temperature-converter',
  'area-converter': '/area-converter',
  'speed-converter': '/speed-converter',
  'data-storage': '/data-storage-converter',
  'data-storage-converter': '/data-storage-converter',
  'tip': '/tip-calculator',
  'word-counter': '/word-counter'
};

function getCalculatorHref(slug, queryString = '') {
  const base = STANDALONE_CALCULATOR_PAGES[slug];
  const cleanQuery = queryString ? queryString.replace(/^\?/, '') : '';
  if (base) {
    return cleanQuery ? `${base}?${cleanQuery}` : base;
  }
  return `#/calculator/${slug}${cleanQuery ? `?${cleanQuery}` : ''}`;
}

if (typeof window !== 'undefined') {
  window.CATEGORIES = CATEGORIES;
  window.WORLD_CURRENCIES = WORLD_CURRENCIES;
  window.CALCULATORS = CALCULATORS;
  window.CONVERTER_UNITS = CONVERTER_UNITS;
  window.OTHER_TOOLS = OTHER_TOOLS;
  window.STANDALONE_CALCULATOR_PAGES = STANDALONE_CALCULATOR_PAGES;
  window.getCalculatorHref = getCalculatorHref;
}

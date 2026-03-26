import { format, parseISO } from 'date-fns';

/**
 * Format a date string to a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy');
  } catch {
    return dateStr;
  }
};

/**
 * Format salary number to Indian currency format
 */
export const formatSalary = (salary) => {
  if (!salary) return '—';
  if (salary >= 100000) {
    return `₹${(salary / 100000).toFixed(1)}L / yr`;
  }
  return `₹${salary.toLocaleString('en-IN')}`;
};

/**
 * Get company initials for fallback avatar
 */
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Get Clearbit logo URL for a company domain
 */
export const getCompanyLogoUrl = (company) => {
  const domainMap = {
    Google: 'google.com',
    Microsoft: 'microsoft.com',
    Amazon: 'amazon.com',
    Flipkart: 'flipkart.com',
    Infosys: 'infosys.com',
    Swiggy: 'swiggy.com',
    Zomato: 'zomato.com',
    Razorpay: 'razorpay.com',
    Meta: 'meta.com',
    Apple: 'apple.com',
    Netflix: 'netflix.com',
    Uber: 'uber.com',
    Twitter: 'twitter.com',
    Airbnb: 'airbnb.com',
    Stripe: 'stripe.com',
    Shopify: 'shopify.com',
    Adobe: 'adobe.com',
    Salesforce: 'salesforce.com',
    Paytm: 'paytm.com',
    CRED: 'cred.club',
  };
  const domain = domainMap[company] || `${company.toLowerCase().replace(/\s+/g, '')}.com`;
  return `https://logo.clearbit.com/${domain}`;
};

/**
 * Filter and sort applications based on criteria
 */
export const filterAndSortApplications = (applications, filters, sortBy, searchTerm) => {
  let result = [...applications];

  // Search filter
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    result = result.filter(
      (app) =>
        app.company.toLowerCase().includes(term) ||
        app.role.toLowerCase().includes(term)
    );
  }

  // Status filter
  if (filters.status && filters.status !== 'All') {
    result = result.filter((app) => app.status === filters.status);
  }

  // Platform filter
  if (filters.platform && filters.platform !== 'All') {
    result = result.filter((app) => app.platform === filters.platform);
  }

  // Location type filter
  if (filters.locationType && filters.locationType !== 'All') {
    result = result.filter((app) => app.locationType === filters.locationType);
  }

  // Bookmarked filter
  if (filters.bookmarked) {
    result = result.filter((app) => app.bookmarked);
  }

  // Sorting
  if (sortBy) {
    const [field, direction] = sortBy.split('_');
    result.sort((a, b) => {
      let aVal = a[field];
      let bVal = b[field];

      if (field === 'appliedDate') {
        aVal = new Date(aVal || 0);
        bVal = new Date(bVal || 0);
      } else if (field === 'salary') {
        aVal = aVal || 0;
        bVal = bVal || 0;
      } else {
        aVal = (aVal || '').toLowerCase();
        bVal = (bVal || '').toLowerCase();
      }

      if (direction === 'asc') return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });
  }

  return result;
};

/**
 * Get monthly application counts for the last 6 months
 */
export const getMonthlyStats = (applications) => {
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    months.push({
      month: format(d, 'MMM yyyy'),
      shortMonth: format(d, 'MMM'),
      year: d.getFullYear(),
      monthNum: d.getMonth(),
      count: 0,
    });
  }

  applications.forEach((app) => {
    if (!app.appliedDate) return;
    const d = parseISO(app.appliedDate);
    const target = months.find(
      (m) => m.monthNum === d.getMonth() && m.year === d.getFullYear()
    );
    if (target) target.count++;
  });

  return months;
};

/**
 * Get status distribution for pie chart
 */
export const getStatusDistribution = (applications) => {
  const counts = {};
  applications.forEach((app) => {
    counts[app.status] = (counts[app.status] || 0) + 1;
  });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
};

/**
 * Get platform distribution
 */
export const getPlatformDistribution = (applications) => {
  const counts = {};
  applications.forEach((app) => {
    counts[app.platform] = (counts[app.platform] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

/**
 * Get salary buckets for distribution chart
 */
export const getSalaryDistribution = (applications) => {
  const buckets = [
    { name: 'Under 10L', min: 0, max: 1000000, count: 0 },
    { name: '10L - 20L', min: 1000000, max: 2000000, count: 0 },
    { name: '20L - 30L', min: 2000000, max: 3000000, count: 0 },
    { name: '30L+', min: 3000000, max: Infinity, count: 0 },
  ];
  applications.forEach((app) => {
    const salary = app.salary || 0;
    const bucket = buckets.find((b) => salary >= b.min && salary < b.max);
    if (bucket) bucket.count++;
  });
  return buckets.map(({ name, count }) => ({ name, value: count }));
};

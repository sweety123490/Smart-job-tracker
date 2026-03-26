import axios from 'axios';

// Base Axios instance
const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

/**
 * Fetch mock product data from DummyJSON and map to job structure
 * Used as seed inspiration for additional job listings
 */
export const fetchMockJobs = async () => {
  try {
    const response = await api.get('/products?limit=10');
    const products = response.data.products;

    // Map products to job application structure as mock data
    const companies = ['TechCorp', 'DataSoft', 'CloudBase', 'DevHub', 'StartupX'];
    const roles = ['Frontend Developer', 'Backend Engineer', 'Full Stack Dev', 'DevOps Engineer', 'ML Engineer'];
    const platforms = ['LinkedIn', 'Indeed', 'Naukri', 'AngelList', 'Referral'];
    const statuses = ['Applied', 'Interview Scheduled', 'Interviewing', 'Offer Received', 'Rejected'];
    const locationTypes = ['Remote', 'Hybrid', 'Onsite'];

    return products.map((product, index) => ({
      id: `mock-${product.id}`,
      company: companies[index % companies.length],
      role: roles[index % roles.length],
      location: index % 2 === 0 ? 'Remote' : 'Bangalore, India',
      locationType: locationTypes[index % locationTypes.length],
      salary: Math.floor(Math.random() * 3000000) + 800000,
      platform: platforms[index % platforms.length],
      status: statuses[index % statuses.length],
      appliedDate: new Date(Date.now() - Math.random() * 90 * 86400000)
        .toISOString()
        .split('T')[0],
      interviewDate: index % 3 === 0
        ? new Date(Date.now() + Math.random() * 30 * 86400000).toISOString().split('T')[0]
        : '',
      notes: product.description?.slice(0, 100) || '',
      bookmarked: index % 4 === 0,
    }));
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
};

export default api;

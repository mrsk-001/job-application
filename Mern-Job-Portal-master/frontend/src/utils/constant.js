// API base URL - uses environment variable for production, relative path for development
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';

export const USER_API_END_POINT = `${apiBaseUrl}/v1/user`;
export const JOB_API_END_POINT = `${apiBaseUrl}/v1/job`;
export const APPLICATION_API_END_POINT = `${apiBaseUrl}/v1/application`;
export const COMPANY_API_END_POINT = `${apiBaseUrl}/v1/company`;

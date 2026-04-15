export interface GlobConfig {
  // Site title
  title: string;
  // Service interface url
  apiUrl: string;
  // Upload url
  uploadUrl?: string;
  //  Service interface url prefix
  urlPrefix?: string;
  // Project abbreviation
  shortName: string;
  // App baseurl
  baseUrl?: string;
}
export interface GlobEnvConfig {
  // Site title
  VITE_GLOB_APP_TITLE: string;
  // APPID
  VITE_X_APP_ID: string;
  VITE_GLOB_API_URL: string;
  VITE_GLOB_UPLOAD_URL: string;
  // Project abbreviation
  VITE_GLOB_APP_SHORT_NAME: string;
  // cdn url
  VITE_FILE_URL?: string;
  // App baseurl
  VITE_BASE_URL?: string;
}

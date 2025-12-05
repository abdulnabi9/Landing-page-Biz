export interface BusinessInfo {
  business_name: string;
  business_category: string;
  about: string;
  colors: string;
  style: string;
}

export interface GeneratedLandingPage {
  preview_text: string;
  missing_info_added_by_ai: string[];
  full_code: string;
  recommendations: string[];
}

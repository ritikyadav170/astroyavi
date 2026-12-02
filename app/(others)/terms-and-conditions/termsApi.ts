import axios from "@/config/axios";

export interface TermsItem {
  _id?: string;
  termsAndConditions?: string;
  type?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TermsApiResponse {
  status: boolean;
  message?: string;
  data: TermsItem[] | TermsItem;
  usedLanguage?: string;
}

export async function getTermsAndConditions(type: string = "user"): Promise<TermsItem | null> {
  try {
    const res = await axios.get<TermsApiResponse>("/termsAndCondition", {
      params: { type },
    });

    if (res.data && res.data.data) {
      if (Array.isArray(res.data.data)) {
        return res.data.data[0] || null;
      }
      return res.data.data;
    }
    return null;
  } catch (error) {
    console.error("Error fetching terms and conditions:", error);
    throw error;
  }
}

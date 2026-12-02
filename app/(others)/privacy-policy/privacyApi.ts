import axios from "@/config/axios";

export interface PrivacyPolicyItem {
  _id?: string;
  privacyPolicy?: string;
  type?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PrivacyPolicyApiResponse {
  status: boolean;
  message?: string;
  data: PrivacyPolicyItem[] | PrivacyPolicyItem;
  usedLanguage?: string;
}

export async function getPrivacyPolicy(type: string = "user"): Promise<PrivacyPolicyItem | null> {
  try {
    const res = await axios.get<PrivacyPolicyApiResponse>("/privacyPolicy", {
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
    console.error("Error fetching privacy policy:", error);
    throw error;
  }
}

export interface Coupon {
  id: string;
  code: string;
  discountPercentage: number;
  expiresAt: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface Provider {
  id: string;
  name: string;
  type: string;
  status: "active" | "inactive";
}

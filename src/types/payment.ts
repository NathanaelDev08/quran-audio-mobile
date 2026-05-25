export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  type: 'mobile_money' | 'card' | 'wave' | 'other';
  color: string;
  countries: string[];
  providers: string[];
}

export interface PlanPricing {
  id: string;
  name: string;
  monthlyXOF: number;
  yearlyXOF: number;
  monthlyEUR: number;
  yearlyEUR: number;
}

export interface PaymentTransaction {
  id: string;
  amount: number;
  currency: 'XOF' | 'EUR';
  method: string;
  status: 'pending' | 'success' | 'failed';
  date: string;
  planId: string;
}

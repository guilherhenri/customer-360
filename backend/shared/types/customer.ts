export interface BoticarioProfile {
  botiId: string;
  fullName: string;
  cpf: string;
  lastPurchaseChannel: "app" | "site";
  purchaseHistory?: string[];
  averageTicket?: number;
  favoriteCategory?: string;
}

export interface EudoraProfile {
  consultantCode: string;
  representativeName: string;
  regional: string;
  purchaseHistory?: string[];
  averageTicket?: number;
  favoriteCategory?: string;
}

export interface QDBProfile {
  qdbMemberId: number;
  storeId: string;
  favoriteCategory: string;
  purchaseHistory?: string[];
  averageTicket?: number;
}

export interface OUIProfile {
  ouiId: string;
  membershipLevel?: "regular" | "premium";
  purchaseHistory?: string[];
  averageTicket?: number;
  favoriteCategory?: string;
}

export interface UnifiedCustomer {
  id: string;
  email: string;
  name: string;
  cpf?: string;
  profiles: {
    boticario?: BoticarioProfile;
    eudora?: EudoraProfile;
    qdb?: QDBProfile;
    oui?: OUIProfile;
  };
  created_at: string;
  updated_at: string;
}

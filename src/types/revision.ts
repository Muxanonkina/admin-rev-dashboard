export type RevisionId = number & {
  readonly __brand: "RevisionId";
};

export type RegularClassId = number & {
  readonly __brand: "RegularClassId";
};

export interface Revision {
  id: RevisionId;
  revisionNo: number;
  validFrom: string;
  validUntil: string | null;
}

export interface FeeDetail {
  id: number;
  revisionId: RevisionId;
  regularClassId: RegularClassId;
  times: number;
  tuitionFee: number;
  specialFee1: number;
  specialFee2: number;
  suspensionFee: number;
}
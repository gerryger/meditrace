// Shared domain types for MediTrace (dummy-data backed, FHIR-aligned naming).

export type ResultStatus = "normal" | "abnormal" | "pending" | "critical";
export type ResultCategory = "lab" | "imaging" | "pathology";

export interface TrendPoint {
  date: string; // ISO
  value: number;
}

export interface TestResult {
  id: string;
  name: string;
  category: ResultCategory;
  loincCode: string;
  value: string;
  numericValue?: number;
  unit?: string;
  referenceLow?: number;
  referenceHigh?: number;
  status: ResultStatus;
  resultDate: string; // ISO
  orderingProvider: string;
  summary: string;
  trend?: TrendPoint[];
}

export type MedicationStatus = "active" | "past";
export interface Medication {
  id: string;
  name: string;
  rxnormCode: string;
  dose: string;
  frequency: string;
  route: string;
  prescriber: string;
  startDate: string;
  endDate?: string;
  status: MedicationStatus;
  refillsRemaining?: number;
  interactionWarning?: boolean;
}

export type Severity = "mild" | "moderate" | "severe";
export interface Allergy {
  id: string;
  allergen: string;
  reaction: string;
  severity: Severity;
  onsetDate: string;
  type: "drug" | "food" | "environmental";
}

export interface Immunization {
  id: string;
  vaccine: string;
  date: string;
  doseNumber: string;
  provider: string;
  status: "completed" | "due" | "overdue";
}

export interface Condition {
  id: string;
  name: string;
  icd10Code: string;
  status: "active" | "resolved";
  onsetDate: string;
  managingProvider: string;
}

export type VitalKind = "bp" | "weight" | "bmi" | "heartRate" | "temperature" | "spo2";
export interface VitalReading {
  date: string;
  value: number;
  secondaryValue?: number; // e.g. diastolic for BP
}
export interface Vital {
  kind: VitalKind;
  label: string;
  unit: string;
  latest: string;
  readings: VitalReading[];
}

export type AppointmentStatus = "upcoming" | "completed" | "cancelled";
export type AppointmentType = "in-person" | "video" | "phone";
export interface Appointment {
  id: string;
  title: string;
  provider: string;
  specialty: string;
  facility: string;
  scheduledAt: string; // ISO
  durationMin: number;
  type: AppointmentType;
  status: AppointmentStatus;
  reason: string;
  checkInAvailable?: boolean;
}

export type MessageSender = "patient" | "care-team";
export interface Message {
  id: string;
  sender: MessageSender;
  senderName: string;
  body: string;
  sentAt: string;
}
export interface MessageThread {
  id: string;
  subject: string;
  department: string;
  preview: string;
  unread: boolean;
  lastMessageAt: string;
  messages: Message[];
}

export type BillStatus = "paid" | "unpaid" | "pending-insurance";
export interface BillLineItem {
  description: string;
  code: string;
  amount: number;
}
export interface Bill {
  id: string;
  provider: string;
  visitDate: string;
  amountTotal: number;
  amountInsurance: number;
  amountPatient: number;
  status: BillStatus;
  dueDate: string;
  lineItems: BillLineItem[];
}

export type ProxyAccess = "full" | "read-only" | "appointments-only";
export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  avatarUrl: string;
  accessLevel: ProxyAccess;
  isMinor: boolean;
}

export type NotificationType =
  | "result"
  | "appointment"
  | "message"
  | "billing"
  | "prescription"
  | "sharing";
export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface ConnectedOrg {
  id: string;
  name: string;
  location: string;
  linkedAt: string;
  recordCount: number;
  status: "connected" | "syncing" | "error";
}

export interface ShareCode {
  code: string;
  createdAt: string;
  expiresAt: string;
  accessedCount: number;
  revoked: boolean;
}

export interface Patient {
  id: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  language: "en" | "id";
  avatarUrl: string;
}

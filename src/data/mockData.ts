export interface StatCard {
  icon: string;
  value: string;
  label: string;
}

export interface ReportItem {
  id: string;
  name: string;
  checked: boolean;
}

export interface UnitAlert {
  unit: string;
  inProcess: number;
  unacknowledged: number;
  onWatch: number;
}

export interface AlertDistribution {
  name: string;
  value: number;
  color: string;
}

export const statsCards: StatCard[] = [
  { icon: "bell", value: "84", label: "Open Alerts" },
  { icon: "check-circle", value: "44.5%", label: "Closing Rate %" },
  { icon: "clock", value: "128 Days", label: "Oldest Unacknowledged Alert" },
];

export const summaryCards = [
  { title: "Number of Open Alerts", value: "84" },
  { title: "Closing Rate %", value: "44.59%" },
  { title: "Oldest Unacknowledged Alert", value: "128 Days" },
];

export const reportItems: ReportItem[] = [
  { id: "1", name: "Number of Open Alerts", checked: true },
  { id: "2", name: "Closing Rate %", checked: true },
  { id: "3", name: "Oldest Unacknowledged Alert", checked: true },
  { id: "4", name: "Oldest Alert", checked: false },
  { id: "5", name: "Oldest Alert", checked: false },
  { id: "6", name: "Oldest Alert", checked: false },
  { id: "7", name: "Oldest Alert", checked: false },
  { id: "8", name: "Oldest Alert", checked: false },
  { id: "9", name: "Oldest Alert", checked: false },
  { id: "10", name: "Oldest Alert", checked: false },
  { id: "11", name: "Oldest Alert", checked: false },
  { id: "12", name: "Oldest Alert", checked: false },
];

export const unitAlerts: UnitAlert[] = [
  { unit: "Unit 1", inProcess: 2, unacknowledged: 5, onWatch: 3 },
  { unit: "Unit 2", inProcess: 4, unacknowledged: 6, onWatch: 2 },
  { unit: "Unit 3", inProcess: 3, unacknowledged: 4, onWatch: 5 },
  { unit: "Unit 4", inProcess: 1, unacknowledged: 3, onWatch: 6 },
  { unit: "Unit 5", inProcess: 5, unacknowledged: 2, onWatch: 4 },
  { unit: "Unit 6", inProcess: 3, unacknowledged: 5, onWatch: 3 },
];

export const alertDistribution: AlertDistribution[] = [
  { name: "Open", value: 32, color: "hsl(220, 60%, 70%)" },
  { name: "In Process", value: 23, color: "hsl(280, 60%, 75%)" },
  { name: "Acknowledged", value: 23, color: "hsl(260, 40%, 60%)" },
  { name: "On Watch", value: 20, color: "hsl(245, 58%, 45%)" },
];

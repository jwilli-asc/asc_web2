export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export const stats: Stat[] = [
  { label: "Students Served", value: 5000, suffix: "+" },
  { label: "Machines & Tools", value: 50, suffix: "+" },
  { label: "Programs Offered", value: 15, suffix: "+" },
  { label: "Industry Partners", value: 20, suffix: "+" },
];

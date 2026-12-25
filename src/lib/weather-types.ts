export type Condition = "clear" | "cloudy" | "rain" | "storm" | "snow";
export type Weather = { condition: Condition; temperature: number; place: string };

"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface MonthPoint {
  label: string;
  value: number;
}

export interface DonutItem {
  key: string;
  label: string;
  value: number;
  color: string;
}

export function ChartCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function MonthlyBarChart({
  data,
  name,
  color,
  prefix = "",
}: {
  data: MonthPoint[];
  name: string;
  color: string;
  prefix?: string;
}) {
  const config = { value: { label: name, color } } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={prefix ? 56 : 36}
          tickFormatter={(value) => `${prefix}${value}`}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

export function MonthlyLineChart({
  data,
  name,
  color,
  prefix = "",
}: {
  data: MonthPoint[];
  name: string;
  color: string;
  prefix?: string;
}) {
  const config = { value: { label: name, color } } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <LineChart data={data} margin={{ left: 0, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={prefix ? 56 : 36}
          tickFormatter={(value) => `${prefix}${value}`}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="value"
          type="monotone"
          stroke="var(--color-value)"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ChartContainer>
  );
}

export function StatusDonut({ items }: { items: DonutItem[] }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);

  if (total === 0) {
    return <p className="py-16 text-center text-muted-foreground">No data yet.</p>;
  }

  const config: ChartConfig = Object.fromEntries(
    items.map((item) => [item.key, { label: item.label, color: item.color }])
  );
  const data = items
    .filter((item) => item.value > 0)
    .map((item) => ({
      name: item.key,
      value: item.value,
      fill: `var(--color-${item.key})`,
    }));

  return (
    <div className="space-y-4">
      <ChartContainer config={config} className="mx-auto h-56 w-full">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} strokeWidth={2} />
        </PieChart>
      </ChartContainer>

      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span>
              {item.label}: <strong>{item.value}</strong>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
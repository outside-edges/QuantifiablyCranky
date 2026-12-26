import { Paper, Stack, Text } from "@mantine/core";

export function MeasureCard({
  label,
  value,
  description
}: {
  label: string;
  value: string | number;
  description?: string;
  }) {
  
  return (
    <Paper withBorder p="lg">
      <Stack gap="xs">
        <Text size="sm" c="dimmed" fw={500}>
          {label}
        </Text>

        <Text size="xl" fw={700}>
          {value}
        </Text>

        {description && (
          <Text size="xs" c="dimmed">
            {description}
          </Text>
        )}
      </Stack>
    </Paper>
  );
  
}
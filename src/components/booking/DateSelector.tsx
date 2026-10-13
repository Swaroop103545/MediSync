import React from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useAppTheme } from '../../theme/ThemeContext';
import { AccessibleText } from '../common/AccessibleText';

export interface DateItem {
  dateStr: string; // YYYY-MM-DD
  dayLabel: string; // e.g. "Mon", "Tue"
  dateNumber: number; // e.g. 14
  monthLabel: string; // e.g. "Oct"
  isToday: boolean;
}

export interface DateSelectorProps {
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
  daysCount?: number;
}

export const generateUpcomingDates = (count: number = 10): DateItem[] => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const results: DateItem[] = [];

  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    results.push({
      dateStr,
      dayLabel: i === 0 ? 'Today' : days[d.getDay()],
      dateNumber: d.getDate(),
      monthLabel: months[d.getMonth()],
      isToday: i === 0,
    });
  }

  return results;
};

export const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onSelectDate,
  daysCount = 10,
}) => {
  const { colors, spacing, radii } = useAppTheme();
  const dates = React.useMemo(() => generateUpcomingDates(daysCount), [daysCount]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.container, { paddingHorizontal: spacing.sm }]}
    >
      {dates.map((item) => {
        const isSelected = selectedDate === item.dateStr;
        return (
          <TouchableOpacity
            key={item.dateStr}
            onPress={() => onSelectDate(item.dateStr)}
            style={[
              styles.dateCard,
              {
                backgroundColor: isSelected ? colors.primary : colors.surface,
                borderColor: isSelected ? colors.primary : colors.border,
                borderRadius: radii.md,
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.md,
                marginRight: spacing.sm,
              },
            ]}
          >
            <AccessibleText
              variant="caption"
              weight="600"
              color={isSelected ? '#FFFFFF' : colors.textSecondary}
              align="center"
            >
              {item.dayLabel}
            </AccessibleText>
            <AccessibleText
              variant="h3"
              weight="800"
              color={isSelected ? '#FFFFFF' : colors.textPrimary}
              align="center"
              style={{ marginVertical: 2 }}
            >
              {item.dateNumber}
            </AccessibleText>
            <AccessibleText
              variant="caption"
              color={isSelected ? 'rgba(255,255,255,0.85)' : colors.textSecondary}
              align="center"
            >
              {item.monthLabel}
            </AccessibleText>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 4,
  },
  dateCard: {
    borderWidth: 1.5,
    minWidth: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

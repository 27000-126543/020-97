import React from 'react';
import { View, Text } from '@tarojs/components';
import type { ProblemTag } from '@/types';
import { problemLabels } from '@/data/problems';
import styles from './index.module.scss';

interface ProblemTagProps {
  selectedProblems: ProblemTag[];
  onToggle: (key: ProblemTag) => void;
}

const ProblemTagSelector: React.FC<ProblemTagProps> = ({ selectedProblems, onToggle }) => {
  return (
    <View className={styles.container}>
      {problemLabels.map((item) => {
        const isActive = selectedProblems.includes(item.key);
        return (
          <View
            key={item.key}
            className={`${styles.tagCard} ${isActive ? styles.tagActive : ''}`}
            onClick={() => onToggle(item.key)}
          >
            <View className={styles.tagHeader}>
              <Text className={styles.tagIcon}>{item.icon}</Text>
              <Text className={styles.tagLabel}>{item.label}</Text>
              {isActive && <Text className={styles.tagCheck}>✓</Text>}
            </View>
            <Text className={styles.tagDesc}>{item.description}</Text>
          </View>
        );
      })}
    </View>
  );
};

export default ProblemTagSelector;

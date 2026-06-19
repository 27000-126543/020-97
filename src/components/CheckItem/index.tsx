import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface CheckItemProps {
  id: string;
  text: string;
  category: 'problem' | 'treatment' | 'followup';
  checked: boolean;
  onToggle: (id: string) => void;
}

const categoryLabels: Record<string, string> = {
  problem: '问题理解',
  treatment: '方案理解',
  followup: '复查须知',
};

const categoryStyleMap: Record<string, string> = {
  problem: 'tagProblem',
  treatment: 'tagTreatment',
  followup: 'tagFollowup',
};

const CheckItem: React.FC<CheckItemProps> = ({ id, text, category, checked, onToggle }) => {
  const categoryStyle = styles[categoryStyleMap[category]] || '';
  return (
    <View className={styles.container} onClick={() => onToggle(id)}>
      <View className={`${styles.checkbox} ${checked ? styles.checked : ''}`}>
        {checked && <Text className={styles.checkmark}>✓</Text>}
      </View>
      <View className={styles.content}>
        <Text className={`${styles.categoryTag} ${categoryStyle}`}>
          {categoryLabels[category]}
        </Text>
        <Text className={styles.text}>{text}</Text>
      </View>
    </View>
  );
};

export default CheckItem;

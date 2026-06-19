import React from 'react';
import { View, Text } from '@tarojs/components';
import type { TreatmentStep as TreatmentStepType } from '@/types';
import styles from './index.module.scss';

interface TreatmentStepProps {
  step: TreatmentStepType;
  isLast: boolean;
  isActive: boolean;
  onToggle: () => void;
}

const TreatmentStepCard: React.FC<TreatmentStepProps> = ({ step, isLast, isActive, onToggle }) => {
  return (
    <View className={styles.container}>
      <View className={styles.timeline}>
        <View className={`${styles.dot} ${isActive ? styles.dotActive : ''}`}>
          <Text className={styles.dotText}>{step.step}</Text>
        </View>
        {!isLast && <View className={styles.line} />}
      </View>
      <View className={styles.content} onClick={onToggle}>
        <View className={styles.header}>
          <Text className={styles.title}>{step.title}</Text>
          <Text className={styles.duration}>{step.duration}</Text>
        </View>
        <Text className={styles.description}>{step.description}</Text>

        {isActive && (
          <View className={styles.details}>
            <View className={styles.detailItem}>
              <Text className={styles.detailLabel}>🕐 您需要配合</Text>
              <Text className={styles.detailText}>{step.patientAction}</Text>
            </View>
            <View className={styles.detailItem}>
              <Text className={styles.detailLabel}>📅 复查次数</Text>
              <Text className={styles.detailText}>{step.followUpCount}</Text>
            </View>
            <View className={styles.detailItem}>
              <Text className={styles.detailLabel}>✅ 正常反馈</Text>
              {step.normalFeedback.map((fb, idx) => (
                <Text key={idx} className={styles.feedbackItem}>
                  · {fb}
                </Text>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default TreatmentStepCard;

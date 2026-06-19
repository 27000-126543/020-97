import React from 'react';
import { View, Text } from '@tarojs/components';
import type { ProblemTag } from '@/types';
import { problemLabels } from '@/data/problems';
import styles from './index.module.scss';

interface DentalArchProps {
  selectedProblems: ProblemTag[];
}

const UPPER_TEETH = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_TEETH = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

const toothStyleMap: Record<string, string> = {
  molar: 'toothMolar',
  premolar: 'toothPremolar',
  canine: 'toothCanine',
  incisor: 'toothIncisor',
};

const getToothType = (num: number): 'molar' | 'premolar' | 'canine' | 'incisor' => {
  const last = num % 10;
  if (last >= 6) return 'molar';
  if (last >= 4) return 'premolar';
  if (last === 3) return 'canine';
  return 'incisor';
};

const DentalArch: React.FC<DentalArchProps> = ({ selectedProblems }) => {
  const affectedTeeth = new Set<number>();
  selectedProblems.forEach((key) => {
    const label = problemLabels.find((p) => p.key === key);
    if (label) {
      label.affectedTeeth.forEach((t) => affectedTeeth.add(t));
    }
  });

  const isLeftAffected = (num: number): boolean => {
    const region = Math.floor(num / 10);
    return (region === 2 || region === 3) && affectedTeeth.has(num);
  };

  const isRightAffected = (num: number): boolean => {
    const region = Math.floor(num / 10);
    return (region === 1 || region === 4) && affectedTeeth.has(num);
  };

  const leftForce = UPPER_TEETH.filter(isLeftAffected).length + LOWER_TEETH.filter(isLeftAffected).length;
  const rightForce = UPPER_TEETH.filter(isRightAffected).length + LOWER_TEETH.filter(isRightAffected).length;
  const maxForce = Math.max(leftForce, rightForce, 1);

  const renderTooth = (num: number) => {
    const isAffected = affectedTeeth.has(num);
    const toothType = getToothType(num);
    const typeStyle = styles[toothStyleMap[toothType]] || '';
    return (
      <View
        key={num}
        className={`${styles.tooth} ${isAffected ? styles.toothAffected : ''} ${typeStyle}`}
      >
        <Text className={styles.toothNum}>{num}</Text>
      </View>
    );
  };

  return (
    <View className={styles.container}>
      <View className={styles.archSection}>
        <Text className={styles.archLabel}>上颌</Text>
        <View className={styles.archRow}>
          {UPPER_TEETH.slice(0, 8).map(renderTooth)}
          <View className={styles.midline} />
          {UPPER_TEETH.slice(8).map(renderTooth)}
        </View>
      </View>

      <View className={styles.archSection}>
        <Text className={styles.archLabel}>下颌</Text>
        <View className={styles.archRow}>
          {LOWER_TEETH.slice(0, 8).map(renderTooth)}
          <View className={styles.midline} />
          {LOWER_TEETH.slice(8).map(renderTooth)}
        </View>
      </View>

      {selectedProblems.length > 0 && (
        <View className={styles.forceSection}>
          <Text className={styles.forceTitle}>左右受力示意</Text>
          <View className={styles.forceBar}>
            <View className={styles.forceSide}>
              <Text className={styles.forceLabel}>左侧</Text>
              <View className={styles.forceTrack}>
                <View
                  className={styles.forceFill}
                  style={{ width: `${(leftForce / maxForce) * 100}%` }}
                />
              </View>
              <Text className={styles.forceValue}>{leftForce}个牙位</Text>
            </View>
            <View className={styles.forceSide}>
              <Text className={styles.forceLabel}>右侧</Text>
              <View className={styles.forceTrack}>
                <View
                  className={`${styles.forceFill} ${styles.forceFillRight}`}
                  style={{ width: `${(rightForce / maxForce) * 100}%` }}
                />
              </View>
              <Text className={styles.forceValue}>{rightForce}个牙位</Text>
            </View>
          </View>
          {leftForce !== rightForce && (
            <View className={styles.forceNote}>
              <Text className={styles.forceNoteText}>
                ⚠️ {leftForce > rightForce ? '左' : '右'}侧受力较多，可能导致{leftForce > rightForce ? '右' : '左'}侧代偿性负担
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default DentalArch;

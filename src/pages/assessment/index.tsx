import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { usePatientStore } from '@/store/usePatientStore';
import { problemLabels } from '@/data/problems';
import DentalArch from '@/components/DentalArch';
import ProblemTagSelector from '@/components/ProblemTag';
import styles from './index.module.scss';

const AssessmentPage: React.FC = () => {
  const { currentPatient, selectedProblems, toggleProblem } = usePatientStore();

  if (!currentPatient) {
    return (
      <View className={styles.page}>
        <View className={styles.noPatient}>
          <Text className={styles.noPatientText}>请先在"患者"页选择一位患者</Text>
        </View>
      </View>
    );
  }

  const handleNext = () => {
    if (selectedProblems.length === 0) {
      Taro.showToast({ title: '请至少选择一项咬合问题', icon: 'none' });
      return;
    }
    Taro.switchTab({ url: '/pages/treatment/index' });
  };

  const activeLabels = problemLabels.filter((p) =>
    selectedProblems.includes(p.key)
  );

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.patientInfo}>
          <Text className={styles.patientName}>{currentPatient.name}</Text>
          <Text className={styles.patientAge}>
            {currentPatient.gender} · {currentPatient.age}岁
          </Text>
        </View>
        <Text className={styles.pageTitle}>选择咬合问题</Text>
        <Text className={styles.pageDesc}>
          根据医生检查结果，点击下方标签标注患者存在的咬合问题
        </Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>问题标签</Text>
        <ProblemTagSelector
          selectedProblems={selectedProblems}
          onToggle={toggleProblem}
        />
      </View>

      <View className={styles.archCard}>
        <DentalArch selectedProblems={selectedProblems} />
      </View>

      {activeLabels.length > 0 && (
        <View className={styles.problemSummary}>
          <View className={styles.summaryCard}>
            <Text className={styles.summaryTitle}>问题概述</Text>
            <View className={styles.summaryList}>
              {activeLabels.map((item) => (
                <View key={item.key} className={styles.summaryItem}>
                  <View className={styles.summaryDot} />
                  <Text className={styles.summaryText}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      <View className={styles.nextBtn}>
        <View
          className={classnames(
            styles.nextButton,
            selectedProblems.length === 0 && styles.nextButtonDisabled
          )}
          onClick={handleNext}
        >
          选择治疗方案 →
        </View>
      </View>
    </View>
  );
};

export default AssessmentPage;

import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { usePatientStore } from '@/store/usePatientStore';
import { treatmentOptions } from '@/data/treatments';
import TreatmentStepCard from '@/components/TreatmentStep';
import styles from './index.module.scss';

const TreatmentPage: React.FC = () => {
  const { currentPatient, selectedProblems, selectedTreatment, setSelectedTreatment } =
    usePatientStore();
  const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>({});

  if (!currentPatient) {
    return (
      <View className={styles.page}>
        <View className={styles.noPatient}>
          <Text className={styles.noPatientText}>请先在"患者"页选择一位患者</Text>
        </View>
      </View>
    );
  }

  if (selectedProblems.length === 0) {
    return (
      <View className={styles.page}>
        <View className={styles.noPatient}>
          <Text className={styles.noPatientText}>请先在"评估"页选择咬合问题</Text>
        </View>
      </View>
    );
  }

  const toggleStep = (step: number) => {
    setExpandedSteps((prev) => ({ ...prev, [step]: !prev[step] }));
  };

  const handleNext = () => {
    if (!selectedTreatment) {
      Taro.showToast({ title: '请选择一个治疗方案', icon: 'none' });
      return;
    }
    Taro.switchTab({ url: '/pages/confirm/index' });
  };

  const activeOption = treatmentOptions.find((t) => t.key === selectedTreatment);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.patientInfo}>
          <Text className={styles.patientName}>{currentPatient.name}</Text>
          <Text className={styles.patientAge}>
            {currentPatient.gender} · {currentPatient.age}岁
          </Text>
        </View>
        <Text className={styles.pageTitle}>选择治疗方案</Text>
        <Text className={styles.pageDesc}>
          按医生建议，选择适合的治疗路径，了解每一步的详细说明
        </Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>治疗路径</Text>
        <View className={styles.pathList}>
          {treatmentOptions.map((option) => {
            const isActive = selectedTreatment === option.key;
            return (
              <View
                key={option.key}
                className={classnames(styles.pathCard, isActive && styles.pathCardActive)}
                onClick={() => {
                  setSelectedTreatment(option.key);
                  setExpandedSteps({});
                }}
              >
                <View className={styles.pathHeader}>
                  <Text className={styles.pathLabel}>{option.label}</Text>
                  <View className={styles.pathBadge}>
                    <Text className={styles.badge}>⏱ {option.totalTime}</Text>
                    <Text className={styles.badge}>📋 {option.totalVisits}</Text>
                    {isActive && <Text className={styles.selectedBadge}>✓</Text>}
                  </View>
                </View>
                <Text className={styles.pathDesc}>{option.description}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {activeOption && (
        <View className={styles.stepsSection}>
          <Text className={styles.stepsTitle}>治疗步骤详解</Text>
          {activeOption.steps.map((step, idx) => (
            <TreatmentStepCard
              key={step.step}
              step={step}
              isLast={idx === activeOption.steps.length - 1}
              isActive={!!expandedSteps[step.step]}
              onToggle={() => toggleStep(step.step)}
            />
          ))}
        </View>
      )}

      <View className={styles.nextBtn}>
        <View
          className={classnames(
            styles.nextButton,
            !selectedTreatment && styles.nextButtonDisabled
          )}
          onClick={handleNext}
        >
          患者确认 →
        </View>
      </View>
    </View>
  );
};

export default TreatmentPage;

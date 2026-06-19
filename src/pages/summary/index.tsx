import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { usePatientStore } from '@/store/usePatientStore';
import { problemLabels } from '@/data/problems';
import { treatmentOptions } from '@/data/treatments';
import { confirmItems } from '@/data/confirmItems';
import styles from './index.module.scss';

const SummaryPage: React.FC = () => {
  const {
    currentPatient,
    selectedProblems,
    selectedTreatment,
    confirmedItems,
    additionalQuestions,
    resetSession,
  } = usePatientStore();

  const activeProblems = problemLabels.filter((p) =>
    selectedProblems.includes(p.key)
  );
  const activeTreatment = treatmentOptions.find(
    (t) => t.key === selectedTreatment
  );
  const activeConfirms = confirmItems.filter((item) =>
    confirmedItems.includes(item.id)
  );

  const handleDone = () => {
    resetSession();
    Taro.switchTab({ url: '/pages/patients/index' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>沟通摘要</Text>
        <Text className={styles.headerSubtitle}>
          {currentPatient?.name || '未知患者'} · {new Date().toLocaleDateString('zh-CN')} 咬合沟通记录
        </Text>
      </View>

      <View className={styles.section}>
        <View className={styles.card}>
          <Text className={styles.cardTitle}>患者信息</Text>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>姓名</Text>
            <Text className={styles.infoValue}>{currentPatient?.name}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>年龄</Text>
            <Text className={styles.infoValue}>
              {currentPatient?.age}岁 / {currentPatient?.gender}
            </Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>主诉</Text>
            <Text className={styles.infoValue}>{currentPatient?.chiefComplaint}</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.card}>
          <Text className={`${styles.cardTitle} ${styles.cardTitleProblem}`}>
            咬合问题
          </Text>
          <View className={styles.problemList}>
            {activeProblems.map((item) => (
              <View key={item.key} className={styles.problemItem}>
                <View className={styles.problemDot} />
                <Text className={styles.problemText}>{item.description}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {activeTreatment && (
        <View className={styles.section}>
          <View className={styles.card}>
            <Text className={`${styles.cardTitle} ${styles.cardTitleTreatment}`}>
              治疗方案：{activeTreatment.label}
            </Text>
            <Text
              className={styles.problemText}
              style={{ marginBottom: '24rpx' }}
            >
              {activeTreatment.description}
            </Text>
            <View className={styles.stepList}>
              {activeTreatment.steps.map((step) => (
                <View key={step.step} className={styles.stepItem}>
                  <View className={styles.stepNum}>
                    <Text style={{ color: '#fff', fontSize: '24rpx' }}>
                      {step.step}
                    </Text>
                  </View>
                  <View className={styles.stepContent}>
                    <Text className={styles.stepTitle}>{step.title}</Text>
                    <Text className={styles.stepDesc}>{step.description}</Text>
                    <Text className={styles.stepDesc}>
                      您需要配合：{step.patientAction}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <View className={styles.card}>
          <Text className={`${styles.cardTitle} ${styles.cardTitleConfirm}`}>
            已确认理解
          </Text>
          <View className={styles.confirmedList}>
            {activeConfirms.map((item) => (
              <View key={item.id} className={styles.confirmedItem}>
                <Text className={styles.checkedIcon}>✓</Text>
                <Text className={styles.confirmedText}>{item.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {additionalQuestions && (
        <View className={styles.section}>
          <View className={styles.card}>
            <View className={styles.questionSection}>
              <Text className={styles.questionLabel}>患者补充疑问</Text>
              <Text className={styles.questionText}>{additionalQuestions}</Text>
            </View>
          </View>
        </View>
      )}

      {!additionalQuestions && (
        <View className={styles.section}>
          <View className={styles.card}>
            <View className={styles.questionSection}>
              <Text className={styles.questionLabel}>患者补充疑问</Text>
              <Text className={styles.noQuestion}>无补充疑问</Text>
            </View>
          </View>
        </View>
      )}

      <View className={styles.footer}>
        <Text className={styles.footerText}>
          本摘要仅供沟通参考，不构成医学诊断依据
        </Text>
      </View>

      <View className={styles.bottomBtn}>
        <View className={styles.bottomButton} onClick={handleDone}>
          完成沟通，返回患者列表
        </View>
      </View>
    </View>
  );
};

export default SummaryPage;

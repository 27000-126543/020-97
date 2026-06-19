import React from 'react';
import { View, Text, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { usePatientStore } from '@/store/usePatientStore';
import { confirmItems } from '@/data/confirmItems';
import CheckItem from '@/components/CheckItem';
import styles from './index.module.scss';

const ConfirmPage: React.FC = () => {
  const {
    currentPatient,
    selectedProblems,
    selectedTreatment,
    confirmedItems,
    toggleConfirmedItem,
    additionalQuestions,
    setAdditionalQuestions,
    saveRecord,
  } = usePatientStore();

  if (!currentPatient) {
    return (
      <View className={styles.page}>
        <View className={styles.noPatient}>
          <Text className={styles.noPatientText}>请先在"患者"页选择一位患者</Text>
        </View>
      </View>
    );
  }

  if (selectedProblems.length === 0 || !selectedTreatment) {
    return (
      <View className={styles.page}>
        <View className={styles.noPatient}>
          <Text className={styles.noPatientText}>
            请先完成"评估"和"方案"步骤
          </Text>
        </View>
      </View>
    );
  }

  const totalItems = confirmItems.length;
  const checkedCount = confirmedItems.length;
  const progressPercent = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  const handleGenerate = () => {
    if (checkedCount === 0) {
      Taro.showToast({ title: '请至少勾选一项已理解的事项', icon: 'none' });
      return;
    }
    saveRecord();
    Taro.navigateTo({ url: '/pages/summary/index' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.patientInfo}>
          <Text className={styles.patientName}>{currentPatient.name}</Text>
          <Text className={styles.patientAge}>
            {currentPatient.gender} · {currentPatient.age}岁
          </Text>
        </View>
        <Text className={styles.pageTitle}>确认理解事项</Text>
        <Text className={styles.pageDesc}>
          请患者仔细阅读并勾选已理解的内容，有任何疑问可以在下方补充
        </Text>
      </View>

      <View className={styles.progressSection}>
        <View className={styles.progressCard}>
          <View className={styles.progressHeader}>
            <Text className={styles.progressLabel}>确认进度</Text>
            <Text className={styles.progressCount}>
              {checkedCount}/{totalItems} 项
            </Text>
          </View>
          <View className={styles.progressBar}>
            <View
              className={styles.progressFill}
              style={{ width: `${progressPercent}%` }}
            />
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>理解确认</Text>
        <View className={styles.checkList}>
          {confirmItems.map((item) => (
            <CheckItem
              key={item.id}
              id={item.id}
              text={item.text}
              category={item.category}
              checked={confirmedItems.includes(item.id)}
              onToggle={toggleConfirmedItem}
            />
          ))}
        </View>
      </View>

      <View className={styles.questionSection}>
        <Text className={styles.questionTitle}>补充疑问</Text>
        <View className={styles.questionCard}>
          <Textarea
            className={styles.questionInput}
            placeholder="如果您还有任何疑问，请在这里写下来..."
            value={additionalQuestions}
            onInput={(e) => setAdditionalQuestions(e.detail.value)}
            maxlength={500}
          />
        </View>
      </View>

      <View className={styles.nextBtn}>
        <View
          className={classnames(
            styles.nextButton,
            checkedCount === 0 && styles.nextButtonDisabled
          )}
          onClick={handleGenerate}
        >
          生成沟通摘要
        </View>
      </View>
    </View>
  );
};

export default ConfirmPage;

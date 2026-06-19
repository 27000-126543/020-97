import React, { useState } from 'react';
import { View, Text, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { usePatientStore } from '@/store/usePatientStore';
import { patients } from '@/data/patients';
import styles from './index.module.scss';

const PatientsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const { currentPatient, setCurrentPatient, resetSession } = usePatientStore();

  const filteredPatients = patients.filter(
    (p) =>
      p.name.includes(search) ||
      p.phone.includes(search) ||
      p.chiefComplaint.includes(search)
  );

  const handleSelect = (patient) => {
    if (currentPatient?.id === patient.id) {
      setCurrentPatient(null);
      resetSession();
    } else {
      resetSession();
      setCurrentPatient(patient);
    }
  };

  const handleStart = () => {
    if (!currentPatient) {
      Taro.showToast({ title: '请先选择患者', icon: 'none' });
      return;
    }
    Taro.switchTab({ url: '/pages/assessment/index' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>选择患者</Text>
        <Text className={styles.headerSubtitle}>
          找到今天需要沟通咬合方案的患者
        </Text>
      </View>

      <View className={styles.searchWrap}>
        <Input
          className={styles.searchInput}
          placeholder="搜索姓名、手机号或主诉"
          value={search}
          onInput={(e) => setSearch(e.detail.value)}
        />
      </View>

      <View className={styles.patientList}>
        {filteredPatients.map((patient) => {
          const isSelected = currentPatient?.id === patient.id;
          return (
            <View
              key={patient.id}
              className={classnames(styles.patientCard, isSelected && styles.patientCardSelected)}
              onClick={() => handleSelect(patient)}
            >
              <View className={styles.avatar}>
                <Text className={styles.avatarText}>
                  {patient.name.charAt(0)}
                </Text>
              </View>
              <View className={styles.info}>
                <View className={styles.nameRow}>
                  <Text className={styles.name}>{patient.name}</Text>
                  <Text className={styles.ageTag}>
                    {patient.gender} · {patient.age}岁
                  </Text>
                </View>
                <Text className={styles.complaint}>{patient.chiefComplaint}</Text>
                <View className={styles.meta}>
                  <Text className={styles.metaText}>📞 {patient.phone}</Text>
                  <Text className={styles.metaText}>🗓 {patient.lastVisit}</Text>
                </View>
              </View>
              {isSelected && (
                <View className={styles.selectedBadge}>
                  <Text className={styles.selectedIcon}>✓</Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

      <View className={styles.startBtn}>
        <View
          className={classnames(
            styles.startButton,
            !currentPatient && styles.startButtonDisabled
          )}
          onClick={handleStart}
        >
          开始咬合沟通
        </View>
      </View>
    </View>
  );
};

export default PatientsPage;

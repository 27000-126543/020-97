import type { ProblemLabel } from '@/types';

export const problemLabels: ProblemLabel[] = [
  {
    key: 'occlusion_unstable',
    label: '咬合不稳',
    description: '上下牙齿接触时，部分牙齿先碰上，其他牙齿碰不到，咬合像跷跷板一样不稳定',
    affectedTeeth: [14, 15, 16, 24, 25, 26, 36, 37, 46, 47],
    icon: '⚖️',
  },
  {
    key: 'low_chewing',
    label: '咀嚼效率低',
    description: '吃东西时使不上劲，食物嚼不碎，影响消化吸收',
    affectedTeeth: [16, 17, 26, 27, 36, 37, 46, 47],
    icon: '🔄',
  },
  {
    key: 'joint_burden',
    label: '关节负担',
    description: '咬合不平衡导致颞下颌关节额外受力，出现酸胀、弹响、张口受限',
    affectedTeeth: [11, 21, 31, 41, 14, 15, 24, 25],
    icon: '🔊',
  },
  {
    key: 'restoration_space',
    label: '修复空间不足',
    description: '缺牙后邻牙倾斜、对牙伸长，留给修复体（假牙/种植牙）的空间不够',
    affectedTeeth: [15, 16, 25, 26, 35, 36, 45, 46],
    icon: '📐',
  },
];

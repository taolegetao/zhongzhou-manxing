/**
 * 建筑碰撞数据。
 *
 * 坐标系与地图一致：原点在左上角，x 向右，y 向下。
 * box 只覆盖建筑主体/底座，不覆盖下方名称标签，方便角色靠近触发气泡。
 * 桥（万宁桥、外金水桥）是可通行路径，不加入碰撞。
 *
 * 新增建筑时追加一项即可；id/name 仅用于调试。
 */
export const BUILDING_COLLIDERS = [
  {
    id: 'zhonggulou',
    name: '钟鼓楼',
    boxes: [{ x: 410, y: 300, width: 180, height: 170 }],
  },
  {
    id: 'jingshan',
    name: '景山',
    boxes: [{ x: 420, y: 680, width: 180, height: 170 }],
  },
  {
    id: 'gugong',
    name: '故宫',
    boxes: [{ x: 380, y: 920, width: 260, height: 130 }],
  },
  {
    id: 'shejitan',
    name: '社稷坛',
    boxes: [{ x: 215, y: 1180, width: 180, height: 80 }],
  },
  {
    id: 'taimiao',
    name: '太庙',
    boxes: [{ x: 585, y: 1180, width: 210, height: 80 }],
  },
  {
    id: 'duanmen',
    name: '端门',
    boxes: [{ x: 380, y: 1360, width: 280, height: 100 }],
  },
  {
    id: 'tiananmen',
    name: '天安门',
    boxes: [{ x: 330, y: 1550, width: 370, height: 110 }],
  },
  {
    id: 'zhengyangmen',
    name: '正阳门',
    boxes: [{ x: 360, y: 1830, width: 300, height: 160 }],
  },
  {
    id: 'xiannongtan',
    name: '先农坛',
    boxes: [{ x: 215, y: 2050, width: 180, height: 110 }],
  },
  {
    id: 'tiantan',
    name: '天坛',
    boxes: [{ x: 590, y: 2025, width: 150, height: 155 }],
  },
  {
    id: 'yongdingmen',
    name: '永定门',
    boxes: [{ x: 340, y: 2230, width: 330, height: 160 }],
  },
];

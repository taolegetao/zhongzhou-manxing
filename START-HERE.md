# 中轴寻迹 · 源代码接收说明

当前版本：**v1.4.0**  
线上体验：https://taolegetao.github.io/zhongzhou-manxing/  
GitHub 仓库：https://github.com/taolegetao/zhongzhou-manxing

---

## 1. 第一次打开

### 环境

- 安装 **Node.js 18 或更高版本**：https://nodejs.org/
- 不需要安装 npm 依赖，项目没有 `node_modules`。
- 建议解压到英文路径，例如 `D:\zhongzhou-demo\`，避免 OneDrive 同步中的中文路径导致启动异常。

### 启动

1. 解压整个文件夹。
2. 双击 **`start-demo.bat`**。
3. 等待浏览器自动打开 `http://localhost:4173`。
4. 关闭时直接关闭黑色命令行窗口，或按 `Ctrl + C`。

**不要直接双击 `index.html`。**  
项目使用原生 ES Module，必须通过 HTTP 服务打开；直接双击会白屏。

### 手机同 Wi-Fi 测试

1. 电脑保持 `start-demo.bat` 窗口开启。
2. 手机与电脑连接同一个 Wi-Fi。
3. 在电脑命令行窗口里找到打印出的“手机访问”地址，用手机浏览器打开。
4. 如果 Windows 弹出防火墙提示，选择“允许访问”。

`qr-lan.png` 是旧局域网二维码，IP 变化后会失效；以启动窗口打印的地址为准。

---

## 2. 代码结构

```text
zhongzhou-demo/
├─ index.html                 页面结构
├─ css/style.css              全部样式
├─ js/
│  ├─ main.js                 启动、主循环、点击、答题、存档状态
│  ├─ config.js               地图尺寸、人物速度/起点、镜头参数
│  ├─ data/pois.js            4 个点位的文案、坐标、答题
│  ├─ data/atlas.js           图鉴徽章
│  ├─ data/colliders.js       全部建筑碰撞盒
│  ├─ core/
│  │  ├─ assets.js            图片预加载
│  │  ├─ camera.js            世界坐标 ↔ 屏幕坐标
│  │  ├─ collision.js         碰撞检测、沿墙滑动、出生点纠偏
│  │  ├─ input.js             摇杆与键盘
│  │  ├─ player.js            人物移动与动画
│  │  └─ progress.js          localStorage 自动存档/4 个手动存档位
│  ├─ render/scene.js         Canvas 绘制、人物、光环
│  └─ ui/ui.js                开始页、气泡、资料卡、答题、图鉴、设置、存档
├─ assets/
│  ├─ map/base-map.jpg        1000 × 2483 中轴线地图
│  ├─ character/hero.png      3 列 × 4 行，每格 48 × 48
│  └─ covers/                 4 个点位的头图
├─ server.mjs                 零依赖本地静态服务器
├─ start-demo.bat             双击启动
├─ docs/                      预览图与设计资料
├─ reference/                 坐标参考与旧素材
└─ .github/workflows/         GitHub Actions 静态检查
```

---

## 3. 最常见的修改位置

### 改某个点位的文案/题目

编辑 `js/data/pois.js`。

每个点位包含：

- `lead`：介绍卡第一段
- `body`：正文
- `tags`：标签
- `detail`：时间线
- `quiz`：题目、选项、正确答案索引、反馈
- `hitbox`：点击区域
- `bubble`：气泡锚点
- `cover`：头图

### 改图鉴徽章

编辑 `js/data/atlas.js`。

### 改人物起点、速度、镜头

编辑 `js/config.js`：

```js
PLAYER.start
PLAYER.speed
PLAYER.bounds
VIEW.targetWorldWidth
VIEW.lookAheadY
VIEW.proximity
```

### 改视觉样式

编辑 `css/style.css`。

颜色变量集中在文件顶部的 `:root`：

```css
--paper
--ink
--red
--gold
--jade
```

### 替换图片

- 地图：`assets/map/base-map.jpg`
- 人物：`assets/character/hero.png`
- 点位头图：`assets/covers/*.jpg`

替换地图后，必须同步修改：

- `js/config.js` 的 `WORLD`
- `js/data/pois.js` 里每个点位的 `hitbox` / `bubble`

### 改 UI 结构或交互

- 页面结构：`index.html`
- UI 逻辑：`js/ui/ui.js`
- 主循环/状态：`js/main.js`

---

## 4. 存档说明

浏览器 `localStorage` 有两个键：

```text
zhongzhou-xunji-save-v2     当前自动会话
zhongzhou-xunji-slots-v1    4 个手动存档位
```

存档只存在于当前浏览器/手机，不会跨设备同步。  
测试时如果要从零开始，可以在浏览器开发者工具里删除这两个键，或换一个无痕窗口。

---

## 5. 多人协作

如果只是让别人试用：发线上链接或源码 zip，对方不需要 GitHub 账号。

如果别人要和你一起改代码：

1. 在 GitHub 仓库 `Settings → Collaborators` 邀请对方；
2. 对方安装 GitHub Desktop，clone：
   - https://github.com/taolegetao/zhongzhou-manxing
3. 修改后提交到分支，确认后再合并到 `main`；
4. 合并到 `main` 后 GitHub Pages 自动更新。

注意：

- 当前本地 `zhongzhou-demo` 目录不是 Git 仓库，而是通过 `qa-tools/publish.ps1` 发布；
- 多人协作时建议以 GitHub clone 目录为准，避免两边文件不同步；
- 不要把 GitHub Token 写进项目或发给别人。

---

## 6. 发布到 GitHub Pages

如果只是本地修改测试，不需要发布。

要发布：

1. 把仓库 clone 到本地，或把当前目录接入 Git；
2. 修改后 commit；
3. push 到 `main`；
4. GitHub Actions 会运行静态检查，GitHub Pages 自动部署；
5. 同一个地址会在约 30–60 秒后更新：
   - https://taolegetao.github.io/zhongzhou-manxing/

当前入口文件和 JS 模块带有 `?v=1.3.2` 版本参数，用于避免手机缓存旧代码。发布新版本时建议同步更新版本号。

---

## 7. 当前测试重点

1. 开始游戏 → 走到永定门、天坛、正阳门、故宫附近
2. 人物撞建筑不会穿过去，沿墙可滑动
3. 气泡出现/点击
4. 资料卡内容与答题
5. 答错重试、答对点亮
6. 顶部进度 `0 / 4 → 4 / 4`
7. 四个存档位保存、覆盖、读取
8. 刷新后“继续寻迹”
9. 320 小屏、微信内打开

调试碰撞盒：

```text
http://localhost:4173/?collision=1
```

反馈时请附：

```text
设备 / 系统：
浏览器 / 微信：
版本：v1.4.0
操作步骤：
实际结果：
期望结果：
截图/录屏：
```

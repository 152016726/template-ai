# 数据灯塔 - 万家乐 - 前端

数据灯塔平台覆盖万家乐公司的用数场景

## 特性

- ⚡ [Vue 3](https://github.com/vuejs/core), [Vite](https://github.com/vitejs/vite), [pnpm](https://pnpm.io/), [TypeScript](https://www.typescriptlang.org/) - 现代化的前端开发栈
- 🎨 [UnoCSS](https://github.com/unocss/unocss) - 高性能且极具灵活性的即时原子化 CSS 引擎
- 😃 [@unocss/preset-icons](https://juejin.cn/post/7494919344754933771) - 告别 `vite-plugin-svg-icons`！使用 `@unocss/preset-icons` 实现 SVG 本地加载
- 🔥 使用 [新的 `<script setup>` 语法](https://github.com/vuejs/rfcs/pull/227) - Vue 3 Composition API
- 📥 [Pinia](https://pinia.vuejs.org/) - Vue.js 状态管理库，类型安全、可扩展性以及模块化设计。
- 🎯 [Element Plus](https://element-plus.org/) - 企业级UI组件库
- 📊 [ECharts](https://echarts.apache.org/) - 数据可视化图表库
- 📄 [eslint](https://eslint.org) - 帮助查找和修复 JavaScript 代码中的问题
- 📦 [stylelint](https://stylelint.node.org.cn/) - 一个强大的 CSS 代码检查工具，帮助您避免错误并强制执行代码规范。
- 📑 [husky](https://husky.nodejs.cn/) - 在提交或推送时自动检查你的提交消息、代码并运行测试。

## 项目结构

```plaintext
├── .github  # GitHub 配置文件
│   ├── ISSUE_TEMPLATE  # 问题提交参考模板
│   ├── workflows git  # 工作流
├── .husky  # 代码提交前校验配置文件
├── .vscode  # IDE 工具推荐配置文件
│   │   ├── extensions.json  # 一键安装平台推荐的 vscode 插件
│   │   ├── settings.json  # 设置扩展程序或 vscode 编辑器的一些属性
│   │   ├── vue3.0.code-snippets  # vue3.0 代码片段
│   │   └── vue3.2.code-snippets  # vue3.2 代码片段
│   │   └── vue3.3.code-snippets  # vue3.3 代码片段
├── build  # 构建工具
│   │   ├── cdn.ts  # 打包时采用 cdn 模式
│   │   ├── compress.ts  # 打包时启用 gzip 压缩或 brotli 压缩
│   │   ├── info.ts  # 输出打包信息（大小、用时）
│   │   ├── optimize.ts  # vite 依赖预构建配置项
│   │   ├── plugins.ts  # vite 相关插件存放处
│   │   ├── utils.ts  # 构建工具常用方法抽离
├── mock  # mock 模拟后台数据
│   │   ├── asyncRoutes.ts  # 模拟后台返回动态路由
│   │   ├── ...
├── node_modules  # 模块依赖
├── public  # 静态资源
│   │   ├── logo.svg  # logo
│   │   ├── platform-config.json  # 全局配置文件（打包后修改也可生效）
├── src
│   ├── api  # 接口请求统一管理
│   ├── assets  # 字体、图片等静态资源
│   ├── components  # 自定义通用组件
│   │   ├── ReAuth  # 按钮级别权限组件（根据路由meta中的auths字段进行判断）
│   │   ├── ReDialog  # 基于 element-plus 中 el-dialog 组件开发的函数式弹框
│   │   ├── ReIcon  # 图标组件
│   │   ├── RePerms  # 按钮级别权限组件（根据登录接口返回的permissions字段进行判断）
│   │   ├── RePureTableBar  # 配合 `@pureadmin/table` 实现快速便捷的表格操作 https://github.com/pure-admin/pure-admin-table */
│   │   ├── ReSegmented  # 分段控制器组件
│   │   ├── ReText  # 支持 Tooltip 提示的文本省略组件
│   │   ├── Wrapper  # 整体页面布局的高度控制组件
│   │   ├── composables/                   # 组合式函数
│   │   ├── useListPaging.ts               # 列表分页逻辑
│   │   ├── useGeneralDialogForm.ts        # 弹窗会话管理
│   │   ├── useApplicationState.ts         # 应用状态管理
│   │   └── ...                            # 其他组合式函数
│   ├── config  # 获取平台动态全局配置
│   ├── directives  # 自定义指令
│   │   ├── auth  # 按钮级别权限指令（根据路由meta中的auths字段进行判断）
│   │   ├── copy  # 文本复制指令（默认双击复制）
│   │   ├── longpress  # 长按指令
│   │   ├── optimize  # 防抖、节流指令
│   │   ├── perms  # 按钮级别权限指令（根据登录接口返回的permissions字段进行判断）
│   │   ├── ripple  # 水波纹效果指令
│   ├── layout  # 主要页面布局
│   ├── plugins  # 处理一些库或插件，导出更方便的 api
│   ├── router  # 路由配置
│   ├── store  # pinia 状态管理
│   ├── style  # 全局样式
│   │   ├── dark.scss  # 暗黑模式样式适配文件
│   │   ├── element-plus.scss  # 全局覆盖 element-plus 样式文件
│   │   ├── reset.scss  # 全局重置样式文件
│   │   ├── sidebar.scss  # layout 布局样式文件
│   │   ├── tailwind.css  # tailwindcss 自定义样式配置文件
│   │   ├── ...
│   ├── utils  # 全局工具方法
│   │   ├── http  # 封装 axios 文件
│   │   ├── localforage  # 二次封装 localforage (https://localforage.docschina.org/) 支持设置过期时间，提供完整的类型提示
│   │   ├── progress  # 封装 nprogress
│   │   └── auth.ts  # 处理用户信息和 token 相关
│   │   └── globalPolyfills.ts  # 解决项目可能因为安装某个依赖出现 `global is not defined` 报错
│   │   └── message.ts  # 消息提示函数
│   │   ├── mitt.ts  # 触发公共事件，类似 EventBus
│   │   ├── preventDefault.ts  # 阻止键盘F12、浏览器默认右键菜单、页面元素选中、图片默认可拖动的方法
│   │   ├── propTypes.ts  # 二次封装 vue 的 propTypes
│   │   ├── responsive.ts  # 全局响应式 storage 配置
│   │   ├── sso.ts  # 前端单点登录逻辑处理
│   │   ├── tree.ts  # 树结构相关处理函数
│   ├── views  # 存放编写业务代码页面
│   ├── App.vue  # 入口页面
│   ├── main.ts  # 入口文件
├── types  # 全局 TS 类型配置
│   │   ├── directives.d.ts  # 全局自定义指令类型声明
│   │   ├── global-components.d.ts  # 自定义全局组件获得 Volar 提示（自定义的全局组件需要在这里声明下才能获得 Volar 类型提示哦）
│   │   ├── global.d.ts  # 全局类型声明，无需引入直接在 `.vue` 、`.ts` 、`.tsx` 文件使用即可获得类型提示
│   │   ├── index.d.ts  # 此文件跟同级目录的 global.d.ts 文件一样也是全局类型声明，只不过这里存放一些零散的全局类型，无需引入直接在 .vue 、.ts 、.tsx 文件使用即可获得类型提示
│   │   ├── router.d.ts  # 全局路由类型声明
│   │   ├── shims-tsx.d.ts  # 该文件是为了给 .tsx 文件提供类型支持，在编写时能正确识别语法
│   │   └── shims-vue.d.ts  # .vue、.scss 文件不是常规的文件类型，typescript 无法识别，所以我们需要通过下图的代码告诉 typescript 这些文件的类型，防止类型报错
├── .browserslistrc  # 配置目标浏览器的环境
├── .dockerignore  # 排除不需要上传到 docker 服务端的文件或目录
├── .editorconfig  # 编辑器读取文件格式及样式定义配置 https://editorconfig.org/
├── .env  # 全局环境变量配置（当 .env 文件与 .env.development、.env.production、.env.staging 这三个文件之一存在相同的配置 key 时，.env 优先级更低）
├── .env.development  # 开发环境变量配置
├── .env.production  # 生产环境变量配置
├── .env.staging  # 预发布环境变量配置
├── .gitattributes  # 自定义指定文件属性
├── .gitignore  # git 提交忽略文件
├── .gitpod.yml  # gitpod 部署配置
├── .lintstagedrc  # lint-staged 配置
├── .markdownlint.json  # markdown 格式检查配置
├── .npmrc  # npm 配置文件
├── .nvmrc  # 用于指定在使用 Node Version Manager（NVM）时要使用的特定 Node.js 版本
├── .prettierignore  # prettier 语法检查忽略文件
├── .prettierrc.js  # prettier 插件配置
├── .stylelintignore  # stylelint 语法检查忽略文件
├── CHANGELOG.en_US.md  # 版本更新日志（英文版）
├── CHANGELOG.md  # 版本更新日志（英文版）
├── CHANGELOG.zh_CN.md  # 版本更新日志（中文版）
├── Dockerfile  # 用来构建 docker 镜像
├── LICENSE  # 证书
├── README.en-US.md  # README（英文版）
├── README.md  # README
├── commitlint.config.js  # git 提交前检查配置
├── eslint.config.js  # eslint 语法检查配置
├── index.html  # html 主入口
├── package.json  # 依赖包管理以及命令配置
├── pnpm-lock.yaml  # 依赖包版本锁定文件
├── postcss.config.js  # postcss 插件配置
├── stylelint.config.js  # stylelint 配置
├── tsconfig.json  # typescript 配置
└── vite.config.ts  # vite 配置

```

## 主要功能模块

### 状态管理

- **组合式API**: 使用pinia进行状态管理
- **Composables**: 将可复用的状态逻辑封装为组合式函数
- **用户会话**: 通过 `useUserSession` 和 `useApplicationState` 管理用户登录状态和权限

### 网络请求

- **统一封装**: 对HTTP请求进行了统一封装 `utils/http/index.ts`
- **拦截器**: 实现请求和响应拦截，统一处理错误和认证
- **Token管理**: 自动在请求头中添加认证Token
- **错误处理**: 统一的错误提示和权限验证

### 布局系统

- **多布局支持**: 支持默认布局和分析布局
- **动态布局**: 根据路由自动切换布局
- **响应式设计**: 适配不同屏幕尺寸

### 文件处理

- **文件上传**: 支持多种文件格式的上传
- **图片处理**: 支持图片预览，以及无图片时和错误的效果

### 数据可视化

- **图表组件**: 基于ECharts实现各种图表展示

### 权限控制

- **路由守卫**: 实现基于角色的路由访问控制
- **组件权限**: 支持组件级别的权限控制
- **API权限**: 后端API的权限验证

## 配置与环境

### 依赖管理与启动脚本

- Node.js 22+
- pnpm 9.x

```shell
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建项目
pnpm build

# 构建指定环境项目
pnpm build --mode production
```

## 开发流程

1. **环境准备**：确保已安装 Node.js 22+ 和 pnpm 9.x。
2. **依赖安装**：`pnpm install`
3. **本地开发**：`pnpm dev` 启动开发服务器。
4. **代码开发**：遵循项目结构和开发规范，推荐使用 VSCode 并安装相关插件（如 Volar、ESLint、Stylelint 等）。
5. **代码提交**：遵循团队 Git 提交规范，建议使用分支开发和合并请求。
6. **构建发布**：`pnpm build` 进行生产环境构建，或 `pnpm build --mode develop` 构建开发环境包。
7. **部署上线**：

## 注意事项

- 组件、页面、组合式函数命名统一采用 PascalCase。
- 公共逻辑建议封装为 composable（组合式函数），放置于 `src/composables/`。
- API 统一通过 `src/api/` 封装，禁止在组件中直接写请求。
- 状态管理优先使用组合式 API，避免全局变量污染。
- 权限、用户信息、应用状态等需通过对应的 composable 获取。
- 代码需通过 ESLint 检查，保持类型安全。
- 避免在组件中直接操作 DOM，优先使用 Vue 机制。
- 重要业务逻辑建议补充注释说明。

## 关键代码案例

### 获取应用状态（useApplicationState）

```typescript
// 会自动加载 useApplicationState，可省略无需引入
import { useApplicationState } from "@/composables/useApplicationState";

const {
  applicationInfo,
  schoolInfo,
  checkApplicationPermission,
  vApplicationPermission
} = useApplicationState();

// 获取应用信息
console.log("应用信息", applicationInfo.value);
console.log("学校信息", schoolInfo.value);

// 检查当前路由下是否有"编辑"权限
if (checkApplicationPermission("编辑")) {
  // 显示编辑按钮
}
```

```html
<!-- 检查当前路由下是否有"编辑"权限 -->
<el-button v-application-permission="'编辑'">编辑</el-button>
```

## 部署说明

### 构建配置

- 支持多环境构建（development、production）
- 自动代码分割和懒加载
- 兼容性处理（支持Chrome 87+）

### 性能优化

- 代码分割和懒加载
- 静态资源优化
- 缓存策略配置

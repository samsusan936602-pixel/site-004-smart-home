# Site-004 Nexus — 交接文档

> 更新时间：2026-07-27
> 路径：`D:\site-factory\sites\site-004-smart-home\nextjs\`

---

## 基本信息

| 项目 | 值 |
|------|-----|
| 品牌名 | Nexus |
| 品类 | 智能家居配件 |
| 域名 | abbasotrade.com（未部署） |
| 联系邮箱 | support@abbasotrade.com |
| 法定经营主体 | ABBASO TRADE LLC |
| 公示营业地址 | 5272 College Dr Suite 119, Murray, UT 84123, United States |
| 配色 | Cold Luxury — OLED黑(#07070A) + Electric Blue(#3B82F6) |
| 字体 | Geist + Geist Mono，via next/font/google |
| 框架 | Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11 |
| 额外依赖 | lucide-react, Zod, Testing Library, Vitest, Playwright |
| 本地预览端口 | 3022 |

---

## 产品数据

| 项目 | 值 |
|------|-----|
| 总产品数 | 120 |
| 数据来源 | 真实 Shopify `/products.json` |
| 来源店铺 | nanit.com, lifx.com, jackery.com, goalzero.com, tesmart.com, shelly.com |
| 图片 | 全部来自 cdn.shopify.com，0重复，0无图 |
| 价格 | 真实变体价格，全部 > $0 |

**分类分布（每类20个）：**

| slug | 名称 | 数量 |
|------|------|------|
| lighting | Smart Lighting | 20 |
| plugs | Plugs & Outlets | 20 |
| sensors | Sensors & Monitors | 20 |
| security | Security & Cameras | 20 |
| hubs | Hubs & Controllers | 20 |
| chargers | Cables & Chargers | 20 |

---

## 设计差异化声明

| 维度 | 本站设计 |
|------|---------|
| Vibe | Ethereal Glass — OLED黑底+径向渐变光晕+玻璃拟态 |
| Hero | 左右分栏（文字左+产品图右，Double-Bezel嵌套） |
| Categories | Bento 4列非对称网格（首尾col-span-2） |
| Featured | 4列等分ProductCard |
| Why Nexus | 3列等分Feature Grid |
| Brand Story | 左右分栏（文字左+图右） |
| Brands | 8列品牌列表 |
| Section顺序 | Hero→Trust→Categories→Featured→Why→Story→Brands→CTA |
| 卡片圆角 | 全大圆角(2rem)，Double-Bezel嵌套 |
| 动画 | Framer Motion whileInView + staggered reveal |
| 导航 | 固定顶部bar + 滚动glass-panel |

---

## 文件结构

```
site-004-smart-home/
├── SITE-PLAN.md              # 方案文档
├── HANDOVER.md               # 本文档
├── build-state.json          # 状态机
├── design/color-tokens.css   # CSS变量
└── nextjs/
    ├── app/
    │   ├── layout.tsx         # Geist+Geist_Mono via next/font
    │   ├── page.tsx           # 8 sections, Double-Bezel, Framer Motion
    │   ├── globals.css        # @theme inline + 20+ named classes + 兼容层
    │   ├── shop/page.tsx      # URL驱动的搜索、分类、排序 + ProductCard grid
    │   ├── product/[id]/page.tsx
    │   ├── account/           # 本地注册、登录、账户、订单历史
    │   ├── checkout/          # 联系→配送→复核→待支付订单结果
    │   ├── cart/ about/ privacy/ terms/ refund/ returns/
    │   ├── shipping/ warranty/ contact/ accessibility/
    │   └── api/products/route.ts  # import from lib/data/products
    │   └── api/checkout/quote/route.ts # 服务端权威价格与库存重算
    ├── components/
    │   ├── layout/ (Header, Footer, CookieBanner)
    │   ├── cart/ (CartDrawer)
    │   ├── account/ (LoginForm, RegisterForm, AccountDashboard, OrderHistory)
    │   ├── checkout/ (CheckoutForm, OrderSummary, OrderResult)
    │   ├── search/ (SearchDialog)
    │   ├── product/ (ProductCard)
    │   ├── animations/ (RevealOnScroll, MagneticButton)
    │   ├── ui/ (button, badge, card, input, sheet, Toast)
    │   └── Reveal.tsx         # shim → RevealOnScroll
    ├── config/site.ts         # Nexus品牌配置, 6分类
    └── lib/
        ├── api/ (client.ts, types.ts)
        ├── auth/              # PBKDF2本地认证适配层
        ├── commerce/          # schema、报价、模式与接口
        ├── orders/            # 本地订单仓储 + Provider
        ├── payments/          # provider-ready支付适配层
        ├── search/            # 产品搜索和排序
        ├── data/products.ts   # 120真实产品，退货文案统一为7天
        └── store/ (cart.ts, ui.ts)
```

**globals.css 包含兼容层：** 将模板旧变量名 `--color-bg-primary` 等映射到新变量 `--bg` 等。

---

## 商务功能状态

| 功能 | 状态 |
|------|------|
| 产品搜索 | 已完成；搜索120个真实产品，支持品牌/分类/产品词和键盘操作 |
| 注册/登录 | 已完成；本地适配层，PBKDF2-SHA256（210k iterations），7天本地会话 |
| 购物车 | 已完成；Zustand持久化v2，支持旧数据迁移 |
| 结账 | 已完成；访客与登录用户均可，三阶段表单，服务端权威报价 |
| 订单 | 已完成；本地订单、访问令牌、账户订单历史 |
| 支付 | 适配层已完成；本地订单仅为 `awaiting_payment`，绝不伪造已支付 |
| 生产保护 | 未配置真实网关时显示 `Checkout is temporarily unavailable.` |
| 禁用文案 | 自动检查，不允许演示/测试措辞及30天退货文案 |
| 政策披露 | 隐私、条款、配送、退货、退款、保修、联系、无障碍页面已补齐 |
| 收集前告知 | 注册、登录和结账表单已包含 Privacy Notice at Collection |
| 退货显著披露 | 结账复核页直接展示7天窗口、$7.95非缺陷退货运费与条件限制 |
| 支付标识 | 开发环境可见；生产环境仅在 `NEXT_PUBLIC_COMMERCE_MODE=live` 时显示 |

本地存储键：`nexus-auth`、`nexus-cart`、`nexus-orders`、`nexus-privacy-notice-v2`。

## 构建与测试状态

```
npm run verify
- TypeScript
- ESLint
- Vitest（15个测试文件 / 43项测试）
- 客户文案检查
- Next.js生产构建（145个静态页面，含120个产品详情）
```

---

## TODO

- [ ] 部署 AWS Amplify（需 deploy-config.json）
- [ ] 接入真实身份提供商、支付网关/处理器与商户账号
- [ ] 提供并核验客服电话（用于公开客服与法定披露）
- [ ] 为每个受书面保修覆盖的产品提供购买前可访问的具体保修条款
- [ ] 上线前由适用司法辖区的律师复核政策与实际履约流程

---

## 启动命令

```powershell
cd "D:\site-factory\sites\site-004-smart-home\nextjs"
npm run verify
npm run dev -- -p 3022
```

---

## 续接提示词

```
你正在续接 Site-004 Nexus 智能家居配件独立站项目。

项目路径：D:\site-factory\sites\site-004-smart-home\nextjs\
交接文档：D:\site-factory\sites\site-004-smart-home\HANDOVER.md
Agent架构：D:\site-factory\AGENT-SYSTEM.md
构建标准：D:\site-factory\BUILD-STANDARDS.md

当前状态：
- 120个真实产品（6个Shopify店铺：nanit.com, lifx.com, jackery.com, goalzero.com, tesmart.com, shelly.com）
- 6个分类各20个产品，图片0重复0无图，全部cdn.shopify.com
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 设计：Ethereal Glass风格，OLED黑+Electric Blue，Geist字体
- @theme inline CSS + 20+ named classes + Double-Bezel嵌套卡片
- 首页8个section，生产构建生成145个静态页面

设计铁律（见AGENT-SYSTEM.md）：
1. 每站设计必须独一无二 — 不得与Site-005或其他站点布局相似度>50%
2. 产品图片唯一性 — 0重复、0无图、禁止占位图、全部cdn.shopify.com
3. 字体用next/font/google自托管，禁止CDN <link>
4. 禁止Inter/Roboto/Arial/Fraunces字体
5. 卡片用Double-Bezel嵌套结构
6. 动画用cubic-bezier曲线，Framer Motion whileInView

API架构：
- app/api/products/route.ts 直接 import from lib/data/products.ts
- 客户端通过 lib/api/client.ts 调用 /api/products

请先阅读 HANDOVER.md 和 AGENT-SYSTEM.md，然后告诉我你想做什么。
```

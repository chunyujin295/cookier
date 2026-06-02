# Cookie Copier

一键拷贝当前页面 Cookies 的 Chrome 浏览器扩展。

## 功能

点击扩展图标，按一下按钮，当前页面的 `document.cookie` 就复制到剪贴板了。本质上等价于打开 DevTools 控制台输入 `copy(document.cookie)`，但省去了 F12 → 切换 Console → 手动输入的过程。

## 安装

1. 打开 Chrome，地址栏输入 `chrome://extensions/` 并回车
2. 右上角打开 **开发者模式**
3. 点击 **加载已解压的扩展程序**
4. 选择 `d:\Code\cookier` 目录
5. 安装完成，工具栏会出现扩展图标

## 使用

1. 打开目标网页
2. 点击工具栏的 Cookie Copier 图标（拼图图标旁）
3. 在弹出的窗口中点击 **Copy Cookies** 按钮
4. 提示 "Copied!" 即表示已复制到剪贴板
5. 在任意位置 `Ctrl+V` 粘贴即可

## 文件结构

```
cookier/
  manifest.json   — 扩展清单 (Manifest V3)
  popup.html      — 弹出窗口界面
  popup.js        — 核心逻辑（读取 cookie → 写入剪贴板）
```

## 权限说明

| 权限 | 用途 |
| --- | --- |
| `activeTab` | 读取当前活动标签页的 cookie |
| `scripting` | 在当前页面注入脚本获取 `document.cookie` |
| `clipboardWrite` | 将 cookie 字符串写入系统剪贴板 |

## 注意事项

- 只拷贝 `document.cookie` 能拿到的 cookie，不含 `HttpOnly` 标记的 cookie（那些 JS 本来就读不到）
- 如果页面没有任何 cookie，会提示 "No cookies found"
- 仅支持 Chrome / Edge 等 Chromium 内核浏览器

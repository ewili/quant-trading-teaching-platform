# GitHub Pages 部署说明

## 预期访问地址

```
https://ewili.github.io/quant-trading-teaching-platform/
```

## 部署步骤

1. **在 GitHub 创建仓库**
   - 登录 GitHub，点击右上角 `+` → `New repository`。
   - 仓库名输入 `quant-trading-teaching-platform`，保持公开（Public）。
   - 不要勾选 `Add a README file`。

2. **初始化本地仓库并推送**

   在项目根目录（即本文件所在目录）打开 PowerShell，依次执行：

   ```powershell
   git init
   git add .
   git commit -m "Initial prototype for GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/ewili/quant-trading-teaching-platform.git
   git push -u origin main
   ```

3. **开启 GitHub Pages**
   - 进入仓库页面 `https://github.com/ewili/quant-trading-teaching-platform`。
   - 点击 `Settings` → `Pages`。
   - 在 **Source** 下选择 `GitHub Actions`。
   - 工作流 `.github/workflows/deploy.yml` 会自动触发部署。

4. **查看部署链接**
   - 进入仓库 `Actions` 标签页，等待 `Deploy to GitHub Pages` 工作流完成（约 1-2 分钟）。
   - 完成后即可通过以下地址访问：

     ```
     https://ewili.github.io/quant-trading-teaching-platform/
     ```

## 目录说明

- `pages/`：所有 HTML 页面（入口为 `index.html`）。
- `assets/`：JavaScript、样式等静态资源。
- 工作流会自动将 `pages/` 与 `assets/` 打包为 GitHub Pages 站点根目录，并修正资源相对路径。

## 重新部署

每次修改页面后执行：

```powershell
git add .
git commit -m "更新原型"
git push
```

GitHub Actions 会自动重新部署。

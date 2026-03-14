# Publishing Guide / 发布指南

This document provides step-by-step instructions for publishing the Apple Liquid Glass UI skill to npm for distribution via npx.

本文档提供将Apple Liquid Glass UI技能发布到npm以通过npx分发的分步说明。

## Prerequisites / 先决条件

1. **Node.js and npm** installed on your system
2. **npm account** (sign up at https://www.npmjs.com/signup)
3. **GitHub repository** (optional but recommended)

1. **系统已安装Node.js和npm**
2. **npm账户** (在 https://www.npmjs.com/signup 注册)
3. **GitHub仓库** (可选但推荐)

## Step 1: Prepare the Package / 第一步：准备包

### 1.1 Update package.json
Update the following fields in `package.json`:
- `name`: Ensure it's unique on npm (check availability)
- `version`: Set initial version (e.g., "1.0.0")
- `author`: Add your name/email
- `repository.url`: Update with your GitHub repository URL
- `bugs.url`: Update with your GitHub issues URL
- `homepage`: Update with your GitHub repository homepage

### 1.1 更新package.json
更新`package.json`中的以下字段：
- `name`: 确保在npm上唯一（检查可用性）
- `version`: 设置初始版本（例如"1.0.0"）
- `author`: 添加您的姓名/邮箱
- `repository.url`: 更新为您的GitHub仓库URL
- `bugs.url`: 更新为您的GitHub问题URL
- `homepage`: 更新为您的GitHub仓库首页

### 1.2 Test Installation Locally
Test the installation script locally:
```bash
node ./bin/install.js
```
Verify that files are copied to your local Codex skills directory.

### 1.2 本地测试安装
本地测试安装脚本：
```bash
node ./bin/install.js
```
验证文件是否复制到本地Codex技能目录。

## Step 2: Create GitHub Repository (Optional) / 第二步：创建GitHub仓库（可选）

### 2.1 Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: Apple Liquid Glass UI skill"
```

### 2.2 Create Remote Repository
Create a new repository on GitHub, then:
```bash
git remote add origin https://github.com/yourusername/apple-liquid-glass-ui.git
git branch -M main
git push -u origin main
```

## Step 3: Login to npm / 第三步：登录npm

### 3.1 Login via Command Line
```bash
npm login
```
Enter your npm username, password, and email when prompted.

### 3.1 通过命令行登录
```bash
npm login
```
根据提示输入npm用户名、密码和邮箱。

## Step 4: Publish to npm / 第四步：发布到npm

### 4.1 Dry Run (Test)
First, test the publication without actually publishing:
```bash
npm publish --dry-run
```

### 4.1 试运行（测试）
首先，测试发布而不实际发布：
```bash
npm publish --dry-run
```

### 4.2 Actual Publication
If the dry run looks good, publish the package:
```bash
npm publish
```

### 4.2 实际发布
如果试运行正常，发布包：
```bash
npm publish
```

## Step 5: Verify Publication / 第五步：验证发布

### 5.1 Check npm Package Page
Visit: https://www.npmjs.com/package/apple-liquid-glass-ui

### 5.1 检查npm包页面
访问：https://www.npmjs.com/package/apple-liquid-glass-ui

### 5.2 Test Installation via npx
Test the installation from another machine or clean environment:
```bash
npx apple-liquid-glass-ui
```

### 5.2 通过npx测试安装
从其他机器或干净环境测试安装：
```bash
npx apple-liquid-glass-ui
```

## Step 6: Update the Package / 第六步：更新包

When making changes to the skill:

### 6.1 Update Version
Increment the version in `package.json` following semantic versioning:
- Patch (bug fixes): `npm version patch`
- Minor (new features): `npm version minor`
- Major (breaking changes): `npm version major`

### 6.1 更新版本
按照语义版本控制递增`package.json`中的版本：
- 补丁（错误修复）：`npm version patch`
- 次要（新功能）：`npm version minor`
- 主要（重大变更）：`npm version major`

### 6.2 Publish Updates
```bash
npm publish
```

### 6.2 发布更新
```bash
npm publish
```

## Troubleshooting / 故障排除

### Package Name Already Exists
If the package name is taken, choose a different name in `package.json` and update all references.

### 包名已存在
如果包名已被占用，在`package.json`中选择不同的名称并更新所有引用。

### Permission Errors
Ensure you're logged in with `npm login` and have permission to publish to the package.

### 权限错误
确保您已使用`npm login`登录，并且有权限发布到该包。

### Installation Fails on Windows
Check that the Codex skills directory exists at `%USERPROFILE%\.codex\skills`.

### Windows上安装失败
检查Codex技能目录是否存在于`%USERPROFILE%\.codex\skills`。

## Best Practices / 最佳实践

1. **Version Control**: Always use Git for version control.
2. **Semantic Versioning**: Follow semver for version numbers.
3. **Documentation**: Keep README.md updated with usage examples.
4. **Testing**: Test the installation on different platforms if possible.
5. **Changelog**: Maintain a CHANGELOG.md file for tracking changes.

1. **版本控制**：始终使用Git进行版本控制。
2. **语义版本控制**：遵循semver版本号规则。
3. **文档**：保持README.md更新，包含使用示例。
4. **测试**：尽可能在不同平台上测试安装。
5. **更新日志**：维护CHANGELOG.md文件以跟踪更改。

## Quick Reference Commands / 快速参考命令

```bash
# Login to npm
npm login

# Test publication
npm publish --dry-run

# Publish package
npm publish

# Update version (patch)
npm version patch

# Update version (minor)
npm version minor

# Update version (major)
npm version major

# Unpublish (within 72 hours)
npm unpublish apple-liquid-glass-ui --force

# View package info
npm view apple-liquid-glass-ui
```

## Support / 支持

For issues with the skill itself, refer to the GitHub repository issues page.

对于技能本身的问题，请参考GitHub仓库问题页面。
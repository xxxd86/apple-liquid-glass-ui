# Apple Liquid Glass UI Skill

Generate Apple VisionOS-style liquid glass UI components with layered glass material, spring motion, dynamic light environments, and light/dark theming. Use when asked to build or style premium Apple-like glassmorphism interfaces or to produce single-file vanilla HTML/CSS/JS UI demos without external dependencies.

## 苹果液态玻璃UI技能

生成Apple VisionOS风格的液态玻璃UI组件，包含分层玻璃材质、弹簧运动、动态光线环境和明暗主题。用于构建或设计高级Apple风格玻璃态界面，或生成无需外部依赖的单文件原生HTML/CSS/JS UI演示。

## Installation / 安装

### Via npx (Recommended / 推荐)

```bash
npx apple-liquid-glass-ui
```

This will install the skill to your local Codex skills directory and make it available immediately.

这将把技能安装到您的本地Codex技能目录，并立即可用。

### Manual Installation / 手动安装

1. Clone this repository:
```bash
git clone https://github.com/yourusername/apple-liquid-glass-ui.git
```

2. Copy the skill files to your Codex skills directory:
```bash
cp -r apple-liquid-glass-ui ~/.codex/skills/
```

## Usage / 使用

Once installed, the skill is automatically available in your Codex environment. Use it by referencing `$apple-liquid-glass-ui` in your prompts or directly asking for Apple VisionOS-style liquid glass UI components.

安装后，该技能将在您的Codex环境中自动可用。通过在提示中引用`$apple-liquid-glass-ui`或直接请求Apple VisionOS风格的液态玻璃UI组件来使用。

### Example Prompt / 示例提示

```
Generate a navigation bar with Apple liquid glass effect using $apple-liquid-glass-ui
```

## Features / 功能特点

- **Layered Glass Material**: Realistic refraction, specular highlights, edge lighting, caustic reflections, and interactive glare.
- **分层玻璃材质**: 逼真的折射、高光、边缘照明、焦散反射和交互式眩光。

- **Spring Motion Physics**: Smooth animations with spring easing for premium feel.
- **弹簧运动物理**: 采用弹簧缓动实现流畅动画，带来高级感。

- **Dynamic Light Environment**: Three oversized gradient blobs with heavy blur and slow floating animation.
- **动态光线环境**: 三个超大渐变斑点，重度模糊和缓慢浮动动画。

- **Theme System**: Light/dark theme toggles with animated transitions.
- **主题系统**: 明暗主题切换，带有动画过渡。

- **Single-file Output**: Produces standalone HTML files with inline CSS and JavaScript.
- **单文件输出**: 生成包含内联CSS和JavaScript的独立HTML文件。

- **No External Dependencies**: Pure vanilla HTML, CSS, and JavaScript.
- **无外部依赖**: 纯原生HTML、CSS和JavaScript。

## Step-by-Step Guide / 分步指南

### Step 1: Install the Skill / 第一步：安装技能

```bash
npx apple-liquid-glass-ui
```

### Step 2: Use in Codex / 第二步：在Codex中使用

1. Open your Codex environment.
2. In your prompt, include `$apple-liquid-glass-ui` or mention "Apple liquid glass UI".
3. Describe the UI component you want to create.

### Step 3: Customize Output / 第三步：自定义输出

The skill generates a complete HTML file with all necessary styles and scripts. You can:
- Modify the color scheme by editing CSS variables
- Adjust animation timing in the spring easing functions
- Change the glass blur intensity and saturation
- Add more interactive elements using the provided physics system

### Step 4: Integrate into Projects / 第四步：集成到项目中

Copy the generated HTML code into your project, or use it as a reference for implementing the glass effects in your existing codebase.

## File Structure / 文件结构

```
apple-liquid-glass-ui/
├── SKILL.md              # Skill definition
├── agents/
│   └── openai.yaml      # Agent configuration
├── references/
│   ├── design-tokens.css # Design tokens and CSS variables
│   ├── demo-navbar.html  # Example component
│   └── architecture.md   # Design principles
└── README.md            # This file
```

## Development / 开发

To contribute or modify the skill:

1. Fork the repository
2. Make your changes
3. Test locally by copying to your `~/.codex/skills/` directory
4. Submit a pull request

## License / 许可证

MIT

## Support / 支持

For issues or questions, please open an issue on the GitHub repository.

---

**Note**: This skill requires Codex (Claude Code) to be installed and configured on your system.

**注意**: 此技能需要您的系统上已安装并配置Codex (Claude Code)。
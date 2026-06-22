# Contributing to Portfolio

Thank you for your interest in contributing to Ahmed Gomaa's Portfolio project! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Enhancements](#suggesting-enhancements)
- [Pull Request Process](#pull-request-process)
- [Development Setup](#development-setup)
- [Style Guidelines](#style-guidelines)
- [Code of Conduct](#code-of-conduct)

---

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

Examples of behavior that contributes to creating a positive environment include:
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

---

## 💡 How Can I Contribute?

### Reporting Bugs

If you find a bug, please create an issue and provide:

1. **A clear and descriptive title**
2. **Steps to reproduce the issue**
3. **Expected behavior**
4. **Actual behavior**
5. **Screenshots** (if applicable)
6. **Browser and OS information**

### Suggesting Enhancements

We love enhancement suggestions! Please provide:

1. **A clear and descriptive title**
2. **Detailed description of the enhancement**
3. **Why this enhancement would be useful**
4. **Possible implementation** (if you have ideas)
5. **Mockups or examples** (if applicable)

### Submitting Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Make your changes
4. Test your changes thoroughly
5. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
6. Push to the branch (`git push origin feature/AmazingFeature`)
7. Open a Pull Request

---

## 🐛 Reporting Bugs

### Before Submitting a Bug Report

- Check if the bug has already been reported in [Issues](https://github.com/h73042025-cmyk/Portfolio/issues)
- Determine which repository the bug should be reported in
- Perform a cursory search to see if the problem has already been reported

### How to Submit a Good Bug Report

Use the bug report template when creating an issue:

```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Desktop (please complete the following information):**
 - OS: [e.g. iOS]
 - Browser [e.g. chrome, safari]
 - Version [e.g. 22]

**Smartphone (please complete the following information):**
 - Device: [e.g. iPhone6]
 - OS: [e.g. iOS8.1]
 - Browser [e.g. stock browser, safari]
 - Version [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

---

## 💡 Suggesting Enhancements

### Before Submitting an Enhancement

- Check if the enhancement has already been suggested in [Issues](https://github.com/h73042025-cmyk/Portfolio/issues)
- Determine which repository the enhancement should be suggested in
- Perform a cursory search to see if the enhancement has already been suggested

### How to Submit a Good Enhancement Suggestion

Use the feature request template when creating an issue:

```markdown
**Is your feature request related to a problem? Please describe.**
A clear and concise description of what the problem is. Ex. I'm always frustrated when [...]

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear and concise description of any alternative solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request here.
```

---

## 🔀 Pull Request Process

### Before Creating a PR

1. **Test your changes** thoroughly
2. **Update documentation** if needed
3. **Follow the style guidelines** (see below)
4. **Ensure your code is clean** and well-commented

### Creating a Pull Request

1. **Update the README.md** with details of changes if applicable
2. **Update the CHANGELOG.md** with your changes under the appropriate version
3. **Increase version numbers** in any examples files and the README.md to the new version that this Pull Request would represent
4. **Fill out the pull request template** completely

### Pull Request Template

```markdown
## Description
Please include a summary of the change and which issue is fixed. Please also include relevant motivation and context.

Fixes # (issue)

## Type of change
Please delete options that are not relevant.

- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] This change requires a documentation update

## How Has This Been Tested?
Please describe the tests that you ran to verify your changes. Provide instructions so we can reproduce.

- [ ] Test A
- [ ] Test B

## Checklist:
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
- [ ] Any dependent changes have been merged and published in downstream modules
```

---

## 🛠️ Development Setup

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Git installed on your system

### Setup Steps

1. **Fork the repository**
   - Click the "Fork" button on GitHub

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/Portfolio.git
   cd Portfolio
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/h73042025-cmyk/Portfolio.git
   ```

4. **Open in your code editor**
   ```bash
   code .
   ```

5. **Start a local server** (optional but recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using VS Code Live Server extension
   # Right-click index.html → Open with Live Server
   ```

6. **Open in browser**
   - Navigate to `http://localhost:8000` (or your chosen port)

---

## 📐 Style Guidelines

### HTML

- Use semantic HTML5 elements
- Indent with 2 spaces
- Use lowercase for element and attribute names
- Quote all attribute values
- Include alt text for all images
- Use meaningful class names

```html
<!-- Good -->
<section id="about" class="about-section">
  <div class="container">
    <h2 class="section-title">About Me</h2>
  </div>
</section>

<!-- Bad -->
<div id="About" class="AboutSection">
  <DIV class="Container">
    <H2>About Me</H2>
  </DIV>
</div>
```

### CSS

- Use CSS custom properties (variables) for colors and common values
- Indent with 2 spaces
- Use kebab-case for class names
- Group related properties together
- Use meaningful comments to separate sections

```css
/* Good */
.hero-section {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--bg-primary);
}

/* Bad */
.heroSection {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #0B1A2E;
}
```

### JavaScript

- Use meaningful variable and function names
- Comment complex logic
- Indent with 2 spaces
- Use const and let instead of var
- Use arrow functions where appropriate

```javascript
// Good
const animateCounter = (element, target) => {
  let count = 0;
  const increment = target / 60;
  // ... rest of logic
};

// Bad
function animateCounter(e, t) {
  var count = 0;
  var increment = t / 60;
  // ... rest of logic
}
```

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally

```bash
# Good
git commit -m "Add dark mode toggle functionality"
git commit -m "Fix responsive layout on mobile devices"
git commit -m "Update README with deployment instructions"

# Bad
git commit -m "added stuff"
git commit -m "fixed bug"
git commit -m "update"
```

---

## 📝 Code Review Process

All submissions require review before merging. Here's what we look for:

1. **Functionality**: Does the code work as intended?
2. **Quality**: Is the code clean, readable, and maintainable?
3. **Performance**: Are there any performance issues?
4. **Accessibility**: Is the code accessible to all users?
5. **Testing**: Has the code been tested thoroughly?
6. **Documentation**: Is the code well-documented?

---

## 🙏 Recognition

Contributors will be recognized in:
- The README.md file
- A dedicated CONTRIBUTORS.md file (coming soon)
- Release notes

---

## 📧 Contact

If you have questions about contributing, please:
- Open an issue with the "question" label
- Email: ahmed@example.com

---

Thank you for contributing! 🎉

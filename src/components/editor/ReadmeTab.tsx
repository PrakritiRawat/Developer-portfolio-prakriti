'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Components } from 'react-markdown';
import { FadeIn } from '@/components/ui/FadeIn';

const README = `# Prakriti Rawat — Portfolio

![Role](https://img.shields.io/badge/AI_Researcher-Rabbitt_AI-cba6f7) ![Research](https://img.shields.io/badge/IEEE-Under_Review-f38ba8) ![AWS](https://img.shields.io/badge/AWS-Certified-fab387) ![CGPA](https://img.shields.io/badge/CGPA-8.2%2F10-a6e3a1)

AI Researcher & Full Stack Developer building production-scale LLM systems, cloud-native architectures, and intelligent automation pipelines. This portfolio is itself built as an interactive VS Code experience.

## About Me

Currently working as **AI Researcher at Rabbitt AI** (Delhi), architecting enterprise HR tech platforms and deploying LLM-powered automation at scale. Previously interned at **IBM** (AI & ML) and **Binary Keeda** (Full Stack).

- 📍 Delhi, India
- 📧 prakriti.rawat.work@gmail.com
- 🐙 [github.com/PrakritiRawat](https://github.com/PrakritiRawat)
- 💼 [linkedin.com/in/prakriti-rawat](https://linkedin.com/in/prakriti-rawat)

## Experience

| Company | Role | Period |
|---|---|---|
| Rabbitt AI | AI Researcher | Jan 2026 – Present |
| Binary Keeda | Full Stack Intern | Aug – Dec 2025 |
| IBM | AI & ML Intern | Jun – Jul 2025 |

## Projects

### AI News Intelligence Engine
LLM-based content automation platform with multi-source aggregation, NLP pipelines, and a Journalist AI Agent generating LinkedIn posts and long-form articles.

### RecruitDesk
Automated interview system with LLM-driven resume parsing, competency question generation, rubric-based JSON grading, and audit-ready evaluation storage.

### Cloud Cost Optimizer
AI-powered FinOps platform using AWS STS, Terraform, and CloudWatch to analyze infrastructure, recommend Reserved/Spot purchasing, and surface cost anomalies via a natural-language assistant.

### DINOv3 Brain Tumor Analysis
Domain-adaptive Vision Transformer (DINOv3 + LoRA) for joint tumor classification and segmentation — **98% accuracy, Dice=0.87, IoU=0.78**. Under IEEE review.

## Skills

\`\`\`
AI/ML:     LLMs · RAG · AI Agents · PyTorch · Computer Vision · Embeddings · Vector DBs
Cloud:     AWS (Expert) · Docker · Kubernetes · Terraform · CI/CD · Azure
Backend:   Python · FastAPI · Node.js · Next.js · REST APIs
Tools:     Git · Linux · Ansible · Jenkins · NumPy · pandas
\`\`\`

## Certifications

- 🏅 **AWS Certified Cloud Practitioner** — Amazon Web Services (2023)
- 🎓 **AWS Academy Cloud Architecting** — Graduate (2024)
- 🎓 **AWS Academy Cloud Security Foundation** — Graduate (2024)
- 📚 **AWS Training & Certification** — Additional Courses (2025)

## Achievement

> 🥉 **Bronze Medal** at IBM's ICE Day for *Meal Match* — a Personalized Meal Planning System

## Education

**UPES Dehradun** — B.Tech Computer Science (CCVT), CGPA: 8.2/10 *(Jul 2022 – Present)*

## Portfolio Shortcuts

| Shortcut | Action |
|---|---|
| \`Ctrl + \`\` | Toggle terminal |
| \`Ctrl + B\` | Toggle sidebar |
| \`Ctrl + W\` | Close active tab |
| \`Ctrl + Tab\` | Next tab |

### Terminal Commands

\`\`\`
help          List all commands
ls            Show portfolio files
open <file>   Open file in editor
whoami        Display developer info
clear         Clear terminal
\`\`\`
`;

export default function ReadmeTab() {
  const components: Components = {
    h1: ({ children }) => (
      <h1
        style={{
          color: 'var(--s-keyword)',
          fontSize: 'var(--text-h1)',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          marginTop: '16px',
          marginBottom: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          paddingBottom: '12px',
          letterSpacing: '-0.02em',
        }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        style={{
          color: 'var(--s-function)',
          fontSize: 'var(--text-h2)',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          marginTop: '32px',
          marginBottom: '16px',
          letterSpacing: '-0.01em',
        }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        style={{
          color: 'var(--s-type)',
          fontSize: 'var(--text-h3)',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          marginTop: '24px',
          marginBottom: '12px',
        }}
      >
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p
        style={{
          color: 'var(--editor-fg)',
          lineHeight: '1.75',
          marginTop: '0',
          marginBottom: '16px',
          fontSize: '14px',
          opacity: 0.9,
        }}
      >
        {children}
      </p>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: 'var(--s-const)',
          textDecoration: 'none',
          borderBottom: '1px dashed var(--s-const)',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.color = 'var(--tab-active-top)';
          (e.currentTarget as HTMLAnchorElement).style.borderBottom = '1px solid var(--tab-active-top)';
          (e.currentTarget as HTMLAnchorElement).style.textShadow = '0 0 8px rgba(203,166,247,0.4)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.color = 'var(--s-const)';
          (e.currentTarget as HTMLAnchorElement).style.borderBottom = '1px dashed var(--s-const)';
          (e.currentTarget as HTMLAnchorElement).style.textShadow = 'none';
        }}
      >
        {children}
      </a>
    ),
    code: ({ children, className }) => {
      const isBlock = className?.includes('language-');
      if (isBlock) {
        return (
          <code
            style={{
              display: 'block',
              color: 'var(--s-string)',
              fontSize: '13px',
              fontFamily: 'var(--font-code)',
              lineHeight: '1.6',
            }}
          >
            {children}
          </code>
        );
      }
      return (
        <code
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: 'var(--s-property)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '13px',
            fontFamily: 'var(--font-code)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre
        style={{
          background: 'rgba(30, 30, 46, 0.4)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px',
          padding: '16px 20px',
          overflowX: 'auto',
          marginBottom: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        {children}
      </pre>
    ),
    ul: ({ children }) => (
      <ul
        style={{
          color: 'var(--editor-fg)',
          paddingLeft: '24px',
          marginBottom: '20px',
          fontSize: '14px',
          lineHeight: '1.75',
          opacity: 0.9,
        }}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol
        style={{
          color: 'var(--editor-fg)',
          paddingLeft: '24px',
          marginBottom: '20px',
          fontSize: '14px',
          lineHeight: '1.75',
          opacity: 0.9,
        }}
      >
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li style={{ marginBottom: '6px' }}>{children}</li>
    ),
    table: ({ children }) => (
      <div style={{ 
        overflowX: 'auto', marginBottom: '24px',
        background: 'rgba(30, 30, 46, 0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}>
        <table
          style={{
            borderCollapse: 'collapse',
            width: '100%',
            fontSize: '14px',
          }}
        >
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          padding: '12px 16px',
          background: 'rgba(255,255,255,0.03)',
          color: 'var(--s-property)',
          textAlign: 'left',
          fontWeight: 600,
          fontFamily: 'var(--font-heading)',
          letterSpacing: '0.04em',
        }}
      >
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          padding: '12px 16px',
          color: 'var(--editor-fg)',
          opacity: 0.9,
        }}
      >
        {children}
      </td>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          borderLeft: '4px solid var(--tab-active-top)',
          padding: '16px 20px',
          margin: '0 0 24px 0',
          background: 'linear-gradient(90deg, rgba(203,166,247,0.1) 0%, rgba(30,30,46,0.4) 100%)',
          backdropFilter: 'blur(12px)',
          borderRadius: '0 12px 12px 0',
          color: 'var(--editor-fg)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ opacity: 0.9, fontStyle: 'italic', fontSize: '15px' }}>
          {children}
        </div>
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong style={{ color: 'var(--editor-fg)', fontWeight: 700, textShadow: '0 0 1px rgba(255,255,255,0.3)' }}>{children}</strong>
    ),
    hr: () => (
      <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '32px 0' }} />
    ),
  };

  return (
    <FadeIn
      style={{
        background: 'var(--editor-bg)',
        height: '100%',
        overflow: 'auto',
        display: 'flex',
        position: 'relative'
      }}
    >
      {/* Ambient glassmorphic light matching the other tabs */}
      <div style={{ position: 'fixed', top: '10%', left: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(203,166,247,0.04) 0%, transparent 60%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '15%', right: '10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(137,220,235,0.03) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

      {/* Line number gutter (visual only) */}
      <div
        style={{
          width: '48px',
          minWidth: '48px',
          flexShrink: 0,
          paddingTop: '24px',
          paddingRight: '16px',
          textAlign: 'right',
          userSelect: 'none',
          color: 'rgba(255,255,255,0.2)',
          fontSize: '13px',
          fontFamily: 'var(--font-code)',
          lineHeight: '1.75',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {Array.from({ length: 150 }, (_, i) => (
          <div key={i} style={{ lineHeight: '1.75', marginBottom: '16px' }}>
            {i + 1}
          </div>
        ))}
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          paddingTop: '24px',
          paddingRight: '32px',
          paddingBottom: '48px',
          maxWidth: '820px',
          fontFamily: 'inherit',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{README}</ReactMarkdown>
      </div>
    </FadeIn>
  );
}

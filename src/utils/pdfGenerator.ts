import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TIMELINE_ITEMS,
} from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, clean, single-page PDF 1.4 Blob directly in-browser
 * from centralized `portfolioData.ts` so "Download PDF" always works offline & online.
 */
export function generateResumePdfBlob(): Blob {
  const commands: string[] = [];
  let y = 752;
  const left = 48;

  const drawText = (
    text: string,
    size: number,
    bold = false,
    color = '0.1 0.12 0.18',
    indent = 0
  ) => {
    if (y < 52) return;
    const font = bold ? '/F2' : '/F1';
    commands.push(
      `BT ${font} ${size} Tf ${color} rg ${left + indent} ${y} Td (${escapePdfText(
        text
      )}) Tj ET`
    );
    y -= size + 5;
  };

  const drawRule = () => {
    if (y < 52) return;
    commands.push(`0.82 0.85 0.9 RG 0.7 w ${left} ${y + 2} m 564 ${y + 2} l S`);
    y -= 10;
  };

  // Header
  drawText(PROFILE.name.toUpperCase(), 20, true, '0.05 0.09 0.22');
  drawText(`${PROFILE.role} | ${PROFILE.degree}`, 11, false, '0.04 0.35 0.75');
  drawText(
    `${PROFILE.location}  |  ${PROFILE.email}  |  GitHub: ${PROFILE.githubHandle}`,
    9.5,
    false,
    '0.32 0.36 0.44'
  );
  y -= 4;
  drawRule();

  // Summary
  drawText('SUMMARY', 11, true, '0.05 0.09 0.22');
  for (const para of PROFILE.bio) {
    for (const line of wrapText(para, 92)) {
      drawText(line, 9.5, false, '0.2 0.24 0.3');
    }
  }
  y -= 4;
  drawRule();

  // Education & Timeline
  drawText('EDUCATION & MILESTONES', 11, true, '0.05 0.09 0.22');
  for (const item of TIMELINE_ITEMS) {
    drawText(
      `${item.title} — ${item.organization} (${item.period})`,
      10,
      true,
      '0.12 0.16 0.24'
    );
    for (const line of wrapText(item.summary, 90)) {
      drawText(line, 9, false, '0.28 0.32 0.4', 8);
    }
  }
  y -= 4;
  drawRule();

  // Technical Skills
  drawText('TECHNICAL SKILLS', 11, true, '0.05 0.09 0.22');
  for (const cat of SKILL_CATEGORIES) {
    const names = cat.skills.map((s) => s.name).join(', ');
    for (const line of wrapText(`${cat.title}: ${names}`, 92)) {
      drawText(line, 9.5, false, '0.2 0.24 0.3');
    }
  }
  y -= 4;
  drawRule();

  // Projects
  drawText('FEATURED PROJECTS', 11, true, '0.05 0.09 0.22');
  for (const project of PROJECTS) {
    drawText(
      `${project.title} [${project.category}] — ${project.techStack.join(', ')}`,
      10,
      true,
      '0.12 0.16 0.24'
    );
    for (const line of wrapText(project.tagline, 88)) {
      drawText(line, 9, false, '0.28 0.32 0.4', 8);
    }
  }

  const streamContent = commands.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(): void {
  if (PROFILE.resumePdfUrl && PROFILE.resumePdfUrl.trim().length > 0) {
    const link = document.createElement('a');
    link.href = PROFILE.resumePdfUrl;
    link.download = 'Kundan_Suthar_Resume.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Kundan_Suthar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

import { SITE_CONFIG } from '../config/site';

/**
 * Escapes text for standard PDF 1.4 Type1 Helvetica content streams (ASCII-safe).
 */
function escapePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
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
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter: number;
  color?: [number, number, number];
}

/**
 * Builds a valid, standards-compliant placeholder PDF document containing
 * strictly verified details provided by the portfolio owner.
 */
export function generatePlaceholderResumePdfBlob(): Blob {
  const lines: PdfLine[] = [];

  lines.push({
    text: SITE_CONFIG.ownerName,
    size: 20,
    bold: true,
    gapAfter: 6,
    color: [0.05, 0.1, 0.2],
  });
  lines.push({
    text: SITE_CONFIG.professionalTitle,
    size: 10.5,
    bold: false,
    gapAfter: 16,
    color: [0.03, 0.48, 0.62],
  });

  // Summary
  lines.push({ text: 'SUMMARY', size: 10, bold: true, gapAfter: 5, color: [0.15, 0.35, 0.85] });
  for (const wrapped of wrapText(SITE_CONFIG.heroIntroduction, 86)) {
    lines.push({ text: wrapped, size: 10, gapAfter: 3 });
  }
  lines.push({ text: '', size: 4, gapAfter: 10 });

  // Experience
  lines.push({ text: 'PROFESSIONAL EXPERIENCE', size: 10, bold: true, gapAfter: 6, color: [0.15, 0.35, 0.85] });
  for (const exp of SITE_CONFIG.experience) {
    lines.push({
      text: `${exp.organization}  |  ${exp.role}`,
      size: 11,
      bold: true,
      gapAfter: 3,
      color: [0.05, 0.1, 0.2],
    });
    const metaParts = [exp.period];
    if (exp.department) {
      metaParts.push(`Department: ${exp.department}`);
    }
    lines.push({
      text: metaParts.join('  |  '),
      size: 9.5,
      gapAfter: 5,
      color: [0.35, 0.42, 0.52],
    });
    if (exp.responsibilities) {
      for (const item of exp.responsibilities) {
        const wrapped = wrapText(`- ${item}`, 88);
        for (const wLine of wrapped) {
          lines.push({ text: wLine, size: 9.5, gapAfter: 2.5 });
        }
      }
    }
    lines.push({ text: '', size: 4, gapAfter: 9 });
  }

  // Technical Skills
  lines.push({ text: 'TECHNICAL SKILLS', size: 10, bold: true, gapAfter: 6, color: [0.15, 0.35, 0.85] });
  for (const cat of SITE_CONFIG.skillCategories) {
    const joined = `${cat.title}: ${cat.skills.join(', ')}`;
    for (const wrapped of wrapText(joined, 88)) {
      lines.push({ text: wrapped, size: 9.8, gapAfter: 3.5 });
    }
  }
  lines.push({ text: '', size: 4, gapAfter: 10 });

  // Major Engineering Projects
  lines.push({ text: 'ENGINEERING PROJECTS', size: 10, bold: true, gapAfter: 6, color: [0.15, 0.35, 0.85] });
  for (const project of SITE_CONFIG.projects) {
    lines.push({
      text: `- ${project.title} - ${project.subtitle}`,
      size: 9.8,
      gapAfter: 3.5,
    });
  }
  lines.push({ text: '', size: 4, gapAfter: 14 });

  // Education & Contact Placeholder
  lines.push({ text: 'EDUCATION & CONTACT (PLACEHOLDER)', size: 9.5, bold: true, gapAfter: 5, color: [0.35, 0.42, 0.52] });
  lines.push({
    text: 'Education details, certifications, public email, and profile links will be added in the final PDF.',
    size: 9,
    gapAfter: 6,
    color: [0.35, 0.42, 0.52],
  });
  lines.push({
    text: 'This is a placeholder resume PDF generated from verified portfolio data.',
    size: 8.5,
    gapAfter: 0,
    color: [0.45, 0.5, 0.58],
  });

  // Render content streams across one or more pages (US Letter: 612 x 792 pt)
  const pagesOps: string[][] = [];
  let ops: string[] = [];
  let y = 724;

  const startNewPage = (isFirst: boolean) => {
    ops = [];
    // Top accent rule
    ops.push('0.145 0.388 0.922 rg');
    ops.push(isFirst ? '54 748 504 2 re f' : '54 756 504 1 re f');
    y = isFirst ? 724 : 734;
    pagesOps.push(ops);
  };

  startNewPage(true);

  for (const line of lines) {
    const neededHeight = line.size + line.gapAfter;
    if (line.text && y - line.size < 52) {
      startNewPage(false);
    }
    if (line.text) {
      const [r, g, b] = line.color ?? [0.12, 0.16, 0.24];
      const font = line.bold ? '/F2' : '/F1';
      ops.push('BT');
      ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
      ops.push(`${font} ${line.size} Tf`);
      ops.push(`54 ${y.toFixed(1)} Td`);
      ops.push(`(${escapePdfText(line.text)}) Tj`);
      ops.push('ET');
    }
    y -= neededHeight;
  }

  for (const pageOps of pagesOps) {
    // Divider line near bottom footer
    pageOps.push('0.82 0.85 0.9 rg');
    pageOps.push('54 42 504 0.7 re f');
  }

  // Build PDF object table
  const pageCount = pagesOps.length;
  const fontRegularId = 3;
  const fontBoldId = 4;
  const firstPageId = 5;
  const pageIds: number[] = [];
  const objects: string[] = [];

  for (let i = 0; i < pageCount; i++) {
    const pageId = firstPageId + i * 2;
    const contentId = pageId + 1;
    pageIds.push(pageId);

    const stream = pagesOps[i].join('\n');
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  }

  const allObjects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`,
    `${fontRegularId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
    `${fontBoldId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
    ...objects,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of allObjects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${allObjects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${allObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerPlaceholderResumeDownload(): void {
  if (!SITE_CONFIG.resumeIsPlaceholder && SITE_CONFIG.resumeUrl.endsWith('.pdf')) {
    const link = document.createElement('a');
    link.href = SITE_CONFIG.resumeUrl;
    link.download = 'Yuvraj_Nandkumar_Bhagwat_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = generatePlaceholderResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Yuvraj_Nandkumar_Bhagwat_Resume_Placeholder.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

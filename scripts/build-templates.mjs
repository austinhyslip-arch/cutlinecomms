// Builds the Word versions of the free templates from src/data/templates.js into public/templates/.
// Run with: npm run templates (then commit the .docx files).
import { writeFileSync, mkdirSync } from 'node:fs';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  Footer,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { templates } from '../src/data/templates.js';

const INK = '18191E';
const RED = 'E8492D';
const MUTED = '5D5F68';
const FILL = 'F3F2EE';
const FONT = 'Arial';
const PAGE_WIDTH = 9360; // twips: 6.5 inch text width on a US Letter page with 1 inch margins

const text = (t, opts = {}) => new TextRun({ text: t, font: FONT, color: INK, size: 22, ...opts });

const heading = (t) =>
  new Paragraph({
    spacing: { before: 360, after: 80 },
    keepNext: true,
    children: [text(t, { bold: true, size: 28 })],
  });

const guide = (t) =>
  new Paragraph({
    spacing: { after: 120 },
    keepNext: true,
    children: [text('How to fill it in: ', { bold: true, color: RED, size: 19 }), text(t, { color: MUTED, size: 19 })],
  });

// Fill-in lines sit in a light grey box so it's obvious what to replace.
const fillLine = (t, first, last) =>
  new Paragraph({
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: FILL },
    spacing: { before: first ? 60 : 0, after: last ? 60 : 0, line: 300 },
    keepNext: !last,
    keepLines: true,
    indent: { left: 160, right: 160 },
    border: {
      left: { style: BorderStyle.SINGLE, size: 18, color: RED, space: 8 },
    },
    children: [text(t)],
  });

const cell = (t, { bold = false, shade = false, width } = {}) =>
  new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: shade ? { type: ShadingType.CLEAR, color: 'auto', fill: FILL } : undefined,
    margins: { top: 80, bottom: 80, left: 100, right: 100 },
    children: [new Paragraph({ children: [text(t, { bold, size: 19 })] })],
  });

// shares: how much of the page width each column gets. Defaults to equal columns.
const table = (head, rows, shares = head.map(() => 1)) => {
  const total = shares.reduce((a, b) => a + b, 0);
  const widths = shares.map((n) => Math.floor((PAGE_WIDTH * n) / total));
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true, children: head.map((h, i) => cell(h, { bold: true, shade: true, width: widths[i] })) }),
      ...rows.map(
        (r) =>
          new TableRow({ cantSplit: true, height: { value: 560, rule: 'atLeast' }, children: r.map((c, i) => cell(c, { width: widths[i] })) }),
      ),
    ],
  });
};

for (const t of templates) {
  const body = [
    new Paragraph({
      spacing: { after: 60 },
      children: [text('CUTLINE COMMUNICATIONS', { bold: true, color: RED, size: 17, characterSpacing: 40 })],
    }),
    new Paragraph({ spacing: { after: 160 }, children: [text(t.name, { bold: true, size: 48 })] }),
    new Paragraph({ spacing: { after: 120 }, children: [text(t.lede, { color: MUTED })] }),
    new Paragraph({
      spacing: { after: 200 },
      children: [text('Replace everything in [brackets], then delete the "How to fill it in" notes.', { italics: true, color: MUTED, size: 19 })],
    }),
  ];

  for (const s of t.sections) {
    body.push(heading(s.heading), guide(s.guide));
    if (s.fill) s.fill.forEach((line, i) => body.push(fillLine(line, i === 0, i === s.fill.length - 1)));
    if (s.table) body.push(table(s.table.head, Array.from({ length: s.table.rows }, () => s.table.head.map(() => ''))));
  }

  if (t.example) {
    body.push(heading('Example'), new Paragraph({ spacing: { after: 120 }, children: [text(t.example.intro, { color: MUTED })] }));
    body.push(table(['Part', 'Example'], t.example.rows, [1, 3]));
  }

  body.push(heading('Tips'));
  t.tips.forEach((tip) => body.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 80 }, children: [text(tip)] })));

  body.push(
    new Paragraph({
      spacing: { before: 400 },
      children: [
        text('Want a second set of eyes on it? ', { bold: true }),
        text('Cutline Communications helps healthcare and fintech companies with messaging and the writing built on it. '),
        new ExternalHyperlink({
          link: `https://cutlinecomms.com/templates/${t.slug}/`,
          children: [text('cutlinecomms.com', { color: RED, underline: {} })],
        }),
      ],
    }),
  );

  const doc = new Document({
    creator: 'Cutline Communications',
    title: t.name,
    description: t.description,
    styles: { default: { document: { run: { font: FONT, size: 22 } } } },
    sections: [
      {
        properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [text('A free template from Cutline Communications, cutlinecomms.com', { color: MUTED, size: 16 })],
              }),
            ],
          }),
        },
        children: body,
      },
    ],
  });

  mkdirSync('public/templates', { recursive: true });
  writeFileSync(`public/templates/${t.file}`, await Packer.toBuffer(doc));
  console.log(`Wrote public/templates/${t.file}`);
}

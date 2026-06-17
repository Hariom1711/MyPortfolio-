const fs = require('fs');

const lines = [
  "BT",
  "/F1 20 Tf",
  "50 780 Td",
  "(HARIOM OJHA) Tj",
  "/F1 11 Tf",
  "0 -22 Td",
  "(Full Stack Developer & AI Systems Architect) Tj",
  "0 -18 Td",
  "(Email: om.hariomojha@gmail.com | Mobile: +91 8115620702) Tj",
  "0 -15 Td",
  "(GitHub: github.com/Hariom1711 | LinkedIn: linkedin.com/in/hariom-ojha) Tj",
  "0 -25 Td",
  "/F1 13 Tf",
  "(PROFESSIONAL SUMMARY) Tj",
  "/F1 10 Tf",
  "0 -16 Td",
  "(High-performance Full Stack Developer and AI Systems Architect with 3+ years of experience) Tj",
  "0 -14 Td",
  "(engineering scalable web architectures, WebGL canvas designs, and robust AI systems.) Tj",
  "0 -25 Td",
  "/F1 13 Tf",
  "(TECHNICAL SKILLS) Tj",
  "/F1 10 Tf",
  "0 -16 Td",
  "(* Frontend: React.js, Next.js, TypeScript, Tailwind CSS, Redux, Framer Motion, GSAP, WebGL) Tj",
  "0 -14 Td",
  "(* Backend: Node.js, Express.js, Socket.io, REST APIs) Tj",
  "0 -14 Td",
  "(* Databases: PostgreSQL, MongoDB, Redis) Tj",
  "0 -14 Td",
  "(* Cloud/Dev: Vercel, Git, Twilio API, OpenAI & Grok API, Google Maps API) Tj",
  "0 -25 Td",
  "/F1 13 Tf",
  "(PROFESSIONAL EXPERIENCE) Tj",
  "/F1 11 Tf",
  "0 -18 Td",
  "(FULL STACK ENGINEER | Mindcom Group | 2024 - Present) Tj",
  "/F1 10 Tf",
  "0 -14 Td",
  "(- Collaborated on developing Mindcom HRMS enterprise SaaS and E-Commerce platforms.) Tj",
  "0 -12 Td",
  "(- Designed and optimized PostgreSQL/MongoDB models and state pipelines using Redux.) Tj",
  "0 -12 Td",
  "(- Achieved 30% reduction in dashboard load latencies via Next.js Server Components.) Tj",
  "0 -20 Td",
  "/F1 11 Tf",
  "(AI SOFTWARE ENGINEER & CREATIVE DEVELOPER | Freelance | 2023 - Present) Tj",
  "/F1 10 Tf",
  "0 -14 Td",
  "(- Shipped HealSync AI, AIJobSync, Velorah Salon, and LuxeHaven Estates.) Tj",
  "0 -12 Td",
  "(- Engineered real-time semantic analysis pipelines utilizing OpenAI & Grok APIs.) Tj",
  "0 -12 Td",
  "(- Developed custom WebGL Three.js components for interactive landing pages.) Tj",
  "0 -25 Td",
  "/F1 13 Tf",
  "(EDUCATION) Tj",
  "/F1 10 Tf",
  "0 -16 Td",
  "(B.Tech in Computer Science & Engineering - Specialized in Web Architectures) Tj",
  "ET"
];

const streamContent = lines.join('\n');
const streamLength = streamContent.length;

let pdf = '';
const objects = [];

function addObject(data) {
  const offset = pdf.length;
  const id = objects.length + 1;
  pdf += `${id} 0 obj\n${data}\nendobj\n`;
  objects.push(offset);
}

// 1. Catalog
pdf += "%PDF-1.4\n";
addObject("<< /Type /Catalog /Pages 2 0 R >>");
// 2. Pages
addObject("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
// 3. Page
addObject("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.275 841.889] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>");
// 4. Contents Stream
addObject(`<< /Length ${streamLength} >>\nstream\n${streamContent}\nendstream`);

const xrefOffset = pdf.length;
let xref = "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
for (let i = 0; i < objects.length; i++) {
  const offsetStr = String(objects[i]).padStart(10, '0');
  xref += `${offsetStr} 00000 n \n`;
}

pdf += xref;
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
pdf += `startxref\n${xrefOffset}\n%%EOF\n`;

fs.writeFileSync('public/Resume_Hariom_Ojha.pdf', pdf, 'binary');
console.log('PDF generated successfully!');

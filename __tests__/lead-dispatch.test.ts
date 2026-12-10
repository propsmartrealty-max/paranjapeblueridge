import fs from 'fs';
import path from 'path';

describe('Enquiry Form & Lead Dispatch Pipeline', () => {
  const rootDir = path.resolve(__dirname, '..');

  it('verifies src/pages/api/lead.ts routes leads to propsmartrealty@gmail.com', () => {
    const filePath = path.join(rootDir, 'src/pages/api/lead.ts');
    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toContain("const NOTIFICATION_EMAIL = 'propsmartrealty@gmail.com'");
    expect(content).toContain('formsubmit.co/ajax');
    expect(content).toContain('propsmartrealty@gmail.com');
  });

  it('verifies src/pages/api/enquiry.ts exists and delegates to lead handler', () => {
    const filePath = path.join(rootDir, 'src/pages/api/enquiry.ts');
    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toContain("import { POST as leadPost } from './lead'");
    expect(content).toContain('propsmartrealty@gmail.com');
  });

  it('verifies functions/api/lead.js routes to propsmartrealty@gmail.com across redundant channels', () => {
    const filePath = path.join(rootDir, 'functions/api/lead.js');
    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toContain('const NOTIFICATION_EMAIL = "propsmartrealty@gmail.com"');
    expect(content).toContain('formsubmit.co/ajax');
    expect(content).toContain('propsmartrealty@gmail.com');
  });

  it('verifies functions/api/enquiry.ts routes to propsmartrealty@gmail.com', () => {
    const filePath = path.join(rootDir, 'functions/api/enquiry.ts');
    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toContain('propsmartrealty@gmail.com');
    expect(content).toContain('formsubmit.co/ajax');
  });

  it('verifies EnquiryModal.tsx and SiteVisitBooking.tsx do not expose propsmartrealty@gmail.com in client code', () => {
    for (const rel of ['src/components/EnquiryModal.tsx', 'src/components/SiteVisitBooking.tsx', 'src/components/FooterSEO.tsx']) {
      const filePath = path.join(rootDir, rel);
      expect(fs.existsSync(filePath)).toBe(true);
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content.toLowerCase()).not.toContain('propsmart');
    }
  });
});

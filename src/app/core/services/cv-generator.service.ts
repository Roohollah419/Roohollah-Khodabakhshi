import { Injectable, inject } from '@angular/core';
import { jsPDF } from 'jspdf';
import { AboutMeService } from './about-me.service';
import { EducationService } from './education.service';
import { WorksService } from './works.service';
import { SkillsService } from './skills.service';
import { LanguageService } from './language.service';

type RgbColor = [number, number, number];

// Theme colors (purple accent matching website)
const ACCENT_COLOR: RgbColor = [167, 139, 250]; // #a78bfa
const DARK_TEXT: RgbColor = [30, 30, 30];
const GRAY_TEXT: RgbColor = [100, 100, 100];
const LIGHT_GRAY: RgbColor = [200, 200, 200];

// Page layout (jsPDF default unit: mm)
const MARGIN = 20;
const PAGE_TOP = 25;
const PAGE_BOTTOM_MARGIN = 20;

// Header content
const FULL_NAME = 'Roohollah Khodabakhshi';
const JOB_TITLE = 'Senior Software Engineer';
const CONTACT_LINE = 'Iran  |  Remote (CET)  |  linkedin.com/in/roohollah-khodabakhshi  |  github.com/roohollah419';

@Injectable({
  providedIn: 'root'
})
export class CvGeneratorService {
  private readonly aboutMeService = inject(AboutMeService);
  private readonly educationService = inject(EducationService);
  private readonly worksService = inject(WorksService);
  private readonly skillsService = inject(SkillsService);
  private readonly languageService = inject(LanguageService);

  /**
   * Generates and downloads a PDF CV with all data from services
   */
  generateAndDownloadCV(): void {
    this.buildCv().save(this.buildFilename(new Date()));
  }

  /**
   * Builds the CV document from the portfolio data without saving it
   */
  buildCv(): jsPDF {
    const doc = new jsPDF();

    let y = this.drawHeader(doc, PAGE_TOP);
    y = this.drawProfile(doc, y);
    y = this.drawWorkExperience(doc, y);
    y = this.drawEducation(doc, y);
    y = this.drawSkills(doc, y);
    this.drawLanguages(doc, y);
    this.addFooter(doc);

    return doc;
  }

  private buildFilename(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `Roohollah-Khodabakhshi.${date.getFullYear()}-${month}-${day}.pdf`;
  }

  // ========== SECTIONS ==========
  // Each section draws at the given Y position and returns the Y position for the next one.

  private drawHeader(doc: jsPDF, y: number): number {
    const pageWidth = this.pageWidth(doc);

    // Name with accent color
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...ACCENT_COLOR);
    doc.text(FULL_NAME, pageWidth / 2, y, { align: 'center' });
    y += 10;

    // Title
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...DARK_TEXT);
    doc.text(JOB_TITLE, pageWidth / 2, y, { align: 'center' });
    y += 8;

    // Contact line
    doc.setFontSize(9);
    doc.setTextColor(...GRAY_TEXT);
    doc.text(CONTACT_LINE, pageWidth / 2, y, { align: 'center' });
    y += 12;

    // Header divider
    this.drawDivider(doc, MARGIN, y, this.contentWidth(doc), 'thick');
    return y + 12;
  }

  private drawProfile(doc: jsPDF, y: number): number {
    const aboutMe = this.aboutMeService.fetchAboutMeContent();

    y = this.drawSectionTitle(doc, 'PROFILE', y);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...DARK_TEXT);
    const introLines = doc.splitTextToSize(aboutMe.introduction, this.contentWidth(doc));
    doc.text(introLines, MARGIN, y);
    return y + introLines.length * 5 + 8;
  }

  private drawWorkExperience(doc: jsPDF, y: number): number {
    const works = this.worksService.fetchWorkExperiences();
    const pageWidth = this.pageWidth(doc);
    const contentWidth = this.contentWidth(doc);

    y = this.ensureSpace(doc, y, 40);
    y = this.drawSectionTitle(doc, 'WORK EXPERIENCE', y);

    works.forEach((work, index) => {
      y = this.ensureSpace(doc, y, 35);

      // Role and dates on same line
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...DARK_TEXT);
      doc.text(work.role, MARGIN, y);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...GRAY_TEXT);
      doc.text(`${work.startDate} - ${work.endDate}`, pageWidth - MARGIN, y, { align: 'right' });
      y += 5;

      // Company and location
      doc.setFontSize(10);
      doc.setTextColor(...ACCENT_COLOR);
      doc.text(work.company, MARGIN, y);
      doc.setTextColor(...GRAY_TEXT);
      doc.text(` | ${work.location}`, MARGIN + doc.getTextWidth(work.company), y);
      y += 6;

      // Achievements
      doc.setFontSize(9);
      doc.setTextColor(...DARK_TEXT);
      work.achievements.forEach(achievement => {
        y = this.ensureSpace(doc, y, 8);

        const achievementLines = doc.splitTextToSize(`•  ${achievement}`, contentWidth - 5);
        doc.text(achievementLines, MARGIN + 3, y);
        y += achievementLines.length * 4.5;
      });

      // Add small spacing between jobs
      if (index < works.length - 1) {
        y += 4;
        this.drawDivider(doc, MARGIN + 20, y, contentWidth - 40, 'light');
        y += 6;
      }
    });

    return y + 6;
  }

  private drawEducation(doc: jsPDF, y: number): number {
    const education = this.educationService.fetchEducation();
    const pageWidth = this.pageWidth(doc);

    y = this.ensureSpace(doc, y, 35);
    y = this.drawSectionTitle(doc, 'EDUCATION', y);

    education.forEach(edu => {
      y = this.ensureSpace(doc, y, 20);

      // Degree and dates
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...DARK_TEXT);
      doc.text(edu.degree, MARGIN, y);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...GRAY_TEXT);
      doc.text(`${edu.startDate} - ${edu.endDate}`, pageWidth - MARGIN, y, { align: 'right' });
      y += 5;

      // Field
      doc.setFontSize(10);
      doc.setTextColor(...DARK_TEXT);
      doc.text(edu.field, MARGIN, y);
      y += 5;

      // Institution
      doc.setFontSize(9);
      doc.setTextColor(...ACCENT_COLOR);
      doc.text(edu.institution, MARGIN, y);
      doc.setTextColor(...GRAY_TEXT);
      doc.text(` | ${edu.location}`, MARGIN + doc.getTextWidth(edu.institution), y);
      y += 8;
    });

    return y + 4;
  }

  private drawSkills(doc: jsPDF, y: number): number {
    const skillGroups = this.skillsService.fetchSkillGroups();
    const contentWidth = this.contentWidth(doc);

    y = this.ensureSpace(doc, y, 40);
    y = this.drawSectionTitle(doc, 'SKILLS', y);

    skillGroups.forEach(group => {
      y = this.ensureSpace(doc, y, 12);

      // Category name with accent
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...ACCENT_COLOR);
      doc.text(`${group.category}:`, MARGIN, y);

      // Skills list
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...DARK_TEXT);
      const skillNames = group.skills.map(s => s.name).join('  •  ');
      const categoryWidth = doc.getTextWidth(`${group.category}: `);
      const skillLines = doc.splitTextToSize(skillNames, contentWidth - categoryWidth - 5);
      doc.text(skillLines, MARGIN + categoryWidth + 2, y);
      y += skillLines.length * 5 + 3;
    });

    return y + 4;
  }

  private drawLanguages(doc: jsPDF, y: number): number {
    const languages = this.languageService.fetchLanguages();

    y = this.ensureSpace(doc, y, 30);
    y = this.drawSectionTitle(doc, 'LANGUAGES', y);

    // Languages in a more compact format
    const langStrings = languages.map(lang => `${lang.name} (${lang.level})`);
    doc.setFontSize(10);
    doc.setTextColor(...DARK_TEXT);
    doc.text(langStrings.join('  •  '), MARGIN, y);
    y += 10;

    // Language details
    doc.setFontSize(9);
    languages.forEach(lang => {
      y = this.ensureSpace(doc, y, 8);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...ACCENT_COLOR);
      doc.text(`${lang.name}:`, MARGIN, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...GRAY_TEXT);
      const skills = `Reading ${lang.skills.reading}/5  •  Writing ${lang.skills.writing}/5  •  Speaking ${lang.skills.speaking}/5  •  Listening ${lang.skills.listening}/5`;
      doc.text(skills, MARGIN + doc.getTextWidth(`${lang.name}: `), y);
      y += 6;
    });

    return y;
  }

  // ========== DRAWING HELPERS ==========

  private pageWidth(doc: jsPDF): number {
    return doc.internal.pageSize.getWidth();
  }

  private contentWidth(doc: jsPDF): number {
    return this.pageWidth(doc) - MARGIN * 2;
  }

  /**
   * Draw a centered section title with decorative lines
   * @returns Y position below the title
   */
  private drawSectionTitle(doc: jsPDF, title: string, y: number): number {
    // Measured with the font that is active on entry, as the lines were always laid out
    const titleWidth = doc.getTextWidth(title);
    const lineLength = 25;
    const centerX = this.pageWidth(doc) / 2;

    // Draw left line
    doc.setDrawColor(...LIGHT_GRAY);
    doc.setLineWidth(0.5);
    doc.line(centerX - titleWidth / 2 - lineLength - 8, y - 3, centerX - titleWidth / 2 - 8, y - 3);

    // Draw title
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...ACCENT_COLOR);
    doc.text(title, centerX, y, { align: 'center' });

    // Draw right line
    doc.line(centerX + titleWidth / 2 + 8, y - 3, centerX + titleWidth / 2 + lineLength + 8, y - 3);

    return y + 8;
  }

  /**
   * Draw a horizontal divider line
   */
  private drawDivider(doc: jsPDF, x: number, y: number, width: number, style: 'thick' | 'light' = 'light'): void {
    if (style === 'thick') {
      doc.setDrawColor(...ACCENT_COLOR);
      doc.setLineWidth(1);
    } else {
      doc.setDrawColor(...LIGHT_GRAY);
      doc.setLineWidth(0.3);
    }
    doc.line(x, y, x + width, y);
  }

  /**
   * Add footer to all pages
   */
  private addFooter(doc: jsPDF): void {
    const pageCount = doc.getNumberOfPages();
    const pageHeight = doc.internal.pageSize.getHeight();
    const pageWidth = this.pageWidth(doc);

    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(...GRAY_TEXT);
      doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
    }
  }

  /**
   * Starts a new page when fewer than `spaceNeeded` units remain on the current one
   * @returns Y position to continue drawing at
   */
  private ensureSpace(doc: jsPDF, y: number, spaceNeeded: number): number {
    const pageHeight = doc.internal.pageSize.getHeight();
    if (y + spaceNeeded > pageHeight - PAGE_BOTTOM_MARGIN) {
      doc.addPage();
      return PAGE_TOP;
    }
    return y;
  }
}

import { Injectable } from '@angular/core';
import { AboutMeContent, StatisticSlide } from '../models/about-me.models';

@Injectable({
  providedIn: 'root'
})
export class AboutMeService {

  constructor() { }

  /**
   * Fetches About Me content data
   * @returns AboutMeContent object with heading, introduction, image details
   */
  fetchAboutMeContent(): AboutMeContent {
    return {
      heading: 'SENIOR SOFTWARE ENGINEER',
      introduction: `I'm Roohollah Khodabakhshi, a software engineer with 12 years of experience, the last 5+ on Dormy, a student-housing management platform used by housing operators in Germany and Austria. I take features from a customer request to production: requirements analysis, design, implementation, tests, code review, database deployment and customer documentation. There I have designed and delivered online payment processing with SEPA and DTAZV exports, GDPR data archiving and retention, appointment scheduling with calendar invites, data migrations across many client databases, and the move of legacy WebForms pages to Angular. Earlier I led a back-end team (NestJS, PostgreSQL, RabbitMQ, microservices), mentored junior engineers and built .NET Core APIs for mobile apps, and before that worked on healthcare software (HIS, DICOM). I work remotely in CET hours with German and Austrian teams in English, and use AI coding tools daily. Stack: C#, .NET Framework 4.8 / .NET Core, ASP.NET MVC & Web API, NHibernate, EF Core, SQL Server, Angular, TypeScript, NestJS, Azure DevOps, Git.`,
      imageUrl: 'assets/image/myImage.jpg',
      imageAlt: 'Roohollah Khodabakhshi - Senior Software Engineer (C#/.NET, Angular, SQL Server) from Iran with 12 years of experience'
    };
  }

  /**
   * Fetches statistics slides data for carousel
   * @returns Array of StatisticSlide objects
   */
  fetchStatisticsData(): StatisticSlide[] {
    return [
      {
        id: 0,
        items: [
          {
            icon: 'bi-laptop-fill',
            value: 12,
            label: 'Years Experience',
            ariaLabel: 'Senior Software Engineer with 12 years of professional experience in .NET and Full Stack development'
          },
          {
            icon: 'bi-trophy-fill',
            value: 22,
            label: 'Projects Delivered',
            ariaLabel: 'Successfully completed 22 software development projects'
          }
        ]
      },
      {
        id: 1,
        items: [
          {
            icon: 'bi-award-fill',
            value: 4,
            label: 'Certifications',
            ariaLabel: 'Earned 4 professional developer certifications'
          },
          {
            icon: 'bi-microsoft-teams',
            value: 6,
            label: 'Team Collaborations',
            ariaLabel: 'Collaborated with 6 development teams'
          }
        ]
      }
    ];
  }

  /**
   * Fetches carousel configuration ID
   * @returns Unique carousel ID string
   */
  getCarouselId(): string {
    return 'aboutMeCarousel';
  }
}

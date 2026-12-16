import { Injectable } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Technology, TechnologyCategory, WorkExperience, WorksContent } from '../models/works.models';

@Injectable({
  providedIn: 'root'
})
export class WorksService {

  constructor() { }

  /**
   * Fetches Works content data (heading and subheading)
   * @returns WorksContent object
   */
  fetchWorksContent(): WorksContent {
    return {
      heading: 'WORK EXPERIENCE',
      subheading: 'Professional journey across enterprise software development'
    };
  }

  /**
   * Fetches all work experience data
   * @returns Array of WorkExperience objects sorted by order
   */
  fetchWorkExperiences(): WorkExperience[] {
    return [
      {
        id: 'work-parseit-group',
        company: 'ParseIT-Group (part of Specific-Group)',
        location: 'Remote',
        role: 'Senior Software Engineer',
        startDate: 'April 2021',
        endDate: 'Present',
        duration: '5+ years',
        achievements: [
          'Work on Dormy, a student-housing management platform (admin back office and resident portal) for operators in Germany and Austria',
          'Analyse requirements with product owners and support, then design and deliver features end to end: C# services, NHibernate / SQL Server, Web API, Angular',
          'Payments and banking: online payments, SEPA and DTAZV export generation, accounting exports',
          'GDPR data archiving and retention on a multi-tenant data model',
          'Appointment booking with multiple calendars, substitution and e-mail / calendar invites',
          'Migration of legacy WebForms pages to Angular',
          'Schema changes and data migrations across client databases; scheduled jobs with Quartz.NET',
          'Code review, unit tests and pull requests in Azure DevOps',
          'Root-cause analysis of production incidents and how-to documentation for customers'
        ],
        technologies: this.extractTechnologies([
          'C#', '.NET Framework', 'ASP.NET MVC', 'ASP.NET Web API', 'NHibernate', 'SQL Server',
          'Angular', 'TypeScript', 'Quartz.NET', 'Azure DevOps'
        ]),
        featured: true,
        ariaLabel: 'Senior Software Engineer at ParseIT-Group, part of Specific-Group, remote, from April 2021 to Present',
        order: 1
      },
      {
        id: 'work-raimun-lead',
        company: 'Raimun',
        location: 'Remote',
        role: 'Lead Back-end Developer',
        startDate: 'February 2020',
        endDate: 'May 2021',
        duration: '1 year 4 months',
        achievements: [
          'Led the back-end team of an e-learning platform built with NestJS on a microservice architecture',
          'Trained 5+ junior developers on a microservice-based WebRTC project (NestJS, RabbitMQ, PostgreSQL)',
          'Interviewed and evaluated 20+ developers in the recruiting process',
          'Coordinated and maintained several .NET and NestJS projects with teams of 9+ people',
          'Kept unit test coverage above 80% with Jest',
          'Continued part-time as Lead Software Engineer on the WebRTC project in April and May 2021'
        ],
        technologies: this.extractTechnologies([
          'NestJS', 'PostgreSQL', 'TypeORM', 'MongoDB', 'Jest', 'RabbitMQ', 'Microservices', '.NET'
        ]),
        featured: true,
        ariaLabel: 'Lead Back-end Developer at Raimun, remote, from February 2020 to May 2021',
        order: 2
      },
      {
        id: 'work-raimun-fullstack',
        company: 'Raimun (formerly Saynaafzar)',
        location: 'Remote',
        role: 'Senior Full Stack Developer',
        startDate: 'January 2019',
        endDate: 'February 2020',
        duration: '1 year 2 months',
        achievements: [
          'Developed the server-side code and APIs in .NET Core for Android and iOS apps (gaming, content production, restaurants and catering, remote learning)',
          'Built and maintained 2 .NET websites with ASP.NET Core, Entity Framework Core and SQL Server, delivered on time',
          'Built an API that connects a .NET application to a hospital information system (HIS) as a third-party integration',
          'Built Windows and WCF applications for hospitals and medical centers',
          'Analysed and built a ticketing system with .NET and AngularJS'
        ],
        technologies: this.extractTechnologies([
          '.NET Core', 'C#', 'ASP.NET Core', 'EF Core', 'Dapper', 'SQL Server', 'MongoDB', 'Redis',
          'xUnit', 'WCF', 'Angularjs', 'CI/CD', 'Scrum'
        ]),
        ariaLabel: 'Senior Full Stack Developer at Raimun, formerly Saynaafzar, remote, from January 2019 to February 2020',
        order: 3
      },
      {
        id: 'work-rayanteb',
        company: 'RayanTeb',
        location: 'Isfahan, Iran',
        role: 'Web and Software Developer',
        startDate: 'October 2016',
        endDate: 'August 2019',
        duration: '2 years 11 months',
        achievements: [
          'Worked on a mini hospital information system (HIS) whose original code base was written in Delphi',
          'Developed the customer panel in ASP.NET MVC as the main responsibility',
          'Started a small field builder with AngularJS',
          'Created Windows services and WinForms applications to control the hardware and software lock of the standalone application',
          'Worked with the DICOM and TWAIN standards for medical imaging and scanning'
        ],
        technologies: this.extractTechnologies([
          'C#', 'ASP.NET MVC', 'WCF', 'WPF', 'WinForms', 'Windows Services', 'SQL Server', 'T-SQL',
          'HTML', 'CSS', 'jQuery', 'Bootstrap', 'Angularjs', 'DICOM'
        ]),
        ariaLabel: 'Web and Software Developer at RayanTeb, Isfahan, Iran from October 2016 to August 2019',
        order: 4
      },
      {
        id: 'work-tem',
        company: 'TEM',
        location: 'Isfahan, Iran',
        role: 'Software Engineer',
        startDate: 'February 2014',
        endDate: 'January 2018',
        duration: '4 years',
        achievements: [
          'Developed an e-commerce CMS based on PrestaShop for Persian-speaking customers',
          'Supervised the front-end developers and their tasks',
          'Implemented front-end tasks with HTML, CSS, Bootstrap, jQuery and AngularJS'
        ],
        technologies: this.extractTechnologies([
          'PrestaShop', 'HTML', 'CSS', 'Bootstrap', 'jQuery', 'Angularjs', 'C#'
        ]),
        ariaLabel: 'Software Engineer at TEM, Isfahan, Iran from February 2014 to January 2018',
        order: 5
      },
      {
        id: 'work-taral',
        company: 'Taral',
        location: 'Isfahan, Iran',
        role: 'Frontend Developer',
        startDate: 'January 2017',
        endDate: 'May 2017',
        duration: '5 months',
        achievements: [
          'Designed and developed web applications using HTML5, CSS3, Bootstrap and AngularJS'
        ],
        technologies: this.extractTechnologies([
          'HTML5', 'CSS3', 'Bootstrap', 'Angularjs'
        ]),
        ariaLabel: 'Frontend Developer at Taral, Isfahan, Iran from January 2017 to May 2017',
        order: 6
      },
      {
        id: 'work-rasen-novin',
        company: 'Rasen Novin',
        location: 'Isfahan, Iran',
        role: 'Frontend Developer',
        startDate: 'January 2016',
        endDate: 'October 2016',
        duration: '10 months',
        achievements: [
          'Designed and developed applications with Agile Scrum, breaking the project down into sprints',
          'Built responsive web designs using media queries and Twitter Bootstrap',
          'Developed the user interface of a GPS tracking application',
          'Worked collaboratively in an Agile Scrum team on application design and development'
        ],
        technologies: this.extractTechnologies([
          'Agile', 'Scrum', 'Bootstrap', 'HTML5', 'CSS3'
        ]),
        ariaLabel: 'Frontend Developer at Rasen Novin, Isfahan, Iran from January 2016 to October 2016',
        order: 7
      }
    ];
  }

  /**
   * Fetches carousel configuration options for work experience display
   * @returns OwlOptions configuration object
   */
  fetchCarouselOptions(): OwlOptions {
    return {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: true,
      navSpeed: 700,
      navText: ['<i class="bi bi-chevron-left"></i>', '<i class="bi bi-chevron-right"></i>'],
      autoplay: true,
      autoplayTimeout: 8000,  // Longer timeout for reading achievements
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
          margin: 0
        }
      },
      nav: true
    };
  }

  /**
   * Helper method to extract and map technology names to Technology objects
   * @param techNames Array of technology name strings
   * @returns Array of Technology objects with category, color, and icon
   */
  private extractTechnologies(techNames: string[]): Technology[] {
    const TECHNOLOGY_MAP = new Map<string, Technology>([
      // Backend Technologies
      ['C#', { name: 'C#', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-code-slash' }],
      ['ASP.NET', { name: 'ASP.NET', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-server' }],
      ['ASP.NET Core', { name: 'ASP.NET Core', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-server' }],
      ['ASP.NET MVC', { name: 'ASP.NET MVC', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-server' }],
      ['ASP.NET Web API', { name: 'ASP.NET Web API', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-cloud' }],
      ['Node.js', { name: 'Node.js', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-terminal' }],
      ['NestJS', { name: 'NestJS', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-hexagon' }],
      ['RESTful API', { name: 'RESTful API', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-arrows-angle-expand' }],
      ['.NET', { name: '.NET', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-code-slash' }],
      ['.NET Core', { name: '.NET Core', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-code-slash' }],
      ['.NET Framework', { name: '.NET Framework', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-code-slash' }],
      ['WCF', { name: 'WCF', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-diagram-3' }],
      ['WPF', { name: 'WPF', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-window' }],
      ['WinForms', { name: 'WinForms', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-window' }],
      ['Windows Services', { name: 'Windows Services', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-gear' }],
      ['Quartz.NET', { name: 'Quartz.NET', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-clock-history' }],
      ['Microservices', { name: 'Microservices', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-grid-3x3-gap' }],
      ['DICOM', { name: 'DICOM', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-heart-pulse' }],
      ['PrestaShop', { name: 'PrestaShop', category: TechnologyCategory.BACKEND, color: '#ff6b6b', icon: 'bi-cart' }],

      // Frontend Technologies
      ['Angular', { name: 'Angular', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-triangle-fill' }],
      ['Angularjs', { name: 'AngularJS', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-triangle' }],
      ['TypeScript', { name: 'TypeScript', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-code-square' }],
      ['jQuery', { name: 'jQuery', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-code' }],
      ['Ajax', { name: 'Ajax', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-arrow-repeat' }],
      ['HTML', { name: 'HTML', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-file-code' }],
      ['CSS', { name: 'CSS', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-file-code-fill' }],
      ['HTML5', { name: 'HTML5', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-file-code' }],
      ['CSS3', { name: 'CSS3', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-file-code-fill' }],
      ['Bootstrap', { name: 'Bootstrap', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-bootstrap' }],
      ['JSON', { name: 'JSON', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-braces' }],
      ['XML', { name: 'XML', category: TechnologyCategory.FRONTEND, color: '#4dabf7', icon: 'bi-filetype-xml' }],

      // Database & Framework Technologies
      ['SQL Server', { name: 'SQL Server', category: TechnologyCategory.DATABASE, color: '#51cf66', icon: 'bi-database-fill' }],
      ['T-SQL', { name: 'T-SQL', category: TechnologyCategory.DATABASE, color: '#51cf66', icon: 'bi-filetype-sql' }],
      ['PostgreSQL', { name: 'PostgreSQL', category: TechnologyCategory.DATABASE, color: '#51cf66', icon: 'bi-database' }],
      ['MongoDB', { name: 'MongoDB', category: TechnologyCategory.DATABASE, color: '#51cf66', icon: 'bi-database' }],
      ['Redis', { name: 'Redis', category: TechnologyCategory.DATABASE, color: '#51cf66', icon: 'bi-lightning-charge' }],
      ['Entity Framework', { name: 'Entity Framework', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-diagram-2' }],
      ['EF Core', { name: 'EF Core', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-diagram-2-fill' }],
      ['NHibernate', { name: 'NHibernate', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-diagram-2' }],
      ['Dapper', { name: 'Dapper', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-diagram-2' }],
      ['TypeORM', { name: 'TypeORM', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-diagram-2' }],
      ['Jest', { name: 'Jest', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-check2-square' }],
      ['xUnit', { name: 'xUnit', category: TechnologyCategory.FRAMEWORK, color: '#51cf66', icon: 'bi-check2-square' }],

      // DevOps & Tools
      ['RabbitMQ', { name: 'RabbitMQ', category: TechnologyCategory.DEVOPS, color: '#a78bfa', icon: 'bi-box' }],
      ['Azure DevOps', { name: 'Azure DevOps', category: TechnologyCategory.DEVOPS, color: '#a78bfa', icon: 'bi-infinity' }],
      ['CI/CD', { name: 'CI/CD', category: TechnologyCategory.DEVOPS, color: '#a78bfa', icon: 'bi-arrow-repeat' }],

      // Methodologies
      ['Agile', { name: 'Agile', category: TechnologyCategory.METHODOLOGY, color: '#ffd43b', icon: 'bi-arrow-repeat' }],
      ['Scrum', { name: 'Scrum', category: TechnologyCategory.METHODOLOGY, color: '#ffd43b', icon: 'bi-people' }]
    ]);

    return techNames
      .map(name => TECHNOLOGY_MAP.get(name))
      .filter((tech): tech is Technology => tech !== undefined)
      .sort((a, b) => {
        if (a.category !== b.category) {
          return a.category.localeCompare(b.category);
        }
        return a.name.localeCompare(b.name);
      });
  }
}

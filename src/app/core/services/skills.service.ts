import { Injectable } from '@angular/core';
import { Skill, SkillCategory, SkillGroup, SkillsContent } from '../models/skills.models';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {

  constructor() { }

  /**
   * Fetches Skills content data (heading and subheading)
   * @returns SkillsContent object
   */
  fetchSkillsContent(): SkillsContent {
    return {
      heading: 'TECHNICAL EXPERTISE',
      subheading: 'Senior Software Engineer skills: 12 years with C#, .NET, ASP.NET MVC & Web API, NHibernate, EF Core, SQL Server, Angular and TypeScript'
    };
  }

  /**
   * Fetches all skills data
   * @returns Array of Skill objects
   */
  fetchSkills(): Skill[] {
    return [
      // Backend
      {
        id: 'dotnet-core',
        name: '.NET Core',
        proficiency: 95,
        icon: 'bi-code-slash',
        category: SkillCategory.BACKEND,
        ariaLabel: '.NET Core - Expert level with 95% proficiency'
      },
      {
        id: 'dotnet-framework',
        name: '.NET Framework',
        proficiency: 95,
        icon: 'bi-code-slash',
        category: SkillCategory.BACKEND,
        ariaLabel: '.NET Framework - Expert level with 95% proficiency'
      },
      {
        id: 'aspnet-core',
        name: 'ASP.NET Core',
        proficiency: 100,
        icon: 'bi-server',
        category: SkillCategory.BACKEND,
        ariaLabel: 'ASP.NET Core - Expert level with 100% proficiency'
      },
      {
        id: 'aspnet-mvc',
        name: 'ASP.NET MVC',
        proficiency: 95,
        icon: 'bi-server',
        category: SkillCategory.BACKEND,
        ariaLabel: 'ASP.NET MVC - Expert level with 95% proficiency'
      },
      {
        id: 'aspnet-web-api',
        name: 'ASP.NET Web API',
        proficiency: 95,
        icon: 'bi-cloud',
        category: SkillCategory.BACKEND,
        ariaLabel: 'ASP.NET Web API - Expert level with 95% proficiency'
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        proficiency: 95,
        icon: 'bi-arrows-angle-expand',
        category: SkillCategory.BACKEND,
        ariaLabel: 'REST APIs - Expert level with 95% proficiency'
      },
      {
        id: 'microservices',
        name: 'Microservices',
        proficiency: 80,
        icon: 'bi-grid-3x3-gap',
        category: SkillCategory.BACKEND,
        ariaLabel: 'Microservices - Advanced level with 80% proficiency'
      },
      {
        id: 'nestjs',
        name: 'NestJS',
        proficiency: 85,
        icon: 'bi-hexagon',
        category: SkillCategory.BACKEND,
        ariaLabel: 'NestJS - Advanced level with 85% proficiency'
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        proficiency: 85,
        icon: 'bi-terminal',
        category: SkillCategory.BACKEND,
        ariaLabel: 'Node.js - Advanced level with 85% proficiency'
      },
      {
        id: 'graphql',
        name: 'GraphQL',
        proficiency: 60,
        icon: 'bi-share',
        category: SkillCategory.BACKEND,
        ariaLabel: 'GraphQL - Intermediate level with 60% proficiency'
      },
      // Frontend
      {
        id: 'angular',
        name: 'Angular',
        proficiency: 80,
        icon: 'bi-triangle-fill',
        category: SkillCategory.FRONTEND,
        ariaLabel: 'Angular - Advanced level with 80% proficiency'
      },
      {
        id: 'html-css',
        name: 'HTML, CSS',
        proficiency: 100,
        icon: 'bi-file-code-fill',
        category: SkillCategory.FRONTEND,
        ariaLabel: 'HTML, CSS - Expert level with 100% proficiency'
      },
      {
        id: 'responsive-web-design',
        name: 'Responsive Web Design',
        proficiency: 90,
        icon: 'bi-phone',
        category: SkillCategory.FRONTEND,
        ariaLabel: 'Responsive Web Design - Expert level with 90% proficiency'
      },
      // Database
      {
        id: 'sql-server',
        name: 'Microsoft SQL Server',
        proficiency: 100,
        icon: 'bi-database-fill',
        category: SkillCategory.DATABASE,
        ariaLabel: 'Microsoft SQL Server - Expert level with 100% proficiency'
      },
      {
        id: 'nhibernate',
        name: 'NHibernate',
        proficiency: 90,
        icon: 'bi-diagram-2',
        category: SkillCategory.DATABASE,
        ariaLabel: 'NHibernate - Expert level with 90% proficiency'
      },
      {
        id: 'ef-core',
        name: 'Entity Framework Core',
        proficiency: 90,
        icon: 'bi-diagram-2-fill',
        category: SkillCategory.DATABASE,
        ariaLabel: 'Entity Framework Core - Expert level with 90% proficiency'
      },
      // Languages
      {
        id: 'csharp',
        name: 'C#',
        proficiency: 100,
        icon: 'bi-code-slash',
        category: SkillCategory.LANGUAGES,
        ariaLabel: 'C# - Expert level with 100% proficiency'
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        proficiency: 85,
        icon: 'bi-code-square',
        category: SkillCategory.LANGUAGES,
        ariaLabel: 'TypeScript - Advanced level with 85% proficiency'
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        proficiency: 95,
        icon: 'bi-filetype-js',
        category: SkillCategory.LANGUAGES,
        ariaLabel: 'JavaScript - Expert level with 95% proficiency'
      },
      // DevOps
      {
        id: 'azure-devops',
        name: 'Azure DevOps',
        proficiency: 85,
        icon: 'bi-infinity',
        category: SkillCategory.DEVOPS,
        ariaLabel: 'Azure DevOps - Advanced level with 85% proficiency'
      },
      {
        id: 'git',
        name: 'Git',
        proficiency: 90,
        icon: 'bi-git',
        category: SkillCategory.DEVOPS,
        ariaLabel: 'Git - Expert level with 90% proficiency'
      },
      {
        id: 'docker',
        name: 'Docker',
        proficiency: 60,
        icon: 'bi-box-seam',
        category: SkillCategory.DEVOPS,
        ariaLabel: 'Docker - Intermediate level with 60% proficiency'
      }
    ];
  }

  /**
   * Fetches skills grouped by category
   * @returns Array of SkillGroup objects with categorized skills
   */
  fetchSkillGroups(): SkillGroup[] {
    const skills = this.fetchSkills();

    return [
      {
        category: SkillCategory.BACKEND,
        categoryIcon: 'bi-server',
        categoryColor: 'color-backend',
        skills: skills.filter(s => s.category === SkillCategory.BACKEND)
      },
      {
        category: SkillCategory.FRONTEND,
        categoryIcon: 'bi-window-desktop',
        categoryColor: 'color-frontend',
        skills: skills.filter(s => s.category === SkillCategory.FRONTEND)
      },
      {
        category: SkillCategory.DATABASE,
        categoryIcon: 'bi-database',
        categoryColor: 'color-database',
        skills: skills.filter(s => s.category === SkillCategory.DATABASE)
      },
      {
        category: SkillCategory.LANGUAGES,
        categoryIcon: 'bi-code-slash',
        categoryColor: 'color-languages',
        skills: skills.filter(s => s.category === SkillCategory.LANGUAGES)
      },
      {
        category: SkillCategory.DEVOPS,
        categoryIcon: 'bi-infinity',
        categoryColor: 'color-devops',
        skills: skills.filter(s => s.category === SkillCategory.DEVOPS)
      }
    ];
  }
}

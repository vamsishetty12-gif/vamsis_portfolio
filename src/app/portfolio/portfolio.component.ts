import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Chart, registerables } from 'chart.js';
import { ProjectModalComponent } from '../project-modal/project-modal.component';
import { ExperienceModalComponent } from '../experience-modal/experience-modal.component';

Chart.register(...registerables);

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressBarModule
  ],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  
  profileData = {
    name: 'RENIKUNTA DURGA VAMSI',
    title: 'Full Stack Developer',
    phone: '+91 7337071050',
    email: 'durgavamshi@gmail.com',
    summary: 'Software Engineer with 3 years of experience specializing in full-stack development. Proficient in Angular, Java, Spring Boot, Spring MVC with a proven track record in designing and implementing RESTful services. Strong analytical skills with experience in developing secure, scalable web applications. Excellent problem-solving abilities with a systematic approach to debugging and troubleshooting.',
    profileImage: 'assets/images/placeholder-profile.svg'
  };

  technicalSkills = {
    programmingLanguages: [
      { name: 'Java', level: 90 },
      { name: 'SQL/PL-SQL', level: 85 },
      { name: 'C++', level: 75 }
    ],
    databases: [
      { name: 'MySQL', level: 90 },
      { name: 'Oracle SQL', level: 85 },
      { name: 'PostgreSQL', level: 80 }
    ],
    webTechnologies: [
      { name: 'Angular', level: 95 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 92 },
      { name: 'Bootstrap', level: 85 }
    ],
    javaTechnologies: [
      { name: 'Spring Boot', level: 95 },
      { name: 'Spring MVC', level: 90 },
      { name: 'Spring Security', level: 85 },
      { name: 'Hibernate', level: 88 },
      { name: 'JPA', level: 85 },
      { name: 'JDBC', level: 90 }
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'Eclipse', level: 85 },
      { name: 'VS Code', level: 95 },
      { name: 'IntelliJ', level: 88 }
    ]
  };

  experience = [
    {
      title: 'Associate Engineer',
      company: 'Cambridge Technology Enterprises Limited',
      period: 'Oct 2024 - Present',
      achievements: [
        'Working on high-profile projects including Porsche and PAWS',
        'Developing web applications and backend services for Android applications using Spring Boot',
        'Implementing Angular for frontend development ensuring operational stability',
        'Supporting full-stack development needs across multiple projects',
        'Implemented custom reusable Angular components, reducing overall frontend development effort by 20%'
      ],
      technologies: ['Angular', 'Spring Boot', 'Java', 'MySQL']
    },
    {
      title: 'Trainee Engineer',
      company: 'Cambridge Technology Enterprises Limited',
      period: 'Nov 2023 - Sept 2024',
      achievements: [
        'Gained hands-on experience with frameworks including Struts and Spring Boot',
        'Used Git for version control and managed project deployments',
        'Coordinated code merges using Tortoise SVN and deployed applications on WebLogic server',
        'Led new initiatives to enhance Spring Boot implementations and Designed reusable Angular components',
        'Implemented SonarQube to identify and address application vulnerabilities, ensuring secure deployment'
      ],
      technologies: ['Spring Boot', 'Angular', 'Git', 'WebLogic', 'SonarQube']
    }
  ];

  projects = [
    {
      title: 'PAWS DIGITAL - Employee Management System',
      description: 'Developed an employee management system to streamline attendance tracking, leave management, and task assignment with role-based access control.',
      technologies: ['Angular', 'Spring Boot', 'MySQL', 'JPA/Hibernate', 'Maven'],
      responsibilities: [
        'Designed and developed complete backend architecture using Spring Boot',
        'Implemented robust user management with role-based access control (Admin, Supervisor, Employee)',
        'Created RESTful APIs for attendance tracking, leave management, and task assignment functionalities',
        'Developed automated notification system for leave approval/rejection and task assignments',
        'Designed optimized database schema and relationships in MySQL',
        'Created comprehensive API documentation using Swagger',
        'Built modular, reusable components with Angular and adhered to best practices for scalability and performance'
      ],
      achievements: [
        'Reduced manual attendance tracking efforts by 70%',
        'Improved task assignment efficiency by 45% through role-based automation',
        'Optimized database queries to reduce report generation time by 60%'
      ],
      image: 'assets/images/paws-project.jpg'
    }
  ];

  education = {
    degree: 'B.Tech',
    institution: 'JB Institute of Engineering and Technology',
    year: '2022',
    cgpa: '7.0'
  };

  constructor(private dialog: MatDialog) {}

  ngOnInit() {
    this.createSkillsChart();
    this.createExperienceChart();
  }

  createSkillsChart() {
    const ctx = document.getElementById('skillsChart') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile'],
          datasets: [{
            label: 'Skill Level',
            data: [90, 95, 85, 75, 70],
            backgroundColor: 'rgba(102, 126, 234, 0.2)',
            borderColor: 'rgba(102, 126, 234, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(102, 126, 234, 1)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(102, 126, 234, 1)'
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            r: {
              beginAtZero: true,
              max: 100,
              ticks: {
                stepSize: 20
              }
            }
          }
        }
      });
    }
  }

  createExperienceChart() {
    const ctx = document.getElementById('experienceChart') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Angular', 'Spring Boot', 'Java', 'MySQL', 'Git'],
          datasets: [{
            data: [25, 30, 20, 15, 10],
            backgroundColor: [
              '#667eea',
              '#764ba2',
              '#f093fb',
              '#f5576c',
              '#4facfe'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
    }
  }

  openProjectModal(project: any) {
    this.dialog.open(ProjectModalComponent, {
      width: '800px',
      data: project
    });
  }

  openExperienceModal(exp: any) {
    this.dialog.open(ExperienceModalComponent, {
      width: '700px',
      data: exp
    });
  }

  downloadResume() {
    // Implement resume download functionality
    console.log('Downloading resume...');
  }

  scrollToSection(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }
}

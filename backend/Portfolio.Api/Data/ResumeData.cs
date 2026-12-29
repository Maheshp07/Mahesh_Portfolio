using Portfolio.Api.Models;

namespace Portfolio.Api.Data;

public static class ResumeData
{
    public static readonly PortfolioData MaheshPatil = new(
        Profile: new ProfileInfo(
            Name: "Mahesh Patil",
            Role: "Senior Software Engineer",
            Location: "Pune, Maharashtra",
            Phone: "8805870389",
            Email: "PatilMahesh1577@gmail.com",
            Summary:
                "Software Engineer with 3+ years of experience in designing, developing, and maintaining enterprise web applications using C#, ASP.NET MVC, ASP.NET Web Forms, .NET Core, Web API, SQL Server, and Angular. Hands-on experience in developing RESTful APIs, optimizing SQL queries and stored procedures, implementing business logic, and modernizing legacy applications. 1 year of hands-on experience in Angular, working with Angular 18+ for developing reusable components, forms, routing, services, and REST API integration. Strong understanding of scalable application development, debugging, performance optimization, and production issue resolution.",
            ExperienceSpan: "3+ Years Experience",
            AvailabilityNote: "Open to connecting regarding backend & full-stack .NET / Angular opportunities."
        ),
        Highlights:
        [
            new HighlightMetric("3+", "Years Experience", "Enterprise .NET & Web Applications"),
            new HighlightMetric("85%", "Fewer Critical Incidents", "Workflow redesign & bulk-write optimization"),
            new HighlightMetric("1+ Yr", "Angular 18+", "Reusable components, forms & REST integration"),
            new HighlightMetric("8.81", "MCA CGPA", "A+ Grade · North Maharashtra University")
        ],
        Experience:
        [
            new ExperienceItem(
                Role: "Software Engineer",
                Company: "Clover Infotech",
                Period: "Oct 2023 – Present",
                ProjectTitle: "Insurance Management System & Workflow Module",
                Technologies:
                [
                    "C#", "ASP.NET MVC", "ASP.NET Web Forms", ".NET Core", "ASP.NET Web API",
                    "SQL Server", "Angular", "JavaScript", "Bootstrap", "HTML", "CSS"
                ],
                Responsibilities:
                [
                    "Worked on a web-based Insurance Management System designed to manage policy administration and claims processing.",
                    "Developed backend services using C#, ASP.NET MVC, .NET Core, and Web API.",
                    "Improved SQL Server performance through stored procedure and query optimization.",
                    "Handled production issues and collaborated with QA and UAT teams for release activities.",
                    "Reduced critical production incidents by 85% through workflow redesign and bulk-write optimization.",
                    "Designed and implemented REST API integrations with CallHealth.",
                    "Implemented rate-limiting and secure validation workflows following backend security practices.",
                    "Modernized legacy .NET Web Forms applications into .NET Core REST APIs improving scalability and maintainability.",
                    "Worked with scalable distributed systems focusing on performance, reliability, and secure integrations.",
                    "Contributed to the development and enhancement of Angular-based UI modules, integrating them with ASP.NET Core Web APIs for enterprise applications.",
                    "Developed reusable Angular components for forms, data management, and business workflows."
                ]
            )
        ],
        Projects:
        [
            new ProjectItem(
                Id: "insurance-management-system",
                Title: "Insurance Management System & Workflow Module",
                Category: "Enterprise Web Platform",
                Role: "Software Engineer",
                Organization: "Clover Infotech",
                Period: "Oct 2023 – Present",
                Summary:
                    "End-to-end web-based enterprise platform designed to manage policy administration, claims processing, and operational workflows with high reliability and optimized database throughput.",
                Impact: "Reduced critical production incidents by 85% through workflow redesign and bulk-write optimization.",
                Highlights:
                [
                    "Built and maintained backend services across ASP.NET MVC, .NET Core, and ASP.NET Web API.",
                    "Optimized SQL Server stored procedures, functions, views, and complex queries for faster transaction processing.",
                    "Collaborated closely with QA and UAT teams for production debugging, stability, and smooth releases."
                ],
                Technologies: ["C#", ".NET Core", "ASP.NET MVC", "ASP.NET Web API", "SQL Server", "Angular", "Bootstrap"],
                IsFeatured: true
            ),
            new ProjectItem(
                Id: "callhealth-api-integration",
                Title: "CallHealth REST API Integration & Security",
                Category: "Backend Engineering",
                Role: "Backend Engineer",
                Organization: "Clover Infotech",
                Period: "Insurance Platform Module",
                Summary:
                    "Designed and delivered secure external REST API integrations with CallHealth, ensuring resilient communication, traffic protection, and strict validation across distributed workflows.",
                Impact: "Strengthened API reliability and backend security with rate-limiting and structured validation workflows.",
                Highlights:
                [
                    "Designed and implemented RESTful integrations connecting internal policy workflows with CallHealth.",
                    "Added rate-limiting policies and secure request validation following backend security practices.",
                    "Engineered for performance and fault tolerance across scalable distributed services."
                ],
                Technologies: ["C#", ".NET Core", "REST APIs", "JWT", "Rate Limiting", "Postman", "Swagger"],
                IsFeatured: false
            ),
            new ProjectItem(
                Id: "legacy-webforms-modernization",
                Title: "Legacy .NET Web Forms Modernization",
                Category: "Modernization",
                Role: "Software Engineer",
                Organization: "Clover Infotech",
                Period: "Insurance Platform Module",
                Summary:
                    "Modernized legacy ASP.NET Web Forms modules into decoupled .NET Core REST APIs to improve long-term maintainability, scalability, and release agility.",
                Impact: "Streamlined legacy workflows into maintainable, high-throughput .NET Core APIs.",
                Highlights:
                [
                    "Migrated business logic and endpoints from legacy Web Forms into clean ASP.NET Core REST APIs.",
                    "Redesigned critical data-write paths with SQL bulk-write optimizations to eliminate bottlenecks.",
                    "Validated API parity and production stability with thorough QA, UAT, and API testing."
                ],
                Technologies: ["ASP.NET Web Forms", ".NET Core", "Web API", "SQL Server", "Entity Framework", "SoapUI"],
                IsFeatured: false
            ),
            new ProjectItem(
                Id: "angular-enterprise-ui",
                Title: "Angular 18+ Enterprise UI Modules",
                Category: "Frontend Development",
                Role: "Full-Stack Developer",
                Organization: "Clover Infotech",
                Period: "1+ Year Hands-On",
                Summary:
                    "Developed and enhanced modular Angular UI screens integrated with ASP.NET Core Web APIs to power forms, data management, and day-to-day insurance business workflows.",
                Impact: "Accelerated feature delivery with reusable, strongly typed Angular components and services.",
                Highlights:
                [
                    "Built reusable Angular components for dynamic forms, data grids, and multi-step business workflows.",
                    "Implemented client-side routing, reactive forms, and typed HTTP services consuming .NET Core APIs.",
                    "Styled responsive, user-friendly enterprise layouts using HTML, CSS, and Bootstrap."
                ],
                Technologies: ["Angular 18+", "TypeScript", "JavaScript", "REST APIs", "HTML", "CSS", "Bootstrap"],
                IsFeatured: false
            )
        ],
        SkillCategories:
        [
            new SkillCategory(
                Name: "Programming Languages",
                Icon: "code",
                Items: ["C#", "JavaScript", "TypeScript", "SQL"]
            ),
            new SkillCategory(
                Name: "Frameworks & Technologies",
                Icon: "layers",
                Items: [".NET Core", "ASP.NET MVC", "ASP.NET Web Forms", "ASP.NET Web API", "Entity Framework", "Angular (18+)", "jQuery", "HTML", "CSS", "Bootstrap"]
            ),
            new SkillCategory(
                Name: "Backend Engineering",
                Icon: "server",
                Items: ["REST APIs", "SOAP Services", "Batch Processing", "Distributed Systems", "JWT", "Rate Limiting"]
            ),
            new SkillCategory(
                Name: "Database",
                Icon: "database",
                Items: ["SQL Server", "SSMS", "Oracle", "Stored Procedures", "Functions", "Views", "SQL Query Optimization"]
            ),
            new SkillCategory(
                Name: "Tools",
                Icon: "wrench",
                Items: ["Visual Studio", "SSMS", "Postman", "Swagger", "SoapUI", "Git", "IIS"]
            ),
            new SkillCategory(
                Name: "Other Skills",
                Icon: "shield",
                Items: ["Debugging", "Production Support", "API Testing", "Performance Optimization"]
            )
        ],
        KeyStrengths:
        [
            "Strong problem-solving and debugging skills",
            "Good understanding of SQL performance",
            "Experience in handling production issues and support activities",
            "Ability to work effectively with cross-functional teams",
            "Quick learner with strong analytical thinking"
        ],
        Education:
        [
            new EducationItem(
                Degree: "Master of Computer Applications (MCA)",
                Institution: "North Maharashtra University",
                Year: "2024",
                Location: "Jalgaon, Maharashtra",
                Score: "CGPA 8.81 · A+ Grade"
            )
        ],
        Certifications:
        [
            new CertificationItem("Soft Skills Training", "Conducted by Infosys BPM", "Training"),
            new CertificationItem("Certificate for Completion of Linux Training", "Spoken Tutorial Project, IIT Bombay", "Certificate"),
            new CertificationItem("AI Tools & ChatGPT Workshop", "be10x", "Workshop"),
            new CertificationItem("Azure 304 Course", "Simplilearn", "Course")
        ]
    );
}

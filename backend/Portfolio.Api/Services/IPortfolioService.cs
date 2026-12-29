using Portfolio.Api.Models;

namespace Portfolio.Api.Services;

public interface IPortfolioService
{
    PortfolioData GetPortfolio();
    ProfileInfo GetProfile();
    IReadOnlyList<ExperienceItem> GetExperience();
    IReadOnlyList<ProjectItem> GetProjects(string? category = null);
    IReadOnlyList<SkillCategory> GetSkills();
    IReadOnlyList<EducationItem> GetEducation();
    IReadOnlyList<CertificationItem> GetCertifications();
    Task<ContactResponse> SaveInquiryAsync(ContactRequest request, CancellationToken cancellationToken = default);
}

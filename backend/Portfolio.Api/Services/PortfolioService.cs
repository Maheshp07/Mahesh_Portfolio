using System.Text.Json;
using Portfolio.Api.Data;
using Portfolio.Api.Models;

namespace Portfolio.Api.Services;

public sealed class PortfolioService : IPortfolioService
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly string _inquiriesFilePath;
    private readonly SemaphoreSlim _fileLock = new(1, 1);
    private readonly ILogger<PortfolioService> _logger;

    public PortfolioService(IWebHostEnvironment environment, ILogger<PortfolioService> logger)
    {
        _logger = logger;
        var dataDirectory = Path.Combine(environment.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dataDirectory);
        _inquiriesFilePath = Path.Combine(dataDirectory, "inquiries.json");
    }

    public PortfolioData GetPortfolio() => ResumeData.MaheshPatil;

    public ProfileInfo GetProfile() => ResumeData.MaheshPatil.Profile;

    public IReadOnlyList<ExperienceItem> GetExperience() => ResumeData.MaheshPatil.Experience;

    public IReadOnlyList<ProjectItem> GetProjects(string? category = null)
    {
        var projects = ResumeData.MaheshPatil.Projects;
        if (string.IsNullOrWhiteSpace(category) || category.Equals("all", StringComparison.OrdinalIgnoreCase))
        {
            return projects;
        }

        return projects
            .Where(p => p.Category.Contains(category.Trim(), StringComparison.OrdinalIgnoreCase))
            .ToList();
    }

    public IReadOnlyList<SkillCategory> GetSkills() => ResumeData.MaheshPatil.SkillCategories;

    public IReadOnlyList<EducationItem> GetEducation() => ResumeData.MaheshPatil.Education;

    public IReadOnlyList<CertificationItem> GetCertifications() => ResumeData.MaheshPatil.Certifications;

    public async Task<ContactResponse> SaveInquiryAsync(ContactRequest request, CancellationToken cancellationToken = default)
    {
        var inquiry = new ContactInquiry(
            Id: Guid.NewGuid(),
            Name: request.Name.Trim(),
            Email: request.Email.Trim(),
            Subject: string.IsNullOrWhiteSpace(request.Subject) ? "Portfolio Inquiry" : request.Subject.Trim(),
            Message: request.Message.Trim(),
            ReceivedAtUtc: DateTimeOffset.UtcNow
        );

        await _fileLock.WaitAsync(cancellationToken);
        try
        {
            var inquiries = new List<ContactInquiry>();
            if (File.Exists(_inquiriesFilePath))
            {
                await using var readStream = File.OpenRead(_inquiriesFilePath);
                var existing = await JsonSerializer.DeserializeAsync<List<ContactInquiry>>(readStream, JsonOptions, cancellationToken);
                if (existing is not null)
                {
                    inquiries.AddRange(existing);
                }
            }

            inquiries.Add(inquiry);

            await using var writeStream = File.Create(_inquiriesFilePath);
            await JsonSerializer.SerializeAsync(writeStream, inquiries, JsonOptions, cancellationToken);
        }
        finally
        {
            _fileLock.Release();
        }

        _logger.LogInformation("Stored portfolio contact inquiry {InquiryId} from {Email}", inquiry.Id, inquiry.Email);

        return new ContactResponse(
            Success: true,
            Message: "Thank you for reaching out! Your message has been received.",
            InquiryId: inquiry.Id,
            ReceivedAtUtc: inquiry.ReceivedAtUtc
        );
    }
}

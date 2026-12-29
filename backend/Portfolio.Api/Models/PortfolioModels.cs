using System.ComponentModel.DataAnnotations;

namespace Portfolio.Api.Models;

public sealed record PortfolioData(
    ProfileInfo Profile,
    IReadOnlyList<HighlightMetric> Highlights,
    IReadOnlyList<ExperienceItem> Experience,
    IReadOnlyList<ProjectItem> Projects,
    IReadOnlyList<SkillCategory> SkillCategories,
    IReadOnlyList<string> KeyStrengths,
    IReadOnlyList<EducationItem> Education,
    IReadOnlyList<CertificationItem> Certifications
);

public sealed record ProfileInfo(
    string Name,
    string Role,
    string Location,
    string Phone,
    string Email,
    string Summary,
    string ExperienceSpan,
    string AvailabilityNote
);

public sealed record HighlightMetric(
    string Value,
    string Label,
    string Detail
);

public sealed record ExperienceItem(
    string Role,
    string Company,
    string Period,
    string ProjectTitle,
    IReadOnlyList<string> Technologies,
    IReadOnlyList<string> Responsibilities
);

public sealed record ProjectItem(
    string Id,
    string Title,
    string Category,
    string Role,
    string Organization,
    string Period,
    string Summary,
    string Impact,
    IReadOnlyList<string> Highlights,
    IReadOnlyList<string> Technologies,
    bool IsFeatured
);

public sealed record SkillCategory(
    string Name,
    string Icon,
    IReadOnlyList<string> Items
);

public sealed record EducationItem(
    string Degree,
    string Institution,
    string Year,
    string Location,
    string Score
);

public sealed record CertificationItem(
    string Title,
    string Issuer,
    string Type
);

public sealed class ContactRequest
{
    [Required(ErrorMessage = "Please enter your name.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 100 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your email address.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    [StringLength(160)]
    public string Email { get; set; } = string.Empty;

    [StringLength(120)]
    public string? Subject { get; set; }

    [Required(ErrorMessage = "Please enter a message.")]
    [StringLength(2000, MinimumLength = 10, ErrorMessage = "Message must be between 10 and 2000 characters.")]
    public string Message { get; set; } = string.Empty;
}

public sealed record ContactInquiry(
    Guid Id,
    string Name,
    string Email,
    string Subject,
    string Message,
    DateTimeOffset ReceivedAtUtc
);

public sealed record ContactResponse(
    bool Success,
    string Message,
    Guid InquiryId,
    DateTimeOffset ReceivedAtUtc
);

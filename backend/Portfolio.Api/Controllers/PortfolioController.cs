using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Portfolio.Api.Models;
using Portfolio.Api.Services;

namespace Portfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class PortfolioController : ControllerBase
{
    private readonly IPortfolioService _portfolioService;

    public PortfolioController(IPortfolioService portfolioService)
    {
        _portfolioService = portfolioService;
    }

    [HttpGet]
    [ProducesResponseType<PortfolioData>(StatusCodes.Status200OK)]
    public ActionResult<PortfolioData> GetAll() => Ok(_portfolioService.GetPortfolio());

    [HttpGet("profile")]
    [ProducesResponseType<ProfileInfo>(StatusCodes.Status200OK)]
    public ActionResult<ProfileInfo> GetProfile() => Ok(_portfolioService.GetProfile());

    [HttpGet("experience")]
    [ProducesResponseType<IReadOnlyList<ExperienceItem>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<ExperienceItem>> GetExperience() => Ok(_portfolioService.GetExperience());

    [HttpGet("projects")]
    [ProducesResponseType<IReadOnlyList<ProjectItem>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<ProjectItem>> GetProjects([FromQuery] string? category = null) =>
        Ok(_portfolioService.GetProjects(category));

    [HttpGet("skills")]
    [ProducesResponseType<IReadOnlyList<SkillCategory>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<SkillCategory>> GetSkills() => Ok(_portfolioService.GetSkills());

    [HttpGet("education")]
    [ProducesResponseType<IReadOnlyList<EducationItem>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<EducationItem>> GetEducation() => Ok(_portfolioService.GetEducation());

    [HttpGet("certifications")]
    [ProducesResponseType<IReadOnlyList<CertificationItem>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<CertificationItem>> GetCertifications() =>
        Ok(_portfolioService.GetCertifications());

    [HttpPost("contact")]
    [EnableRateLimiting("contact-limit")]
    [ProducesResponseType<ContactResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
    public async Task<ActionResult<ContactResponse>> SubmitContact(
        [FromBody] ContactRequest request,
        CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var response = await _portfolioService.SaveInquiryAsync(request, cancellationToken);
        return Ok(response);
    }
}

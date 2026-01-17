using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JwtSqlApi.Data;
using JwtSqlApi.DTOs;
using JwtSqlApi.Models;
using JwtSqlApi.Services;
using System.Security.Cryptography;
using System.Text;

namespace JwtSqlApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly ITokenService _tokenService;

    public AuthController(ApplicationDbContext context, ITokenService tokenService)
    {
        _context = context;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponseDto>> Register(RegisterDto registerDto)
    {
        // Kullanıcı zaten var mı kontrol et
        if (await _context.Users.AnyAsync(u => u.Username == registerDto.Username))
        {
            return BadRequest(new { message = "Kullanıcı adı zaten kullanılıyor" });
        }

        if (await _context.Users.AnyAsync(u => u.Email == registerDto.Email))
        {
            return BadRequest(new { message = "Email zaten kullanılıyor" });
        }

        // Şifreyi hash'le
        var passwordHash = HashPassword(registerDto.Password);

        // Yeni kullanıcı oluştur
        var user = new User
        {
            Username = registerDto.Username,
            Email = registerDto.Email,
            PasswordHash = passwordHash
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        // Token oluştur
        var token = _tokenService.GenerateToken(user);

        return Ok(new AuthResponseDto
        {
            Token = token,
            Username = user.Username,
            Email = user.Email
        });
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login(LoginDto loginDto)
    {
        // Kullanıcıyı bul
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Username == loginDto.Username);

        if (user == null)
        {
            return Unauthorized(new { message = "Kullanıcı adı veya şifre hatalı" });
        }

        // Şifreyi doğrula
        if (!VerifyPassword(loginDto.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Kullanıcı adı veya şifre hatalı" });
        }

        // Token oluştur
        var token = _tokenService.GenerateToken(user);

        return Ok(new AuthResponseDto
        {
            Token = token,
            Username = user.Username,
            Email = user.Email
        });
    }

    private static string HashPassword(string password)
    {
        using var sha256 = SHA256.Create();
        var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(hashedBytes);
    }

    private static bool VerifyPassword(string password, string passwordHash)
    {
        var hashOfInput = HashPassword(password);
        return hashOfInput == passwordHash;
    }
}

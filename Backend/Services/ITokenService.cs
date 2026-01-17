using JwtSqlApi.Models;

namespace JwtSqlApi.Services;

public interface ITokenService
{
    string GenerateToken(User user);
}

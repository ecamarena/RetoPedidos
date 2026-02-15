using PedidosApp.Application.DTOs;

namespace PedidosApp.Application.Interfaces;

public interface IAuthService
{
    Task<LoginResponse> LoginAsync(LoginRequest request);
}

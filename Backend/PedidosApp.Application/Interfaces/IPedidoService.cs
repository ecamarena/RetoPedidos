using PedidosApp.Application.DTOs;

namespace PedidosApp.Application.Interfaces;

public interface IPedidoService
{
    Task<IEnumerable<PedidoDto>> GetAllAsync();
    Task<PedidoDto?> GetByIdAsync(int id);
    Task<PedidoDto> CreateAsync(CrearPedidoDto dto);
    Task<PedidoDto> UpdateAsync(int id, ActualizarPedidoDto dto);
    Task DeleteAsync(int id);
}

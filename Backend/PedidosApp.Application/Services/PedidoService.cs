using PedidosApp.Application.DTOs;
using PedidosApp.Application.Interfaces;
using PedidosApp.Domain.Entities;
using PedidosApp.Domain.Interfaces;

namespace PedidosApp.Application.Services;

public class PedidoService : IPedidoService
{
    private readonly IRepository<Pedido> _repository;

    public PedidoService(IRepository<Pedido> repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<PedidoDto>> GetAllAsync()
    {
        var pedidos = await _repository.GetAllAsync();
        return pedidos.Where(p => p.Activo).Select(MapToDto);
    }

    public async Task<PedidoDto?> GetByIdAsync(int id)
    {
        var pedido = await _repository.GetByIdAsync(id);
        return pedido is null ? null : MapToDto(pedido);
    }

    public async Task<PedidoDto> CreateAsync(CrearPedidoDto dto)
    {
        if (dto.Total <= 0)
            throw new ArgumentException("El total del pedido debe ser mayor a 0.");

        if (await _repository.ExistsAsync(p => p.NumeroPedido == dto.NumeroPedido))
            throw new ArgumentException($"Ya existe un pedido con el número '{dto.NumeroPedido}'.");

        var pedido = new Pedido
        {
            NumeroPedido = dto.NumeroPedido,
            Cliente = dto.Cliente,
            Fecha = dto.Fecha,
            Total = dto.Total,
            Estado = dto.Estado
        };

        await _repository.AddAsync(pedido);
        await _repository.SaveChangesAsync();

        return MapToDto(pedido);
    }

    public async Task<PedidoDto> UpdateAsync(int id, ActualizarPedidoDto dto)
    {
        var pedido = await _repository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Pedido con Id {id} no encontrado.");

        if (dto.Total <= 0)
            throw new ArgumentException("El total del pedido debe ser mayor a 0.");

        if (await _repository.ExistsAsync(p => p.NumeroPedido == dto.NumeroPedido && p.Id != id))
            throw new ArgumentException($"Ya existe otro pedido con el número '{dto.NumeroPedido}'.");

        pedido.NumeroPedido = dto.NumeroPedido;
        pedido.Cliente = dto.Cliente;
        pedido.Fecha = dto.Fecha;
        pedido.Total = dto.Total;
        pedido.Estado = dto.Estado;

        _repository.Update(pedido);
        await _repository.SaveChangesAsync();

        return MapToDto(pedido);
    }

    public async Task DeleteAsync(int id)
    {
        var pedido = await _repository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Pedido con Id {id} no encontrado.");

        pedido.Activo = false;
        // En lugar de _repository.Update(pedido) que marca TODO como modificado,
        // dejamos que EF detecte solo el cambio en 'Activo' o lo forzamos si es necesario.
        await _repository.SaveChangesAsync();
    }

    private static PedidoDto MapToDto(Pedido p) => new()
    {
        Id = p.Id,
        NumeroPedido = p.NumeroPedido,
        Cliente = p.Cliente,
        Fecha = p.Fecha,
        Total = p.Total,
        Estado = p.Estado
    };
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PedidosApp.Application.DTOs;
using PedidosApp.Application.Interfaces;

namespace PedidosApp.API.Controllers;

[ApiController]
[Route("api/pedidos")]
[Authorize]
public class PedidosController : ControllerBase
{
    private readonly IPedidoService _pedidoService;

    public PedidosController(IPedidoService pedidoService)
    {
        _pedidoService = pedidoService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var pedidos = await _pedidoService.GetAllAsync();
        return Ok(pedidos);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var pedido = await _pedidoService.GetByIdAsync(id);
        if (pedido is null) return NotFound(new { message = $"Pedido con Id {id} no encontrado." });
        return Ok(pedido);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CrearPedidoDto dto)
    {
        var pedido = await _pedidoService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = pedido.Id }, pedido);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] ActualizarPedidoDto dto)
    {
        var pedido = await _pedidoService.UpdateAsync(id, dto);
        return Ok(pedido);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await _pedidoService.DeleteAsync(id);
        return NoContent();
    }
}

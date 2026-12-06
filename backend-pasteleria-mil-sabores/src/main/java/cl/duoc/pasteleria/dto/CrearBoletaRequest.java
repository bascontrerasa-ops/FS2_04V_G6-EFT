package cl.duoc.pasteleria.dto;

import java.time.LocalDate;
import java.util.List;

public record CrearBoletaRequest(
    String clienteNombre,
    String clienteCorreo,
    String direccionEntrega,
    LocalDate fechaEntrega,
    String indicaciones,
    String codigoCupon,
    List<ItemRequest> items
) {
    public record ItemRequest(
        String codigoProducto,
        Integer cantidad,
        String tamano,
        String mensajePersonalizado
    ) {}
}

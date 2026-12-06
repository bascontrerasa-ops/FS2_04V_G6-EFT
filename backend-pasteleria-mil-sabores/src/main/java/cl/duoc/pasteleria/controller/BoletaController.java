package cl.duoc.pasteleria.controller;

import cl.duoc.pasteleria.dto.CrearBoletaRequest;
import cl.duoc.pasteleria.model.Boleta;
import cl.duoc.pasteleria.service.BoletaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/boletas")
@Tag(name = "Boletas", description = "Gestion de ordenes de compra y detalle de boletas")
public class BoletaController {

    private final BoletaService boletaService;

    public BoletaController(BoletaService boletaService) {
        this.boletaService = boletaService;
    }

    @GetMapping
    @Operation(summary = "Listar todas las boletas")
    public List<Boleta> listar() {
        return boletaService.listarTodas();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener detalle de una boleta por ID")
    public Boleta obtener(@PathVariable Long id) {
        return boletaService.obtenerPorId(id);
    }

    @PostMapping
    @Operation(summary = "Crear nueva boleta aplicando descuentos y descontando stock")
    public ResponseEntity<Boleta> crear(@RequestBody CrearBoletaRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(boletaService.crearBoleta(req));
    }

    @PatchMapping("/{id}/estado")
    @Operation(summary = "Actualizar estado de seguimiento de una boleta")
    public Boleta actualizarEstado(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return boletaService.actualizarEstado(id, body.getOrDefault("estado", "En Preparación"));
    }
}

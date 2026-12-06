package cl.duoc.pasteleria.controller;

import cl.duoc.pasteleria.model.Producto;
import cl.duoc.pasteleria.repository.ProductoRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/productos")
@Tag(name = "Productos", description = "CRUD de catalogo de tortas y postres")
public class ProductoController {

    private final ProductoRepository productoRepo;

    public ProductoController(ProductoRepository productoRepo) {
        this.productoRepo = productoRepo;
    }

    @GetMapping
    @Operation(summary = "Listar todos los productos")
    public List<Producto> listar() {
        return productoRepo.findAll();
    }

    @GetMapping("/{codigo}")
    @Operation(summary = "Obtener detalle de un producto por codigo")
    public ResponseEntity<Producto> obtener(@PathVariable String codigo) {
        return productoRepo.findById(codigo)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/ofertas")
    @Operation(summary = "Listar productos en oferta")
    public List<Producto> listarOfertas() {
        return productoRepo.findByEnOfertaTrue();
    }

    @GetMapping("/stock-critico")
    @Operation(summary = "Listar productos con stock igual o inferior al stock critico")
    public List<Producto> listarStockCritico() {
        return productoRepo.findStockCritico();
    }

    @PostMapping
    @Operation(summary = "Crear un nuevo producto (Solo Administrador)")
    public ResponseEntity<Producto> crear(@Valid @RequestBody Producto producto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productoRepo.save(producto));
    }

    @PutMapping("/{codigo}")
    @Operation(summary = "Actualizar un producto existente (Solo Administrador)")
    public ResponseEntity<Producto> actualizar(@PathVariable String codigo, @Valid @RequestBody Producto datos) {
        if (!productoRepo.existsById(codigo)) {
            return ResponseEntity.notFound().build();
        }
        datos.setCodigo(codigo);
        return ResponseEntity.ok(productoRepo.save(datos));
    }

    @DeleteMapping("/{codigo}")
    @Operation(summary = "Eliminar un producto por codigo (Solo Administrador)")
    public ResponseEntity<Void> eliminar(@PathVariable String codigo) {
        if (!productoRepo.existsById(codigo)) {
            return ResponseEntity.notFound().build();
        }
        productoRepo.deleteById(codigo);
        return ResponseEntity.noContent().build();
    }
}

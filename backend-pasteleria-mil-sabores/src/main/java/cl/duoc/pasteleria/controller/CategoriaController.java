package cl.duoc.pasteleria.controller;

import cl.duoc.pasteleria.model.Categoria;
import cl.duoc.pasteleria.repository.CategoriaRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categorias")
@Tag(name = "Categorias", description = "Gestion de categorias de reposteria")
public class CategoriaController {

    private final CategoriaRepository categoriaRepo;

    public CategoriaController(CategoriaRepository categoriaRepo) {
        this.categoriaRepo = categoriaRepo;
    }

    @GetMapping
    @Operation(summary = "Listar todas las categorias")
    public List<Categoria> listar() {
        return categoriaRepo.findAll();
    }

    @PostMapping
    @Operation(summary = "Crear una categoria (Solo Administrador)")
    public ResponseEntity<Categoria> crear(@Valid @RequestBody Categoria cat) {
        return ResponseEntity.status(HttpStatus.CREATED).body(categoriaRepo.save(cat));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar una categoria (Solo Administrador)")
    public ResponseEntity<Categoria> actualizar(@PathVariable Long id, @Valid @RequestBody Categoria cat) {
        if (!categoriaRepo.existsById(id)) return ResponseEntity.notFound().build();
        cat.setId(id);
        return ResponseEntity.ok(categoriaRepo.save(cat));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar una categoria (Solo Administrador)")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!categoriaRepo.existsById(id)) return ResponseEntity.notFound().build();
        categoriaRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

package cl.duoc.pasteleria.controller;

import cl.duoc.pasteleria.model.Usuario;
import cl.duoc.pasteleria.repository.UsuarioRepository;
import cl.duoc.pasteleria.service.RunValidator;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/usuarios")
@Tag(name = "Usuarios", description = "Administracion de usuarios y roles (Solo Administrador)")
public class UsuarioController {

    private final UsuarioRepository usuarioRepo;
    private final PasswordEncoder passwordEncoder;

    public UsuarioController(UsuarioRepository usuarioRepo, PasswordEncoder passwordEncoder) {
        this.usuarioRepo = usuarioRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    @Operation(summary = "Listar todos los usuarios")
    public List<Usuario> listar() {
        return usuarioRepo.findAll();
    }

    @PostMapping
    @Operation(summary = "Crear un usuario con rol asignado")
    public ResponseEntity<Usuario> crear(@Valid @RequestBody Usuario u) {
        if (!RunValidator.esRunValido(u.getRun())) {
            throw new IllegalArgumentException("RUN invalido.");
        }
        u.setRun(u.getRun().trim().toUpperCase());
        u.setPassword(passwordEncoder.encode(u.getPassword()));
        return ResponseEntity.status(HttpStatus.CREATED).body(usuarioRepo.save(u));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar usuario existente")
    public ResponseEntity<Usuario> actualizar(@PathVariable Long id, @Valid @RequestBody Usuario datos) {
        return usuarioRepo.findById(id).map(u -> {
            u.setNombre(datos.getNombre());
            u.setApellidos(datos.getApellidos());
            u.setRol(datos.getRol());
            u.setRegion(datos.getRegion());
            u.setComuna(datos.getComuna());
            u.setDireccion(datos.getDireccion());
            u.setCodigoPromo(datos.getCodigoPromo());
            if (datos.getPassword() != null && !datos.getPassword().isBlank()) {
                u.setPassword(passwordEncoder.encode(datos.getPassword()));
            }
            return ResponseEntity.ok(usuarioRepo.save(u));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar usuario por ID")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!usuarioRepo.existsById(id)) return ResponseEntity.notFound().build();
        usuarioRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

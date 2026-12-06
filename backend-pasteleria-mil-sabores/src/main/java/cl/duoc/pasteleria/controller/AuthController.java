package cl.duoc.pasteleria.controller;

import cl.duoc.pasteleria.dto.AuthResponse;
import cl.duoc.pasteleria.dto.LoginRequest;
import cl.duoc.pasteleria.model.Rol;
import cl.duoc.pasteleria.model.Usuario;
import cl.duoc.pasteleria.repository.UsuarioRepository;
import cl.duoc.pasteleria.security.CustomUserDetailsService;
import cl.duoc.pasteleria.security.JwtService;
import cl.duoc.pasteleria.service.RunValidator;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Autenticacion", description = "Inicio de sesion y registro de usuarios con JWT")
public class AuthController {

    private final AuthenticationManager authManager;
    private final UsuarioRepository usuarioRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    public AuthController(AuthenticationManager authManager, UsuarioRepository usuarioRepo,
                          PasswordEncoder passwordEncoder, JwtService jwtService,
                          CustomUserDetailsService userDetailsService) {
        this.authManager = authManager;
        this.usuarioRepo = usuarioRepo;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @PostMapping("/login")
    @Operation(summary = "Autenticar usuario y generar token JWT")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.correo(), req.password()));
        Usuario usuario = usuarioRepo.findByCorreoIgnoreCase(req.correo()).orElseThrow();
        UserDetails details = userDetailsService.loadUserByUsername(usuario.getCorreo());
        String token = jwtService.generateToken(details, usuario.getRol().name());
        return ResponseEntity.ok(new AuthResponse(token, usuario));
    }

    @PostMapping("/register")
    @Operation(summary = "Registrar nuevo cliente validando RUN chileno y dominio de correo")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody Usuario nuevo) {
        if (!RunValidator.esRunValido(nuevo.getRun())) {
            throw new IllegalArgumentException("RUN invalido. Ingrese sin puntos ni guion (Ej: 19011022K).");
        }
        if (!RunValidator.esCorreoPermitido(nuevo.getCorreo())) {
            throw new IllegalArgumentException("Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.");
        }
        if (usuarioRepo.existsByCorreoIgnoreCase(nuevo.getCorreo())) {
            throw new IllegalArgumentException("El correo ya se encuentra registrado.");
        }
        nuevo.setRun(nuevo.getRun().trim().toUpperCase());
        nuevo.setCorreo(nuevo.getCorreo().trim().toLowerCase());
        nuevo.setPassword(passwordEncoder.encode(nuevo.getPassword()));
        nuevo.setRol(Rol.CLIENTE);
        Usuario guardado = usuarioRepo.save(nuevo);
        UserDetails details = userDetailsService.loadUserByUsername(guardado.getCorreo());
        String token = jwtService.generateToken(details, guardado.getRol().name());
        return ResponseEntity.status(HttpStatus.CREATED).body(new AuthResponse(token, guardado));
    }
}

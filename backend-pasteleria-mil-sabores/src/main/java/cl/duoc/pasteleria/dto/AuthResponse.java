package cl.duoc.pasteleria.dto;

import cl.duoc.pasteleria.model.Usuario;

public record AuthResponse(String token, Usuario usuario) {}

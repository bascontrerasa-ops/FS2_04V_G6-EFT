package cl.duoc.pasteleria;

import cl.duoc.pasteleria.model.Usuario;
import cl.duoc.pasteleria.service.BoletaService;
import cl.duoc.pasteleria.service.RunValidator;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class ReglasNegocioTest {

    @Test
    void validaRunChilenoModulo11() {
        assertTrue(RunValidator.esRunValido("19011022K"));
        assertFalse(RunValidator.esRunValido("190110221"));
        assertFalse(RunValidator.esRunValido("19.011.022-K"));
    }

    @Test
    void validaDominiosDeCorreoPermitidos() {
        assertTrue(RunValidator.esCorreoPermitido("alumno@duoc.cl"));
        assertTrue(RunValidator.esCorreoPermitido("profe@profesor.duoc.cl"));
        assertTrue(RunValidator.esCorreoPermitido("cliente@gmail.com"));
        assertFalse(RunValidator.esCorreoPermitido("externo@hotmail.com"));
    }

    @Test
    void calculaDescuento50PorCientoMayoresDe50Anos() {
        BoletaService service = new BoletaService(null, null, null);
        Usuario u = new Usuario();
        u.setCorreo("cliente@gmail.com");
        u.setFechaNacimiento(LocalDate.of(1965, 5, 10));

        BigDecimal dcto = service.calcularDescuento(u, BigDecimal.valueOf(50000), BigDecimal.valueOf(50000), "", LocalDate.of(2026, 12, 2));
        assertEquals(BigDecimal.valueOf(25000), dcto);
    }

    @Test
    void calculaDescuento10PorCientoConFelices50() {
        BoletaService service = new BoletaService(null, null, null);
        Usuario u = new Usuario();
        u.setCorreo("cliente@gmail.com");
        u.setFechaNacimiento(LocalDate.of(1998, 5, 10));
        u.setCodigoPromo("FELICES50");

        BigDecimal dcto = service.calcularDescuento(u, BigDecimal.valueOf(40000), BigDecimal.valueOf(40000), "", LocalDate.of(2026, 12, 2));
        assertEquals(BigDecimal.valueOf(4000), dcto);
    }

    @Test
    void otorgaTortaGratisEnCumpleanosEstudianteDuoc() {
        BoletaService service = new BoletaService(null, null, null);
        Usuario u = new Usuario();
        u.setCorreo("estudiante@duoc.cl");
        u.setFechaNacimiento(LocalDate.of(2001, 12, 2));

        BigDecimal dcto = service.calcularDescuento(u, BigDecimal.valueOf(55000), BigDecimal.valueOf(55000), "", LocalDate.of(2026, 12, 2));
        assertEquals(BigDecimal.valueOf(55000), dcto);
    }
}

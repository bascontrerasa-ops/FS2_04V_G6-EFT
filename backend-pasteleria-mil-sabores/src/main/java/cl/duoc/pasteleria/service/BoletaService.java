package cl.duoc.pasteleria.service;

import cl.duoc.pasteleria.dto.CrearBoletaRequest;
import cl.duoc.pasteleria.model.Boleta;
import cl.duoc.pasteleria.model.DetalleBoleta;
import cl.duoc.pasteleria.model.Producto;
import cl.duoc.pasteleria.model.Usuario;
import cl.duoc.pasteleria.repository.BoletaRepository;
import cl.duoc.pasteleria.repository.ProductoRepository;
import cl.duoc.pasteleria.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.Optional;

@Service
public class BoletaService {

    private final BoletaRepository boletaRepo;
    private final ProductoRepository productoRepo;
    private final UsuarioRepository usuarioRepo;

    public BoletaService(BoletaRepository boletaRepo, ProductoRepository productoRepo, UsuarioRepository usuarioRepo) {
        this.boletaRepo = boletaRepo;
        this.productoRepo = productoRepo;
        this.usuarioRepo = usuarioRepo;
    }

    public List<Boleta> listarTodas() {
        return boletaRepo.findAll();
    }

    public Boleta obtenerPorId(Long id) {
        return boletaRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Boleta no encontrada: " + id));
    }

    @Transactional
    public Boleta crearBoleta(CrearBoletaRequest req) {
        if (req.items() == null || req.items().isEmpty()) {
            throw new IllegalArgumentException("La boleta debe incluir al menos un producto.");
        }

        Boleta boleta = new Boleta();
        boleta.setCodigoOrden("ORDER" + (System.currentTimeMillis() % 10000000));
        boleta.setClienteNombre(req.clienteNombre());
        boleta.setClienteCorreo(req.clienteCorreo());
        boleta.setDireccionEntrega(req.direccionEntrega());
        boleta.setFechaEntrega(req.fechaEntrega());
        boleta.setIndicaciones(req.indicaciones());

        Optional<Usuario> usuarioOpt = usuarioRepo.findByCorreoIgnoreCase(req.clienteCorreo());
        usuarioOpt.ifPresent(boleta::setUsuario);

        BigDecimal subtotal = BigDecimal.ZERO;
        BigDecimal tortaMayorValor = BigDecimal.ZERO;

        for (CrearBoletaRequest.ItemRequest itemReq : req.items()) {
            Producto prod = productoRepo.findById(itemReq.codigoProducto())
                .orElseThrow(() -> new IllegalArgumentException("Producto no existe: " + itemReq.codigoProducto()));
            if (prod.getStock() < itemReq.cantidad()) {
                throw new IllegalArgumentException("Stock insuficiente para " + prod.getNombre());
            }
            prod.setStock(prod.getStock() - itemReq.cantidad());
            productoRepo.save(prod);

            BigDecimal subItem = prod.getPrecio().multiply(BigDecimal.valueOf(itemReq.cantidad()));
            subtotal = subtotal.add(subItem);

            if (prod.getCategoria() != null && prod.getCategoria().getNombre().toLowerCase().contains("torta")) {
                if (prod.getPrecio().compareTo(tortaMayorValor) > 0) {
                    tortaMayorValor = prod.getPrecio();
                }
            }

            DetalleBoleta det = new DetalleBoleta();
            det.setBoleta(boleta);
            det.setProducto(prod);
            det.setNombreProducto(prod.getNombre());
            det.setPrecioUnitario(prod.getPrecio());
            det.setCantidad(itemReq.cantidad());
            det.setSubtotal(subItem);
            det.setTamano(itemReq.tamano());
            det.setMensajePersonalizado(itemReq.mensajePersonalizado());
            boleta.getDetalles().add(det);
        }

        BigDecimal descuento = calcularDescuento(usuarioOpt.orElse(null), subtotal, tortaMayorValor, req.codigoCupon(), LocalDate.now());
        boleta.setSubtotal(subtotal);
        boleta.setDescuento(descuento);
        boleta.setTotal(subtotal.subtract(descuento).max(BigDecimal.ZERO));

        return boletaRepo.save(boleta);
    }

    public BigDecimal calcularDescuento(Usuario usuario, BigDecimal subtotal, BigDecimal tortaMayorValor, String cupon, LocalDate hoy) {
        BigDecimal descuento = BigDecimal.ZERO;

        // Regla 1: Estudiante Duoc UC en su cumpleanos recibe una torta gratis
        if (usuario != null && usuario.getCorreo().toLowerCase().endsWith("@duoc.cl")
                && usuario.getFechaNacimiento() != null
                && usuario.getFechaNacimiento().getMonth() == hoy.getMonth()
                && usuario.getFechaNacimiento().getDayOfMonth() == hoy.getDayOfMonth()) {
            descuento = descuento.add(tortaMayorValor);
        }

        BigDecimal base = subtotal.subtract(descuento).max(BigDecimal.ZERO);

        // Regla 2: Mayores de 50 anos reciben 50% de descuento
        if (usuario != null && usuario.getFechaNacimiento() != null
                && Period.between(usuario.getFechaNacimiento(), hoy).getYears() >= 50) {
            descuento = descuento.add(base.multiply(BigDecimal.valueOf(0.50)).setScale(0, RoundingMode.HALF_UP));
        } else {
            // Regla 3: Codigo FELICES50 otorga 10% de por vida
            boolean tieneFelices50 = "FELICES50".equalsIgnoreCase(cupon)
                || (usuario != null && "FELICES50".equalsIgnoreCase(usuario.getCodigoPromo()));
            if (tieneFelices50) {
                descuento = descuento.add(base.multiply(BigDecimal.valueOf(0.10)).setScale(0, RoundingMode.HALF_UP));
            }
        }
        return descuento.min(subtotal);
    }

    public Boleta actualizarEstado(Long id, String nuevoEstado) {
        Boleta boleta = obtenerPorId(id);
        boleta.setEstado(nuevoEstado);
        return boletaRepo.save(boleta);
    }
}

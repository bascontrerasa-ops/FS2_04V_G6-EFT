package cl.duoc.pasteleria.config;

import cl.duoc.pasteleria.model.Categoria;
import cl.duoc.pasteleria.model.Producto;
import cl.duoc.pasteleria.model.Rol;
import cl.duoc.pasteleria.model.Usuario;
import cl.duoc.pasteleria.repository.CategoriaRepository;
import cl.duoc.pasteleria.repository.ProductoRepository;
import cl.duoc.pasteleria.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;


@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoriaRepository categoriaRepo;
    private final ProductoRepository productoRepo;
    private final UsuarioRepository usuarioRepo;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(CategoriaRepository categoriaRepo, ProductoRepository productoRepo,
                      UsuarioRepository usuarioRepo, PasswordEncoder passwordEncoder) {
        this.categoriaRepo = categoriaRepo;
        this.productoRepo = productoRepo;
        this.usuarioRepo = usuarioRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (categoriaRepo.count() == 0) {
            Categoria c1 = categoriaRepo.save(new Categoria("Tortas Cuadradas", "Tortas cuadradas personalizables."));
            Categoria c2 = categoriaRepo.save(new Categoria("Tortas Circulares", "Clasicas tortas redondas tradicionales."));
            Categoria c3 = categoriaRepo.save(new Categoria("Postres Individuales", "Porciones individuales cremosas."));
            Categoria c4 = categoriaRepo.save(new Categoria("Productos Sin Azucar", "Alternativas endulzadas naturalmente."));
            Categoria c5 = categoriaRepo.save(new Categoria("Pasteleria Tradicional", "Recetas clasicas horneadas cada dia."));
            Categoria c6 = categoriaRepo.save(new Categoria("Productos Sin Gluten", "Elaboraciones libres de gluten."));
            Categoria c7 = categoriaRepo.save(new Categoria("Productos Vegana", "Reposteria 100% libre de ingredientes animales."));
            Categoria c8 = categoriaRepo.save(new Categoria("Tortas Especiales", "Disenos exclusivos para eventos."));

            seedProd("TC001", "Torta Cuadrada de Chocolate", "Deliciosa torta de chocolate con capas de ganache y un toque de avellanas.", 45000, 15, 5, "Cuadrada", true, true, c1);
            seedProd("TC002", "Torta Cuadrada de Frutas", "Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla.", 50000, 12, 4, "Cuadrada", false, true, c1);
            seedProd("TT001", "Torta Circular de Vainilla", "Bizcocho de vainilla clasico relleno con crema pastelera y glaseado dulce.", 40000, 18, 5, "Circular", true, true, c2);
            seedProd("TT002", "Torta Circular de Manjar", "Torta tradicional chilena con manjar y nueces.", 42000, 4, 5, "Circular", false, true, c2);
            seedProd("PI001", "Mousse de Chocolate", "Postre individual cremoso y suave hecho con chocolate de alta calidad.", 5000, 30, 8, "Individual", false, false, c3);
            seedProd("PI002", "Tiramisu Clasico", "Postre italiano individual con capas de cafe, mascarpone y cacao.", 5500, 22, 6, "Individual", true, false, c3);
            seedProd("PSA001", "Torta Sin Azucar de Naranja", "Torta ligera y deliciosa endulzada naturalmente.", 48000, 9, 3, "Circular", false, true, c4);
            seedProd("PSA002", "Cheesecake Sin Azucar", "Suave y cremoso cheesecake sin azucar anadida.", 47000, 7, 3, "Circular", true, false, c4);
            seedProd("PT001", "Empanada de Manzana", "Pasteleria tradicional rellena de manzanas especiadas.", 3000, 40, 10, "Individual", false, false, c5);
            seedProd("PT002", "Tarta de Santiago", "Tradicional tarta espanola hecha con almendras, azucar y huevos.", 6000, 14, 5, "Circular", false, false, c5);
            seedProd("PG001", "Brownie Sin Gluten", "Rico y denso brownie libre de gluten.", 4000, 3, 5, "Individual", false, false, c6);
            seedProd("PG002", "Pan Sin Gluten", "Suave y esponjoso pan libre de gluten.", 3500, 20, 6, "Individual", false, false, c6);
            seedProd("PV001", "Torta Vegana de Chocolate", "Torta de chocolate humeda y deliciosa sin productos de origen animal.", 50000, 10, 3, "Circular", true, true, c7);
            seedProd("PV002", "Galletas Veganas de Avena", "Crujientes y sabrosas galletas veganas de avena.", 4500, 25, 8, "Individual", false, false, c7);
            seedProd("TE001", "Torta Especial de Cumpleanos", "Disenada especialmente para celebraciones con mensajes unicos.", 55000, 8, 3, "Circular", false, true, c8);
            seedProd("TE002", "Torta Especial de Boda", "Elegante y deliciosa torta disenada para bodas.", 60000, 2, 3, "Circular", false, true, c8);
        }

        if (usuarioRepo.count() == 0) {
            seedUser("19011022K", "Camila", "Rojas Fuentes", "admin@duoc.cl", "admin123", LocalDate.of(1988, 5, 14), Rol.ADMINISTRADOR, "Santiago", "Av. Libertador Bernardo OHiggins 1450", "");
            seedUser("165432109", "Matias", "Gomez Vera", "vendedor@profesor.duoc.cl", "venta123", LocalDate.of(1992, 9, 20), Rol.VENDEDOR, "Providencia", "Av. Providencia 2210", "");
            seedUser("112223339", "Elena", "Silva Morales", "cliente@gmail.com", "cli123", LocalDate.of(1968, 12, 2), Rol.CLIENTE, "Quinta Normal", "Av. San Pablo 4120", "FELICES50");
        }
    }

    private void seedProd(String cod, String nombre, String desc, int precio, int stock, int critico,
                          String tipo, boolean oferta, boolean pers, Categoria cat) {
        Producto p = new Producto();
        p.setCodigo(cod);
        p.setNombre(nombre);
        p.setDescripcion(desc);
        p.setPrecio(BigDecimal.valueOf(precio));
        p.setStock(stock);
        p.setStockCritico(critico);
        p.setTipoTorta(tipo);
        p.setEnOferta(oferta);
        p.setPersonalizable(pers);
        p.setCategoria(cat);
        productoRepo.save(p);
    }

    private void seedUser(String run, String nombre, String apellidos, String correo, String rawPass,
                          LocalDate nac, Rol rol, String comuna, String direccion, String promo) {
        Usuario u = new Usuario();
        u.setRun(run);
        u.setNombre(nombre);
        u.setApellidos(apellidos);
        u.setCorreo(correo);
        u.setPassword(passwordEncoder.encode(rawPass));
        u.setFechaNacimiento(nac);
        u.setRol(rol);
        u.setRegion("Región Metropolitana de Santiago");
        u.setComuna(comuna);
        u.setDireccion(direccion);
        u.setCodigoPromo(promo);
        usuarioRepo.save(u);
    }
}

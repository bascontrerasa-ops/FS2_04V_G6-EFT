package cl.duoc.pasteleria.repository;

import cl.duoc.pasteleria.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, String> {
    List<Producto> findByCategoriaId(Long categoriaId);
    List<Producto> findByEnOfertaTrue();

    @Query("SELECT p FROM Producto p WHERE p.stockCritico IS NOT NULL AND p.stock <= p.stockCritico")
    List<Producto> findStockCritico();
}

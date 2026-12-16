package pe.edu.estudiantes.config;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;
import java.util.Arrays;

/** Permite llamadas desde los dominios concretos del frontend. */
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Value("${app.cors.allowed-origins}") private String allowedOrigins;
    @Override public void addCorsMappings(CorsRegistry registry) {
        // Lee los orígenes configurados y no utiliza comodín (*).
        String[] origins=Arrays.stream(allowedOrigins.split(",")).map(String::trim).filter(s->!s.isEmpty()).toArray(String[]::new);
        registry.addMapping("/api/**").allowedOrigins(origins)
                .allowedMethods("GET","POST","PUT","DELETE","OPTIONS")
                .allowedHeaders("Content-Type","Accept");
    }
}

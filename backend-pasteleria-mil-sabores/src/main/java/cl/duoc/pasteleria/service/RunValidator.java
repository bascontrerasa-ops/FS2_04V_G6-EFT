package cl.duoc.pasteleria.service;

public final class RunValidator {
    private RunValidator() {}

    public static boolean esRunValido(String runRaw) {
        if (runRaw == null) return false;
        String limpio = runRaw.trim().toUpperCase();
        if (!limpio.matches("^[0-9]{6,8}[0-9K]$")) return false;
        String cuerpo = limpio.substring(0, limpio.length() - 1);
        char dv = limpio.charAt(limpio.length() - 1);

        int suma = 0;
        int multiplo = 2;
        for (int i = cuerpo.length() - 1; i >= 0; i--) {
            suma += Character.getNumericValue(cuerpo.charAt(i)) * multiplo;
            multiplo = (multiplo == 7) ? 2 : multiplo + 1;
        }
        int resto = 11 - (suma % 11);
        char esperado = (resto == 11) ? '0' : (resto == 10 ? 'K' : (char) ('0' + resto));
        return dv == esperado;
    }

    public static boolean esCorreoPermitido(String correo) {
        if (correo == null) return false;
        String c = correo.trim().toLowerCase();
        return c.endsWith("@duoc.cl") || c.endsWith("@profesor.duoc.cl") || c.endsWith("@gmail.com");
    }
}

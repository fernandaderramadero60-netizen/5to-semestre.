<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario</title>
</head>
<body>
  <form action="Datos.php" method="post">
    <table>
        <tr>
        <td><label for="nombre">Nombre</label></td>
        <td><input type="text" name="nombre" id="Nombre" required></td>
      </tr>
      <tr>
        <td><label for="edad">Edad</label></td>
        <td><input type="number" name="edad" id="edad" required></td>
      </tr>
      <tr>
        <td><label for="especialidad">Especialidad</label></td>
        <td>
          <select name="especialidad" id="" required>
            <option value="1">Programacion</option>
            <option value="2">Soporte</option>
            <option value="3">Ofimatica</option>
          </select>
        </td>
      </tr>
      <tr>
        <td><label for="email">Email</label></td>
        <td><input type="email" name="email" id="email"></td>
      </tr>
      <tr>
        <td>&nbsp;</td>
        <td><input type="submit" value="Enviar"></td>
      </tr>
    </table>
  </form>
  
</body>
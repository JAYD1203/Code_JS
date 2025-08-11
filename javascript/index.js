
// --------------- VERIFICACION DE DATOS ----------------------- 

const usuarios = [
  { nombre: 'Ana', contrasena: 'ana123' },
  { nombre: 'Luis', contrasena: 'luis123' },
  { nombre: 'Maria', contrasena: 'maria123' }
];

function verificarPassword(nombreUsuario, contrasenaIngresada) {
  let i = 0;
  let usuarioEncontrado = null;

  while (i < usuarios.length) {
    if (usuarios[i].nombre === nombreUsuario && usuarios[i].contrasena === contrasenaIngresada) {
      usuarioEncontrado = usuarios[i];
      console-console.log(`Acceso concedido. ¡Bienvenido/a, ${usuarioEncontrado.nombre}!`);
      break;
    }
    i++;
  }
  if (usuarioEncontrado) {
    return `Acceso concedido. ¡Bienvenido/a, ${usuarioEncontrado.nombre}!`;
  } else {
    console.log('Acceso denegado. Usuario o contraseña incorrectos.');
    return 'Acceso denegado. Usuario o contraseña incorrectos.';
  }
}

const nombreIngresado = prompt('Ingrese su nombre de usuario:');
const contrasenaIngresada = prompt('Ingrese su contraseña:');
const resultado = verificarPassword(nombreIngresado, contrasenaIngresada);
alert(resultado);

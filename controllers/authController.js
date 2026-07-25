const users = require("../data/users");

//registrar usuario

const register = (req, res) => {
  const { usuario, password } = req.body;

  //validar campos
  if (!usuario || !password) {
    return res.status(400).json({
      mensaje: "Debe enviar usuario y contraseña",
    });
  }

  // Verificar si el usuario ya existe
  const existe = users.find((user) => user.usuario === usuario);

  if (existe) {
    return res.status(409).json({
      mensaje: "El usuario ya existe.",
    });
  }

  // Crear usuario
  const nuevoUsuario = {
    id: users.length + 1,
    usuario,
    password,
  };

  users.push(nuevoUsuario);

  res.status(201).json({
    mensaje: "Usuario registrado correctamente.",
    usuario: nuevoUsuario,
  });
};

//LOGIN
const login = (req, res) => {
  const { usuario, password } = req.body;

  // Validar que lleguen los datos
  if (!usuario || !password) {
    return res.status(400).json({
      mensaje: "Debe enviar usuario y contraseña.",
    });
  }

  // Buscar el usuario
  const usuarioEncontrado = users.find(
    (user) => user.usuario === usuario && user.password === password,
  );

  // Validar autenticación
  if (!usuarioEncontrado) {
    return res.status(401).json({
      mensaje: "Error en la autenticación.",
    });
  }

  // Respuesta correcta
  res.status(200).json({
    mensaje: "Autenticación satisfactoria.",

    usuario: {
      id: usuarioEncontrado.id,
      usuario: usuarioEncontrado.usuario,
    },
  });
};

module.exports = {
  register,
  login,
};

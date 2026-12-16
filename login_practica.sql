-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 16-12-2026 a las 04:14:58
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `login_practica`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(150) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `rol` varchar(30) NOT NULL,
  `registro` varchar(20) DEFAULT NULL,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `correo`, `contrasena`, `rol`, `registro`, `creado_en`) VALUES
(1, 'Administrador', 'admin@correo.com', '$2b$10$MXnPNQ2YZ7IN/z5rzOGE3OHZwjmBgghpnX9ZhNP5DExVoF6a8K46y', 'Administrador', NULL, '2026-12-16 03:02:21'),
(2, 'Sofia Pacheco', 'sofia@ceti.mx', '$2b$10$MOpYh/BBAxIT0JYvboViPuam07yaFZDJMHA7Iki9VGooqKPzXI.za', 'Alumna', '23300101', '2026-12-16 03:02:21'),
(3, 'Osvaldo Cosio', 'osvaldo@ceti.mx', '$2b$10$SEIdbeP2U2BiAPw6ayX7SuX6R6fqJeaI8s5Fx1EnETmdNZ7vAc30y', 'Alumno', '23300102', '2026-12-16 03:02:21'),
(4, 'Natalia Nava', 'natalia@ceti.mx', '$2b$10$fwf187uZLOgzGqQFIc4Iz.PJlthUzbHdQ.GNwr57zya0eyvoQmR3e', 'Alumna', '23300103', '2026-12-16 03:02:21'),
(5, 'Paulo Hernandez', 'paulo@ceti.mx', '$2b$10$Khlx24VQ5NEvQxVwBRIBJe0rJT.bX1weGIGPAk0QgNBgBkMXMdowy', 'Alumno', '23300104', '2026-12-16 03:02:21'),
(6, 'Maria Cervantes', 'maria@ceti.mx', '$2b$10$5V85Nx3PyagdjwRIImNBv.GJZZOIDDxbpF9og.nDKBPkN.Q04KPgK', 'Alumna', '23300105', '2026-12-16 03:02:21');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`),
  ADD UNIQUE KEY `registro` (`registro`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

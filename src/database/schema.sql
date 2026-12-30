-- Estrutura da tabela usada pela API (dados não incluídos).
CREATE TABLE `imoveis` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `linkImovel` text DEFAULT NULL,
  `address` varchar(300) DEFAULT NULL,
  `neighbor` varchar(100) DEFAULT NULL,
  `area` varchar(10) DEFAULT NULL,
  `type` varchar(60) DEFAULT NULL,
  `room` varchar(10) DEFAULT NULL,
  `bathroom` varchar(10) DEFAULT NULL,
  `garage` varchar(10) DEFAULT NULL,
  `price` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

import Localidade from "../models/Localidade.js";
import User from "../models/User.js";

export const createLocalidade = async (req, res) => {
  const { nome: entrada, estado, pais, usuario } = req.body ?? {};
  const nome = typeof entrada === "string" ? entrada.trim() : "";
  if (!nome || !usuario) {
    return res.status(400).json({ message: "Informe a localidade e o usuário." });
  }
  try {
    if (!(await User.exists({ _id: usuario }))) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }
    const existingLocalidade = await Localidade.findOne({
      nome,
      usuario,
    }).collation({ locale: "pt", strength: 2 });
    if (existingLocalidade) {
      return res.status(409).json({
        message: "Localidade já adicionada por este usuário.",
        localidade: existingLocalidade,
      });
    }

    const localidade = await Localidade.create({ nome, estado, pais, usuario });
    await User.findByIdAndUpdate(usuario, {
      $push: { cidades: localidade._id },
    });

    res.status(201).json(localidade);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLocalidades = async (req, res) => {
  const { userId } = req.params;
  try {
    const localidades = await Localidade.find({ usuario: userId }).populate(
      "alertas"
    );
    res.status(200).json(localidades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

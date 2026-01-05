const { 
  getAdvertisementList, 
  getAdvertisementById,
  createAdvertisement,
  removeAdvertisement,
} = require('../services/advertisements');

const advertisementsController = async (req, res) => {
  const advertisements = await getAdvertisementList(req.query);

  return res.status(200).json({
    data: advertisements.map(item => ({
      id: item.id,
      shortTitle: item.shortTitle,
      description: item.description,
      images: item.images,
      user: item.user,
      createdAt: item.createdAt
    })),
    status: "ok"
  })
}

const advertisementByIdController = async (req, res) => {
  const advertisement = await getAdvertisementById(req.params.id);

  if(!advertisement){
    return res.status(404).json({
      error: "Объявление не найдено",
      status: "error"
    })
  }

  return res.status(200).json({
    data: {
      id: advertisement.id,
      shortTitle: advertisement.shortTitle,
      description: advertisement.description,
      images: advertisement.images,
      user: advertisement.user,
      createdAt: advertisement.createdAt,
    },
    status: 'ok'
  })
}

const advertisementCreateController = async (req, res) => {
  const { shortTitle, description } = req.body;
  
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      error: "Файлы не загружены",
      status: "error"
    });
  }

  if (!req.user) {
    return res.status(401).json({
      error: "Вы не авторизованы",
      status: "error"
    });
  }

  const advertisement = await createAdvertisement({
    shortTitle,
    description,
    images: req.files.map(file => file.path),
    user: req.user.id,
  })

  return res.status(201).json({
    data: {
      id: advertisement.id,
      shortTitle: advertisement.shortTitle,
      description: advertisement.description,
      images: advertisement.images,
      user: advertisement.user,
      createdAt: advertisement.createdAt,
    },
    status: "ok",
  })
}

const advertisementRemoveByIdController = async (req, res) => {
  const advertisement = await getAdvertisementById(req.params.id);

  if (!req.user) {
    return res.status(401).json({
      error: "Вы не авторизованы",
      status: "error"
    });
  }

  if(req.user.id !== advertisement.user.id) {
    return res.status(403).json({
      error: "Доступ запрещен",
      status: "error"
    });
  }

  await removeAdvertisement(req.params.id);

  return res.status(200).json({
    status: "ok",
  })
}


module.exports = { 
  advertisementsController,
  advertisementByIdController,
  advertisementCreateController,
  advertisementRemoveByIdController,
};

const AdvertisementModel = require('../models/advertisements')

const getAdvertisementList = async (params) => {
  return AdvertisementModel.find({...params, isDeleted: false }).populate('user', ['id', 'name']);
}

const getAdvertisementById = async (id) => {
  return AdvertisementModel.findById(id).populate('user', ['id', 'name']);
}

const createAdvertisement = async (data) => {
  return (await AdvertisementModel.create(data)).populate('user', ['id', 'name']);
}

const removeAdvertisement = async (id) => {
  return AdvertisementModel.updateOne({ _id: id }, { $set: { isDeleted: true } });
}


module.exports = {
  getAdvertisementList,
  getAdvertisementById,
  createAdvertisement,
  removeAdvertisement,
}
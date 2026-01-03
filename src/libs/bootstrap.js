const mongoose = require('mongoose');


async function bootstrap(server, urlDB, port) {
  try {
    await mongoose.connect(urlDB);
    server.listen(port, () => console.log(`Server is running on port ${port}`));
  } catch (error) {
    console.log(error);
  }
}

module.exports = bootstrap
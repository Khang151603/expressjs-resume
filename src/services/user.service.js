module.exports = {
  findAll: async (req, res) => {
    // interactive with db query
    const data = [
      { id: 1, name: 'tony' },
      { id: 2, name: 'khang' },
    ]
    return data;
  }
};
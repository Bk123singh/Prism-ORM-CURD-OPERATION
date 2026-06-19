const prisma = require('../config/database');

const getUsers = async (req, res) => {
  try {
    const users = await prisma.instagramUser.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users', details: error.message });
  }
};

const getUserById = async (req, res) => {
  const id = Number(req.params.id);
  try {
    const user = await prisma.instagramUser.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user', details: error.message });
  }
};

const createUser = async (req, res) => {
  const { name, email, mobile, username, bio, website } = req.body;
  try {
    const user = await prisma.instagramUser.create({
      data: { name, email, mobile, username, bio, website }
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user', details: error.message });
  }
};

const updateUser = async (req, res) => {
  const id = Number(req.params.id);
  const { name, email, mobile, username, bio, website } = req.body;
  try {
    const user = await prisma.instagramUser.update({
      where: { id },
      data: { name, email, mobile, username, bio, website }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user', details: error.message });
  }
};

const deleteUser = async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.instagramUser.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user', details: error.message });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};

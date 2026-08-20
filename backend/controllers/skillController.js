const Skill = require('../models/Skill');

exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find({});
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createSkill = async (req, res) => {
  const { name, category } = req.body;
  try {
    const skillExists = await Skill.findOne({ name });
    if (skillExists) {
      return res.status(400).json({ message: 'Skill already exists' });
    }
    const skill = await Skill.create({ name, category });
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

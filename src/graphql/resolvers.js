const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Employee = require("../models/Employee");

const resolvers = {
  Query: {
    health: () => "OK - GraphQL is running",

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error("Invalid credentials");

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) throw new Error("Invalid credentials");

      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return { message: "Login successful", token, user };
    },

    getAllEmployees: async () => {
      return await Employee.find();
    },

    searchEmployeeByEid: async (_, { eid }) => {
      return await Employee.findById(eid);
    },

    searchEmployeesByDesignationOrDepartment: async (_, { keyword }) => {
      return await Employee.find({
        $or: [
          { designation: { $regex: keyword, $options: "i" } },
          { department: { $regex: keyword, $options: "i" } }
        ]
      });
    }
  },

  Mutation: {
    signup: async (_, { username, email, password }) => {
      const existingUser = await User.findOne({ $or: [{ email }, { username }] });
      if (existingUser) throw new Error("User already exists");

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({ username, email, password: hashedPassword });
      await newUser.save();

      return { message: "Signup successful", token: null, user: newUser };
    },

    addEmployee: async (_, args) => {
      // salary rule (extra guard)
      if (args.salary < 1000) {
        throw new Error("Salary must be at least 1000");
      }

      // unique email rule
      const existing = await Employee.findOne({ email: args.email });
      if (existing) {
        throw new Error("Employee email already exists");
      }

      const employee = new Employee({
        ...args,
        date_of_joining: new Date(args.date_of_joining)
      });

      await employee.save();

      return { message: "Employee added successfully", employee };
    }
  }
};

module.exports = { resolvers };
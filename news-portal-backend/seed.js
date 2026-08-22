import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import News from "./models/News.js";

dotenv.config();

const sampleNews = [
  {
    title: "Global Tech Summit Kicks Off in Dhaka",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    content:
      "Leaders from across the world gathered to discuss the future of AI, robotics, and sustainable technology in a landmark summit...",
  },
  {
    title: "National Cricket Team Secures Historic Win",
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800",
    content:
      "In a thrilling finish, the national side chased down a record total to claim a memorable victory in front of a packed stadium...",
  },
  {
    title: "New Economic Policy Aims to Boost Startups",
    category: "Business",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    content:
      "The government announced a new set of incentives designed to support small businesses and encourage entrepreneurship nationwide...",
  },
  {
    title: "Breakthrough in Renewable Energy Storage",
    category: "Science",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
    content:
      "Researchers have unveiled a new battery technology that could dramatically reduce the cost of storing solar and wind energy...",
  },
  {
    title: "Film Festival Celebrates Independent Cinema",
    category: "Entertainment",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    content:
      "This year's festival showcased dozens of independent films from emerging directors, drawing record crowds and critical acclaim...",
  },
  {
    title: "Health Officials Launch Wellness Campaign",
    category: "Health",
    image:
      "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800",
    content:
      "A nationwide campaign encouraging regular exercise and balanced nutrition was launched today with support from local clinics...",
  },
  {
    title: "City Unveils Ambitious Green Transport Plan",
    category: "Environment",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800",
    content:
      "Officials revealed plans for expanded bike lanes, electric buses, and pedestrian zones to cut emissions across the metro area...",
  },
];

const importData = async () => {
  try {
    await connectDB();

    // Ensure a demo author exists
    let author = await User.findOne({ email: "demo@newsportal.com" });
    if (!author) {
      author = await User.create({
        name: "Demo Author",
        email: "demo@newsportal.com",
        password: "123456",
        bio: "Staff writer at News Portal.",
      });
    }

    await News.deleteMany();
    const withAuthor = sampleNews.map((n) => ({ ...n, author: author._id }));
    await News.insertMany(withAuthor);

    console.log("✅ Sample data imported!");
    console.log("   Demo login → demo@newsportal.com / 123456");
    process.exit();
  } catch (error) {
    console.error(`❌ ${error.message}`);
    process.exit(1);
  }
};

importData();

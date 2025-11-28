// Import your project images from the assets folder
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

// Array of project objects
// Each object has:
// - id: unique identifier
// - title: name of the collection/project
// - description: details about the project
// - img: imported image variable
const projects = [
  {
    id: 1,
    title: "Spring Blossom Collection",
    description: "Lightweight silks and flowing silhouettes inspired by spring. Perfect for daytime events and casual elegance.",
    img: project1, // imported image reference
  },
  {
    id: 2,
    title: "Urban Tailoring",
    description: "Sharp lines, functional pockets, and modern fabrics. Designed for the city professional who loves style and comfort.",
    img: project2,
  },
  {
    id: 3,
    title: "Evening Luxe",
    description: "Glamour meets comfort — gowns with relaxed structure, ideal for evening parties and special occasions.",
    img: project3,
  },
];

// Export as default so it can be imported without { } in other components
export default projects;

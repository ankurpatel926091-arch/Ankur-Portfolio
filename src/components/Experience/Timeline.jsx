import TimelineCard from "./TimelineCard";

const experienceData = [
  {
    year: "Present",
    current: true,
    title: "MERN Stack Developer",
    company: "Code Crafter Web Solution",
    description:
      "Currently working as a MERN Stack Developer, building scalable full-stack web applications, REST APIs, and responsive user interfaces using MongoDB, Express.js, React, and Node.js.",
  },
  {
    year: "2026",
    title: "Freelance Developer",
    company: "Personal Projects",
    description:
      "Developed portfolio websites, e-commerce platforms and full-stack web applications with modern UI/UX.",
  },
  {
    year: "2025",
    title: "MERN Stack Intern",
    company: "Digi Coder",
    description:
      "Worked on real-world MERN applications using React, Node.js, Express and MongoDB. Built responsive interfaces and REST APIs.",
  },
];

const Timeline = () => {
  return (
    <div className="space-y-6">
      {experienceData.map((item, index) => (
        <TimelineCard
          key={index}
          year={item.year}
          current={item.current}
          title={item.title}
          company={item.company}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default Timeline;

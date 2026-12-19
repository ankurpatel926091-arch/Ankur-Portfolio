import SkillCard from "./SkillCard";

const SkillCategory = ({ title, skills }) => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-[#111111] mb-6 flex items-center gap-2.5">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--accent)" }}></span>
        {title}
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {skills.map((skill, index) => (
          <SkillCard
            key={index}
            icon={skill.icon}
            title={skill.title}
            level={skill.level}
          />
        ))}
      </div>
    </div>
  );
};

export default SkillCategory;

import "./Team.css";

const teamMembers = [
  {
    image: "/images/team/01.jpg",
    name: "Jonas Petrauskas",
    role: "Frontend Developer",
  },
  {
    image: "/images/team/02.jpg",
    name: "Tomas Jankauskas",
    role: "UI / UX Designer",
  },
  {
    image: "/images/team/03.jpg",
    name: "Aistė Kazlauskaitė",
    role: "Project Manager",
  },
  {
    image: "/images/team/04.jpg",
    name: "Laura Vaitkutė",
    role: "React Developer",
  },
];

function Team() {
  return (
    <section id="team" className="team">
      <h2 className="section-title">MEET THE TEAM</h2>
      <div className="title-line"></div>
      <p className="section-subtitle">
        Komanda, kuri kuria modernius React puslapius.
      </p>

      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.image} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;

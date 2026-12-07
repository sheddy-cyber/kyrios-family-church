import Reveal from "./Reveal";

export const pastors = [
  {
    title: "Reverend",
    name: "Isaac Daniel",
    role: "Founder & Senior Pastor",
    bio: "Rev. Isaac founded Kyrios Family Church in 2019 with a burning passion to raise a people who walk in the fullness of life that Christ offers. He leads with humility, vision, and deep love for the Word.",
  },
  {
    title: "Pastor",
    name: "Bisola Daniel",
    role: "Pastor & Head of Choir",
    bio: "Pastor Bisola serves as co-pastor and leads the worship team, creating an atmosphere of genuine encounter with God each week. Her warmth and care are the heartbeat of the congregation.",
  },
];

/** Rev. Isaac Daniel and Pastor Bisola Daniel, set side by side like a masthead. */
export default function Pastors() {
  return (
    <div className="pastors">
      {pastors.map((p, i) => (
        <Reveal key={p.name} className="pastor" delay={i * 120}>
          <h3>
            <span className="pastor-title">{p.title}</span>
            <span className="pastor-name">{p.name}</span>
          </h3>
          <p className="label pastor-role">{p.role}</p>
          <div className="body-copy">
            <p>{p.bio}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

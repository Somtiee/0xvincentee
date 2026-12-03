const capabilities = [
  {
    title: "Frontend engineering",
    description: "Responsive interfaces for complex workflows, with clear feedback and accessible controls.",
    stack: "React, Next.js, TypeScript",
  },
  {
    title: "Backend & data systems",
    description: "Data models and validation for applications that need to keep records private and consistent.",
    stack: "Node.js, PostgreSQL, Zod",
  },
  {
    title: "AI applications",
    description: "Creative workflows that give people control over the steps between input and output.",
    stack: "Python, SDXL, IndexedDB",
  },
  {
    title: "Developer infrastructure",
    description: "Tools that make release checks and technical decisions easier to inspect and share.",
    stack: "TypeScript, Web Crypto, viem",
  },
  {
    title: "Web3 engineering",
    description: "On-chain integrations for specific tasks, from recording a claim to checking file access.",
    stack: "Solidity, Sui Move, QoreChain SDK",
  },
];

export function Capabilities() {
  return (
    <section className="capabilities" aria-labelledby="capabilities-title">
      <div className="section-heading">
        <h2 id="capabilities-title">What I work with</h2>
      </div>
      <dl className="capabilities-list">
        {capabilities.map(({ title, description, stack }) => (
          <div className="capability" key={title}>
            <dt>{title}</dt>
            <dd>
              <span>{description}</span>
              <small>{stack}</small>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

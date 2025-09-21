import Image from "next/image";

// Server-Side Rendering (SSR) function
export async function getServerSideProps() {
  const projects = [
    { id: 1, name: "Portfolio Website", tech: "Next.js", image: "/project1.png" },
    { id: 2, name: "Todo App", tech: "React + Redux", image: "/project2.png" },
  ];

  return { props: { projects } };
}

// Page Component
export default function Projects({ projects }) {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Projects (SSR)</h1>
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        gap: "20px", 
        flexWrap: "wrap", 
        marginTop: "20px" 
      }}>
        {projects.map((p) => (
          <div 
            key={p.id} 
            style={{ 
              width: "300px", 
              border: "1px solid #ddd", 
              borderRadius: "10px", 
              padding: "10px" 
            }}
          >
            <Image 
              src={p.image} 
              alt={p.name} 
              width={300} 
              height={200} 
              style={{ borderRadius: "10px" }} 
            />
            <h3>{p.name}</h3>
            <p>Built with {p.tech}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


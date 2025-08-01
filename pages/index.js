import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <h1>Hello, I'm Justin 👋</h1>
      <p>Welcome to my personal portfolio website.</p>

      <h2>🌟 What I Do</h2>
      <p>
        I'm a student and developer interested in building useful software
        systems. I enjoy working with technologies like JavaScript, Python, and
        MySQL to create web applications.
      </p>

      <h2>🚀 What You’ll Find Here</h2>
      <ul>
        <li>📄 Learn more <strong>about me</strong></li>
        <li>🛠️ See some of my <strong>projects</strong></li>
        <li>📬 Get in touch through my <strong>contact</strong> page</li>
      </ul>
    </Layout>
  );
}

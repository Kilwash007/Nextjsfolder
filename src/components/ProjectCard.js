import Image from "next/image";
import styles from "../styles/ProjectCard.module.css";

export default function ProjectCard({ title, description, image }) {
  return (
    <div className={styles.card}>
      <Image
        src="/images/project1.jpg"
        width={400}
        height={250}
        alt="Project 1"
      />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

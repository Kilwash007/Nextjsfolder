import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";
import Image from "next/image";

export const metadata = {
  title: "My Portfolio",
};

export default function Home() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome to My Portfolio</h1>
        <Image
          src="/images/profile.jpg" // Path is relative to /public/images/
          alt="Profile Picture"
          width={150}
          height={150}
        />
        <p>I am a frontend developer passionate about React and Next.js</p>
      </div>
      <Footer />
    </>
  );
}

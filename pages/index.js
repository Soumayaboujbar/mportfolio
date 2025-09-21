import Image from "next/image";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Image
        src="/profile.jpeg"
        alt="Profile"
        width={150}
        height={150}
        className={styles.profileImage}
      />
      <h1 className={styles.title}>Hello, I'm Sara</h1>
      <p className={styles.subtitle}>Web Developer | Designer | Creator</p>
    </div>
  );
}


import styles from "./SplitText.module.css";

export default function SplitText({ title, description }: any) {
  return (
    <section className={styles.split}>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

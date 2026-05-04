import styles from "./LogoStrip.module.css";

export default function LogoStrip({ title, logos }: any) {
  return (
    <section className={styles.wrapper}>
      <p className={styles.title}>{title}</p>
      <div className={styles.logos}>
        {logos.map((logo: string, i: number) => (
          <span key={i}>{logo}</span>
        ))}
      </div>
    </section>
  );
}
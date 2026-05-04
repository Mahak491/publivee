import styles from "./FeatureGrid.module.css";

type Props = {
  title?: string;
  description?: string;
  items: { title: string; description: string }[];
};

export default function FeatureGrid({ title, description, items }: Props) {
  return (
    <section className={styles.wrapper}>
      <div className={styles.top}>
        <div>
          <p className={styles.tag}>THE PLATFORM</p>
          <h2 className={styles.heading}>
            Every tool your newsroom <span>demands.</span>
          </h2>
        </div>

        <p className={styles.desc}>{description}</p>
      </div>
      <div className={styles.grid}>
        {items.map((item, i) => (
          <div key={i} className={styles.card}>
            <span className={styles.number}>
              {String(i + 1).padStart(2, "0")}
            </span>

            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
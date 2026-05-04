import styles from "./Stories.module.css";

type Story = {
  name: string;
  metric: string;
  metricLabel: string;
  description: string;
};

type Props = {
  tag: string;
  title: string;
  highlight?: string;
  cta: { label: string };
  items: Story[];
};

export default function Stories({
  tag,
  title,
  highlight,
  cta,
  items
}: Props) {
  const renderTitle = () => {
    if (!highlight) return title;
    const parts = title.split(highlight);

    return (
      <>
        {parts[0]}
        <span className={styles.highlight}>{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section className={styles.wrapper}>

      <div className={styles.header}>
        <div>
          <p className={styles.tag}>{tag}</p>
          <h2 className={styles.title}>{renderTitle()}</h2>
        </div>

        <button className={styles.cta}>{cta.label}</button>
      </div>

      <div className={styles.grid}>
        {items.map((item, i) => (
          <div key={i} className={styles.card}>
            <h4 className={styles.name}>{item.name}</h4>

            <div className={styles.metric}>
              <span className={styles.metricValue}>{item.metric}</span>
              <p className={styles.metricLabel}>{item.metricLabel}</p>
            </div>

            <div className={styles.divider} />

            <p className={styles.desc}>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
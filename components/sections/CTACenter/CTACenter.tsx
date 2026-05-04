import styles from "./CTACenter.module.css";

type Action = {
  label: string;
  variant: "primary" | "secondary";
};

type Props = {
  tag: string;
  title: string;
  highlight?: string;
  description: string;
  actions: Action[];
  footnote: string;
};

export default function CTACenter({
  tag,
  title,
  highlight,
  description,
  actions,
  footnote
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
      <p className={styles.tag}>{tag}</p>

      <h2 className={styles.title}>{renderTitle()}</h2>

      <p className={styles.desc}>{description}</p>

      <div className={styles.actions}>
        {actions.map((btn, i) => (
          <button
            key={i}
            className={
              btn.variant === "primary"
                ? styles.primaryBtn
                : styles.secondaryBtn
            }
          >
            {btn.label}
          </button>
        ))}
      </div>

      <p className={styles.footnote}>{footnote}</p>
    </section>
  );
}
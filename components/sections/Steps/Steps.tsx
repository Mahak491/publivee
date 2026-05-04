import styles from "./Steps.module.css";

type Step = {
  number: string;
  title: string;
  description: string;
};

type Props = {
  tag: string;
  title: {
    main: string;
    highlight: string;
  };
  steps: Step[];
};

export default function Steps({ tag, title, steps }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        <div className={styles.header}>
          <p className={styles.tag}>{tag}</p>

          <h2 className={styles.heading}>
            {title.main} <br />
            <span>{title.highlight}</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {steps.map((step, i) => (
            <div key={i} className={styles.card}>
              
              <div className={styles.numberBox}>
                {step.number}
              </div>

              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardDesc}>{step.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
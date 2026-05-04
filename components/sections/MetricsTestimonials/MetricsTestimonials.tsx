import styles from "./MetricsTestimonials.module.css";

type Metric = {
  value: string;
  text: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

type Props = {
  title: string;
  description: string;
  metrics: Metric[];
  testimonials: Testimonial[];
};

export default function MetricsTestimonials({
  title,
  description,
  metrics,
  testimonials
}: Props) {
  return (
    <section className={styles.wrapper}>
      {/* LEFT SIDE */}
      <div className={styles.left}>
        <h2 className={styles.title}>
          The numbers behind the <span>headlines.</span>
        </h2>

        <p className={styles.desc}>{description}</p>

        <div className={styles.metrics}>
          {metrics.map((m, i) => (
            <div key={i} className={styles.metricRow}>
              <span className={styles.metricValue}>{m.value}</span>
              <span className={styles.metricText}>{m.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.right}>
        {testimonials.map((t, i) => (
          <div key={i} className={styles.testimonial}>
            <p className={styles.quote}>“{t.quote}”</p>

            <div className={styles.author}>
              <div className={styles.avatar}>{t.initials}</div>
              <div>
                <p className={styles.name}>{t.name}</p>
                <p className={styles.role}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
import styles from "./Hero.module.css";

type HeroProps = {
  title: string;
  highlight: string;
  description: string;
  cta: { label: string; variant: string }[];
  stats: { label: string; value: string; change: string }[];
};

export default function Hero({
  title,
  highlight,
  description,
  cta,
  stats,
}: HeroProps) {
  return (
    <section className={styles.hero}>
      
  
      <div className={styles.navbar}>
        <div className={styles.logo}>Publive</div>

        <div className={styles.navLinks}>
          <span>PLATFORM</span>
          <span>SOLUTIONS</span>
          <span>PUBLISHERS</span>
          <span>PRICING</span>
        </div>

        <button className={styles.navBtn}>REQUEST DEMO</button>
      </div>

      <div className={styles.container}>
        
  
        <div className={styles.left}>
          <p className={styles.tag}>CONTENT DELIVERY INFRASTRUCTURE</p>

          <h1 className={styles.title}>
            {title} <br />
            <span className={styles.highlight}>{highlight}</span>
          </h1>

          <p className={styles.desc}>{description}</p>

          <div className={styles.cta}>
            {cta.map((btn, i) => (
              <button
                key={i}
                className={
                  btn.variant === "primary"
                    ? styles.primary
                    : styles.secondary
                }
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

    
        <div className={styles.right}>
          <div className={styles.gridOverlay}></div>

          {stats.map((s, i) => (
            <div key={i} className={`${styles.card} ${styles[`card${i}`]}`}>
              <p className={styles.cardLabel}>{s.label}</p>
              <h3>{s.value}</h3>
              <span className={styles.cardChange}>{s.change}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
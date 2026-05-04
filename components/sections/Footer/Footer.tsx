import styles from "./Footer.module.css";

type Column = {
  title: string;
  links: string[];
};

type Props = {
  brand: {
    name: string;
    description: string;
  };
  columns: Column[];
  bottom: {
    copyright: string;
    links: string[];
  };
};

export default function Footer({ brand, columns, bottom }: Props) {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <h3>{brand.name}</h3>
          <p>{brand.description}</p>
        </div>

        <div className={styles.columns}>
          {columns.map((col, i) => (
            <div key={i} className={styles.col}>
              <p className={styles.colTitle}>{col.title}</p>
              {col.links.map((link, j) => (
                <p key={j} className={styles.link}>
                  {link}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <p>{bottom.copyright}</p>

        <div className={styles.bottomLinks}>
          {bottom.links.map((link, i) => (
            <span key={i}>
              {link}
              {i !== bottom.links.length - 1 && " · "}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
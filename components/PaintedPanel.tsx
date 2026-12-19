import { getImageProps } from "next/image";
import styles from "./PaintedPanel.module.css";

type Props = {
  name: "meadow" | "lake";
  priority?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function PaintedPanel({ name, priority, className, children }: Props) {
  const common = { alt: "", sizes: "(max-width: 767px) 100vw, 1200px", priority };
  const { props: { srcSet: wide } } = getImageProps({ ...common, src: `/paintings/${name}-wide.webp`, width: 2400, height: 1350 });
  const { props: tall } = getImageProps({ ...common, src: `/paintings/${name}-tall.webp`, width: 1080, height: 1350 });
  return (
    <div className={`${styles.panel} ${className ?? ""}`}>
      <picture>
        <source media="(min-width: 768px)" srcSet={wide} />
        <img {...tall} className={styles.img} />
      </picture>
      {children}
    </div>
  );
}

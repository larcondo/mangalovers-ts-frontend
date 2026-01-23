import styles from "./index.module.css";

interface PageContainerProps {
  children?: React.ReactNode;
}

const PageContainer = ({ children }: PageContainerProps) => {
  return <div className={styles.pageContainer}>{children}</div>;
};

export default PageContainer;

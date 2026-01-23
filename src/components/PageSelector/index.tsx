import style from "./index.module.css";
import { Pagination } from "@/types";

interface PageSelectorProps {
  pagination: Pagination | null;
  start?: number;
  onClick: (p: number) => void;
}

const PageSelector = ({
  pagination,
  start = 1,
  onClick,
}: PageSelectorProps) => {
  if (!pagination || pagination.totalPages < 2) return null;

  const buttons = Array.from(
    Array(pagination.totalPages).keys(),
    (x) => x + start,
  );

  const decPage = () => {
    onClick(pagination.page > 1 ? pagination.page - 1 : 1);
  };

  const incPage = () => {
    onClick(
      pagination.page < pagination.totalPages
        ? pagination.page + 1
        : pagination.totalPages,
    );
  };

  return (
    <div className={`flex-row justify-center ${style.pagButtonContainer}`}>
      <button
        type="button"
        className={style.pagButton}
        onClick={decPage}
        disabled={pagination.page === 1}
      >
        &lt;
      </button>
      {buttons.map((b) => (
        <button
          type="button"
          key={b}
          onClick={() => onClick(b)}
          className={
            pagination.page === b
              ? `${style.pagButton} ${style.active}`
              : style.pagButton
          }
        >
          {b}
        </button>
      ))}
      <button
        type="button"
        className={style.pagButton}
        onClick={incPage}
        disabled={pagination.page === pagination.totalPages}
      >
        &gt;
      </button>
    </div>
  );
};

export default PageSelector;

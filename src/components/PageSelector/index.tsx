import "./index.css";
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
    (x) => x + start
  );

  const decPage = () => {
    onClick(pagination.page > 1 ? pagination.page - 1 : 1);
  };

  const incPage = () => {
    onClick(
      pagination.page < pagination.totalPages
        ? pagination.page + 1
        : pagination.totalPages
    );
  };

  return (
    <div className="flex-row justify-center pag-button-container">
      <button
        type="button"
        className="pag-button"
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
          className={pagination.page === b ? "pag-button active" : "pag-button"}
        >
          {b}
        </button>
      ))}
      <button
        type="button"
        className="pag-button"
        onClick={incPage}
        disabled={pagination.page === pagination.totalPages}
      >
        &gt;
      </button>
    </div>
  );
};

export default PageSelector;

import "./directory-item.styles.scss";
import { Link } from "react-router-dom";

const DirectoryItem = ({ category }) => {
  const { imageUrl, title, large } = category;
  console.log(large);
  return (
    <div className={`directory-item-container ${large ? "large" : ""}`}>
      <div
        className="background-image"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />
      <div className="body">
        <Link to={title}>
          <h2>{title}</h2>
        </Link>
        <p>Shop Now</p>
      </div>
    </div>
  );
};

export default DirectoryItem;

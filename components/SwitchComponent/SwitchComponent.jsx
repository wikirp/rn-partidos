import styles from "./SwitchComponent.module.scss";

const SwitchComponent = ({ id, checked, onToggle }) => {
  return (
    <label className={styles.switch}>
      <input type="checkbox" checked={checked} onChange={() => onToggle(id)} />
      <div className={styles.button}>
        <div className={styles.light}></div>
        <div className={styles.dots}></div>
        <div className={styles.characters}></div>
        <div className={styles.shine}></div>
        <div className={styles.shadow}></div>
      </div>
      ;
    </label>
  );
};

export default SwitchComponent;

import styles from "./ChoiceGroup.module.scss";

interface ChoiceGroupProps {
  legend: string;
  name: string;
  options: string[];
}

/** Pick one option. Native radio buttons styled as pills; the first is preselected. */
const ChoiceGroup = ({ legend, name, options }: ChoiceGroupProps) => (
  <fieldset className={styles.group}>
    <legend>{legend}</legend>
    <div className={styles.options}>
      {options.map((option, i) => (
        <label key={option}>
          <input type="radio" name={name} value={option} defaultChecked={i === 0} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

export default ChoiceGroup;

import "./checkbox.css";

interface Props {
  label: string;
}

export default ({ label }: Props) => {
  return (
    <div className="example" style={{ paddingBottom: ".5rem" }}>
      <label className="checkbox-button">
        <input
          type="checkbox"
          className="checkbox-button__input"
          id="choice1-1"
          name="choice1"
        />
        <span className="checkbox-button__control"></span>
        <span className="checkbox-button_label">{label}</span>
      </label>
    </div>
  );
};

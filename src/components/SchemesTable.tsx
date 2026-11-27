import { schemeRows } from "../data/timeline";

export function SchemesTable() {
  return (
    <section className="schemes" id="community" aria-label="Policy disparities">
      <p className="schemes__lede">
        While the Singapore government actively encourages family formation
        through various financial incentives and support schemes, many of these
        provisions{" "}
        <span className="mark">remain inaccessible to queer parents</span>. This
        further compounds the financial and systemic barriers they face in
        starting and raising a family of their own.{" "}
        <em className="schemes__hint">
          Below are some examples of these disparities
          <span className="intro__arrow" aria-hidden="true">
            ↓
          </span>
        </em>
      </p>

      <table className="compare">
        <thead>
          <tr>
            <th scope="col">Government scheme / initiative</th>
            <th scope="col">
              Is this accessible for queer parents in non-recognised marriages?
            </th>
          </tr>
        </thead>
        <tbody>
          {schemeRows.map((row, i) => (
            <tr key={`${row.scheme}-${i}`}>
              <td>
                <span className="compare__title">{row.scheme}</span>
                <span className="compare__detail">{row.detail}</span>
              </td>
              <td className="compare__answer">
                <strong>{row.answer.split(".")[0]}.</strong>
                {row.answer.includes(".")
                  ? row.answer.slice(row.answer.indexOf(".") + 1)
                  : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div id="readings" hidden />
    </section>
  );
}

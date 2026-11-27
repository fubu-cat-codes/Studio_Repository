import { schemeRows } from "../data/timeline";

export function SchemesTable() {
  return (
    <section className="schemes" id="community" aria-label="Policy disparities">
      <div className="schemes__lede-wrap">
        <p className="schemes__lede">
          While the Singapore government actively encourages family formation
          through various financial incentives and support schemes, many of these
          provisions{" "}
          <span className="mark">remain inaccessible to queer parents</span>.
          This further compounds the financial and systemic barriers they face in
          starting and raising a family of their own.
        </p>
        <p className="schemes__hint">
          Below are some examples of these disparities
          <span className="intro__arrow" aria-hidden="true">
            ↓
          </span>
        </p>
      </div>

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
          {schemeRows.map((row, i) => {
            const [no, ...rest] = row.answer.split(/(?<=\.)\s/);
            return (
              <tr key={`${row.scheme}-${i}`}>
                <td>
                  <span className="compare__title">{row.scheme}</span>
                  <span className="compare__detail">{row.detail}</span>
                </td>
                <td className="compare__answer">
                  <strong>{no}</strong>
                  {rest.length ? ` ${rest.join(" ")}` : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

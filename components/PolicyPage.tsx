import PageHero from "./PageHero";

export interface PolicySection { h: string; p?: string[]; list?: string[]; table?: string[][] }

export default function PolicyPage({ title, titleHi, updated, sections }: { title: string; titleHi: string; updated: string; sections: PolicySection[] }) {
  return (
    <>
      <PageHero title={title} titleHi={titleHi} text={`Last updated: ${updated}`} textHi={`अंतिम अपडेट: ${updated}`} />
      <section className="section">
        <div className="container">
          <div className="prose" style={{ marginInline: "auto" }}>
            {sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((x, i) => <p key={i}>{x}</p>)}
                {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
                {s.table && (
                  <table>
                    <thead><tr>{s.table[0].map((c) => <th key={c}>{c}</th>)}</tr></thead>
                    <tbody>{s.table.slice(1).map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
                  </table>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

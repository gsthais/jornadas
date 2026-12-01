import { fields, type Comparison } from '../../lib/comparacoes';

export default function ComparisonView({ data }: { data: Comparison }) {
  return <div>
    <div className="compare">{fields.slice(0, 2).map(([key, label]) =>
      <section className="panel" key={key}><h3>{label}</h3><p className="multiline">{data[key]}</p></section>)}</div>
    {fields.slice(2).map(([key, label]) => data[key] && <section key={key}><h3>{label}</h3><p className="multiline">{data[key]}</p></section>)}
  </div>;
}

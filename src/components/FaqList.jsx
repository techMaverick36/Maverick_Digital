/* Questions that open and close. The first one starts open. */
export default function FaqList({ items }) {
	return items.map((item, i) => (
		<details key={item.q} open={i === 0}>
			<summary>{item.q}</summary>
			<p>{item.a}</p>
		</details>
	));
}

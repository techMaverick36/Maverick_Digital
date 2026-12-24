/* Photo behind a page header, under one flat dark wash so the white text stays readable. */
export const panelPhoto = (src, position = "center") => ({
	backgroundColor: "var(--navy)",
	backgroundImage: `linear-gradient(#191c1fd1, #191c1fd1), url('${src}')`,
	backgroundSize: "cover",
	backgroundPosition: position,
});

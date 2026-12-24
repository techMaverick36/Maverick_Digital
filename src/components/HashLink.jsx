import { Link, useLocation } from "react-router-dom";

/* Link to a section of the home page, from any page. On the home page it is a plain
   anchor, so choosing the same section twice still scrolls to it. */
export default function HashLink({ to, ...props }) {
	const { pathname } = useLocation();
	return pathname === "/" ? <a href={`#${to}`} {...props} /> : <Link to={`/#${to}`} {...props} />;
}

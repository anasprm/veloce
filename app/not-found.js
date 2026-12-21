import Header from "../components/Header";import Footer from "../components/Footer";
import { LocalizedContent } from "../components/LocalizedContent";
export default function NotFound(){return <div><Header/><LocalizedContent><main><section className="page-hero"><div className="wrap"><p className="eyebrow">404</p><h1>Page not found.</h1><p className="lead">The address may have changed or the page may no longer exist.</p><a className="button" href="/">Return home</a></div></section></main></LocalizedContent><Footer/></div>}

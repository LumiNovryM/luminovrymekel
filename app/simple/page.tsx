import SimpleView, { simpleMetadata } from "@/components/simple/simple-view";

export const metadata = simpleMetadata("en");

/** Versi simpel, Bahasa Inggris. Versi Indonesia ada di /id/simple. */
const SimplePage = () => <SimpleView locale="en" />;

export default SimplePage;

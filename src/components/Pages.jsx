import { CONFIG } from "../config";
import { Link } from "../lib/router.jsx";

const Coffee = ({ className = "" }) => (
  <a href={CONFIG.support} target="_blank" rel="noopener noreferrer" className={`btn inline-flex items-center gap-2 rounded-xl bg-lime-400 text-black font-bold px-4 py-2.5 hover:bg-lime-300 ${className}`}>☕ Buy me a coffee</a>
);
const H = ({ children }) => <h2 className="text-xl font-bold mt-8 mb-2">{children}</h2>;
const P = ({ children }) => <p className="text-slate-300 leading-relaxed mb-3">{children}</p>;
const Back = ({ go }) => <Link to="/" go={go} className="text-sm text-lime-300 hover:underline">← Back to the app</Link>;

export function About({ go }) {
  return (
    <article className="fade max-w-2xl mx-auto py-6">
      <Back go={go} />
      <h1 className="text-4xl font-extrabold mt-4 mb-4">About {CONFIG.name}</h1>
      <P>{CONFIG.name} is a free background remover with one rule: your photos stay on your device. The AI model runs inside your browser, so there is no upload, no account, no watermark and no usage limit.</P>
      <H>Why it exists</H>
      <P>Most background removers send your images to a server, cap the free tier and charge for full resolution. Modern browsers can run the same kind of model locally, so this tool does not need servers, and it does not need to charge you.</P>
      <H>How it works</H>
      <P>The cutout comes from the open-source <a className="text-lime-300 underline" href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener noreferrer">@imgly/background-removal</a> library, running on WebGPU when your browser supports it and WebAssembly otherwise. The model downloads once (about 40 MB), is cached, and then works offline.</P>
      <H>License</H>
      <P>{CONFIG.name} is licensed under the <a className="text-lime-300 underline" href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">GNU Affero General Public License v3.0 (AGPL-3.0)</a>. You are free to use, study, modify, and distribute the software. If you run a modified version on a server accessible to others, you must offer them access to the corresponding source code. See the <a className="text-lime-300 underline" href="https://github.com/meiqou/BGone" target="_blank" rel="noopener noreferrer">GitHub repository</a> for the full license text and source code.</P>
      <P>Third-party dependencies retain their original licenses, including <a className="text-lime-300 underline" href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener noreferrer">@imgly/background-removal</a> (MIT).</P>
      <H>Keep it free</H>
      <P>{CONFIG.name} is an independent project. If it saved you time, a coffee helps cover hosting and keeps new features coming.</P>
      <Coffee />
      <H>Contact</H>
      <P>Questions, bugs or ideas: <a className="text-lime-300 underline" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></P>
    </article>
  );
}

export function Terms({ go }) {
  return (
    <article className="fade max-w-2xl mx-auto py-6">
      <Back go={go} />
      <h1 className="text-4xl font-extrabold mt-4 mb-1">Terms of Service & Privacy</h1>
      <p className="text-sm text-slate-400 mb-4">Last updated: {CONFIG.updated}</p>
      <H>1. Acceptance</H>
      <P>By using {CONFIG.name} you agree to these terms. If you do not agree, please do not use the service.</P>
      <H>2. What the service does</H>
      <P>{CONFIG.name} removes image backgrounds using an AI model that runs in your web browser. It is provided free of charge.</P>
      <H>3. Your content and privacy</H>
      <P>Images you add are processed locally on your device and are never uploaded to our servers. We do not receive, store or view your images. You keep all rights to your images and to the results you create.</P>
      <P>Your browser downloads the AI model files from a third-party CDN (IMG.LY) and fonts from Google Fonts, and may cache them on your device. Those providers can see standard request data such as your IP address. If analytics are enabled, we use a privacy-friendly tool (Plausible or Umami) that does not use cookies or track you across sites. We store only your theme choice in your browser's local storage.</P>
      <H>4. Acceptable use</H>
      <P>You are responsible for the images you process. Do not use the service for anything unlawful, or with content you have no right to use. Do not attempt to disrupt or reverse-engineer the service beyond what applicable open-source licenses allow.</P>
      <H>5. No warranty</H>
      <P>The service is provided "as is" and "as available", with no warranties of any kind. AI results can be imperfect, and we do not guarantee accuracy, availability or fitness for a particular purpose. Keep copies of your original files.</P>
      <H>6. Limitation of liability</H>
      <P>To the fullest extent permitted by law, we are not liable for any indirect, incidental or consequential damages, or for loss of data, arising from your use of the service.</P>
      <H>7. Third-party software and licenses</H>
      <P>{CONFIG.name} uses third-party open-source software, each governed by its own license:</P>
      <ul className="list-disc list-inside text-slate-300 mb-3 space-y-1">
        <li>This application: GNU AGPL-3.0</li>
        <li><a className="text-lime-300 underline" href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener noreferrer">@imgly/background-removal</a>: MIT</li>
        <li>React, React DOM: MIT</li>
        <li>Vite, Tailwind CSS, PostCSS, Autoprefixer: MIT</li>
        <li>ONNX Runtime Web: MIT</li>
      </ul>
      <P>Voluntary donations are not purchases and carry no refund or service entitlement.</P>
      <H>8. Changes</H>
      <P>We may update these terms from time to time. Continued use after changes means you accept the updated terms.</P>
      <H>9. Contact</H>
      <P><a className="text-lime-300 underline" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></P>
    </article>
  );
}
export { Coffee };

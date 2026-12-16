import { useEffect } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "../components/ui/Button";

const resumePdf = "/resume/Resume.pdf";

export function Resume() {
  const canEmbedPdf = navigator.pdfViewerEnabled !== false;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Resume | Aashutosh Bairagi";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main>
      <section className="shell py-12 lg:py-16" aria-labelledby="resume-title">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 id="resume-title">Resume</h1>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Button
              href={resumePdf}
              download="Aashutosh-Bairagi-Resume.pdf"
              className="whitespace-nowrap max-sm:gap-1.5 max-sm:px-2"
            >
              Download PDF <Download size={16} aria-hidden="true" />
            </Button>
            <Button
              href={resumePdf}
              target="_blank"
              variant="secondary"
              className="whitespace-nowrap max-sm:gap-1.5 max-sm:px-2"
            >
              Open PDF <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <p className={canEmbedPdf ? "mt-5 md:hidden" : "mt-5"}>
          Open the PDF in a new tab or download it to view it on your device.
        </p>
        {canEmbedPdf && (
          <object
            data={resumePdf}
            type="application/pdf"
            aria-label="Aashutosh Bairagi’s résumé PDF preview"
            className="mt-7 hidden h-[75vh] min-h-[32rem] w-full rounded-md border border-[var(--line)] bg-[var(--surface)] md:block"
          >
            <p className="p-6">Use Open PDF or Download PDF to view the resume.</p>
          </object>
        )}
      </section>
    </main>
  );
}

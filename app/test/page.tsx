import { RenderBuilderContent } from "@/components/builder";
import { readFile } from "fs/promises";
import { join } from "path";
import type { BuilderContent } from "@builder.io/sdk";

interface PageProps {
  params: Promise<{
    page: string[];
  }>;
}

export default async function Page(_props: PageProps) {
  const builderModelName = "page";

  // Read content from JSON file
  const jsonPath = join(process.cwd(), "content-output", "test-page.json");
  const jsonContent = await readFile(jsonPath, "utf-8");
  const content = JSON.parse(jsonContent) as BuilderContent;

  return (
    <>
      {/* Render the Builder page */}
      <RenderBuilderContent content={content} model={builderModelName} />
    </>
  );
}

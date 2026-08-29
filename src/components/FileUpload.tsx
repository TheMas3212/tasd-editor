import { Disclosure, Button } from "@heroui/react";
import { DropZone, FileTrigger, Text } from "react-aria-components";
import { XMarkIcon } from "@heroicons/react/24/solid";

export default function FileUpload({ title, fileName, handleUpload, locked }: { title: string | undefined, fileName: string | undefined, handleUpload: (file: File | null) => void, locked: boolean }) {
  async function handleFile(files: FileList | File | null) {
    let file: File | undefined | null;
    if (files instanceof File) {
      file = files;
    } else {
      file = files && files[0]
    }
    if (file) {
      handleUpload(file);
    }
  }
  function clearFile() {
    handleUpload(null);
  }

  return (
    <>
      <Disclosure isExpanded={!fileName} className="file-upload-card">
        <Disclosure.Heading className={`shadow-panel grid justify-items-center items-center ${!fileName ? "rounded-t-3xl" : "rounded-3xl"} bg-surface p-4 text-xl text-center`}>
          <div className="flex items-center">
            {title || "File Upload"}{fileName ? ` - ${fileName}` : ""}
            &nbsp;&nbsp;&nbsp;
            {!locked && !!fileName && (<Disclosure.Trigger onClick={clearFile}><XMarkIcon slot="indicator" className="size-8 text-red-500"/></Disclosure.Trigger>)}
          </div>
        </Disclosure.Heading>
        <Disclosure.Content>
          <DropZone
            onDrop={async (event) => {
              const item = event.items[0];
              if (item.kind === "file") {
                const file = await item.getFile();
                handleFile(file);
              }
            }}>
            <Disclosure.Body className="shadow-panel grid justify-items-center items-center rounded-b-3xl bg-surface p-4 pt-0 text-center">
              <Text>Drop a file here to start editing!</Text>
              <FileTrigger onSelect={handleFile}>
                <Button variant="tertiary">Upload</Button>
              </FileTrigger>
            </Disclosure.Body>
          </DropZone>
        </Disclosure.Content>
      </Disclosure>
    </>
  );
}

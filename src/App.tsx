import { useEffect, useState } from "react";
import FileUpload from "./components/FileUpload";
import ThemeSwitcher from "./components/ThemeSwitcher";
import TASDEditor from "./components/TASDEditor";
import { Header, Surface } from "@heroui/react";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const edit = !window.location.hash.startsWith("#view");
  useEffect(() => {
    if (edit) return;
    const target = window.location.hash.slice(6);
    if (target.length === 0) return;
    const filename = target.split("/").pop() ?? "unknown";
    fetch(target).then(res => {
      res.blob().then(blob => {
        setFile(new File([blob], filename));
        window.location.hash = "#view";
      })
    })
  })

  return (
    <>
      <Header>
        <ThemeSwitcher/>
      </Header>
      <Surface className="main-content bg-surface-secondary h-full w-[80%] m-auto p-4">
        <FileUpload title="TASD File" fileName={file?.name} handleUpload={setFile} locked={!edit}/>
        {file && <TASDEditor file={file} edit={edit}/>}
      </Surface>
    </>
  )
}

export default App

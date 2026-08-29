import { Chip } from "@heroui/react";
import TASD from "@themas3212/tasd";
import { useEffect, useState } from "react";
import PacketTable from "./PacketTable";
import { formatBytes } from "../utils";

export default function TASDEditor({ file, edit }: { file: File, edit: boolean }) {
  const [ tasdFile, setTASDFile ] = useState<TASD.TASD | null>(null);
  useEffect(() => {
    if (file) file.arrayBuffer().then((buffer) => {
      const result = TASD.TASD.parseFile(new Uint8Array(buffer));
      setTASDFile(result);
    })
  }, [ file, setTASDFile ]);
  return (
    <>
        <Chip size="lg" color="accent">Size: {formatBytes(file.size)}</Chip>
        {tasdFile && <>
          <Chip size="lg" color="accent">Version: {tasdFile.version}</Chip>
          <Chip size="lg" color="accent">KeyLen: {tasdFile.g_keylen}</Chip>
        </>}
        {tasdFile && <PacketTable file={tasdFile} edit={edit}/>}
    </>
  )
}


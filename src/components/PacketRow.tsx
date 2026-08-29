import { Disclosure, Table } from "@heroui/react";
import type { TASD } from "@themas3212/tasd";
import type { TASDPacket } from "@themas3212/tasd/dist/packets/utils";
import { formatBytes, formatKey } from "../utils";
import { PencilIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import PacketDetail from "./PacketDetail";

type PacketRowParameters = {
  row: { rowId: string, index: number, instance: TASDPacket },
  file: TASD,
  highlightedRowId: string | null,
  id: string,
  edit: boolean,
}

export default function PacketRow({ row, file, highlightedRowId, id, edit } : PacketRowParameters) : React.JSX.Element;
export default function PacketRow({ row, highlightedRowId, id, edit } : PacketRowParameters) {
  const [open, setOpen] = useState(false);
  return (
    <Table.Row id={id}>
      <Table.Cell className={row.rowId === highlightedRowId ? "bg-warning" : ""}>
        <Disclosure isExpanded={open} className="">
          <Disclosure.Heading className="grid grid-cols-[50px_50px_75px_minmax(50px,_1fr)_20px] gap-2">
            <div>{row.index}</div>
            <div>{formatKey(row.instance.key)}</div>
            <div>{formatBytes(row.instance.size)}</div>
            <PacketDetail packet={row.instance}/>
            {edit && <Disclosure.Trigger onClick={()=>setOpen(!open)}><PencilIcon slot="indicator" className="size-4 text-green-500"/></Disclosure.Trigger>}
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body>
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
      </Table.Cell>
    </Table.Row>
  )
}

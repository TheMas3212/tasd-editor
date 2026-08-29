import TASD from "@themas3212/tasd";
import { Pagination, Table, Select, Label, ListBox, Input, Button, TextField, TableResizableContainer } from "@heroui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import PacketRow from "./PacketRow";

export default function PacketTable({ file, edit }: { file: TASD.TASD, edit: boolean }) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const pageInputRef = useRef<HTMLInputElement>(null);
  const packetInputRef = useRef<HTMLInputElement>(null);
  const [highlightedRowId, setHighlightedRowId] = useState<string | null>("3");

  const totalItems = file.packets.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage);

  const rawItemsOnCurrentPage = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return file.packets.slice(start, end);
  }, [page, file.packets, rowsPerPage]);

  const itemsOnCurrentPage = useMemo(() => {
    const startOffset = (page - 1) * rowsPerPage;
    return rawItemsOnCurrentPage.map((packet, index) => ({
      rowId: `packet-${startOffset + index}`, 
      index: startOffset + index,
      instance: packet,
    }));
  }, [rawItemsOnCurrentPage, page, rowsPerPage]);

  const pageRange = useMemo(() => {
    const range: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  }, [page, totalPages]);

  useEffect(() => {
    if (highlightedRowId) {
      const timer = setTimeout(() => {
        const element = document.querySelector(`[data-key="${highlightedRowId}"]`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        
        const clearTimer = setTimeout(() => setHighlightedRowId(null), 2000);
        return () => clearTimeout(clearTimer);
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [highlightedRowId]);

  const handleJumpToPage = () => {
    const pageNum = parseInt(pageInputRef.current?.value || "", 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      setPage(pageNum);
      if (pageInputRef.current) pageInputRef.current.value = "";
    }
  };

  const handleJumpToPacket = () => {
    const packetNum = parseInt(packetInputRef.current?.value || "", 10);
    if (!isNaN(packetNum) && packetNum >= 0 && packetNum < totalItems) {
      const targetPage = Math.ceil((packetNum+1) / rowsPerPage);
      setPage(targetPage);
      setHighlightedRowId(`packet-${packetNum}`);
      if (packetInputRef.current) packetInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center bg-content1 p-4 border border-divider rounded-large shadow-small">
        <span className="text-small text-default-400">
          Total items: <b className="text-default-700">{totalItems}</b>
        </span>

        <div className="flex items-end gap-2">
          <TextField className="w-28 flex flex-col gap-1">
            <Label className="text-tiny text-default-400 font-medium">Go to Page</Label>
            <Input
              className="w-full border border-divider rounded-medium px-3 py-1 bg-default-50 text-small h-9"
              placeholder={`1..${totalPages}`}
              ref={pageInputRef}
              onKeyDown={(e) => e.key === "Enter" && handleJumpToPage()}
            />
          </TextField>
          <Button 
            variant="secondary" 
            className="h-9 px-3 border border-divider rounded-medium text-small font-medium bg-default-100 hover:bg-default-200 cursor-pointer"
            onClick={handleJumpToPage}
          >
            Go
          </Button>
        </div>

        <div className="flex items-end gap-2">
          <TextField className="w-32 flex flex-col gap-1">
            <Label className="text-tiny text-default-400 font-medium">Go to Packet</Label>
            <Input
              className="w-full border border-divider rounded-medium px-3 py-1 bg-default-50 text-small h-9"
              placeholder={`1..${totalItems}`}
              ref={packetInputRef}
              onKeyDown={(e) => e.key === "Enter" && handleJumpToPacket()}
            />
          </TextField>
          <Button 
            variant="secondary" 
            className="h-9 px-3 border border-divider rounded-medium text-small font-medium bg-default-100 hover:bg-default-200 cursor-pointer"
            onClick={handleJumpToPacket}
          >
            Go
          </Button>
        </div>

        <Select
          className="w-40"
          value={String(rowsPerPage)}
          onChange={(val) => {
            if (val) {
              setRowsPerPage(Number(val));
              setPage(1);
            }
          }}
        >
          <Label className="text-tiny text-default-400 font-medium">Rows per page</Label>
          <Select.Trigger className="w-full border border-divider rounded-medium px-3 py-1 bg-default-50 hover:bg-default-100 flex items-center justify-between text-small cursor-pointer">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          
          <Select.Popover className="border border-divider bg-content1 rounded-medium shadow-medium p-1">
            <ListBox selectionMode="single">
              
              <ListBox.Item id="25" textValue="25 rows" className="p-2 cursor-pointer hover:bg-default-100 rounded-small text-small flex justify-between items-center">
                <Label className="cursor-pointer">25 rows</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
              
              <ListBox.Item id="50" textValue="50 rows" className="p-2 cursor-pointer hover:bg-default-100 rounded-small text-small flex justify-between items-center">
                <Label className="cursor-pointer">50 rows</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
              
              <ListBox.Item id="100" textValue="100 rows" className="p-2 cursor-pointer hover:bg-default-100 rounded-small text-small flex justify-between items-center">
                <Label className="cursor-pointer">100 rows</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
              
              <ListBox.Item id="250" textValue="250 rows" className="p-2 cursor-pointer hover:bg-default-100 rounded-small text-small flex justify-between items-center">
                <Label className="cursor-pointer">250 rows</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>

            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <TableResizableContainer>
        <Table 
          aria-label="Packet Data Table"
          className="overflow-auto"
        >
          <Table.ScrollContainer>
            <Table.Content>
              <Table.Header>
                <Table.Column isRowHeader>
                  <div className="grid grid-cols-[50px_50px_75px_minmax(50px,_1fr)] gap-2">
                    <div>Index</div>
                    <div>Key</div>
                    <div>Size</div>
                    <div>Details</div>
                  </div>
                </Table.Column>
              </Table.Header>
              {/* <Table.Header>
                <Table.Column isRowHeader id="index" width={50}>Index</Table.Column>
                <Table.Column id="pkey" width={50}>Key</Table.Column>
                <Table.Column id="size" width={100}>Size</Table.Column>
                <Table.Column id="details" minWidth={200}>Details</Table.Column>
              </Table.Header> */}
              <Table.Body items={itemsOnCurrentPage} dependencies={[highlightedRowId]}>
                {(row) => <PacketRow id={row.rowId} row={row} file={file} highlightedRowId={highlightedRowId} edit={edit}/>}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
          <Table.Footer className="flex w-full justify-center">
            <Pagination className="w-full flex justify-center items-center gap-4">
              <Pagination.Summary className="text-small text-default-500">
                Showing {Math.min((page - 1) * rowsPerPage + 1, totalItems)}-
                {Math.min(page * rowsPerPage, totalItems)} of {totalItems} packets
              </Pagination.Summary>

              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous 
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  >
                    <Pagination.PreviousIcon />
                    <span>Previous</span>
                  </Pagination.Previous>
                </Pagination.Item>

                {pageRange[0] > 1 && (
                  <>
                    <Pagination.Item>
                      <Pagination.Link onClick={() => setPage(1)}>1</Pagination.Link>
                    </Pagination.Item>
                    <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
                  </>
                )}

                {pageRange.map((pageNumber: number) => (
                  <Pagination.Item key={pageNumber}>
                    <Pagination.Link 
                      isActive={page === pageNumber}
                      onClick={() => setPage(pageNumber)}
                      className="cursor-pointer"
                    >
                      {pageNumber}
                    </Pagination.Link>
                  </Pagination.Item>
                ))}

                {pageRange[pageRange.length - 1] < totalPages && (
                  <>
                    <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
                    <Pagination.Item>
                      <Pagination.Link onClick={() => setPage(totalPages)}>{totalPages}</Pagination.Link>
                    </Pagination.Item>
                  </>
                )}

                <Pagination.Item>
                  <Pagination.Next 
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  >
                    <span>Next</span>
                    <Pagination.NextIcon />
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </Table.Footer>
        </Table>
      </TableResizableContainer>
    </div>
  );
}
import { Chip } from "@heroui/react";
import type { TASDPacket } from "@themas3212/tasd/dist/packets/utils";
import { Packet } from "@themas3212/tasd";
import { formatBytes, formatHex, invertEnumLookup, PACKET_TYPES } from "../utils";
import ExternalLinkChip from "./ExternalLinkChip";

export default function PacketDetail({ packet }: { packet: TASDPacket }) {
  switch (packet.key) {
    // General Keys
    case PACKET_TYPES.CONSOLE_TYPE: {
      const consoleType = packet as Packet.General.ConsoleTypePacket;
      return (
        <div>
          <Chip>Console Type</Chip>
          <Chip>{consoleType.type === 255 ? consoleType.name : invertEnumLookup(Packet.General.ConsoleTypePacket.CONSOLE_TYPE, consoleType.type)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.CONSOLE_REGION: {
      const consoleRegion = packet as Packet.General.ConsoleRegionPacket;
      return (
        <div>
          <Chip>Console Region</Chip>
          <Chip>{invertEnumLookup(Packet.General.ConsoleRegionPacket.CONSOLE_REGION, consoleRegion.region)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.GAME_TITLE: {
      const gameTitle = packet as Packet.General.GameTitlePacket;
      return (
        <div>
          <Chip>Game Title</Chip>
          <Chip>{gameTitle.title}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.ROM_NAME: {
      const romName = packet as Packet.General.ROMNamePacket;
      return (
        <div>
          <Chip>Rom Name</Chip>
          <Chip>{romName.name}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.ATTRIBUTION: {
      const attribution = packet as Packet.General.AttributionPacket;
      return (
        <div>
          <Chip>Attribution</Chip>
          <Chip>{invertEnumLookup(Packet.General.AttributionPacket.ATTRIBUTION_TYPE, attribution.type)}</Chip>
          <Chip>{attribution.name}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.CATEGORY: {
      const category = packet as Packet.General.CategoryPacket;
      return (
        <div>
          <Chip>Category</Chip>
          <Chip>{category.name}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.EMULATOR_NAME: {
      const emulatorName = packet as Packet.General.EmulatorNamePacket;
      return (
        <div>
          <Chip>Emulator Name</Chip>
          <Chip>{emulatorName.name}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.EMULATOR_VERSION: {
      const emulatorCore = packet as Packet.General.EmulatorCorePacket;
      return (
        <div>
          <Chip>Emulator Version</Chip>
          <Chip>{emulatorCore.core}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.EMULATOR_CORE: {
      const emulatorVersion = packet as Packet.General.EmulatorVersionPacket;
      return (
        <div>
          <Chip>Emulator Core</Chip>
          <Chip>{emulatorVersion.version}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.TAS_LAST_MODIFIED: {
      const tasLastModified = packet as Packet.General.TASLastModifedPacket;
      const timestamp = new Date(Number(tasLastModified.timestamp)*1000)
      return (
        <div>
          <Chip>TAS Last Modified</Chip>
          <Chip>{(new Intl.DateTimeFormat(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "numeric",
              second: "numeric",
              timeZoneName: "short"
          })).format(timestamp)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.DUMP_CREATED: {
      const dumpCreated = packet as Packet.General.TASLastModifedPacket;
      const timestamp = new Date(Number(dumpCreated.timestamp)*1000)

      return (
        <div>
          <Chip>Dump Created</Chip>
          <Chip>{(new Intl.DateTimeFormat(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "numeric",
              second: "numeric",
              timeZoneName: "short"
          })).format(timestamp)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.DUMP_LAST_MODIFIED: {
      const dumpLastModified = packet as Packet.General.TASLastModifedPacket;
      const timestamp = new Date(Number(dumpLastModified.timestamp)*1000)

      return (
        <div>
          <Chip>Dump Last Modified</Chip>
          <Chip>{(new Intl.DateTimeFormat(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "numeric",
              second: "numeric",
              timeZoneName: "short"
          })).format(timestamp)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.TOTAL_FRAMES: {
      const totalFrames = packet as Packet.General.TotalFramesPacket;
      return (
        <div>
          <Chip>Total Frames</Chip>
          <Chip>{totalFrames.frames}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.RERECORDS: {
      const reRecords = packet as Packet.General.RerecordsPacket;
      return (
        <div>
          <Chip>ReRecords</Chip>
          <Chip>{reRecords.rerecords}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.SOURCE_LINK: {
      const sourceLink = packet as Packet.General.SourceLinkPacket;
      return (
        <div>
          <Chip>Source Link</Chip>
          <ExternalLinkChip link={sourceLink.link}>{sourceLink.link}</ExternalLinkChip>
        </div>
      )
    }
    case PACKET_TYPES.BLANK_FRAMES: {
      const blankFrames = packet as Packet.General.BlankFramesPacket;
      return (
        <div>
          <Chip>Blank Frames</Chip>
          <Chip>{blankFrames.frames}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.VERIFIED: {
      const verified = packet as Packet.General.VerifiedPacket;
      return (
        <div>
          <Chip variant="primary" color={verified.verified ? "success" : "danger"}>{verified.verified ? "Verified" : "Not Verified"}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.MEMORY_INIT: {
      const memoryInit = packet as Packet.General.MemoryInitPacket;
      return (
        <div>
          <Chip>Memory Init</Chip>
          <Chip>Required: {memoryInit.required}</Chip>
          <Chip>Type: {invertEnumLookup(Packet.General.MemoryInitPacket.MEMORY_INIT_TYPE, memoryInit.datatype)}</Chip>
          <Chip>Device: {invertEnumLookup(Packet.General.MemoryInitPacket.MEMORY_INIT_DEVICE, memoryInit.device)}</Chip>
          {memoryInit.device === Packet.General.MemoryInitPacket.MEMORY_INIT_DEVICE.CUSTOM && <Chip>Device: {memoryInit.name}</Chip>}
        </div>
      )
    }
    case PACKET_TYPES.GAME_IDENTIFIER: {
      const gameIdentifier = packet as Packet.General.GameIdentiferPacket;
      const decoder = new TextDecoder('ascii');
      const strIdentifier = decoder.decode(gameIdentifier.identifier).toLocaleUpperCase();
      return (
        <div>
          <Chip>Game Identifier</Chip>
          <Chip>{invertEnumLookup(Packet.General.GameIdentiferPacket.IDENTIFIER_TYPE, gameIdentifier.type)}</Chip>
          {gameIdentifier.type === Packet.General.GameIdentiferPacket.IDENTIFIER_TYPE.OTHER && <Chip>{gameIdentifier.name}</Chip>}
          <Chip>{invertEnumLookup(Packet.General.GameIdentiferPacket.IDENTIFIER_BASE, gameIdentifier.base)}</Chip>
          {gameIdentifier.base === Packet.General.GameIdentiferPacket.IDENTIFIER_BASE.BASE16 && <Chip>{strIdentifier}</Chip>}
          {gameIdentifier.base === Packet.General.GameIdentiferPacket.IDENTIFIER_BASE.BASE32 && <Chip>{strIdentifier}</Chip>}
          {gameIdentifier.base === Packet.General.GameIdentiferPacket.IDENTIFIER_BASE.BASE64 && <Chip>{strIdentifier}</Chip>}
        </div>
      )
    }
    case PACKET_TYPES.MOVIE_LICENSE: {
      const movieLicense = packet as Packet.General.MovieLicensePacket;
      return (
        <div>
          <Chip>Movie License</Chip>
          <ExternalLinkChip link={movieLicense.link}>{movieLicense.link}</ExternalLinkChip>
        </div>
      )
    }
    case PACKET_TYPES.MOVIE_FILE: {
      const movieFile = packet as Packet.General.MovieFilePacket;
      return (
        <div>
          <Chip>Movie File</Chip>
          <Chip>{movieFile.name}</Chip>
          <Chip>{formatBytes(movieFile.size)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.PORT_CONTROLLER: {
      const portController = packet as Packet.General.PortControllerPacket;
      return (
        <div>
          <Chip>Port Controller</Chip>
          <Chip>{portController.port}</Chip>
          <Chip>{invertEnumLookup(Packet.General.PortControllerPacket.CONTROLLER_TYPE, portController.type)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.PORT_OVERREAD: {
      const portOverread = packet as Packet.General.PortOverreadPacket;
      return (
        <div>
          <Chip>Port Overread</Chip>
          <Chip>{portOverread.port}</Chip>
          <Chip>{portOverread.high ? "High" : "Low"}</Chip>
        </div>
      )
    }
    // NES Specific Keys
    case PACKET_TYPES.NES_LATCH_FILTER: {
      const nesLatchFilter = packet as Packet.NES.NESLatchFilterPacket;
      return (
        <div>
          <Chip>Type: NES Latch Filter</Chip>
          <Chip>{nesLatchFilter.time}μs</Chip>
        </div>
      )
    }
    case PACKET_TYPES.NES_CLOCK_FILTER: {
      const nesClockFilter = packet as Packet.NES.NESClockFilterPacket;
      return (
        <div>
          <Chip>Type: NES Clock Filter</Chip>
          <Chip>{nesClockFilter.time * 0.1}μs</Chip>
        </div>
      )
    }
    case PACKET_TYPES.NES_GAME_GENIE_CODE: {
      const nesGameGenieCode = packet as Packet.NES.NESGameGenieCodePacket;
      return (
        <div>
          <Chip>Type: NES Game Genie Code</Chip>
          <Chip>{nesGameGenieCode.code}</Chip>
        </div>
      )
    }
    // SNES Specific Keys
    case PACKET_TYPES.SNES_LATCH_FILTER: {
      const snesLatchFilter = packet as Packet.SNES.SNESLatchFilterPacket;
      return (
        <div>
          <Chip>Type: SNES Latch Filter</Chip>
          <Chip>{snesLatchFilter.time}μs</Chip>
        </div>
      )
    }
    case PACKET_TYPES.SNES_CLOCK_FILTER: {
      const snesClockFilter = packet as Packet.SNES.SNESClockFilterPacket;
      return (
        <div>
          <Chip>Type: SNES Clock Filter</Chip>
          <Chip>{snesClockFilter.time * 0.1}μs</Chip>
        </div>
      )
    }
    case PACKET_TYPES.SNES_GAME_GENIE_CODE: {
      const snesGameGenieCode = packet as Packet.SNES.SNESGameGenieCodePacket;
      return (
        <div>
          <Chip>Type: SNES Game Genie Code</Chip>
          <Chip>{snesGameGenieCode.code}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.SNES_LATCH_TRAIN: {
      const snesLatchTrain = packet as Packet.SNES.SNESLatchTrainPacket;
      return (
        <div>
          <Chip>Type: SNES Latch Train</Chip>
          <Chip>{snesLatchTrain.trains.map(n=>n.toString()).join(",")}</Chip>
        </div>
      )
    }
    // Genesis Specific Keys
    case PACKET_TYPES.GENESIS_GAME_GENIE_CODE: {
      const genesisGameGenieCode = packet as Packet.Genesis.GenesisGameGenieCodePacket;
      return (
        <div>
          <Chip>Type: Genesis Game Genie Code</Chip>
          <Chip>{genesisGameGenieCode.code}</Chip>
        </div>
      )
    }
    // Input Frame/Timing Keys
    case PACKET_TYPES.INPUT_CHUNK: {
      const inputChunk = packet as Packet.Input.InputChunkPacket;
      return (
        <div>
          <Chip>Type: Input Chunk</Chip>
          <Chip>{inputChunk.port}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.INPUT_MOMENT: {
      const inputMoment = packet as Packet.Input.InputMomentPacket;
      return (
        <div>
          <Chip>Type: Input Moment</Chip>
          <Chip>{inputMoment.port}</Chip>
          {inputMoment.hold && <Chip>Hold</Chip>}
          <Chip>{invertEnumLookup(Packet.Input.InputMomentPacket.INPUT_MOMENT_INDEX_TYPE, inputMoment.indexType)}</Chip>
          <Chip>{inputMoment.index}</Chip>
          <Chip>{formatHex(inputMoment.inputs)}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.TRANSITION: {
      const transition = packet as Packet.Input.TransitionPacket;
      return (
        <div>
          <Chip>Type: Transition</Chip>
          <Chip>{invertEnumLookup(Packet.Input.TransitionPacket.TRANSITION_INDEX_TYPE, transition.indexType)}</Chip>
          <Chip>{transition.index}</Chip>
          <Chip>{invertEnumLookup(Packet.Input.TransitionPacket.TRANSITION_TYPE, transition.type)}</Chip>
          {transition.data.byteLength > 0 && <Chip>Payload: {formatBytes(transition.data.byteLength)}</Chip>}
        </div>
      )
    }
    case PACKET_TYPES.LAG_FRAME_CHUNK: {
      const lagFrameChunk = packet as Packet.Input.LagFrameChunkPacket;
      return (
        <div>
          <Chip>Type: Lag Frame Chunk</Chip>
          <Chip>Frame: {lagFrameChunk.frame}</Chip>
          <Chip>Count: {lagFrameChunk.count}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.MOVIE_TRANSITION: {
      const movieTransition = packet as Packet.Input.MovieTransitionPacket;
      return (
        <div>
          <Chip>Type: Movie Transition</Chip>
          <Chip>Frame: {movieTransition.frame}</Chip>
          <Chip>{invertEnumLookup(Packet.Input.MovieTransitionPacket.MOVIE_TRANSITION_TYPE, movieTransition.type)}</Chip>
          {movieTransition.data.byteLength > 0 && <Chip>Payload: {formatBytes(movieTransition.data.byteLength)}</Chip>}
        </div>
      )
    }
    // Extraneous Keys
    case PACKET_TYPES.COMMENT: {
      const comment = packet as Packet.Extra.CommentPacket;
      return (
        <div>
          <Chip>Type: Comment</Chip>
          <Chip>{comment.comment}</Chip>
        </div>
      )
    }
    case PACKET_TYPES.EXPERIMENTAL: {
      const experimental = packet as Packet.Extra.ExperimentalPacket;
      return (
        <div>
          <Chip variant="primary" color="danger">Experimental</Chip>
          {!experimental.experimental && <Chip>Packet Present but set to false</Chip>}
        </div>
      )
    }
    case PACKET_TYPES.UNSPECIFIED: {
      const unspecified = packet as Packet.Extra.UnspecifiedPacket;
      return (
        <div>
          <Chip>Unspecified</Chip>
          <Chip>Size: {formatBytes(unspecified.data.length)}</Chip>
        </div>
      )
    }
    default: {
      return (
        <div>
          <Chip>Unknown Packet</Chip>
          <Chip>Size: {formatBytes(packet.size)}</Chip>
        </div>
      )
    }
  }
}
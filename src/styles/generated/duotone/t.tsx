import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TIconLight,
  TIconRegular,
  TIconThin,
  TRexIconDefault,
  TRexIconLight,
  TRexIconRegular,
  TRexIconThin,
  TableIconDefault,
  TableIconLight,
  TableIconRegular,
  TableIconThin,
  TableBarIconDefault,
  TableBarIconLight,
  TableBarIconRegular,
  TableBarIconThin,
  TableCellsIconDefault,
  TableCellsIconLight,
  TableCellsIconRegular,
  TableCellsIconThin,
  TableCellsColumnLockIconDefault,
  TableCellsColumnLockIconLight,
  TableCellsColumnLockIconRegular,
  TableCellsColumnLockIconThin,
  TableCellsColumnUnlockIconDefault,
  TableCellsColumnUnlockIconLight,
  TableCellsColumnUnlockIconRegular,
  TableCellsColumnUnlockIconThin,
  TableCellsColumnsIconDefault,
  TableCellsColumnsIconLight,
  TableCellsColumnsIconRegular,
  TableCellsColumnsIconThin,
  TableCellsHeaderIconDefault,
  TableCellsHeaderIconLight,
  TableCellsHeaderIconRegular,
  TableCellsHeaderIconThin,
  TableCellsHeaderLockIconDefault,
  TableCellsHeaderLockIconLight,
  TableCellsHeaderLockIconRegular,
  TableCellsHeaderLockIconThin,
  TableCellsHeaderUnlockIconDefault,
  TableCellsHeaderUnlockIconLight,
  TableCellsHeaderUnlockIconRegular,
  TableCellsHeaderUnlockIconThin,
  TableCellsLargeIconDefault,
  TableCellsLargeIconLight,
  TableCellsLargeIconRegular,
  TableCellsLargeIconThin,
  TableCellsLockIconDefault,
  TableCellsLockIconLight,
  TableCellsLockIconRegular,
  TableCellsLockIconThin,
  TableCellsMergeIconDefault,
  TableCellsMergeIconLight,
  TableCellsMergeIconRegular,
  TableCellsMergeIconThin,
  TableCellsRowLockIconDefault,
  TableCellsRowLockIconLight,
  TableCellsRowLockIconRegular,
  TableCellsRowLockIconThin,
  TableCellsRowUnlockIconDefault,
  TableCellsRowUnlockIconLight,
  TableCellsRowUnlockIconRegular,
  TableCellsRowUnlockIconThin,
  TableCellsRowsIconDefault,
  TableCellsRowsIconLight,
  TableCellsRowsIconRegular,
  TableCellsRowsIconThin,
  TableCellsSplitIconDefault,
  TableCellsSplitIconLight,
  TableCellsSplitIconRegular,
  TableCellsSplitIconThin,
  TableCellsUnlockIconDefault,
  TableCellsUnlockIconLight,
  TableCellsUnlockIconRegular,
  TableCellsUnlockIconThin,
  TableColumnsAddAfterIconDefault,
  TableColumnsAddAfterIconLight,
  TableColumnsAddAfterIconRegular,
  TableColumnsAddAfterIconThin,
  TableColumnsAddBeforeIconDefault,
  TableColumnsAddBeforeIconLight,
  TableColumnsAddBeforeIconRegular,
  TableColumnsAddBeforeIconThin,
  TableColumnsMergeNextIconDefault,
  TableColumnsMergeNextIconLight,
  TableColumnsMergeNextIconRegular,
  TableColumnsMergeNextIconThin,
  TableColumnsMergePreviousIconDefault,
  TableColumnsMergePreviousIconLight,
  TableColumnsMergePreviousIconRegular,
  TableColumnsMergePreviousIconThin,
  TableColumnsRemoveAfterIconDefault,
  TableColumnsRemoveAfterIconLight,
  TableColumnsRemoveAfterIconRegular,
  TableColumnsRemoveAfterIconThin,
  TableColumnsRemoveBeforeIconDefault,
  TableColumnsRemoveBeforeIconLight,
  TableColumnsRemoveBeforeIconRegular,
  TableColumnsRemoveBeforeIconThin,
  TableDiningIconDefault,
  TableDiningIconLight,
  TableDiningIconRegular,
  TableDiningIconThin,
  TableLayoutIconDefault,
  TableLayoutIconLight,
  TableLayoutIconRegular,
  TableLayoutIconThin,
  TableListIconDefault,
  TableListIconLight,
  TableListIconRegular,
  TableListIconThin,
  TablePicnicIconDefault,
  TablePicnicIconLight,
  TablePicnicIconRegular,
  TablePicnicIconThin,
  TablePivotIconDefault,
  TablePivotIconLight,
  TablePivotIconRegular,
  TablePivotIconThin,
  TableRowsAddAboveIconDefault,
  TableRowsAddAboveIconLight,
  TableRowsAddAboveIconRegular,
  TableRowsAddAboveIconThin,
  TableRowsAddBelowIconDefault,
  TableRowsAddBelowIconLight,
  TableRowsAddBelowIconRegular,
  TableRowsAddBelowIconThin,
  TableRowsMergeNextIconDefault,
  TableRowsMergeNextIconLight,
  TableRowsMergeNextIconRegular,
  TableRowsMergeNextIconThin,
  TableRowsMergePreviousIconDefault,
  TableRowsMergePreviousIconLight,
  TableRowsMergePreviousIconRegular,
  TableRowsMergePreviousIconThin,
  TableRowsRemoveAboveIconDefault,
  TableRowsRemoveAboveIconLight,
  TableRowsRemoveAboveIconRegular,
  TableRowsRemoveAboveIconThin,
  TableRowsRemoveBelowIconDefault,
  TableRowsRemoveBelowIconLight,
  TableRowsRemoveBelowIconRegular,
  TableRowsRemoveBelowIconThin,
  TableSlashIconDefault,
  TableSlashIconLight,
  TableSlashIconRegular,
  TableSlashIconThin,
  TableTennisPaddleIconDefault,
  TableTennisPaddleIconLight,
  TableTennisPaddleIconRegular,
  TableTennisPaddleIconThin,
  TableTreeIconDefault,
  TableTreeIconLight,
  TableTreeIconRegular,
  TableTreeIconThin,
  TabletIconDefault,
  TabletIconLight,
  TabletIconRegular,
  TabletIconThin,
  TabletAltIconDefault,
  TabletAltIconLight,
  TabletAltIconRegular,
  TabletAltIconThin,
  TabletAndroidAltIconDefault,
  TabletAndroidAltIconLight,
  TabletAndroidAltIconRegular,
  TabletAndroidAltIconThin,
  TabletButtonIconDefault,
  TabletButtonIconLight,
  TabletButtonIconRegular,
  TabletButtonIconThin,
  TabletRuggedIconDefault,
  TabletRuggedIconLight,
  TabletRuggedIconRegular,
  TabletRuggedIconThin,
  TabletsIconDefault,
  TabletsIconLight,
  TabletsIconRegular,
  TabletsIconThin,
  TacoIconDefault,
  TacoIconLight,
  TacoIconRegular,
  TacoIconThin,
  TagIconLight,
  TagIconRegular,
  TagIconThin,
  TagsIconDefault,
  TagsIconLight,
  TagsIconRegular,
  TagsIconThin,
  TallyIconDefault,
  TallyIconLight,
  TallyIconRegular,
  TallyIconThin,
  Tally1IconDefault,
  Tally1IconLight,
  Tally1IconRegular,
  Tally1IconThin,
  Tally2IconDefault,
  Tally2IconLight,
  Tally2IconRegular,
  Tally2IconThin,
  Tally3IconDefault,
  Tally3IconLight,
  Tally3IconRegular,
  Tally3IconThin,
  Tally4IconDefault,
  Tally4IconLight,
  Tally4IconRegular,
  Tally4IconThin,
  TamaleIconDefault,
  TamaleIconLight,
  TamaleIconRegular,
  TamaleIconThin,
  TankRecoveryIconDefault,
  TankRecoveryIconLight,
  TankRecoveryIconRegular,
  TankRecoveryIconThin,
  TankWaterIconDefault,
  TankWaterIconLight,
  TankWaterIconRegular,
  TankWaterIconThin,
  TapeIconDefault,
  TapeIconLight,
  TapeIconRegular,
  TapeIconThin,
  TarpIconDefault,
  TarpIconLight,
  TarpIconRegular,
  TarpIconThin,
  TarpDropletIconDefault,
  TarpDropletIconLight,
  TarpDropletIconRegular,
  TarpDropletIconThin,
  TaurusIconLight,
  TaurusIconRegular,
  TaurusIconThin,
  TaxiBusIconDefault,
  TaxiBusIconLight,
  TaxiBusIconRegular,
  TaxiBusIconThin,
  TeddyBearIconDefault,
  TeddyBearIconLight,
  TeddyBearIconRegular,
  TeddyBearIconThin,
  TeethIconDefault,
  TeethIconLight,
  TeethIconRegular,
  TeethIconThin,
  TeethOpenIconDefault,
  TeethOpenIconLight,
  TeethOpenIconRegular,
  TeethOpenIconThin,
  TelescopeIconDefault,
  TelescopeIconLight,
  TelescopeIconRegular,
  TelescopeIconThin,
  TeletypeIconDefault,
  TeletypeIconLight,
  TeletypeIconRegular,
  TeletypeIconThin,
  TeletypeAnswerIconDefault,
  TeletypeAnswerIconLight,
  TeletypeAnswerIconRegular,
  TeletypeAnswerIconThin,
  TelevisionIconDefault,
  TelevisionIconLight,
  TelevisionIconRegular,
  TelevisionIconThin,
  Temperature0IconDefault,
  Temperature0IconLight,
  Temperature0IconRegular,
  Temperature0IconThin,
  Temperature1IconDefault,
  Temperature1IconLight,
  Temperature1IconRegular,
  Temperature1IconThin,
  Temperature2IconDefault,
  Temperature2IconLight,
  Temperature2IconRegular,
  Temperature2IconThin,
  Temperature3IconDefault,
  Temperature3IconLight,
  Temperature3IconRegular,
  Temperature3IconThin,
  Temperature4IconDefault,
  Temperature4IconLight,
  Temperature4IconRegular,
  Temperature4IconThin,
  TemperatureArrowDownIconDefault,
  TemperatureArrowDownIconLight,
  TemperatureArrowDownIconRegular,
  TemperatureArrowDownIconThin,
  TemperatureArrowUpIconDefault,
  TemperatureArrowUpIconLight,
  TemperatureArrowUpIconRegular,
  TemperatureArrowUpIconThin,
  TemperatureFrigidIconDefault,
  TemperatureFrigidIconLight,
  TemperatureFrigidIconRegular,
  TemperatureFrigidIconThin,
  TemperatureHighIconDefault,
  TemperatureHighIconLight,
  TemperatureHighIconRegular,
  TemperatureHighIconThin,
  TemperatureHotIconDefault,
  TemperatureHotIconLight,
  TemperatureHotIconRegular,
  TemperatureHotIconThin,
  TemperatureListIconDefault,
  TemperatureListIconLight,
  TemperatureListIconRegular,
  TemperatureListIconThin,
  TemperatureLowIconDefault,
  TemperatureLowIconLight,
  TemperatureLowIconRegular,
  TemperatureLowIconThin,
  TemperatureSlashIconDefault,
  TemperatureSlashIconLight,
  TemperatureSlashIconRegular,
  TemperatureSlashIconThin,
  TengeIconDefault,
  TengeIconLight,
  TengeIconRegular,
  TengeIconThin,
  TennisBallIconDefault,
  TennisBallIconLight,
  TennisBallIconRegular,
  TennisBallIconThin,
  TentIconDefault,
  TentIconLight,
  TentIconRegular,
  TentIconThin,
  TentArrowDownToLineIconDefault,
  TentArrowDownToLineIconLight,
  TentArrowDownToLineIconRegular,
  TentArrowDownToLineIconThin,
  TentArrowLeftRightIconDefault,
  TentArrowLeftRightIconLight,
  TentArrowLeftRightIconRegular,
  TentArrowLeftRightIconThin,
  TentArrowTurnLeftIconDefault,
  TentArrowTurnLeftIconLight,
  TentArrowTurnLeftIconRegular,
  TentArrowTurnLeftIconThin,
  TentArrowsDownIconDefault,
  TentArrowsDownIconLight,
  TentArrowsDownIconRegular,
  TentArrowsDownIconThin,
  TentCircusIconDefault,
  TentCircusIconLight,
  TentCircusIconRegular,
  TentCircusIconThin,
  TentDoublePeakIconDefault,
  TentDoublePeakIconLight,
  TentDoublePeakIconRegular,
  TentDoublePeakIconThin,
  TentsIconDefault,
  TentsIconLight,
  TentsIconRegular,
  TentsIconThin,
  TerminalIconDefault,
  TerminalIconLight,
  TerminalIconRegular,
  TerminalIconThin,
  TextIconLight,
  TextIconRegular,
  TextIconThin,
  TextHeightIconDefault,
  TextHeightIconLight,
  TextHeightIconRegular,
  TextHeightIconThin,
  TextSizeIconDefault,
  TextSizeIconLight,
  TextSizeIconRegular,
  TextSizeIconThin,
  TextWidthIconDefault,
  TextWidthIconLight,
  TextWidthIconRegular,
  TextWidthIconThin,
  ThermometerIconDefault,
  ThermometerIconLight,
  ThermometerIconRegular,
  ThermometerIconThin,
  ThetaIconDefault,
  ThetaIconLight,
  ThetaIconRegular,
  ThetaIconThin,
  ThoughtBubbleIconDefault,
  ThoughtBubbleIconLight,
  ThoughtBubbleIconRegular,
  ThoughtBubbleIconThin,
  ThumbTackIconDefault,
  ThumbTackIconLight,
  ThumbTackIconRegular,
  ThumbTackIconThin,
  ThumbTackSlashIconDefault,
  ThumbTackSlashIconLight,
  ThumbTackSlashIconRegular,
  ThumbTackSlashIconThin,
  ThumbsDownIconDefault,
  ThumbsDownIconLight,
  ThumbsDownIconRegular,
  ThumbsDownIconThin,
  ThumbsUpIconDefault,
  ThumbsUpIconLight,
  ThumbsUpIconRegular,
  ThumbsUpIconThin,
  ThumbtackAngleIconDefault,
  ThumbtackAngleIconLight,
  ThumbtackAngleIconRegular,
  ThumbtackAngleIconThin,
  ThumbtackAngleSlashIconDefault,
  ThumbtackAngleSlashIconLight,
  ThumbtackAngleSlashIconRegular,
  ThumbtackAngleSlashIconThin,
  TickIconLight,
  TickIconRegular,
  TickIconThin,
  TicketIconDefault,
  TicketIconLight,
  TicketIconRegular,
  TicketIconThin,
  TicketAirlineIconDefault,
  TicketAirlineIconLight,
  TicketAirlineIconRegular,
  TicketAirlineIconThin,
  TicketAltIconLight,
  TicketAltIconRegular,
  TicketAltIconThin,
  TicketPerforatedIconDefault,
  TicketPerforatedIconLight,
  TicketPerforatedIconRegular,
  TicketPerforatedIconThin,
  TicketsIconDefault,
  TicketsIconLight,
  TicketsIconRegular,
  TicketsIconThin,
  TicketsAirlineIconDefault,
  TicketsAirlineIconLight,
  TicketsAirlineIconRegular,
  TicketsAirlineIconThin,
  TicketsPerforatedIconDefault,
  TicketsPerforatedIconLight,
  TicketsPerforatedIconRegular,
  TicketsPerforatedIconThin,
  TicketsSimpleIconDefault,
  TicketsSimpleIconLight,
  TicketsSimpleIconRegular,
  TicketsSimpleIconThin,
  TildeIconLight,
  TildeIconRegular,
  TildeIconThin,
  TimelineIconDefault,
  TimelineIconLight,
  TimelineIconRegular,
  TimelineIconThin,
  TimelineArrowIconDefault,
  TimelineArrowIconLight,
  TimelineArrowIconRegular,
  TimelineArrowIconThin,
  TimerIconDefault,
  TimerIconLight,
  TimerIconRegular,
  TimerIconThin,
  TimesToSlotIconDefault,
  TimesToSlotIconLight,
  TimesToSlotIconRegular,
  TimesToSlotIconThin,
  TireIconDefault,
  TireIconLight,
  TireIconRegular,
  TireIconThin,
  TireFlatIconDefault,
  TireFlatIconLight,
  TireFlatIconRegular,
  TireFlatIconThin,
  TirePressureWarningIconDefault,
  TirePressureWarningIconLight,
  TirePressureWarningIconRegular,
  TirePressureWarningIconThin,
  TireRuggedIconDefault,
  TireRuggedIconLight,
  TireRuggedIconRegular,
  TireRuggedIconThin,
  ToggleLargeOffIconDefault,
  ToggleLargeOffIconLight,
  ToggleLargeOffIconRegular,
  ToggleLargeOffIconThin,
  ToggleLargeOnIconDefault,
  ToggleLargeOnIconLight,
  ToggleLargeOnIconRegular,
  ToggleLargeOnIconThin,
  ToggleOffIconDefault,
  ToggleOffIconLight,
  ToggleOffIconRegular,
  ToggleOffIconThin,
  ToggleOnIconDefault,
  ToggleOnIconLight,
  ToggleOnIconRegular,
  ToggleOnIconThin,
  ToiletIconDefault,
  ToiletIconLight,
  ToiletIconRegular,
  ToiletIconThin,
  ToiletPaperIconDefault,
  ToiletPaperIconLight,
  ToiletPaperIconRegular,
  ToiletPaperIconThin,
  ToiletPaperBlankUnderIconDefault,
  ToiletPaperBlankUnderIconLight,
  ToiletPaperBlankUnderIconRegular,
  ToiletPaperBlankUnderIconThin,
  ToiletPaperCheckIconDefault,
  ToiletPaperCheckIconLight,
  ToiletPaperCheckIconRegular,
  ToiletPaperCheckIconThin,
  ToiletPaperReverseSlashIconDefault,
  ToiletPaperReverseSlashIconLight,
  ToiletPaperReverseSlashIconRegular,
  ToiletPaperReverseSlashIconThin,
  ToiletPaperSlashIconDefault,
  ToiletPaperSlashIconLight,
  ToiletPaperSlashIconRegular,
  ToiletPaperSlashIconThin,
  ToiletPaperXmarkIconDefault,
  ToiletPaperXmarkIconLight,
  ToiletPaperXmarkIconRegular,
  ToiletPaperXmarkIconThin,
  ToiletPortableIconDefault,
  ToiletPortableIconLight,
  ToiletPortableIconRegular,
  ToiletPortableIconThin,
  ToiletsPortableIconDefault,
  ToiletsPortableIconLight,
  ToiletsPortableIconRegular,
  ToiletsPortableIconThin,
  TomatoIconDefault,
  TomatoIconLight,
  TomatoIconRegular,
  TomatoIconThin,
  TombstoneIconDefault,
  TombstoneIconLight,
  TombstoneIconRegular,
  TombstoneIconThin,
  TombstoneAltIconDefault,
  TombstoneAltIconLight,
  TombstoneAltIconRegular,
  TombstoneAltIconThin,
  ToolboxIconDefault,
  ToolboxIconLight,
  ToolboxIconRegular,
  ToolboxIconThin,
  ToothIconLight,
  ToothIconRegular,
  ToothIconThin,
  ToothbrushIconDefault,
  ToothbrushIconLight,
  ToothbrushIconRegular,
  ToothbrushIconThin,
  ToriiGateIconDefault,
  ToriiGateIconLight,
  ToriiGateIconRegular,
  ToriiGateIconThin,
  TornadoIconDefault,
  TornadoIconLight,
  TornadoIconRegular,
  TornadoIconThin,
  TowerCellIconDefault,
  TowerCellIconLight,
  TowerCellIconRegular,
  TowerCellIconThin,
  TowerControlIconDefault,
  TowerControlIconLight,
  TowerControlIconRegular,
  TowerControlIconThin,
  TowerObservationIconDefault,
  TowerObservationIconLight,
  TowerObservationIconRegular,
  TowerObservationIconThin,
  TowerReceiveIconDefault,
  TowerReceiveIconLight,
  TowerReceiveIconRegular,
  TowerReceiveIconThin,
  TractorIconDefault,
  TractorIconLight,
  TractorIconRegular,
  TractorIconThin,
  TrademarkIconDefault,
  TrademarkIconLight,
  TrademarkIconRegular,
  TrademarkIconThin,
  TrafficConeIconDefault,
  TrafficConeIconLight,
  TrafficConeIconRegular,
  TrafficConeIconThin,
  TrafficLightIconDefault,
  TrafficLightIconLight,
  TrafficLightIconRegular,
  TrafficLightIconThin,
  TrafficLightGoIconDefault,
  TrafficLightGoIconLight,
  TrafficLightGoIconRegular,
  TrafficLightGoIconThin,
  TrafficLightSlowIconDefault,
  TrafficLightSlowIconLight,
  TrafficLightSlowIconRegular,
  TrafficLightSlowIconThin,
  TrafficLightStopIconDefault,
  TrafficLightStopIconLight,
  TrafficLightStopIconRegular,
  TrafficLightStopIconThin,
  TrailerIconDefault,
  TrailerIconLight,
  TrailerIconRegular,
  TrailerIconThin,
  TrainIconDefault,
  TrainIconLight,
  TrainIconRegular,
  TrainIconThin,
  TrainStopIconDefault,
  TrainStopIconLight,
  TrainStopIconRegular,
  TrainStopIconThin,
  TrainTrackIconDefault,
  TrainTrackIconLight,
  TrainTrackIconRegular,
  TrainTrackIconThin,
  TrainTramIconDefault,
  TrainTramIconLight,
  TrainTramIconRegular,
  TrainTramIconThin,
  TrainTunnelIconDefault,
  TrainTunnelIconLight,
  TrainTunnelIconRegular,
  TrainTunnelIconThin,
  TransducerIconDefault,
  TransducerIconLight,
  TransducerIconRegular,
  TransducerIconThin,
  TransformerBoltIconDefault,
  TransformerBoltIconLight,
  TransformerBoltIconRegular,
  TransformerBoltIconThin,
  TransgenderIconDefault,
  TransgenderIconLight,
  TransgenderIconRegular,
  TransgenderIconThin,
  TransmissionIconDefault,
  TransmissionIconLight,
  TransmissionIconRegular,
  TransmissionIconThin,
  TransporterIconDefault,
  TransporterIconLight,
  TransporterIconRegular,
  TransporterIconThin,
  Transporter1IconDefault,
  Transporter1IconLight,
  Transporter1IconRegular,
  Transporter1IconThin,
  Transporter2IconDefault,
  Transporter2IconLight,
  Transporter2IconRegular,
  Transporter2IconThin,
  Transporter3IconDefault,
  Transporter3IconLight,
  Transporter3IconRegular,
  Transporter3IconThin,
  Transporter4IconDefault,
  Transporter4IconLight,
  Transporter4IconRegular,
  Transporter4IconThin,
  Transporter5IconDefault,
  Transporter5IconLight,
  Transporter5IconRegular,
  Transporter5IconThin,
  Transporter6IconDefault,
  Transporter6IconLight,
  Transporter6IconRegular,
  Transporter6IconThin,
  Transporter7IconDefault,
  Transporter7IconLight,
  Transporter7IconRegular,
  Transporter7IconThin,
  TransporterEmptyIconDefault,
  TransporterEmptyIconLight,
  TransporterEmptyIconRegular,
  TransporterEmptyIconThin,
  TrashIconDefault,
  TrashIconLight,
  TrashIconRegular,
  TrashIconThin,
  TrashAltIconDefault,
  TrashAltIconLight,
  TrashAltIconRegular,
  TrashAltIconThin,
  TrashAltSlashIconDefault,
  TrashAltSlashIconLight,
  TrashAltSlashIconRegular,
  TrashAltSlashIconThin,
  TrashArrowTurnLeftIconDefault,
  TrashArrowTurnLeftIconLight,
  TrashArrowTurnLeftIconRegular,
  TrashArrowTurnLeftIconThin,
  TrashArrowUpIconDefault,
  TrashArrowUpIconLight,
  TrashArrowUpIconRegular,
  TrashArrowUpIconThin,
  TrashCanArrowTurnLeftIconDefault,
  TrashCanArrowTurnLeftIconLight,
  TrashCanArrowTurnLeftIconRegular,
  TrashCanArrowTurnLeftIconThin,
  TrashCanArrowUpIconDefault,
  TrashCanArrowUpIconLight,
  TrashCanArrowUpIconRegular,
  TrashCanArrowUpIconThin,
  TrashCanCheckIconDefault,
  TrashCanCheckIconLight,
  TrashCanCheckIconRegular,
  TrashCanCheckIconThin,
  TrashCanClockIconDefault,
  TrashCanClockIconLight,
  TrashCanClockIconRegular,
  TrashCanClockIconThin,
  TrashCanListIconDefault,
  TrashCanListIconLight,
  TrashCanListIconRegular,
  TrashCanListIconThin,
  TrashCanPlusIconDefault,
  TrashCanPlusIconLight,
  TrashCanPlusIconRegular,
  TrashCanPlusIconThin,
  TrashCanXmarkIconDefault,
  TrashCanXmarkIconLight,
  TrashCanXmarkIconRegular,
  TrashCanXmarkIconThin,
  TrashCheckIconDefault,
  TrashCheckIconLight,
  TrashCheckIconRegular,
  TrashCheckIconThin,
  TrashClockIconDefault,
  TrashClockIconLight,
  TrashClockIconRegular,
  TrashClockIconThin,
  TrashListIconDefault,
  TrashListIconLight,
  TrashListIconRegular,
  TrashListIconThin,
  TrashPlusIconDefault,
  TrashPlusIconLight,
  TrashPlusIconRegular,
  TrashPlusIconThin,
  TrashSlashIconDefault,
  TrashSlashIconLight,
  TrashSlashIconRegular,
  TrashSlashIconThin,
  TrashXmarkIconDefault,
  TrashXmarkIconLight,
  TrashXmarkIconRegular,
  TrashXmarkIconThin,
  TreasureChestIconDefault,
  TreasureChestIconLight,
  TreasureChestIconRegular,
  TreasureChestIconThin,
  TreeIconDefault,
  TreeIconLight,
  TreeIconRegular,
  TreeIconThin,
  TreeAltIconDefault,
  TreeAltIconLight,
  TreeAltIconRegular,
  TreeAltIconThin,
  TreeChristmasIconDefault,
  TreeChristmasIconLight,
  TreeChristmasIconRegular,
  TreeChristmasIconThin,
  TreeCityIconDefault,
  TreeCityIconLight,
  TreeCityIconRegular,
  TreeCityIconThin,
  TreeDecoratedIconDefault,
  TreeDecoratedIconLight,
  TreeDecoratedIconRegular,
  TreeDecoratedIconThin,
  TreeLargeIconDefault,
  TreeLargeIconLight,
  TreeLargeIconRegular,
  TreeLargeIconThin,
  TreePalmIconDefault,
  TreePalmIconLight,
  TreePalmIconRegular,
  TreePalmIconThin,
  TreesIconDefault,
  TreesIconLight,
  TreesIconRegular,
  TreesIconThin,
  TriangleIconLight,
  TriangleIconRegular,
  TriangleIconThin,
  TriangleInstrumentIconDefault,
  TriangleInstrumentIconLight,
  TriangleInstrumentIconRegular,
  TriangleInstrumentIconThin,
  TricycleIconDefault,
  TricycleIconLight,
  TricycleIconRegular,
  TricycleIconThin,
  TricycleAdultIconDefault,
  TricycleAdultIconLight,
  TricycleAdultIconRegular,
  TricycleAdultIconThin,
  TrilliumIconDefault,
  TrilliumIconLight,
  TrilliumIconRegular,
  TrilliumIconThin,
  TripleChevronsDownIconDefault,
  TripleChevronsDownIconLight,
  TripleChevronsDownIconRegular,
  TripleChevronsDownIconThin,
  TripleChevronsLeftIconDefault,
  TripleChevronsLeftIconLight,
  TripleChevronsLeftIconRegular,
  TripleChevronsLeftIconThin,
  TripleChevronsRightIconDefault,
  TripleChevronsRightIconLight,
  TripleChevronsRightIconRegular,
  TripleChevronsRightIconThin,
  TripleChevronsUpIconDefault,
  TripleChevronsUpIconLight,
  TripleChevronsUpIconRegular,
  TripleChevronsUpIconThin,
  TromboneIconDefault,
  TromboneIconLight,
  TromboneIconRegular,
  TromboneIconThin,
  TrophyIconDefault,
  TrophyIconLight,
  TrophyIconRegular,
  TrophyIconThin,
  TrophyAltIconDefault,
  TrophyAltIconLight,
  TrophyAltIconRegular,
  TrophyAltIconThin,
  TrowelIconDefault,
  TrowelIconLight,
  TrowelIconRegular,
  TrowelIconThin,
  TrowelBricksIconDefault,
  TrowelBricksIconLight,
  TrowelBricksIconRegular,
  TrowelBricksIconThin,
  TruckIconDefault,
  TruckIconLight,
  TruckIconRegular,
  TruckIconThin,
  TruckArrowRightIconDefault,
  TruckArrowRightIconLight,
  TruckArrowRightIconRegular,
  TruckArrowRightIconThin,
  TruckBoltIconDefault,
  TruckBoltIconLight,
  TruckBoltIconRegular,
  TruckBoltIconThin,
  TruckContainerIconDefault,
  TruckContainerIconLight,
  TruckContainerIconRegular,
  TruckContainerIconThin,
  TruckContainerEmptyIconDefault,
  TruckContainerEmptyIconLight,
  TruckContainerEmptyIconRegular,
  TruckContainerEmptyIconThin,
  TruckCouchIconDefault,
  TruckCouchIconLight,
  TruckCouchIconRegular,
  TruckCouchIconThin,
  TruckDropletIconDefault,
  TruckDropletIconLight,
  TruckDropletIconRegular,
  TruckDropletIconThin,
  TruckFieldIconDefault,
  TruckFieldIconLight,
  TruckFieldIconRegular,
  TruckFieldIconThin,
  TruckFieldUnIconDefault,
  TruckFieldUnIconLight,
  TruckFieldUnIconRegular,
  TruckFieldUnIconThin,
  TruckFireIconDefault,
  TruckFireIconLight,
  TruckFireIconRegular,
  TruckFireIconThin,
  TruckFlatbedIconDefault,
  TruckFlatbedIconLight,
  TruckFlatbedIconRegular,
  TruckFlatbedIconThin,
  TruckFrontIconDefault,
  TruckFrontIconLight,
  TruckFrontIconRegular,
  TruckFrontIconThin,
  TruckLadderIconDefault,
  TruckLadderIconLight,
  TruckLadderIconRegular,
  TruckLadderIconThin,
  TruckLoadingIconDefault,
  TruckLoadingIconLight,
  TruckLoadingIconRegular,
  TruckLoadingIconThin,
  TruckMonsterIconDefault,
  TruckMonsterIconLight,
  TruckMonsterIconRegular,
  TruckMonsterIconThin,
  TruckMovingIconDefault,
  TruckMovingIconLight,
  TruckMovingIconRegular,
  TruckMovingIconThin,
  TruckPickupIconDefault,
  TruckPickupIconLight,
  TruckPickupIconRegular,
  TruckPickupIconThin,
  TruckPlaneIconDefault,
  TruckPlaneIconLight,
  TruckPlaneIconRegular,
  TruckPlaneIconThin,
  TruckPlowIconDefault,
  TruckPlowIconLight,
  TruckPlowIconRegular,
  TruckPlowIconThin,
  TruckRampIconDefault,
  TruckRampIconLight,
  TruckRampIconRegular,
  TruckRampIconThin,
  TruckSuvIconDefault,
  TruckSuvIconLight,
  TruckSuvIconRegular,
  TruckSuvIconThin,
  TruckTowIconDefault,
  TruckTowIconLight,
  TruckTowIconRegular,
  TruckTowIconThin,
  TruckUtensilsIconDefault,
  TruckUtensilsIconLight,
  TruckUtensilsIconRegular,
  TruckUtensilsIconThin,
  TrumpetIconDefault,
  TrumpetIconLight,
  TrumpetIconRegular,
  TrumpetIconThin,
  TryIconDefault,
  TryIconLight,
  TryIconRegular,
  TryIconThin,
  TugrikSignIconDefault,
  TugrikSignIconLight,
  TugrikSignIconRegular,
  TugrikSignIconThin,
  TurkeyIconDefault,
  TurkeyIconLight,
  TurkeyIconRegular,
  TurkeyIconThin,
  TurnDownLeftIconDefault,
  TurnDownLeftIconLight,
  TurnDownLeftIconRegular,
  TurnDownLeftIconThin,
  TurnDownRightIconDefault,
  TurnDownRightIconLight,
  TurnDownRightIconRegular,
  TurnDownRightIconThin,
  TurnLeftIconDefault,
  TurnLeftIconLight,
  TurnLeftIconRegular,
  TurnLeftIconThin,
  TurnLeftDownIconDefault,
  TurnLeftDownIconLight,
  TurnLeftDownIconRegular,
  TurnLeftDownIconThin,
  TurnLeftUpIconDefault,
  TurnLeftUpIconLight,
  TurnLeftUpIconRegular,
  TurnLeftUpIconThin,
  TurnRightIconDefault,
  TurnRightIconLight,
  TurnRightIconRegular,
  TurnRightIconThin,
  TurntableIconDefault,
  TurntableIconLight,
  TurntableIconRegular,
  TurntableIconThin,
  TurtleIconDefault,
  TurtleIconLight,
  TurtleIconRegular,
  TurtleIconThin,
  TvMusicIconDefault,
  TvMusicIconLight,
  TvMusicIconRegular,
  TvMusicIconThin,
  TvRetroIconDefault,
  TvRetroIconLight,
  TvRetroIconRegular,
  TvRetroIconThin,
  TypewriterIconDefault,
  TypewriterIconLight,
  TypewriterIconRegular,
  TypewriterIconThin,
} from "../../../icons/static/duotone/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TVariants = {
  "light": TIconLight,
  "regular": TIconRegular,
  "thin": TIconThin,
};

export const TIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TVariants[variant as keyof typeof TVariants]
      ?? TVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TIcon instead. */
export { TIcon as T };

const TRexVariants = {
  "default": TRexIconDefault,
  "light": TRexIconLight,
  "regular": TRexIconRegular,
  "thin": TRexIconThin,
};

export const TRexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TRexVariants[variant as keyof typeof TRexVariants]
      ?? TRexVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TRexIcon instead. */
export { TRexIcon as TRex };

const TableVariants = {
  "default": TableIconDefault,
  "light": TableIconLight,
  "regular": TableIconRegular,
  "thin": TableIconThin,
};

export const TableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableVariants[variant as keyof typeof TableVariants]
      ?? TableVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableIcon instead. */
export { TableIcon as Table };

const TableBarVariants = {
  "default": TableBarIconDefault,
  "light": TableBarIconLight,
  "regular": TableBarIconRegular,
  "thin": TableBarIconThin,
};

export const TableBarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableBarVariants[variant as keyof typeof TableBarVariants]
      ?? TableBarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableBarIcon instead. */
export { TableBarIcon as TableBar };

const TableCellsVariants = {
  "default": TableCellsIconDefault,
  "light": TableCellsIconLight,
  "regular": TableCellsIconRegular,
  "thin": TableCellsIconThin,
};

export const TableCellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsVariants[variant as keyof typeof TableCellsVariants]
      ?? TableCellsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsIcon instead. */
export { TableCellsIcon as TableCells };

const TableCellsColumnLockVariants = {
  "default": TableCellsColumnLockIconDefault,
  "light": TableCellsColumnLockIconLight,
  "regular": TableCellsColumnLockIconRegular,
  "thin": TableCellsColumnLockIconThin,
};

export const TableCellsColumnLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsColumnLockVariants[variant as keyof typeof TableCellsColumnLockVariants]
      ?? TableCellsColumnLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsColumnLockIcon instead. */
export { TableCellsColumnLockIcon as TableCellsColumnLock };

const TableCellsColumnUnlockVariants = {
  "default": TableCellsColumnUnlockIconDefault,
  "light": TableCellsColumnUnlockIconLight,
  "regular": TableCellsColumnUnlockIconRegular,
  "thin": TableCellsColumnUnlockIconThin,
};

export const TableCellsColumnUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsColumnUnlockVariants[variant as keyof typeof TableCellsColumnUnlockVariants]
      ?? TableCellsColumnUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsColumnUnlockIcon instead. */
export { TableCellsColumnUnlockIcon as TableCellsColumnUnlock };

const TableCellsColumnsVariants = {
  "default": TableCellsColumnsIconDefault,
  "light": TableCellsColumnsIconLight,
  "regular": TableCellsColumnsIconRegular,
  "thin": TableCellsColumnsIconThin,
};

export const TableCellsColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsColumnsVariants[variant as keyof typeof TableCellsColumnsVariants]
      ?? TableCellsColumnsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsColumnsIcon instead. */
export { TableCellsColumnsIcon as TableCellsColumns };

const TableCellsHeaderVariants = {
  "default": TableCellsHeaderIconDefault,
  "light": TableCellsHeaderIconLight,
  "regular": TableCellsHeaderIconRegular,
  "thin": TableCellsHeaderIconThin,
};

export const TableCellsHeaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsHeaderVariants[variant as keyof typeof TableCellsHeaderVariants]
      ?? TableCellsHeaderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsHeaderIcon instead. */
export { TableCellsHeaderIcon as TableCellsHeader };

const TableCellsHeaderLockVariants = {
  "default": TableCellsHeaderLockIconDefault,
  "light": TableCellsHeaderLockIconLight,
  "regular": TableCellsHeaderLockIconRegular,
  "thin": TableCellsHeaderLockIconThin,
};

export const TableCellsHeaderLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsHeaderLockVariants[variant as keyof typeof TableCellsHeaderLockVariants]
      ?? TableCellsHeaderLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsHeaderLockIcon instead. */
export { TableCellsHeaderLockIcon as TableCellsHeaderLock };

const TableCellsHeaderUnlockVariants = {
  "default": TableCellsHeaderUnlockIconDefault,
  "light": TableCellsHeaderUnlockIconLight,
  "regular": TableCellsHeaderUnlockIconRegular,
  "thin": TableCellsHeaderUnlockIconThin,
};

export const TableCellsHeaderUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsHeaderUnlockVariants[variant as keyof typeof TableCellsHeaderUnlockVariants]
      ?? TableCellsHeaderUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsHeaderUnlockIcon instead. */
export { TableCellsHeaderUnlockIcon as TableCellsHeaderUnlock };

const TableCellsLargeVariants = {
  "default": TableCellsLargeIconDefault,
  "light": TableCellsLargeIconLight,
  "regular": TableCellsLargeIconRegular,
  "thin": TableCellsLargeIconThin,
};

export const TableCellsLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsLargeVariants[variant as keyof typeof TableCellsLargeVariants]
      ?? TableCellsLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsLargeIcon instead. */
export { TableCellsLargeIcon as TableCellsLarge };

const TableCellsLockVariants = {
  "default": TableCellsLockIconDefault,
  "light": TableCellsLockIconLight,
  "regular": TableCellsLockIconRegular,
  "thin": TableCellsLockIconThin,
};

export const TableCellsLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsLockVariants[variant as keyof typeof TableCellsLockVariants]
      ?? TableCellsLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsLockIcon instead. */
export { TableCellsLockIcon as TableCellsLock };

const TableCellsMergeVariants = {
  "default": TableCellsMergeIconDefault,
  "light": TableCellsMergeIconLight,
  "regular": TableCellsMergeIconRegular,
  "thin": TableCellsMergeIconThin,
};

export const TableCellsMergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsMergeVariants[variant as keyof typeof TableCellsMergeVariants]
      ?? TableCellsMergeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsMergeIcon instead. */
export { TableCellsMergeIcon as TableCellsMerge };

const TableCellsRowLockVariants = {
  "default": TableCellsRowLockIconDefault,
  "light": TableCellsRowLockIconLight,
  "regular": TableCellsRowLockIconRegular,
  "thin": TableCellsRowLockIconThin,
};

export const TableCellsRowLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsRowLockVariants[variant as keyof typeof TableCellsRowLockVariants]
      ?? TableCellsRowLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsRowLockIcon instead. */
export { TableCellsRowLockIcon as TableCellsRowLock };

const TableCellsRowUnlockVariants = {
  "default": TableCellsRowUnlockIconDefault,
  "light": TableCellsRowUnlockIconLight,
  "regular": TableCellsRowUnlockIconRegular,
  "thin": TableCellsRowUnlockIconThin,
};

export const TableCellsRowUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsRowUnlockVariants[variant as keyof typeof TableCellsRowUnlockVariants]
      ?? TableCellsRowUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsRowUnlockIcon instead. */
export { TableCellsRowUnlockIcon as TableCellsRowUnlock };

const TableCellsRowsVariants = {
  "default": TableCellsRowsIconDefault,
  "light": TableCellsRowsIconLight,
  "regular": TableCellsRowsIconRegular,
  "thin": TableCellsRowsIconThin,
};

export const TableCellsRowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsRowsVariants[variant as keyof typeof TableCellsRowsVariants]
      ?? TableCellsRowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsRowsIcon instead. */
export { TableCellsRowsIcon as TableCellsRows };

const TableCellsSplitVariants = {
  "default": TableCellsSplitIconDefault,
  "light": TableCellsSplitIconLight,
  "regular": TableCellsSplitIconRegular,
  "thin": TableCellsSplitIconThin,
};

export const TableCellsSplitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsSplitVariants[variant as keyof typeof TableCellsSplitVariants]
      ?? TableCellsSplitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsSplitIcon instead. */
export { TableCellsSplitIcon as TableCellsSplit };

const TableCellsUnlockVariants = {
  "default": TableCellsUnlockIconDefault,
  "light": TableCellsUnlockIconLight,
  "regular": TableCellsUnlockIconRegular,
  "thin": TableCellsUnlockIconThin,
};

export const TableCellsUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableCellsUnlockVariants[variant as keyof typeof TableCellsUnlockVariants]
      ?? TableCellsUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableCellsUnlockIcon instead. */
export { TableCellsUnlockIcon as TableCellsUnlock };

const TableColumnsAddAfterVariants = {
  "default": TableColumnsAddAfterIconDefault,
  "light": TableColumnsAddAfterIconLight,
  "regular": TableColumnsAddAfterIconRegular,
  "thin": TableColumnsAddAfterIconThin,
};

export const TableColumnsAddAfterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsAddAfterVariants[variant as keyof typeof TableColumnsAddAfterVariants]
      ?? TableColumnsAddAfterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsAddAfterIcon instead. */
export { TableColumnsAddAfterIcon as TableColumnsAddAfter };

const TableColumnsAddBeforeVariants = {
  "default": TableColumnsAddBeforeIconDefault,
  "light": TableColumnsAddBeforeIconLight,
  "regular": TableColumnsAddBeforeIconRegular,
  "thin": TableColumnsAddBeforeIconThin,
};

export const TableColumnsAddBeforeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsAddBeforeVariants[variant as keyof typeof TableColumnsAddBeforeVariants]
      ?? TableColumnsAddBeforeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsAddBeforeIcon instead. */
export { TableColumnsAddBeforeIcon as TableColumnsAddBefore };

const TableColumnsMergeNextVariants = {
  "default": TableColumnsMergeNextIconDefault,
  "light": TableColumnsMergeNextIconLight,
  "regular": TableColumnsMergeNextIconRegular,
  "thin": TableColumnsMergeNextIconThin,
};

export const TableColumnsMergeNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsMergeNextVariants[variant as keyof typeof TableColumnsMergeNextVariants]
      ?? TableColumnsMergeNextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsMergeNextIcon instead. */
export { TableColumnsMergeNextIcon as TableColumnsMergeNext };

const TableColumnsMergePreviousVariants = {
  "default": TableColumnsMergePreviousIconDefault,
  "light": TableColumnsMergePreviousIconLight,
  "regular": TableColumnsMergePreviousIconRegular,
  "thin": TableColumnsMergePreviousIconThin,
};

export const TableColumnsMergePreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsMergePreviousVariants[variant as keyof typeof TableColumnsMergePreviousVariants]
      ?? TableColumnsMergePreviousVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsMergePreviousIcon instead. */
export { TableColumnsMergePreviousIcon as TableColumnsMergePrevious };

const TableColumnsRemoveAfterVariants = {
  "default": TableColumnsRemoveAfterIconDefault,
  "light": TableColumnsRemoveAfterIconLight,
  "regular": TableColumnsRemoveAfterIconRegular,
  "thin": TableColumnsRemoveAfterIconThin,
};

export const TableColumnsRemoveAfterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsRemoveAfterVariants[variant as keyof typeof TableColumnsRemoveAfterVariants]
      ?? TableColumnsRemoveAfterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsRemoveAfterIcon instead. */
export { TableColumnsRemoveAfterIcon as TableColumnsRemoveAfter };

const TableColumnsRemoveBeforeVariants = {
  "default": TableColumnsRemoveBeforeIconDefault,
  "light": TableColumnsRemoveBeforeIconLight,
  "regular": TableColumnsRemoveBeforeIconRegular,
  "thin": TableColumnsRemoveBeforeIconThin,
};

export const TableColumnsRemoveBeforeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableColumnsRemoveBeforeVariants[variant as keyof typeof TableColumnsRemoveBeforeVariants]
      ?? TableColumnsRemoveBeforeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableColumnsRemoveBeforeIcon instead. */
export { TableColumnsRemoveBeforeIcon as TableColumnsRemoveBefore };

const TableDiningVariants = {
  "default": TableDiningIconDefault,
  "light": TableDiningIconLight,
  "regular": TableDiningIconRegular,
  "thin": TableDiningIconThin,
};

export const TableDiningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableDiningVariants[variant as keyof typeof TableDiningVariants]
      ?? TableDiningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableDiningIcon instead. */
export { TableDiningIcon as TableDining };

const TableLayoutVariants = {
  "default": TableLayoutIconDefault,
  "light": TableLayoutIconLight,
  "regular": TableLayoutIconRegular,
  "thin": TableLayoutIconThin,
};

export const TableLayoutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableLayoutVariants[variant as keyof typeof TableLayoutVariants]
      ?? TableLayoutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableLayoutIcon instead. */
export { TableLayoutIcon as TableLayout };

const TableListVariants = {
  "default": TableListIconDefault,
  "light": TableListIconLight,
  "regular": TableListIconRegular,
  "thin": TableListIconThin,
};

export const TableListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableListVariants[variant as keyof typeof TableListVariants]
      ?? TableListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableListIcon instead. */
export { TableListIcon as TableList };

const TablePicnicVariants = {
  "default": TablePicnicIconDefault,
  "light": TablePicnicIconLight,
  "regular": TablePicnicIconRegular,
  "thin": TablePicnicIconThin,
};

export const TablePicnicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TablePicnicVariants[variant as keyof typeof TablePicnicVariants]
      ?? TablePicnicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TablePicnicIcon instead. */
export { TablePicnicIcon as TablePicnic };

const TablePivotVariants = {
  "default": TablePivotIconDefault,
  "light": TablePivotIconLight,
  "regular": TablePivotIconRegular,
  "thin": TablePivotIconThin,
};

export const TablePivotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TablePivotVariants[variant as keyof typeof TablePivotVariants]
      ?? TablePivotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TablePivotIcon instead. */
export { TablePivotIcon as TablePivot };

const TableRowsAddAboveVariants = {
  "default": TableRowsAddAboveIconDefault,
  "light": TableRowsAddAboveIconLight,
  "regular": TableRowsAddAboveIconRegular,
  "thin": TableRowsAddAboveIconThin,
};

export const TableRowsAddAboveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsAddAboveVariants[variant as keyof typeof TableRowsAddAboveVariants]
      ?? TableRowsAddAboveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsAddAboveIcon instead. */
export { TableRowsAddAboveIcon as TableRowsAddAbove };

const TableRowsAddBelowVariants = {
  "default": TableRowsAddBelowIconDefault,
  "light": TableRowsAddBelowIconLight,
  "regular": TableRowsAddBelowIconRegular,
  "thin": TableRowsAddBelowIconThin,
};

export const TableRowsAddBelowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsAddBelowVariants[variant as keyof typeof TableRowsAddBelowVariants]
      ?? TableRowsAddBelowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsAddBelowIcon instead. */
export { TableRowsAddBelowIcon as TableRowsAddBelow };

const TableRowsMergeNextVariants = {
  "default": TableRowsMergeNextIconDefault,
  "light": TableRowsMergeNextIconLight,
  "regular": TableRowsMergeNextIconRegular,
  "thin": TableRowsMergeNextIconThin,
};

export const TableRowsMergeNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsMergeNextVariants[variant as keyof typeof TableRowsMergeNextVariants]
      ?? TableRowsMergeNextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsMergeNextIcon instead. */
export { TableRowsMergeNextIcon as TableRowsMergeNext };

const TableRowsMergePreviousVariants = {
  "default": TableRowsMergePreviousIconDefault,
  "light": TableRowsMergePreviousIconLight,
  "regular": TableRowsMergePreviousIconRegular,
  "thin": TableRowsMergePreviousIconThin,
};

export const TableRowsMergePreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsMergePreviousVariants[variant as keyof typeof TableRowsMergePreviousVariants]
      ?? TableRowsMergePreviousVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsMergePreviousIcon instead. */
export { TableRowsMergePreviousIcon as TableRowsMergePrevious };

const TableRowsRemoveAboveVariants = {
  "default": TableRowsRemoveAboveIconDefault,
  "light": TableRowsRemoveAboveIconLight,
  "regular": TableRowsRemoveAboveIconRegular,
  "thin": TableRowsRemoveAboveIconThin,
};

export const TableRowsRemoveAboveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsRemoveAboveVariants[variant as keyof typeof TableRowsRemoveAboveVariants]
      ?? TableRowsRemoveAboveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsRemoveAboveIcon instead. */
export { TableRowsRemoveAboveIcon as TableRowsRemoveAbove };

const TableRowsRemoveBelowVariants = {
  "default": TableRowsRemoveBelowIconDefault,
  "light": TableRowsRemoveBelowIconLight,
  "regular": TableRowsRemoveBelowIconRegular,
  "thin": TableRowsRemoveBelowIconThin,
};

export const TableRowsRemoveBelowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableRowsRemoveBelowVariants[variant as keyof typeof TableRowsRemoveBelowVariants]
      ?? TableRowsRemoveBelowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableRowsRemoveBelowIcon instead. */
export { TableRowsRemoveBelowIcon as TableRowsRemoveBelow };

const TableSlashVariants = {
  "default": TableSlashIconDefault,
  "light": TableSlashIconLight,
  "regular": TableSlashIconRegular,
  "thin": TableSlashIconThin,
};

export const TableSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableSlashVariants[variant as keyof typeof TableSlashVariants]
      ?? TableSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableSlashIcon instead. */
export { TableSlashIcon as TableSlash };

const TableTennisPaddleVariants = {
  "default": TableTennisPaddleIconDefault,
  "light": TableTennisPaddleIconLight,
  "regular": TableTennisPaddleIconRegular,
  "thin": TableTennisPaddleIconThin,
};

export const TableTennisPaddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableTennisPaddleVariants[variant as keyof typeof TableTennisPaddleVariants]
      ?? TableTennisPaddleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableTennisPaddleIcon instead. */
export { TableTennisPaddleIcon as TableTennisPaddle };

const TableTreeVariants = {
  "default": TableTreeIconDefault,
  "light": TableTreeIconLight,
  "regular": TableTreeIconRegular,
  "thin": TableTreeIconThin,
};

export const TableTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TableTreeVariants[variant as keyof typeof TableTreeVariants]
      ?? TableTreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TableTreeIcon instead. */
export { TableTreeIcon as TableTree };

const TabletVariants = {
  "default": TabletIconDefault,
  "light": TabletIconLight,
  "regular": TabletIconRegular,
  "thin": TabletIconThin,
};

export const TabletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletVariants[variant as keyof typeof TabletVariants]
      ?? TabletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletIcon instead. */
export { TabletIcon as Tablet };

const TabletAltVariants = {
  "default": TabletAltIconDefault,
  "light": TabletAltIconLight,
  "regular": TabletAltIconRegular,
  "thin": TabletAltIconThin,
};

export const TabletAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletAltVariants[variant as keyof typeof TabletAltVariants]
      ?? TabletAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletAltIcon instead. */
export { TabletAltIcon as TabletAlt };

const TabletAndroidAltVariants = {
  "default": TabletAndroidAltIconDefault,
  "light": TabletAndroidAltIconLight,
  "regular": TabletAndroidAltIconRegular,
  "thin": TabletAndroidAltIconThin,
};

export const TabletAndroidAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletAndroidAltVariants[variant as keyof typeof TabletAndroidAltVariants]
      ?? TabletAndroidAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletAndroidAltIcon instead. */
export { TabletAndroidAltIcon as TabletAndroidAlt };

const TabletButtonVariants = {
  "default": TabletButtonIconDefault,
  "light": TabletButtonIconLight,
  "regular": TabletButtonIconRegular,
  "thin": TabletButtonIconThin,
};

export const TabletButtonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletButtonVariants[variant as keyof typeof TabletButtonVariants]
      ?? TabletButtonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletButtonIcon instead. */
export { TabletButtonIcon as TabletButton };

const TabletRuggedVariants = {
  "default": TabletRuggedIconDefault,
  "light": TabletRuggedIconLight,
  "regular": TabletRuggedIconRegular,
  "thin": TabletRuggedIconThin,
};

export const TabletRuggedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletRuggedVariants[variant as keyof typeof TabletRuggedVariants]
      ?? TabletRuggedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletRuggedIcon instead. */
export { TabletRuggedIcon as TabletRugged };

const TabletsVariants = {
  "default": TabletsIconDefault,
  "light": TabletsIconLight,
  "regular": TabletsIconRegular,
  "thin": TabletsIconThin,
};

export const TabletsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TabletsVariants[variant as keyof typeof TabletsVariants]
      ?? TabletsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TabletsIcon instead. */
export { TabletsIcon as Tablets };

const TacoVariants = {
  "default": TacoIconDefault,
  "light": TacoIconLight,
  "regular": TacoIconRegular,
  "thin": TacoIconThin,
};

export const TacoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TacoVariants[variant as keyof typeof TacoVariants]
      ?? TacoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TacoIcon instead. */
export { TacoIcon as Taco };

const TagVariants = {
  "light": TagIconLight,
  "regular": TagIconRegular,
  "thin": TagIconThin,
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagVariants[variant as keyof typeof TagVariants]
      ?? TagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagIcon instead. */
export { TagIcon as Tag };

const TagsVariants = {
  "default": TagsIconDefault,
  "light": TagsIconLight,
  "regular": TagsIconRegular,
  "thin": TagsIconThin,
};

export const TagsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagsVariants[variant as keyof typeof TagsVariants]
      ?? TagsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagsIcon instead. */
export { TagsIcon as Tags };

const TallyVariants = {
  "default": TallyIconDefault,
  "light": TallyIconLight,
  "regular": TallyIconRegular,
  "thin": TallyIconThin,
};

export const TallyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TallyVariants[variant as keyof typeof TallyVariants]
      ?? TallyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TallyIcon instead. */
export { TallyIcon as Tally };

const Tally1Variants = {
  "default": Tally1IconDefault,
  "light": Tally1IconLight,
  "regular": Tally1IconRegular,
  "thin": Tally1IconThin,
};

export const Tally1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Tally1Variants[variant as keyof typeof Tally1Variants]
      ?? Tally1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Tally1Icon instead. */
export { Tally1Icon as Tally1 };

const Tally2Variants = {
  "default": Tally2IconDefault,
  "light": Tally2IconLight,
  "regular": Tally2IconRegular,
  "thin": Tally2IconThin,
};

export const Tally2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Tally2Variants[variant as keyof typeof Tally2Variants]
      ?? Tally2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Tally2Icon instead. */
export { Tally2Icon as Tally2 };

const Tally3Variants = {
  "default": Tally3IconDefault,
  "light": Tally3IconLight,
  "regular": Tally3IconRegular,
  "thin": Tally3IconThin,
};

export const Tally3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Tally3Variants[variant as keyof typeof Tally3Variants]
      ?? Tally3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Tally3Icon instead. */
export { Tally3Icon as Tally3 };

const Tally4Variants = {
  "default": Tally4IconDefault,
  "light": Tally4IconLight,
  "regular": Tally4IconRegular,
  "thin": Tally4IconThin,
};

export const Tally4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Tally4Variants[variant as keyof typeof Tally4Variants]
      ?? Tally4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Tally4Icon instead. */
export { Tally4Icon as Tally4 };

const TamaleVariants = {
  "default": TamaleIconDefault,
  "light": TamaleIconLight,
  "regular": TamaleIconRegular,
  "thin": TamaleIconThin,
};

export const TamaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TamaleVariants[variant as keyof typeof TamaleVariants]
      ?? TamaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TamaleIcon instead. */
export { TamaleIcon as Tamale };

const TankRecoveryVariants = {
  "default": TankRecoveryIconDefault,
  "light": TankRecoveryIconLight,
  "regular": TankRecoveryIconRegular,
  "thin": TankRecoveryIconThin,
};

export const TankRecoveryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TankRecoveryVariants[variant as keyof typeof TankRecoveryVariants]
      ?? TankRecoveryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TankRecoveryIcon instead. */
export { TankRecoveryIcon as TankRecovery };

const TankWaterVariants = {
  "default": TankWaterIconDefault,
  "light": TankWaterIconLight,
  "regular": TankWaterIconRegular,
  "thin": TankWaterIconThin,
};

export const TankWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TankWaterVariants[variant as keyof typeof TankWaterVariants]
      ?? TankWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TankWaterIcon instead. */
export { TankWaterIcon as TankWater };

const TapeVariants = {
  "default": TapeIconDefault,
  "light": TapeIconLight,
  "regular": TapeIconRegular,
  "thin": TapeIconThin,
};

export const TapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TapeVariants[variant as keyof typeof TapeVariants]
      ?? TapeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TapeIcon instead. */
export { TapeIcon as Tape };

const TarpVariants = {
  "default": TarpIconDefault,
  "light": TarpIconLight,
  "regular": TarpIconRegular,
  "thin": TarpIconThin,
};

export const TarpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TarpVariants[variant as keyof typeof TarpVariants]
      ?? TarpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TarpIcon instead. */
export { TarpIcon as Tarp };

const TarpDropletVariants = {
  "default": TarpDropletIconDefault,
  "light": TarpDropletIconLight,
  "regular": TarpDropletIconRegular,
  "thin": TarpDropletIconThin,
};

export const TarpDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TarpDropletVariants[variant as keyof typeof TarpDropletVariants]
      ?? TarpDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TarpDropletIcon instead. */
export { TarpDropletIcon as TarpDroplet };

const TaurusVariants = {
  "light": TaurusIconLight,
  "regular": TaurusIconRegular,
  "thin": TaurusIconThin,
};

export const TaurusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TaurusVariants[variant as keyof typeof TaurusVariants]
      ?? TaurusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TaurusIcon instead. */
export { TaurusIcon as Taurus };

const TaxiBusVariants = {
  "default": TaxiBusIconDefault,
  "light": TaxiBusIconLight,
  "regular": TaxiBusIconRegular,
  "thin": TaxiBusIconThin,
};

export const TaxiBusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TaxiBusVariants[variant as keyof typeof TaxiBusVariants]
      ?? TaxiBusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TaxiBusIcon instead. */
export { TaxiBusIcon as TaxiBus };

const TeddyBearVariants = {
  "default": TeddyBearIconDefault,
  "light": TeddyBearIconLight,
  "regular": TeddyBearIconRegular,
  "thin": TeddyBearIconThin,
};

export const TeddyBearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeddyBearVariants[variant as keyof typeof TeddyBearVariants]
      ?? TeddyBearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeddyBearIcon instead. */
export { TeddyBearIcon as TeddyBear };

const TeethVariants = {
  "default": TeethIconDefault,
  "light": TeethIconLight,
  "regular": TeethIconRegular,
  "thin": TeethIconThin,
};

export const TeethIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeethVariants[variant as keyof typeof TeethVariants]
      ?? TeethVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeethIcon instead. */
export { TeethIcon as Teeth };

const TeethOpenVariants = {
  "default": TeethOpenIconDefault,
  "light": TeethOpenIconLight,
  "regular": TeethOpenIconRegular,
  "thin": TeethOpenIconThin,
};

export const TeethOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeethOpenVariants[variant as keyof typeof TeethOpenVariants]
      ?? TeethOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeethOpenIcon instead. */
export { TeethOpenIcon as TeethOpen };

const TelescopeVariants = {
  "default": TelescopeIconDefault,
  "light": TelescopeIconLight,
  "regular": TelescopeIconRegular,
  "thin": TelescopeIconThin,
};

export const TelescopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelescopeVariants[variant as keyof typeof TelescopeVariants]
      ?? TelescopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelescopeIcon instead. */
export { TelescopeIcon as Telescope };

const TeletypeVariants = {
  "default": TeletypeIconDefault,
  "light": TeletypeIconLight,
  "regular": TeletypeIconRegular,
  "thin": TeletypeIconThin,
};

export const TeletypeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeletypeVariants[variant as keyof typeof TeletypeVariants]
      ?? TeletypeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeletypeIcon instead. */
export { TeletypeIcon as Teletype };

const TeletypeAnswerVariants = {
  "default": TeletypeAnswerIconDefault,
  "light": TeletypeAnswerIconLight,
  "regular": TeletypeAnswerIconRegular,
  "thin": TeletypeAnswerIconThin,
};

export const TeletypeAnswerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TeletypeAnswerVariants[variant as keyof typeof TeletypeAnswerVariants]
      ?? TeletypeAnswerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TeletypeAnswerIcon instead. */
export { TeletypeAnswerIcon as TeletypeAnswer };

const TelevisionVariants = {
  "default": TelevisionIconDefault,
  "light": TelevisionIconLight,
  "regular": TelevisionIconRegular,
  "thin": TelevisionIconThin,
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelevisionVariants[variant as keyof typeof TelevisionVariants]
      ?? TelevisionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelevisionIcon instead. */
export { TelevisionIcon as Television };

const Temperature0Variants = {
  "default": Temperature0IconDefault,
  "light": Temperature0IconLight,
  "regular": Temperature0IconRegular,
  "thin": Temperature0IconThin,
};

export const Temperature0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Temperature0Variants[variant as keyof typeof Temperature0Variants]
      ?? Temperature0Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Temperature0Icon instead. */
export { Temperature0Icon as Temperature0 };

const Temperature1Variants = {
  "default": Temperature1IconDefault,
  "light": Temperature1IconLight,
  "regular": Temperature1IconRegular,
  "thin": Temperature1IconThin,
};

export const Temperature1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Temperature1Variants[variant as keyof typeof Temperature1Variants]
      ?? Temperature1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Temperature1Icon instead. */
export { Temperature1Icon as Temperature1 };

const Temperature2Variants = {
  "default": Temperature2IconDefault,
  "light": Temperature2IconLight,
  "regular": Temperature2IconRegular,
  "thin": Temperature2IconThin,
};

export const Temperature2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Temperature2Variants[variant as keyof typeof Temperature2Variants]
      ?? Temperature2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Temperature2Icon instead. */
export { Temperature2Icon as Temperature2 };

const Temperature3Variants = {
  "default": Temperature3IconDefault,
  "light": Temperature3IconLight,
  "regular": Temperature3IconRegular,
  "thin": Temperature3IconThin,
};

export const Temperature3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Temperature3Variants[variant as keyof typeof Temperature3Variants]
      ?? Temperature3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Temperature3Icon instead. */
export { Temperature3Icon as Temperature3 };

const Temperature4Variants = {
  "default": Temperature4IconDefault,
  "light": Temperature4IconLight,
  "regular": Temperature4IconRegular,
  "thin": Temperature4IconThin,
};

export const Temperature4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Temperature4Variants[variant as keyof typeof Temperature4Variants]
      ?? Temperature4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Temperature4Icon instead. */
export { Temperature4Icon as Temperature4 };

const TemperatureArrowDownVariants = {
  "default": TemperatureArrowDownIconDefault,
  "light": TemperatureArrowDownIconLight,
  "regular": TemperatureArrowDownIconRegular,
  "thin": TemperatureArrowDownIconThin,
};

export const TemperatureArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureArrowDownVariants[variant as keyof typeof TemperatureArrowDownVariants]
      ?? TemperatureArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureArrowDownIcon instead. */
export { TemperatureArrowDownIcon as TemperatureArrowDown };

const TemperatureArrowUpVariants = {
  "default": TemperatureArrowUpIconDefault,
  "light": TemperatureArrowUpIconLight,
  "regular": TemperatureArrowUpIconRegular,
  "thin": TemperatureArrowUpIconThin,
};

export const TemperatureArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureArrowUpVariants[variant as keyof typeof TemperatureArrowUpVariants]
      ?? TemperatureArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureArrowUpIcon instead. */
export { TemperatureArrowUpIcon as TemperatureArrowUp };

const TemperatureFrigidVariants = {
  "default": TemperatureFrigidIconDefault,
  "light": TemperatureFrigidIconLight,
  "regular": TemperatureFrigidIconRegular,
  "thin": TemperatureFrigidIconThin,
};

export const TemperatureFrigidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureFrigidVariants[variant as keyof typeof TemperatureFrigidVariants]
      ?? TemperatureFrigidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureFrigidIcon instead. */
export { TemperatureFrigidIcon as TemperatureFrigid };

const TemperatureHighVariants = {
  "default": TemperatureHighIconDefault,
  "light": TemperatureHighIconLight,
  "regular": TemperatureHighIconRegular,
  "thin": TemperatureHighIconThin,
};

export const TemperatureHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureHighVariants[variant as keyof typeof TemperatureHighVariants]
      ?? TemperatureHighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureHighIcon instead. */
export { TemperatureHighIcon as TemperatureHigh };

const TemperatureHotVariants = {
  "default": TemperatureHotIconDefault,
  "light": TemperatureHotIconLight,
  "regular": TemperatureHotIconRegular,
  "thin": TemperatureHotIconThin,
};

export const TemperatureHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureHotVariants[variant as keyof typeof TemperatureHotVariants]
      ?? TemperatureHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureHotIcon instead. */
export { TemperatureHotIcon as TemperatureHot };

const TemperatureListVariants = {
  "default": TemperatureListIconDefault,
  "light": TemperatureListIconLight,
  "regular": TemperatureListIconRegular,
  "thin": TemperatureListIconThin,
};

export const TemperatureListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureListVariants[variant as keyof typeof TemperatureListVariants]
      ?? TemperatureListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureListIcon instead. */
export { TemperatureListIcon as TemperatureList };

const TemperatureLowVariants = {
  "default": TemperatureLowIconDefault,
  "light": TemperatureLowIconLight,
  "regular": TemperatureLowIconRegular,
  "thin": TemperatureLowIconThin,
};

export const TemperatureLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureLowVariants[variant as keyof typeof TemperatureLowVariants]
      ?? TemperatureLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureLowIcon instead. */
export { TemperatureLowIcon as TemperatureLow };

const TemperatureSlashVariants = {
  "default": TemperatureSlashIconDefault,
  "light": TemperatureSlashIconLight,
  "regular": TemperatureSlashIconRegular,
  "thin": TemperatureSlashIconThin,
};

export const TemperatureSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TemperatureSlashVariants[variant as keyof typeof TemperatureSlashVariants]
      ?? TemperatureSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TemperatureSlashIcon instead. */
export { TemperatureSlashIcon as TemperatureSlash };

const TengeVariants = {
  "default": TengeIconDefault,
  "light": TengeIconLight,
  "regular": TengeIconRegular,
  "thin": TengeIconThin,
};

export const TengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TengeVariants[variant as keyof typeof TengeVariants]
      ?? TengeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TengeIcon instead. */
export { TengeIcon as Tenge };

const TennisBallVariants = {
  "default": TennisBallIconDefault,
  "light": TennisBallIconLight,
  "regular": TennisBallIconRegular,
  "thin": TennisBallIconThin,
};

export const TennisBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TennisBallVariants[variant as keyof typeof TennisBallVariants]
      ?? TennisBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TennisBallIcon instead. */
export { TennisBallIcon as TennisBall };

const TentVariants = {
  "default": TentIconDefault,
  "light": TentIconLight,
  "regular": TentIconRegular,
  "thin": TentIconThin,
};

export const TentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentVariants[variant as keyof typeof TentVariants]
      ?? TentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentIcon instead. */
export { TentIcon as Tent };

const TentArrowDownToLineVariants = {
  "default": TentArrowDownToLineIconDefault,
  "light": TentArrowDownToLineIconLight,
  "regular": TentArrowDownToLineIconRegular,
  "thin": TentArrowDownToLineIconThin,
};

export const TentArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentArrowDownToLineVariants[variant as keyof typeof TentArrowDownToLineVariants]
      ?? TentArrowDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentArrowDownToLineIcon instead. */
export { TentArrowDownToLineIcon as TentArrowDownToLine };

const TentArrowLeftRightVariants = {
  "default": TentArrowLeftRightIconDefault,
  "light": TentArrowLeftRightIconLight,
  "regular": TentArrowLeftRightIconRegular,
  "thin": TentArrowLeftRightIconThin,
};

export const TentArrowLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentArrowLeftRightVariants[variant as keyof typeof TentArrowLeftRightVariants]
      ?? TentArrowLeftRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentArrowLeftRightIcon instead. */
export { TentArrowLeftRightIcon as TentArrowLeftRight };

const TentArrowTurnLeftVariants = {
  "default": TentArrowTurnLeftIconDefault,
  "light": TentArrowTurnLeftIconLight,
  "regular": TentArrowTurnLeftIconRegular,
  "thin": TentArrowTurnLeftIconThin,
};

export const TentArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentArrowTurnLeftVariants[variant as keyof typeof TentArrowTurnLeftVariants]
      ?? TentArrowTurnLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentArrowTurnLeftIcon instead. */
export { TentArrowTurnLeftIcon as TentArrowTurnLeft };

const TentArrowsDownVariants = {
  "default": TentArrowsDownIconDefault,
  "light": TentArrowsDownIconLight,
  "regular": TentArrowsDownIconRegular,
  "thin": TentArrowsDownIconThin,
};

export const TentArrowsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentArrowsDownVariants[variant as keyof typeof TentArrowsDownVariants]
      ?? TentArrowsDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentArrowsDownIcon instead. */
export { TentArrowsDownIcon as TentArrowsDown };

const TentCircusVariants = {
  "default": TentCircusIconDefault,
  "light": TentCircusIconLight,
  "regular": TentCircusIconRegular,
  "thin": TentCircusIconThin,
};

export const TentCircusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentCircusVariants[variant as keyof typeof TentCircusVariants]
      ?? TentCircusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentCircusIcon instead. */
export { TentCircusIcon as TentCircus };

const TentDoublePeakVariants = {
  "default": TentDoublePeakIconDefault,
  "light": TentDoublePeakIconLight,
  "regular": TentDoublePeakIconRegular,
  "thin": TentDoublePeakIconThin,
};

export const TentDoublePeakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentDoublePeakVariants[variant as keyof typeof TentDoublePeakVariants]
      ?? TentDoublePeakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentDoublePeakIcon instead. */
export { TentDoublePeakIcon as TentDoublePeak };

const TentsVariants = {
  "default": TentsIconDefault,
  "light": TentsIconLight,
  "regular": TentsIconRegular,
  "thin": TentsIconThin,
};

export const TentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TentsVariants[variant as keyof typeof TentsVariants]
      ?? TentsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TentsIcon instead. */
export { TentsIcon as Tents };

const TerminalVariants = {
  "default": TerminalIconDefault,
  "light": TerminalIconLight,
  "regular": TerminalIconRegular,
  "thin": TerminalIconThin,
};

export const TerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TerminalVariants[variant as keyof typeof TerminalVariants]
      ?? TerminalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TerminalIcon instead. */
export { TerminalIcon as Terminal };

const TextVariants = {
  "light": TextIconLight,
  "regular": TextIconRegular,
  "thin": TextIconThin,
};

export const TextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextVariants[variant as keyof typeof TextVariants]
      ?? TextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextIcon instead. */
export { TextIcon as Text };

const TextHeightVariants = {
  "default": TextHeightIconDefault,
  "light": TextHeightIconLight,
  "regular": TextHeightIconRegular,
  "thin": TextHeightIconThin,
};

export const TextHeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextHeightVariants[variant as keyof typeof TextHeightVariants]
      ?? TextHeightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextHeightIcon instead. */
export { TextHeightIcon as TextHeight };

const TextSizeVariants = {
  "default": TextSizeIconDefault,
  "light": TextSizeIconLight,
  "regular": TextSizeIconRegular,
  "thin": TextSizeIconThin,
};

export const TextSizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextSizeVariants[variant as keyof typeof TextSizeVariants]
      ?? TextSizeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextSizeIcon instead. */
export { TextSizeIcon as TextSize };

const TextWidthVariants = {
  "default": TextWidthIconDefault,
  "light": TextWidthIconLight,
  "regular": TextWidthIconRegular,
  "thin": TextWidthIconThin,
};

export const TextWidthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextWidthVariants[variant as keyof typeof TextWidthVariants]
      ?? TextWidthVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextWidthIcon instead. */
export { TextWidthIcon as TextWidth };

const ThermometerVariants = {
  "default": ThermometerIconDefault,
  "light": ThermometerIconLight,
  "regular": ThermometerIconRegular,
  "thin": ThermometerIconThin,
};

export const ThermometerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThermometerVariants[variant as keyof typeof ThermometerVariants]
      ?? ThermometerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThermometerIcon instead. */
export { ThermometerIcon as Thermometer };

const ThetaVariants = {
  "default": ThetaIconDefault,
  "light": ThetaIconLight,
  "regular": ThetaIconRegular,
  "thin": ThetaIconThin,
};

export const ThetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThetaVariants[variant as keyof typeof ThetaVariants]
      ?? ThetaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThetaIcon instead. */
export { ThetaIcon as Theta };

const ThoughtBubbleVariants = {
  "default": ThoughtBubbleIconDefault,
  "light": ThoughtBubbleIconLight,
  "regular": ThoughtBubbleIconRegular,
  "thin": ThoughtBubbleIconThin,
};

export const ThoughtBubbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThoughtBubbleVariants[variant as keyof typeof ThoughtBubbleVariants]
      ?? ThoughtBubbleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThoughtBubbleIcon instead. */
export { ThoughtBubbleIcon as ThoughtBubble };

const ThumbTackVariants = {
  "default": ThumbTackIconDefault,
  "light": ThumbTackIconLight,
  "regular": ThumbTackIconRegular,
  "thin": ThumbTackIconThin,
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackVariants[variant as keyof typeof ThumbTackVariants]
      ?? ThumbTackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackIcon instead. */
export { ThumbTackIcon as ThumbTack };

const ThumbTackSlashVariants = {
  "default": ThumbTackSlashIconDefault,
  "light": ThumbTackSlashIconLight,
  "regular": ThumbTackSlashIconRegular,
  "thin": ThumbTackSlashIconThin,
};

export const ThumbTackSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackSlashVariants[variant as keyof typeof ThumbTackSlashVariants]
      ?? ThumbTackSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackSlashIcon instead. */
export { ThumbTackSlashIcon as ThumbTackSlash };

const ThumbsDownVariants = {
  "default": ThumbsDownIconDefault,
  "light": ThumbsDownIconLight,
  "regular": ThumbsDownIconRegular,
  "thin": ThumbsDownIconThin,
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsDownVariants[variant as keyof typeof ThumbsDownVariants]
      ?? ThumbsDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsDownIcon instead. */
export { ThumbsDownIcon as ThumbsDown };

const ThumbsUpVariants = {
  "default": ThumbsUpIconDefault,
  "light": ThumbsUpIconLight,
  "regular": ThumbsUpIconRegular,
  "thin": ThumbsUpIconThin,
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsUpVariants[variant as keyof typeof ThumbsUpVariants]
      ?? ThumbsUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsUpIcon instead. */
export { ThumbsUpIcon as ThumbsUp };

const ThumbtackAngleVariants = {
  "default": ThumbtackAngleIconDefault,
  "light": ThumbtackAngleIconLight,
  "regular": ThumbtackAngleIconRegular,
  "thin": ThumbtackAngleIconThin,
};

export const ThumbtackAngleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbtackAngleVariants[variant as keyof typeof ThumbtackAngleVariants]
      ?? ThumbtackAngleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbtackAngleIcon instead. */
export { ThumbtackAngleIcon as ThumbtackAngle };

const ThumbtackAngleSlashVariants = {
  "default": ThumbtackAngleSlashIconDefault,
  "light": ThumbtackAngleSlashIconLight,
  "regular": ThumbtackAngleSlashIconRegular,
  "thin": ThumbtackAngleSlashIconThin,
};

export const ThumbtackAngleSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbtackAngleSlashVariants[variant as keyof typeof ThumbtackAngleSlashVariants]
      ?? ThumbtackAngleSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbtackAngleSlashIcon instead. */
export { ThumbtackAngleSlashIcon as ThumbtackAngleSlash };

const TickVariants = {
  "light": TickIconLight,
  "regular": TickIconRegular,
  "thin": TickIconThin,
};

export const TickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TickVariants[variant as keyof typeof TickVariants]
      ?? TickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TickIcon instead. */
export { TickIcon as Tick };

const TicketVariants = {
  "default": TicketIconDefault,
  "light": TicketIconLight,
  "regular": TicketIconRegular,
  "thin": TicketIconThin,
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketVariants[variant as keyof typeof TicketVariants]
      ?? TicketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketIcon instead. */
export { TicketIcon as Ticket };

const TicketAirlineVariants = {
  "default": TicketAirlineIconDefault,
  "light": TicketAirlineIconLight,
  "regular": TicketAirlineIconRegular,
  "thin": TicketAirlineIconThin,
};

export const TicketAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketAirlineVariants[variant as keyof typeof TicketAirlineVariants]
      ?? TicketAirlineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketAirlineIcon instead. */
export { TicketAirlineIcon as TicketAirline };

const TicketAltVariants = {
  "light": TicketAltIconLight,
  "regular": TicketAltIconRegular,
  "thin": TicketAltIconThin,
};

export const TicketAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketAltVariants[variant as keyof typeof TicketAltVariants]
      ?? TicketAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketAltIcon instead. */
export { TicketAltIcon as TicketAlt };

const TicketPerforatedVariants = {
  "default": TicketPerforatedIconDefault,
  "light": TicketPerforatedIconLight,
  "regular": TicketPerforatedIconRegular,
  "thin": TicketPerforatedIconThin,
};

export const TicketPerforatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketPerforatedVariants[variant as keyof typeof TicketPerforatedVariants]
      ?? TicketPerforatedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketPerforatedIcon instead. */
export { TicketPerforatedIcon as TicketPerforated };

const TicketsVariants = {
  "default": TicketsIconDefault,
  "light": TicketsIconLight,
  "regular": TicketsIconRegular,
  "thin": TicketsIconThin,
};

export const TicketsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketsVariants[variant as keyof typeof TicketsVariants]
      ?? TicketsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketsIcon instead. */
export { TicketsIcon as Tickets };

const TicketsAirlineVariants = {
  "default": TicketsAirlineIconDefault,
  "light": TicketsAirlineIconLight,
  "regular": TicketsAirlineIconRegular,
  "thin": TicketsAirlineIconThin,
};

export const TicketsAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketsAirlineVariants[variant as keyof typeof TicketsAirlineVariants]
      ?? TicketsAirlineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketsAirlineIcon instead. */
export { TicketsAirlineIcon as TicketsAirline };

const TicketsPerforatedVariants = {
  "default": TicketsPerforatedIconDefault,
  "light": TicketsPerforatedIconLight,
  "regular": TicketsPerforatedIconRegular,
  "thin": TicketsPerforatedIconThin,
};

export const TicketsPerforatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketsPerforatedVariants[variant as keyof typeof TicketsPerforatedVariants]
      ?? TicketsPerforatedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketsPerforatedIcon instead. */
export { TicketsPerforatedIcon as TicketsPerforated };

const TicketsSimpleVariants = {
  "default": TicketsSimpleIconDefault,
  "light": TicketsSimpleIconLight,
  "regular": TicketsSimpleIconRegular,
  "thin": TicketsSimpleIconThin,
};

export const TicketsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketsSimpleVariants[variant as keyof typeof TicketsSimpleVariants]
      ?? TicketsSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketsSimpleIcon instead. */
export { TicketsSimpleIcon as TicketsSimple };

const TildeVariants = {
  "light": TildeIconLight,
  "regular": TildeIconRegular,
  "thin": TildeIconThin,
};

export const TildeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TildeVariants[variant as keyof typeof TildeVariants]
      ?? TildeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TildeIcon instead. */
export { TildeIcon as Tilde };

const TimelineVariants = {
  "default": TimelineIconDefault,
  "light": TimelineIconLight,
  "regular": TimelineIconRegular,
  "thin": TimelineIconThin,
};

export const TimelineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TimelineVariants[variant as keyof typeof TimelineVariants]
      ?? TimelineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TimelineIcon instead. */
export { TimelineIcon as Timeline };

const TimelineArrowVariants = {
  "default": TimelineArrowIconDefault,
  "light": TimelineArrowIconLight,
  "regular": TimelineArrowIconRegular,
  "thin": TimelineArrowIconThin,
};

export const TimelineArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TimelineArrowVariants[variant as keyof typeof TimelineArrowVariants]
      ?? TimelineArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TimelineArrowIcon instead. */
export { TimelineArrowIcon as TimelineArrow };

const TimerVariants = {
  "default": TimerIconDefault,
  "light": TimerIconLight,
  "regular": TimerIconRegular,
  "thin": TimerIconThin,
};

export const TimerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TimerVariants[variant as keyof typeof TimerVariants]
      ?? TimerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TimerIcon instead. */
export { TimerIcon as Timer };

const TimesToSlotVariants = {
  "default": TimesToSlotIconDefault,
  "light": TimesToSlotIconLight,
  "regular": TimesToSlotIconRegular,
  "thin": TimesToSlotIconThin,
};

export const TimesToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TimesToSlotVariants[variant as keyof typeof TimesToSlotVariants]
      ?? TimesToSlotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TimesToSlotIcon instead. */
export { TimesToSlotIcon as TimesToSlot };

const TireVariants = {
  "default": TireIconDefault,
  "light": TireIconLight,
  "regular": TireIconRegular,
  "thin": TireIconThin,
};

export const TireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TireVariants[variant as keyof typeof TireVariants]
      ?? TireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TireIcon instead. */
export { TireIcon as Tire };

const TireFlatVariants = {
  "default": TireFlatIconDefault,
  "light": TireFlatIconLight,
  "regular": TireFlatIconRegular,
  "thin": TireFlatIconThin,
};

export const TireFlatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TireFlatVariants[variant as keyof typeof TireFlatVariants]
      ?? TireFlatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TireFlatIcon instead. */
export { TireFlatIcon as TireFlat };

const TirePressureWarningVariants = {
  "default": TirePressureWarningIconDefault,
  "light": TirePressureWarningIconLight,
  "regular": TirePressureWarningIconRegular,
  "thin": TirePressureWarningIconThin,
};

export const TirePressureWarningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TirePressureWarningVariants[variant as keyof typeof TirePressureWarningVariants]
      ?? TirePressureWarningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TirePressureWarningIcon instead. */
export { TirePressureWarningIcon as TirePressureWarning };

const TireRuggedVariants = {
  "default": TireRuggedIconDefault,
  "light": TireRuggedIconLight,
  "regular": TireRuggedIconRegular,
  "thin": TireRuggedIconThin,
};

export const TireRuggedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TireRuggedVariants[variant as keyof typeof TireRuggedVariants]
      ?? TireRuggedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TireRuggedIcon instead. */
export { TireRuggedIcon as TireRugged };

const ToggleLargeOffVariants = {
  "default": ToggleLargeOffIconDefault,
  "light": ToggleLargeOffIconLight,
  "regular": ToggleLargeOffIconRegular,
  "thin": ToggleLargeOffIconThin,
};

export const ToggleLargeOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToggleLargeOffVariants[variant as keyof typeof ToggleLargeOffVariants]
      ?? ToggleLargeOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToggleLargeOffIcon instead. */
export { ToggleLargeOffIcon as ToggleLargeOff };

const ToggleLargeOnVariants = {
  "default": ToggleLargeOnIconDefault,
  "light": ToggleLargeOnIconLight,
  "regular": ToggleLargeOnIconRegular,
  "thin": ToggleLargeOnIconThin,
};

export const ToggleLargeOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToggleLargeOnVariants[variant as keyof typeof ToggleLargeOnVariants]
      ?? ToggleLargeOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToggleLargeOnIcon instead. */
export { ToggleLargeOnIcon as ToggleLargeOn };

const ToggleOffVariants = {
  "default": ToggleOffIconDefault,
  "light": ToggleOffIconLight,
  "regular": ToggleOffIconRegular,
  "thin": ToggleOffIconThin,
};

export const ToggleOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToggleOffVariants[variant as keyof typeof ToggleOffVariants]
      ?? ToggleOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToggleOffIcon instead. */
export { ToggleOffIcon as ToggleOff };

const ToggleOnVariants = {
  "default": ToggleOnIconDefault,
  "light": ToggleOnIconLight,
  "regular": ToggleOnIconRegular,
  "thin": ToggleOnIconThin,
};

export const ToggleOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToggleOnVariants[variant as keyof typeof ToggleOnVariants]
      ?? ToggleOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToggleOnIcon instead. */
export { ToggleOnIcon as ToggleOn };

const ToiletVariants = {
  "default": ToiletIconDefault,
  "light": ToiletIconLight,
  "regular": ToiletIconRegular,
  "thin": ToiletIconThin,
};

export const ToiletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletVariants[variant as keyof typeof ToiletVariants]
      ?? ToiletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletIcon instead. */
export { ToiletIcon as Toilet };

const ToiletPaperVariants = {
  "default": ToiletPaperIconDefault,
  "light": ToiletPaperIconLight,
  "regular": ToiletPaperIconRegular,
  "thin": ToiletPaperIconThin,
};

export const ToiletPaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperVariants[variant as keyof typeof ToiletPaperVariants]
      ?? ToiletPaperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperIcon instead. */
export { ToiletPaperIcon as ToiletPaper };

const ToiletPaperBlankUnderVariants = {
  "default": ToiletPaperBlankUnderIconDefault,
  "light": ToiletPaperBlankUnderIconLight,
  "regular": ToiletPaperBlankUnderIconRegular,
  "thin": ToiletPaperBlankUnderIconThin,
};

export const ToiletPaperBlankUnderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperBlankUnderVariants[variant as keyof typeof ToiletPaperBlankUnderVariants]
      ?? ToiletPaperBlankUnderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperBlankUnderIcon instead. */
export { ToiletPaperBlankUnderIcon as ToiletPaperBlankUnder };

const ToiletPaperCheckVariants = {
  "default": ToiletPaperCheckIconDefault,
  "light": ToiletPaperCheckIconLight,
  "regular": ToiletPaperCheckIconRegular,
  "thin": ToiletPaperCheckIconThin,
};

export const ToiletPaperCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperCheckVariants[variant as keyof typeof ToiletPaperCheckVariants]
      ?? ToiletPaperCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperCheckIcon instead. */
export { ToiletPaperCheckIcon as ToiletPaperCheck };

const ToiletPaperReverseSlashVariants = {
  "default": ToiletPaperReverseSlashIconDefault,
  "light": ToiletPaperReverseSlashIconLight,
  "regular": ToiletPaperReverseSlashIconRegular,
  "thin": ToiletPaperReverseSlashIconThin,
};

export const ToiletPaperReverseSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperReverseSlashVariants[variant as keyof typeof ToiletPaperReverseSlashVariants]
      ?? ToiletPaperReverseSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperReverseSlashIcon instead. */
export { ToiletPaperReverseSlashIcon as ToiletPaperReverseSlash };

const ToiletPaperSlashVariants = {
  "default": ToiletPaperSlashIconDefault,
  "light": ToiletPaperSlashIconLight,
  "regular": ToiletPaperSlashIconRegular,
  "thin": ToiletPaperSlashIconThin,
};

export const ToiletPaperSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperSlashVariants[variant as keyof typeof ToiletPaperSlashVariants]
      ?? ToiletPaperSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperSlashIcon instead. */
export { ToiletPaperSlashIcon as ToiletPaperSlash };

const ToiletPaperXmarkVariants = {
  "default": ToiletPaperXmarkIconDefault,
  "light": ToiletPaperXmarkIconLight,
  "regular": ToiletPaperXmarkIconRegular,
  "thin": ToiletPaperXmarkIconThin,
};

export const ToiletPaperXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPaperXmarkVariants[variant as keyof typeof ToiletPaperXmarkVariants]
      ?? ToiletPaperXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPaperXmarkIcon instead. */
export { ToiletPaperXmarkIcon as ToiletPaperXmark };

const ToiletPortableVariants = {
  "default": ToiletPortableIconDefault,
  "light": ToiletPortableIconLight,
  "regular": ToiletPortableIconRegular,
  "thin": ToiletPortableIconThin,
};

export const ToiletPortableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletPortableVariants[variant as keyof typeof ToiletPortableVariants]
      ?? ToiletPortableVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletPortableIcon instead. */
export { ToiletPortableIcon as ToiletPortable };

const ToiletsPortableVariants = {
  "default": ToiletsPortableIconDefault,
  "light": ToiletsPortableIconLight,
  "regular": ToiletsPortableIconRegular,
  "thin": ToiletsPortableIconThin,
};

export const ToiletsPortableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToiletsPortableVariants[variant as keyof typeof ToiletsPortableVariants]
      ?? ToiletsPortableVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToiletsPortableIcon instead. */
export { ToiletsPortableIcon as ToiletsPortable };

const TomatoVariants = {
  "default": TomatoIconDefault,
  "light": TomatoIconLight,
  "regular": TomatoIconRegular,
  "thin": TomatoIconThin,
};

export const TomatoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TomatoVariants[variant as keyof typeof TomatoVariants]
      ?? TomatoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TomatoIcon instead. */
export { TomatoIcon as Tomato };

const TombstoneVariants = {
  "default": TombstoneIconDefault,
  "light": TombstoneIconLight,
  "regular": TombstoneIconRegular,
  "thin": TombstoneIconThin,
};

export const TombstoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TombstoneVariants[variant as keyof typeof TombstoneVariants]
      ?? TombstoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TombstoneIcon instead. */
export { TombstoneIcon as Tombstone };

const TombstoneAltVariants = {
  "default": TombstoneAltIconDefault,
  "light": TombstoneAltIconLight,
  "regular": TombstoneAltIconRegular,
  "thin": TombstoneAltIconThin,
};

export const TombstoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TombstoneAltVariants[variant as keyof typeof TombstoneAltVariants]
      ?? TombstoneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TombstoneAltIcon instead. */
export { TombstoneAltIcon as TombstoneAlt };

const ToolboxVariants = {
  "default": ToolboxIconDefault,
  "light": ToolboxIconLight,
  "regular": ToolboxIconRegular,
  "thin": ToolboxIconThin,
};

export const ToolboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToolboxVariants[variant as keyof typeof ToolboxVariants]
      ?? ToolboxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToolboxIcon instead. */
export { ToolboxIcon as Toolbox };

const ToothVariants = {
  "light": ToothIconLight,
  "regular": ToothIconRegular,
  "thin": ToothIconThin,
};

export const ToothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToothVariants[variant as keyof typeof ToothVariants]
      ?? ToothVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToothIcon instead. */
export { ToothIcon as Tooth };

const ToothbrushVariants = {
  "default": ToothbrushIconDefault,
  "light": ToothbrushIconLight,
  "regular": ToothbrushIconRegular,
  "thin": ToothbrushIconThin,
};

export const ToothbrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToothbrushVariants[variant as keyof typeof ToothbrushVariants]
      ?? ToothbrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToothbrushIcon instead. */
export { ToothbrushIcon as Toothbrush };

const ToriiGateVariants = {
  "default": ToriiGateIconDefault,
  "light": ToriiGateIconLight,
  "regular": ToriiGateIconRegular,
  "thin": ToriiGateIconThin,
};

export const ToriiGateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ToriiGateVariants[variant as keyof typeof ToriiGateVariants]
      ?? ToriiGateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ToriiGateIcon instead. */
export { ToriiGateIcon as ToriiGate };

const TornadoVariants = {
  "default": TornadoIconDefault,
  "light": TornadoIconLight,
  "regular": TornadoIconRegular,
  "thin": TornadoIconThin,
};

export const TornadoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TornadoVariants[variant as keyof typeof TornadoVariants]
      ?? TornadoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TornadoIcon instead. */
export { TornadoIcon as Tornado };

const TowerCellVariants = {
  "default": TowerCellIconDefault,
  "light": TowerCellIconLight,
  "regular": TowerCellIconRegular,
  "thin": TowerCellIconThin,
};

export const TowerCellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TowerCellVariants[variant as keyof typeof TowerCellVariants]
      ?? TowerCellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TowerCellIcon instead. */
export { TowerCellIcon as TowerCell };

const TowerControlVariants = {
  "default": TowerControlIconDefault,
  "light": TowerControlIconLight,
  "regular": TowerControlIconRegular,
  "thin": TowerControlIconThin,
};

export const TowerControlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TowerControlVariants[variant as keyof typeof TowerControlVariants]
      ?? TowerControlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TowerControlIcon instead. */
export { TowerControlIcon as TowerControl };

const TowerObservationVariants = {
  "default": TowerObservationIconDefault,
  "light": TowerObservationIconLight,
  "regular": TowerObservationIconRegular,
  "thin": TowerObservationIconThin,
};

export const TowerObservationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TowerObservationVariants[variant as keyof typeof TowerObservationVariants]
      ?? TowerObservationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TowerObservationIcon instead. */
export { TowerObservationIcon as TowerObservation };

const TowerReceiveVariants = {
  "default": TowerReceiveIconDefault,
  "light": TowerReceiveIconLight,
  "regular": TowerReceiveIconRegular,
  "thin": TowerReceiveIconThin,
};

export const TowerReceiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TowerReceiveVariants[variant as keyof typeof TowerReceiveVariants]
      ?? TowerReceiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TowerReceiveIcon instead. */
export { TowerReceiveIcon as TowerReceive };

const TractorVariants = {
  "default": TractorIconDefault,
  "light": TractorIconLight,
  "regular": TractorIconRegular,
  "thin": TractorIconThin,
};

export const TractorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TractorVariants[variant as keyof typeof TractorVariants]
      ?? TractorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TractorIcon instead. */
export { TractorIcon as Tractor };

const TrademarkVariants = {
  "default": TrademarkIconDefault,
  "light": TrademarkIconLight,
  "regular": TrademarkIconRegular,
  "thin": TrademarkIconThin,
};

export const TrademarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrademarkVariants[variant as keyof typeof TrademarkVariants]
      ?? TrademarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrademarkIcon instead. */
export { TrademarkIcon as Trademark };

const TrafficConeVariants = {
  "default": TrafficConeIconDefault,
  "light": TrafficConeIconLight,
  "regular": TrafficConeIconRegular,
  "thin": TrafficConeIconThin,
};

export const TrafficConeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrafficConeVariants[variant as keyof typeof TrafficConeVariants]
      ?? TrafficConeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrafficConeIcon instead. */
export { TrafficConeIcon as TrafficCone };

const TrafficLightVariants = {
  "default": TrafficLightIconDefault,
  "light": TrafficLightIconLight,
  "regular": TrafficLightIconRegular,
  "thin": TrafficLightIconThin,
};

export const TrafficLightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrafficLightVariants[variant as keyof typeof TrafficLightVariants]
      ?? TrafficLightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrafficLightIcon instead. */
export { TrafficLightIcon as TrafficLight };

const TrafficLightGoVariants = {
  "default": TrafficLightGoIconDefault,
  "light": TrafficLightGoIconLight,
  "regular": TrafficLightGoIconRegular,
  "thin": TrafficLightGoIconThin,
};

export const TrafficLightGoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrafficLightGoVariants[variant as keyof typeof TrafficLightGoVariants]
      ?? TrafficLightGoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrafficLightGoIcon instead. */
export { TrafficLightGoIcon as TrafficLightGo };

const TrafficLightSlowVariants = {
  "default": TrafficLightSlowIconDefault,
  "light": TrafficLightSlowIconLight,
  "regular": TrafficLightSlowIconRegular,
  "thin": TrafficLightSlowIconThin,
};

export const TrafficLightSlowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrafficLightSlowVariants[variant as keyof typeof TrafficLightSlowVariants]
      ?? TrafficLightSlowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrafficLightSlowIcon instead. */
export { TrafficLightSlowIcon as TrafficLightSlow };

const TrafficLightStopVariants = {
  "default": TrafficLightStopIconDefault,
  "light": TrafficLightStopIconLight,
  "regular": TrafficLightStopIconRegular,
  "thin": TrafficLightStopIconThin,
};

export const TrafficLightStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrafficLightStopVariants[variant as keyof typeof TrafficLightStopVariants]
      ?? TrafficLightStopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrafficLightStopIcon instead. */
export { TrafficLightStopIcon as TrafficLightStop };

const TrailerVariants = {
  "default": TrailerIconDefault,
  "light": TrailerIconLight,
  "regular": TrailerIconRegular,
  "thin": TrailerIconThin,
};

export const TrailerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrailerVariants[variant as keyof typeof TrailerVariants]
      ?? TrailerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrailerIcon instead. */
export { TrailerIcon as Trailer };

const TrainVariants = {
  "default": TrainIconDefault,
  "light": TrainIconLight,
  "regular": TrainIconRegular,
  "thin": TrainIconThin,
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainVariants[variant as keyof typeof TrainVariants]
      ?? TrainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainIcon instead. */
export { TrainIcon as Train };

const TrainStopVariants = {
  "default": TrainStopIconDefault,
  "light": TrainStopIconLight,
  "regular": TrainStopIconRegular,
  "thin": TrainStopIconThin,
};

export const TrainStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainStopVariants[variant as keyof typeof TrainStopVariants]
      ?? TrainStopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainStopIcon instead. */
export { TrainStopIcon as TrainStop };

const TrainTrackVariants = {
  "default": TrainTrackIconDefault,
  "light": TrainTrackIconLight,
  "regular": TrainTrackIconRegular,
  "thin": TrainTrackIconThin,
};

export const TrainTrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainTrackVariants[variant as keyof typeof TrainTrackVariants]
      ?? TrainTrackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainTrackIcon instead. */
export { TrainTrackIcon as TrainTrack };

const TrainTramVariants = {
  "default": TrainTramIconDefault,
  "light": TrainTramIconLight,
  "regular": TrainTramIconRegular,
  "thin": TrainTramIconThin,
};

export const TrainTramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainTramVariants[variant as keyof typeof TrainTramVariants]
      ?? TrainTramVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainTramIcon instead. */
export { TrainTramIcon as TrainTram };

const TrainTunnelVariants = {
  "default": TrainTunnelIconDefault,
  "light": TrainTunnelIconLight,
  "regular": TrainTunnelIconRegular,
  "thin": TrainTunnelIconThin,
};

export const TrainTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainTunnelVariants[variant as keyof typeof TrainTunnelVariants]
      ?? TrainTunnelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainTunnelIcon instead. */
export { TrainTunnelIcon as TrainTunnel };

const TransducerVariants = {
  "default": TransducerIconDefault,
  "light": TransducerIconLight,
  "regular": TransducerIconRegular,
  "thin": TransducerIconThin,
};

export const TransducerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransducerVariants[variant as keyof typeof TransducerVariants]
      ?? TransducerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransducerIcon instead. */
export { TransducerIcon as Transducer };

const TransformerBoltVariants = {
  "default": TransformerBoltIconDefault,
  "light": TransformerBoltIconLight,
  "regular": TransformerBoltIconRegular,
  "thin": TransformerBoltIconThin,
};

export const TransformerBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransformerBoltVariants[variant as keyof typeof TransformerBoltVariants]
      ?? TransformerBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransformerBoltIcon instead. */
export { TransformerBoltIcon as TransformerBolt };

const TransgenderVariants = {
  "default": TransgenderIconDefault,
  "light": TransgenderIconLight,
  "regular": TransgenderIconRegular,
  "thin": TransgenderIconThin,
};

export const TransgenderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransgenderVariants[variant as keyof typeof TransgenderVariants]
      ?? TransgenderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransgenderIcon instead. */
export { TransgenderIcon as Transgender };

const TransmissionVariants = {
  "default": TransmissionIconDefault,
  "light": TransmissionIconLight,
  "regular": TransmissionIconRegular,
  "thin": TransmissionIconThin,
};

export const TransmissionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransmissionVariants[variant as keyof typeof TransmissionVariants]
      ?? TransmissionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransmissionIcon instead. */
export { TransmissionIcon as Transmission };

const TransporterVariants = {
  "default": TransporterIconDefault,
  "light": TransporterIconLight,
  "regular": TransporterIconRegular,
  "thin": TransporterIconThin,
};

export const TransporterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransporterVariants[variant as keyof typeof TransporterVariants]
      ?? TransporterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransporterIcon instead. */
export { TransporterIcon as Transporter };

const Transporter1Variants = {
  "default": Transporter1IconDefault,
  "light": Transporter1IconLight,
  "regular": Transporter1IconRegular,
  "thin": Transporter1IconThin,
};

export const Transporter1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter1Variants[variant as keyof typeof Transporter1Variants]
      ?? Transporter1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter1Icon instead. */
export { Transporter1Icon as Transporter1 };

const Transporter2Variants = {
  "default": Transporter2IconDefault,
  "light": Transporter2IconLight,
  "regular": Transporter2IconRegular,
  "thin": Transporter2IconThin,
};

export const Transporter2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter2Variants[variant as keyof typeof Transporter2Variants]
      ?? Transporter2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter2Icon instead. */
export { Transporter2Icon as Transporter2 };

const Transporter3Variants = {
  "default": Transporter3IconDefault,
  "light": Transporter3IconLight,
  "regular": Transporter3IconRegular,
  "thin": Transporter3IconThin,
};

export const Transporter3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter3Variants[variant as keyof typeof Transporter3Variants]
      ?? Transporter3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter3Icon instead. */
export { Transporter3Icon as Transporter3 };

const Transporter4Variants = {
  "default": Transporter4IconDefault,
  "light": Transporter4IconLight,
  "regular": Transporter4IconRegular,
  "thin": Transporter4IconThin,
};

export const Transporter4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter4Variants[variant as keyof typeof Transporter4Variants]
      ?? Transporter4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter4Icon instead. */
export { Transporter4Icon as Transporter4 };

const Transporter5Variants = {
  "default": Transporter5IconDefault,
  "light": Transporter5IconLight,
  "regular": Transporter5IconRegular,
  "thin": Transporter5IconThin,
};

export const Transporter5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter5Variants[variant as keyof typeof Transporter5Variants]
      ?? Transporter5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter5Icon instead. */
export { Transporter5Icon as Transporter5 };

const Transporter6Variants = {
  "default": Transporter6IconDefault,
  "light": Transporter6IconLight,
  "regular": Transporter6IconRegular,
  "thin": Transporter6IconThin,
};

export const Transporter6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter6Variants[variant as keyof typeof Transporter6Variants]
      ?? Transporter6Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter6Icon instead. */
export { Transporter6Icon as Transporter6 };

const Transporter7Variants = {
  "default": Transporter7IconDefault,
  "light": Transporter7IconLight,
  "regular": Transporter7IconRegular,
  "thin": Transporter7IconThin,
};

export const Transporter7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Transporter7Variants[variant as keyof typeof Transporter7Variants]
      ?? Transporter7Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Transporter7Icon instead. */
export { Transporter7Icon as Transporter7 };

const TransporterEmptyVariants = {
  "default": TransporterEmptyIconDefault,
  "light": TransporterEmptyIconLight,
  "regular": TransporterEmptyIconRegular,
  "thin": TransporterEmptyIconThin,
};

export const TransporterEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TransporterEmptyVariants[variant as keyof typeof TransporterEmptyVariants]
      ?? TransporterEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TransporterEmptyIcon instead. */
export { TransporterEmptyIcon as TransporterEmpty };

const TrashVariants = {
  "default": TrashIconDefault,
  "light": TrashIconLight,
  "regular": TrashIconRegular,
  "thin": TrashIconThin,
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashVariants[variant as keyof typeof TrashVariants]
      ?? TrashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashIcon instead. */
export { TrashIcon as Trash };

const TrashAltVariants = {
  "default": TrashAltIconDefault,
  "light": TrashAltIconLight,
  "regular": TrashAltIconRegular,
  "thin": TrashAltIconThin,
};

export const TrashAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashAltVariants[variant as keyof typeof TrashAltVariants]
      ?? TrashAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashAltIcon instead. */
export { TrashAltIcon as TrashAlt };

const TrashAltSlashVariants = {
  "default": TrashAltSlashIconDefault,
  "light": TrashAltSlashIconLight,
  "regular": TrashAltSlashIconRegular,
  "thin": TrashAltSlashIconThin,
};

export const TrashAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashAltSlashVariants[variant as keyof typeof TrashAltSlashVariants]
      ?? TrashAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashAltSlashIcon instead. */
export { TrashAltSlashIcon as TrashAltSlash };

const TrashArrowTurnLeftVariants = {
  "default": TrashArrowTurnLeftIconDefault,
  "light": TrashArrowTurnLeftIconLight,
  "regular": TrashArrowTurnLeftIconRegular,
  "thin": TrashArrowTurnLeftIconThin,
};

export const TrashArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashArrowTurnLeftVariants[variant as keyof typeof TrashArrowTurnLeftVariants]
      ?? TrashArrowTurnLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashArrowTurnLeftIcon instead. */
export { TrashArrowTurnLeftIcon as TrashArrowTurnLeft };

const TrashArrowUpVariants = {
  "default": TrashArrowUpIconDefault,
  "light": TrashArrowUpIconLight,
  "regular": TrashArrowUpIconRegular,
  "thin": TrashArrowUpIconThin,
};

export const TrashArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashArrowUpVariants[variant as keyof typeof TrashArrowUpVariants]
      ?? TrashArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashArrowUpIcon instead. */
export { TrashArrowUpIcon as TrashArrowUp };

const TrashCanArrowTurnLeftVariants = {
  "default": TrashCanArrowTurnLeftIconDefault,
  "light": TrashCanArrowTurnLeftIconLight,
  "regular": TrashCanArrowTurnLeftIconRegular,
  "thin": TrashCanArrowTurnLeftIconThin,
};

export const TrashCanArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanArrowTurnLeftVariants[variant as keyof typeof TrashCanArrowTurnLeftVariants]
      ?? TrashCanArrowTurnLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanArrowTurnLeftIcon instead. */
export { TrashCanArrowTurnLeftIcon as TrashCanArrowTurnLeft };

const TrashCanArrowUpVariants = {
  "default": TrashCanArrowUpIconDefault,
  "light": TrashCanArrowUpIconLight,
  "regular": TrashCanArrowUpIconRegular,
  "thin": TrashCanArrowUpIconThin,
};

export const TrashCanArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanArrowUpVariants[variant as keyof typeof TrashCanArrowUpVariants]
      ?? TrashCanArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanArrowUpIcon instead. */
export { TrashCanArrowUpIcon as TrashCanArrowUp };

const TrashCanCheckVariants = {
  "default": TrashCanCheckIconDefault,
  "light": TrashCanCheckIconLight,
  "regular": TrashCanCheckIconRegular,
  "thin": TrashCanCheckIconThin,
};

export const TrashCanCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanCheckVariants[variant as keyof typeof TrashCanCheckVariants]
      ?? TrashCanCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanCheckIcon instead. */
export { TrashCanCheckIcon as TrashCanCheck };

const TrashCanClockVariants = {
  "default": TrashCanClockIconDefault,
  "light": TrashCanClockIconLight,
  "regular": TrashCanClockIconRegular,
  "thin": TrashCanClockIconThin,
};

export const TrashCanClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanClockVariants[variant as keyof typeof TrashCanClockVariants]
      ?? TrashCanClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanClockIcon instead. */
export { TrashCanClockIcon as TrashCanClock };

const TrashCanListVariants = {
  "default": TrashCanListIconDefault,
  "light": TrashCanListIconLight,
  "regular": TrashCanListIconRegular,
  "thin": TrashCanListIconThin,
};

export const TrashCanListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanListVariants[variant as keyof typeof TrashCanListVariants]
      ?? TrashCanListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanListIcon instead. */
export { TrashCanListIcon as TrashCanList };

const TrashCanPlusVariants = {
  "default": TrashCanPlusIconDefault,
  "light": TrashCanPlusIconLight,
  "regular": TrashCanPlusIconRegular,
  "thin": TrashCanPlusIconThin,
};

export const TrashCanPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanPlusVariants[variant as keyof typeof TrashCanPlusVariants]
      ?? TrashCanPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanPlusIcon instead. */
export { TrashCanPlusIcon as TrashCanPlus };

const TrashCanXmarkVariants = {
  "default": TrashCanXmarkIconDefault,
  "light": TrashCanXmarkIconLight,
  "regular": TrashCanXmarkIconRegular,
  "thin": TrashCanXmarkIconThin,
};

export const TrashCanXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCanXmarkVariants[variant as keyof typeof TrashCanXmarkVariants]
      ?? TrashCanXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCanXmarkIcon instead. */
export { TrashCanXmarkIcon as TrashCanXmark };

const TrashCheckVariants = {
  "default": TrashCheckIconDefault,
  "light": TrashCheckIconLight,
  "regular": TrashCheckIconRegular,
  "thin": TrashCheckIconThin,
};

export const TrashCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashCheckVariants[variant as keyof typeof TrashCheckVariants]
      ?? TrashCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashCheckIcon instead. */
export { TrashCheckIcon as TrashCheck };

const TrashClockVariants = {
  "default": TrashClockIconDefault,
  "light": TrashClockIconLight,
  "regular": TrashClockIconRegular,
  "thin": TrashClockIconThin,
};

export const TrashClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashClockVariants[variant as keyof typeof TrashClockVariants]
      ?? TrashClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashClockIcon instead. */
export { TrashClockIcon as TrashClock };

const TrashListVariants = {
  "default": TrashListIconDefault,
  "light": TrashListIconLight,
  "regular": TrashListIconRegular,
  "thin": TrashListIconThin,
};

export const TrashListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashListVariants[variant as keyof typeof TrashListVariants]
      ?? TrashListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashListIcon instead. */
export { TrashListIcon as TrashList };

const TrashPlusVariants = {
  "default": TrashPlusIconDefault,
  "light": TrashPlusIconLight,
  "regular": TrashPlusIconRegular,
  "thin": TrashPlusIconThin,
};

export const TrashPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashPlusVariants[variant as keyof typeof TrashPlusVariants]
      ?? TrashPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashPlusIcon instead. */
export { TrashPlusIcon as TrashPlus };

const TrashSlashVariants = {
  "default": TrashSlashIconDefault,
  "light": TrashSlashIconLight,
  "regular": TrashSlashIconRegular,
  "thin": TrashSlashIconThin,
};

export const TrashSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashSlashVariants[variant as keyof typeof TrashSlashVariants]
      ?? TrashSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashSlashIcon instead. */
export { TrashSlashIcon as TrashSlash };

const TrashXmarkVariants = {
  "default": TrashXmarkIconDefault,
  "light": TrashXmarkIconLight,
  "regular": TrashXmarkIconRegular,
  "thin": TrashXmarkIconThin,
};

export const TrashXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashXmarkVariants[variant as keyof typeof TrashXmarkVariants]
      ?? TrashXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashXmarkIcon instead. */
export { TrashXmarkIcon as TrashXmark };

const TreasureChestVariants = {
  "default": TreasureChestIconDefault,
  "light": TreasureChestIconLight,
  "regular": TreasureChestIconRegular,
  "thin": TreasureChestIconThin,
};

export const TreasureChestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreasureChestVariants[variant as keyof typeof TreasureChestVariants]
      ?? TreasureChestVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreasureChestIcon instead. */
export { TreasureChestIcon as TreasureChest };

const TreeVariants = {
  "default": TreeIconDefault,
  "light": TreeIconLight,
  "regular": TreeIconRegular,
  "thin": TreeIconThin,
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeVariants[variant as keyof typeof TreeVariants]
      ?? TreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeIcon instead. */
export { TreeIcon as Tree };

const TreeAltVariants = {
  "default": TreeAltIconDefault,
  "light": TreeAltIconLight,
  "regular": TreeAltIconRegular,
  "thin": TreeAltIconThin,
};

export const TreeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeAltVariants[variant as keyof typeof TreeAltVariants]
      ?? TreeAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeAltIcon instead. */
export { TreeAltIcon as TreeAlt };

const TreeChristmasVariants = {
  "default": TreeChristmasIconDefault,
  "light": TreeChristmasIconLight,
  "regular": TreeChristmasIconRegular,
  "thin": TreeChristmasIconThin,
};

export const TreeChristmasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeChristmasVariants[variant as keyof typeof TreeChristmasVariants]
      ?? TreeChristmasVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeChristmasIcon instead. */
export { TreeChristmasIcon as TreeChristmas };

const TreeCityVariants = {
  "default": TreeCityIconDefault,
  "light": TreeCityIconLight,
  "regular": TreeCityIconRegular,
  "thin": TreeCityIconThin,
};

export const TreeCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeCityVariants[variant as keyof typeof TreeCityVariants]
      ?? TreeCityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeCityIcon instead. */
export { TreeCityIcon as TreeCity };

const TreeDecoratedVariants = {
  "default": TreeDecoratedIconDefault,
  "light": TreeDecoratedIconLight,
  "regular": TreeDecoratedIconRegular,
  "thin": TreeDecoratedIconThin,
};

export const TreeDecoratedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeDecoratedVariants[variant as keyof typeof TreeDecoratedVariants]
      ?? TreeDecoratedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeDecoratedIcon instead. */
export { TreeDecoratedIcon as TreeDecorated };

const TreeLargeVariants = {
  "default": TreeLargeIconDefault,
  "light": TreeLargeIconLight,
  "regular": TreeLargeIconRegular,
  "thin": TreeLargeIconThin,
};

export const TreeLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeLargeVariants[variant as keyof typeof TreeLargeVariants]
      ?? TreeLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeLargeIcon instead. */
export { TreeLargeIcon as TreeLarge };

const TreePalmVariants = {
  "default": TreePalmIconDefault,
  "light": TreePalmIconLight,
  "regular": TreePalmIconRegular,
  "thin": TreePalmIconThin,
};

export const TreePalmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreePalmVariants[variant as keyof typeof TreePalmVariants]
      ?? TreePalmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreePalmIcon instead. */
export { TreePalmIcon as TreePalm };

const TreesVariants = {
  "default": TreesIconDefault,
  "light": TreesIconLight,
  "regular": TreesIconRegular,
  "thin": TreesIconThin,
};

export const TreesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreesVariants[variant as keyof typeof TreesVariants]
      ?? TreesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreesIcon instead. */
export { TreesIcon as Trees };

const TriangleVariants = {
  "light": TriangleIconLight,
  "regular": TriangleIconRegular,
  "thin": TriangleIconThin,
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleVariants[variant as keyof typeof TriangleVariants]
      ?? TriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleIcon instead. */
export { TriangleIcon as Triangle };

const TriangleInstrumentVariants = {
  "default": TriangleInstrumentIconDefault,
  "light": TriangleInstrumentIconLight,
  "regular": TriangleInstrumentIconRegular,
  "thin": TriangleInstrumentIconThin,
};

export const TriangleInstrumentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleInstrumentVariants[variant as keyof typeof TriangleInstrumentVariants]
      ?? TriangleInstrumentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleInstrumentIcon instead. */
export { TriangleInstrumentIcon as TriangleInstrument };

const TricycleVariants = {
  "default": TricycleIconDefault,
  "light": TricycleIconLight,
  "regular": TricycleIconRegular,
  "thin": TricycleIconThin,
};

export const TricycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TricycleVariants[variant as keyof typeof TricycleVariants]
      ?? TricycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TricycleIcon instead. */
export { TricycleIcon as Tricycle };

const TricycleAdultVariants = {
  "default": TricycleAdultIconDefault,
  "light": TricycleAdultIconLight,
  "regular": TricycleAdultIconRegular,
  "thin": TricycleAdultIconThin,
};

export const TricycleAdultIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TricycleAdultVariants[variant as keyof typeof TricycleAdultVariants]
      ?? TricycleAdultVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TricycleAdultIcon instead. */
export { TricycleAdultIcon as TricycleAdult };

const TrilliumVariants = {
  "default": TrilliumIconDefault,
  "light": TrilliumIconLight,
  "regular": TrilliumIconRegular,
  "thin": TrilliumIconThin,
};

export const TrilliumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrilliumVariants[variant as keyof typeof TrilliumVariants]
      ?? TrilliumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrilliumIcon instead. */
export { TrilliumIcon as Trillium };

const TripleChevronsDownVariants = {
  "default": TripleChevronsDownIconDefault,
  "light": TripleChevronsDownIconLight,
  "regular": TripleChevronsDownIconRegular,
  "thin": TripleChevronsDownIconThin,
};

export const TripleChevronsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TripleChevronsDownVariants[variant as keyof typeof TripleChevronsDownVariants]
      ?? TripleChevronsDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TripleChevronsDownIcon instead. */
export { TripleChevronsDownIcon as TripleChevronsDown };

const TripleChevronsLeftVariants = {
  "default": TripleChevronsLeftIconDefault,
  "light": TripleChevronsLeftIconLight,
  "regular": TripleChevronsLeftIconRegular,
  "thin": TripleChevronsLeftIconThin,
};

export const TripleChevronsLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TripleChevronsLeftVariants[variant as keyof typeof TripleChevronsLeftVariants]
      ?? TripleChevronsLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TripleChevronsLeftIcon instead. */
export { TripleChevronsLeftIcon as TripleChevronsLeft };

const TripleChevronsRightVariants = {
  "default": TripleChevronsRightIconDefault,
  "light": TripleChevronsRightIconLight,
  "regular": TripleChevronsRightIconRegular,
  "thin": TripleChevronsRightIconThin,
};

export const TripleChevronsRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TripleChevronsRightVariants[variant as keyof typeof TripleChevronsRightVariants]
      ?? TripleChevronsRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TripleChevronsRightIcon instead. */
export { TripleChevronsRightIcon as TripleChevronsRight };

const TripleChevronsUpVariants = {
  "default": TripleChevronsUpIconDefault,
  "light": TripleChevronsUpIconLight,
  "regular": TripleChevronsUpIconRegular,
  "thin": TripleChevronsUpIconThin,
};

export const TripleChevronsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TripleChevronsUpVariants[variant as keyof typeof TripleChevronsUpVariants]
      ?? TripleChevronsUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TripleChevronsUpIcon instead. */
export { TripleChevronsUpIcon as TripleChevronsUp };

const TromboneVariants = {
  "default": TromboneIconDefault,
  "light": TromboneIconLight,
  "regular": TromboneIconRegular,
  "thin": TromboneIconThin,
};

export const TromboneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TromboneVariants[variant as keyof typeof TromboneVariants]
      ?? TromboneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TromboneIcon instead. */
export { TromboneIcon as Trombone };

const TrophyVariants = {
  "default": TrophyIconDefault,
  "light": TrophyIconLight,
  "regular": TrophyIconRegular,
  "thin": TrophyIconThin,
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyVariants[variant as keyof typeof TrophyVariants]
      ?? TrophyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyIcon instead. */
export { TrophyIcon as Trophy };

const TrophyAltVariants = {
  "default": TrophyAltIconDefault,
  "light": TrophyAltIconLight,
  "regular": TrophyAltIconRegular,
  "thin": TrophyAltIconThin,
};

export const TrophyAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyAltVariants[variant as keyof typeof TrophyAltVariants]
      ?? TrophyAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyAltIcon instead. */
export { TrophyAltIcon as TrophyAlt };

const TrowelVariants = {
  "default": TrowelIconDefault,
  "light": TrowelIconLight,
  "regular": TrowelIconRegular,
  "thin": TrowelIconThin,
};

export const TrowelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrowelVariants[variant as keyof typeof TrowelVariants]
      ?? TrowelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrowelIcon instead. */
export { TrowelIcon as Trowel };

const TrowelBricksVariants = {
  "default": TrowelBricksIconDefault,
  "light": TrowelBricksIconLight,
  "regular": TrowelBricksIconRegular,
  "thin": TrowelBricksIconThin,
};

export const TrowelBricksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrowelBricksVariants[variant as keyof typeof TrowelBricksVariants]
      ?? TrowelBricksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrowelBricksIcon instead. */
export { TrowelBricksIcon as TrowelBricks };

const TruckVariants = {
  "default": TruckIconDefault,
  "light": TruckIconLight,
  "regular": TruckIconRegular,
  "thin": TruckIconThin,
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckVariants[variant as keyof typeof TruckVariants]
      ?? TruckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckIcon instead. */
export { TruckIcon as Truck };

const TruckArrowRightVariants = {
  "default": TruckArrowRightIconDefault,
  "light": TruckArrowRightIconLight,
  "regular": TruckArrowRightIconRegular,
  "thin": TruckArrowRightIconThin,
};

export const TruckArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckArrowRightVariants[variant as keyof typeof TruckArrowRightVariants]
      ?? TruckArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckArrowRightIcon instead. */
export { TruckArrowRightIcon as TruckArrowRight };

const TruckBoltVariants = {
  "default": TruckBoltIconDefault,
  "light": TruckBoltIconLight,
  "regular": TruckBoltIconRegular,
  "thin": TruckBoltIconThin,
};

export const TruckBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckBoltVariants[variant as keyof typeof TruckBoltVariants]
      ?? TruckBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckBoltIcon instead. */
export { TruckBoltIcon as TruckBolt };

const TruckContainerVariants = {
  "default": TruckContainerIconDefault,
  "light": TruckContainerIconLight,
  "regular": TruckContainerIconRegular,
  "thin": TruckContainerIconThin,
};

export const TruckContainerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckContainerVariants[variant as keyof typeof TruckContainerVariants]
      ?? TruckContainerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckContainerIcon instead. */
export { TruckContainerIcon as TruckContainer };

const TruckContainerEmptyVariants = {
  "default": TruckContainerEmptyIconDefault,
  "light": TruckContainerEmptyIconLight,
  "regular": TruckContainerEmptyIconRegular,
  "thin": TruckContainerEmptyIconThin,
};

export const TruckContainerEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckContainerEmptyVariants[variant as keyof typeof TruckContainerEmptyVariants]
      ?? TruckContainerEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckContainerEmptyIcon instead. */
export { TruckContainerEmptyIcon as TruckContainerEmpty };

const TruckCouchVariants = {
  "default": TruckCouchIconDefault,
  "light": TruckCouchIconLight,
  "regular": TruckCouchIconRegular,
  "thin": TruckCouchIconThin,
};

export const TruckCouchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckCouchVariants[variant as keyof typeof TruckCouchVariants]
      ?? TruckCouchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckCouchIcon instead. */
export { TruckCouchIcon as TruckCouch };

const TruckDropletVariants = {
  "default": TruckDropletIconDefault,
  "light": TruckDropletIconLight,
  "regular": TruckDropletIconRegular,
  "thin": TruckDropletIconThin,
};

export const TruckDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckDropletVariants[variant as keyof typeof TruckDropletVariants]
      ?? TruckDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckDropletIcon instead. */
export { TruckDropletIcon as TruckDroplet };

const TruckFieldVariants = {
  "default": TruckFieldIconDefault,
  "light": TruckFieldIconLight,
  "regular": TruckFieldIconRegular,
  "thin": TruckFieldIconThin,
};

export const TruckFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckFieldVariants[variant as keyof typeof TruckFieldVariants]
      ?? TruckFieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckFieldIcon instead. */
export { TruckFieldIcon as TruckField };

const TruckFieldUnVariants = {
  "default": TruckFieldUnIconDefault,
  "light": TruckFieldUnIconLight,
  "regular": TruckFieldUnIconRegular,
  "thin": TruckFieldUnIconThin,
};

export const TruckFieldUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckFieldUnVariants[variant as keyof typeof TruckFieldUnVariants]
      ?? TruckFieldUnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckFieldUnIcon instead. */
export { TruckFieldUnIcon as TruckFieldUn };

const TruckFireVariants = {
  "default": TruckFireIconDefault,
  "light": TruckFireIconLight,
  "regular": TruckFireIconRegular,
  "thin": TruckFireIconThin,
};

export const TruckFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckFireVariants[variant as keyof typeof TruckFireVariants]
      ?? TruckFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckFireIcon instead. */
export { TruckFireIcon as TruckFire };

const TruckFlatbedVariants = {
  "default": TruckFlatbedIconDefault,
  "light": TruckFlatbedIconLight,
  "regular": TruckFlatbedIconRegular,
  "thin": TruckFlatbedIconThin,
};

export const TruckFlatbedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckFlatbedVariants[variant as keyof typeof TruckFlatbedVariants]
      ?? TruckFlatbedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckFlatbedIcon instead. */
export { TruckFlatbedIcon as TruckFlatbed };

const TruckFrontVariants = {
  "default": TruckFrontIconDefault,
  "light": TruckFrontIconLight,
  "regular": TruckFrontIconRegular,
  "thin": TruckFrontIconThin,
};

export const TruckFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckFrontVariants[variant as keyof typeof TruckFrontVariants]
      ?? TruckFrontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckFrontIcon instead. */
export { TruckFrontIcon as TruckFront };

const TruckLadderVariants = {
  "default": TruckLadderIconDefault,
  "light": TruckLadderIconLight,
  "regular": TruckLadderIconRegular,
  "thin": TruckLadderIconThin,
};

export const TruckLadderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckLadderVariants[variant as keyof typeof TruckLadderVariants]
      ?? TruckLadderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckLadderIcon instead. */
export { TruckLadderIcon as TruckLadder };

const TruckLoadingVariants = {
  "default": TruckLoadingIconDefault,
  "light": TruckLoadingIconLight,
  "regular": TruckLoadingIconRegular,
  "thin": TruckLoadingIconThin,
};

export const TruckLoadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckLoadingVariants[variant as keyof typeof TruckLoadingVariants]
      ?? TruckLoadingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckLoadingIcon instead. */
export { TruckLoadingIcon as TruckLoading };

const TruckMonsterVariants = {
  "default": TruckMonsterIconDefault,
  "light": TruckMonsterIconLight,
  "regular": TruckMonsterIconRegular,
  "thin": TruckMonsterIconThin,
};

export const TruckMonsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckMonsterVariants[variant as keyof typeof TruckMonsterVariants]
      ?? TruckMonsterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckMonsterIcon instead. */
export { TruckMonsterIcon as TruckMonster };

const TruckMovingVariants = {
  "default": TruckMovingIconDefault,
  "light": TruckMovingIconLight,
  "regular": TruckMovingIconRegular,
  "thin": TruckMovingIconThin,
};

export const TruckMovingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckMovingVariants[variant as keyof typeof TruckMovingVariants]
      ?? TruckMovingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckMovingIcon instead. */
export { TruckMovingIcon as TruckMoving };

const TruckPickupVariants = {
  "default": TruckPickupIconDefault,
  "light": TruckPickupIconLight,
  "regular": TruckPickupIconRegular,
  "thin": TruckPickupIconThin,
};

export const TruckPickupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckPickupVariants[variant as keyof typeof TruckPickupVariants]
      ?? TruckPickupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckPickupIcon instead. */
export { TruckPickupIcon as TruckPickup };

const TruckPlaneVariants = {
  "default": TruckPlaneIconDefault,
  "light": TruckPlaneIconLight,
  "regular": TruckPlaneIconRegular,
  "thin": TruckPlaneIconThin,
};

export const TruckPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckPlaneVariants[variant as keyof typeof TruckPlaneVariants]
      ?? TruckPlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckPlaneIcon instead. */
export { TruckPlaneIcon as TruckPlane };

const TruckPlowVariants = {
  "default": TruckPlowIconDefault,
  "light": TruckPlowIconLight,
  "regular": TruckPlowIconRegular,
  "thin": TruckPlowIconThin,
};

export const TruckPlowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckPlowVariants[variant as keyof typeof TruckPlowVariants]
      ?? TruckPlowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckPlowIcon instead. */
export { TruckPlowIcon as TruckPlow };

const TruckRampVariants = {
  "default": TruckRampIconDefault,
  "light": TruckRampIconLight,
  "regular": TruckRampIconRegular,
  "thin": TruckRampIconThin,
};

export const TruckRampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckRampVariants[variant as keyof typeof TruckRampVariants]
      ?? TruckRampVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckRampIcon instead. */
export { TruckRampIcon as TruckRamp };

const TruckSuvVariants = {
  "default": TruckSuvIconDefault,
  "light": TruckSuvIconLight,
  "regular": TruckSuvIconRegular,
  "thin": TruckSuvIconThin,
};

export const TruckSuvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckSuvVariants[variant as keyof typeof TruckSuvVariants]
      ?? TruckSuvVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckSuvIcon instead. */
export { TruckSuvIcon as TruckSuv };

const TruckTowVariants = {
  "default": TruckTowIconDefault,
  "light": TruckTowIconLight,
  "regular": TruckTowIconRegular,
  "thin": TruckTowIconThin,
};

export const TruckTowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckTowVariants[variant as keyof typeof TruckTowVariants]
      ?? TruckTowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckTowIcon instead. */
export { TruckTowIcon as TruckTow };

const TruckUtensilsVariants = {
  "default": TruckUtensilsIconDefault,
  "light": TruckUtensilsIconLight,
  "regular": TruckUtensilsIconRegular,
  "thin": TruckUtensilsIconThin,
};

export const TruckUtensilsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckUtensilsVariants[variant as keyof typeof TruckUtensilsVariants]
      ?? TruckUtensilsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckUtensilsIcon instead. */
export { TruckUtensilsIcon as TruckUtensils };

const TrumpetVariants = {
  "default": TrumpetIconDefault,
  "light": TrumpetIconLight,
  "regular": TrumpetIconRegular,
  "thin": TrumpetIconThin,
};

export const TrumpetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrumpetVariants[variant as keyof typeof TrumpetVariants]
      ?? TrumpetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrumpetIcon instead. */
export { TrumpetIcon as Trumpet };

const TryVariants = {
  "default": TryIconDefault,
  "light": TryIconLight,
  "regular": TryIconRegular,
  "thin": TryIconThin,
};

export const TryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TryVariants[variant as keyof typeof TryVariants]
      ?? TryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TryIcon instead. */
export { TryIcon as Try };

const TugrikSignVariants = {
  "default": TugrikSignIconDefault,
  "light": TugrikSignIconLight,
  "regular": TugrikSignIconRegular,
  "thin": TugrikSignIconThin,
};

export const TugrikSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TugrikSignVariants[variant as keyof typeof TugrikSignVariants]
      ?? TugrikSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TugrikSignIcon instead. */
export { TugrikSignIcon as TugrikSign };

const TurkeyVariants = {
  "default": TurkeyIconDefault,
  "light": TurkeyIconLight,
  "regular": TurkeyIconRegular,
  "thin": TurkeyIconThin,
};

export const TurkeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurkeyVariants[variant as keyof typeof TurkeyVariants]
      ?? TurkeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurkeyIcon instead. */
export { TurkeyIcon as Turkey };

const TurnDownLeftVariants = {
  "default": TurnDownLeftIconDefault,
  "light": TurnDownLeftIconLight,
  "regular": TurnDownLeftIconRegular,
  "thin": TurnDownLeftIconThin,
};

export const TurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnDownLeftVariants[variant as keyof typeof TurnDownLeftVariants]
      ?? TurnDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnDownLeftIcon instead. */
export { TurnDownLeftIcon as TurnDownLeft };

const TurnDownRightVariants = {
  "default": TurnDownRightIconDefault,
  "light": TurnDownRightIconLight,
  "regular": TurnDownRightIconRegular,
  "thin": TurnDownRightIconThin,
};

export const TurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnDownRightVariants[variant as keyof typeof TurnDownRightVariants]
      ?? TurnDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnDownRightIcon instead. */
export { TurnDownRightIcon as TurnDownRight };

const TurnLeftVariants = {
  "default": TurnLeftIconDefault,
  "light": TurnLeftIconLight,
  "regular": TurnLeftIconRegular,
  "thin": TurnLeftIconThin,
};

export const TurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnLeftVariants[variant as keyof typeof TurnLeftVariants]
      ?? TurnLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnLeftIcon instead. */
export { TurnLeftIcon as TurnLeft };

const TurnLeftDownVariants = {
  "default": TurnLeftDownIconDefault,
  "light": TurnLeftDownIconLight,
  "regular": TurnLeftDownIconRegular,
  "thin": TurnLeftDownIconThin,
};

export const TurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnLeftDownVariants[variant as keyof typeof TurnLeftDownVariants]
      ?? TurnLeftDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnLeftDownIcon instead. */
export { TurnLeftDownIcon as TurnLeftDown };

const TurnLeftUpVariants = {
  "default": TurnLeftUpIconDefault,
  "light": TurnLeftUpIconLight,
  "regular": TurnLeftUpIconRegular,
  "thin": TurnLeftUpIconThin,
};

export const TurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnLeftUpVariants[variant as keyof typeof TurnLeftUpVariants]
      ?? TurnLeftUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnLeftUpIcon instead. */
export { TurnLeftUpIcon as TurnLeftUp };

const TurnRightVariants = {
  "default": TurnRightIconDefault,
  "light": TurnRightIconLight,
  "regular": TurnRightIconRegular,
  "thin": TurnRightIconThin,
};

export const TurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurnRightVariants[variant as keyof typeof TurnRightVariants]
      ?? TurnRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurnRightIcon instead. */
export { TurnRightIcon as TurnRight };

const TurntableVariants = {
  "default": TurntableIconDefault,
  "light": TurntableIconLight,
  "regular": TurntableIconRegular,
  "thin": TurntableIconThin,
};

export const TurntableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurntableVariants[variant as keyof typeof TurntableVariants]
      ?? TurntableVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurntableIcon instead. */
export { TurntableIcon as Turntable };

const TurtleVariants = {
  "default": TurtleIconDefault,
  "light": TurtleIconLight,
  "regular": TurtleIconRegular,
  "thin": TurtleIconThin,
};

export const TurtleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TurtleVariants[variant as keyof typeof TurtleVariants]
      ?? TurtleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TurtleIcon instead. */
export { TurtleIcon as Turtle };

const TvMusicVariants = {
  "default": TvMusicIconDefault,
  "light": TvMusicIconLight,
  "regular": TvMusicIconRegular,
  "thin": TvMusicIconThin,
};

export const TvMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TvMusicVariants[variant as keyof typeof TvMusicVariants]
      ?? TvMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TvMusicIcon instead. */
export { TvMusicIcon as TvMusic };

const TvRetroVariants = {
  "default": TvRetroIconDefault,
  "light": TvRetroIconLight,
  "regular": TvRetroIconRegular,
  "thin": TvRetroIconThin,
};

export const TvRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TvRetroVariants[variant as keyof typeof TvRetroVariants]
      ?? TvRetroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TvRetroIcon instead. */
export { TvRetroIcon as TvRetro };

const TypewriterVariants = {
  "default": TypewriterIconDefault,
  "light": TypewriterIconLight,
  "regular": TypewriterIconRegular,
  "thin": TypewriterIconThin,
};

export const TypewriterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TypewriterVariants[variant as keyof typeof TypewriterVariants]
      ?? TypewriterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TypewriterIcon instead. */
export { TypewriterIcon as Typewriter };

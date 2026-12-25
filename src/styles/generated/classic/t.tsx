import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TIconLight,
  TIconRegular,
  TIconSolid,
  TIconThin,
  TRexIconLight,
  TRexIconRegular,
  TRexIconSolid,
  TRexIconThin,
  TableIconLight,
  TableIconRegular,
  TableIconSolid,
  TableIconThin,
  TableBarIconLight,
  TableBarIconRegular,
  TableBarIconSolid,
  TableBarIconThin,
  TableCellsIconLight,
  TableCellsIconRegular,
  TableCellsIconSolid,
  TableCellsIconThin,
  TableCellsColumnLockIconLight,
  TableCellsColumnLockIconRegular,
  TableCellsColumnLockIconSolid,
  TableCellsColumnLockIconThin,
  TableCellsColumnUnlockIconLight,
  TableCellsColumnUnlockIconRegular,
  TableCellsColumnUnlockIconSolid,
  TableCellsColumnUnlockIconThin,
  TableCellsColumnsIconLight,
  TableCellsColumnsIconRegular,
  TableCellsColumnsIconSolid,
  TableCellsColumnsIconThin,
  TableCellsHeaderIconLight,
  TableCellsHeaderIconRegular,
  TableCellsHeaderIconSolid,
  TableCellsHeaderIconThin,
  TableCellsHeaderLockIconLight,
  TableCellsHeaderLockIconRegular,
  TableCellsHeaderLockIconSolid,
  TableCellsHeaderLockIconThin,
  TableCellsHeaderUnlockIconLight,
  TableCellsHeaderUnlockIconRegular,
  TableCellsHeaderUnlockIconSolid,
  TableCellsHeaderUnlockIconThin,
  TableCellsLargeIconLight,
  TableCellsLargeIconRegular,
  TableCellsLargeIconSolid,
  TableCellsLargeIconThin,
  TableCellsLockIconLight,
  TableCellsLockIconRegular,
  TableCellsLockIconSolid,
  TableCellsLockIconThin,
  TableCellsMergeIconLight,
  TableCellsMergeIconRegular,
  TableCellsMergeIconSolid,
  TableCellsMergeIconThin,
  TableCellsRowLockIconLight,
  TableCellsRowLockIconRegular,
  TableCellsRowLockIconSolid,
  TableCellsRowLockIconThin,
  TableCellsRowUnlockIconLight,
  TableCellsRowUnlockIconRegular,
  TableCellsRowUnlockIconSolid,
  TableCellsRowUnlockIconThin,
  TableCellsRowsIconLight,
  TableCellsRowsIconRegular,
  TableCellsRowsIconSolid,
  TableCellsRowsIconThin,
  TableCellsSplitIconLight,
  TableCellsSplitIconRegular,
  TableCellsSplitIconSolid,
  TableCellsSplitIconThin,
  TableCellsUnlockIconLight,
  TableCellsUnlockIconRegular,
  TableCellsUnlockIconSolid,
  TableCellsUnlockIconThin,
  TableColumnsAddAfterIconLight,
  TableColumnsAddAfterIconRegular,
  TableColumnsAddAfterIconSolid,
  TableColumnsAddAfterIconThin,
  TableColumnsAddBeforeIconLight,
  TableColumnsAddBeforeIconRegular,
  TableColumnsAddBeforeIconSolid,
  TableColumnsAddBeforeIconThin,
  TableColumnsMergeNextIconLight,
  TableColumnsMergeNextIconRegular,
  TableColumnsMergeNextIconSolid,
  TableColumnsMergeNextIconThin,
  TableColumnsMergePreviousIconLight,
  TableColumnsMergePreviousIconRegular,
  TableColumnsMergePreviousIconSolid,
  TableColumnsMergePreviousIconThin,
  TableColumnsRemoveAfterIconLight,
  TableColumnsRemoveAfterIconRegular,
  TableColumnsRemoveAfterIconSolid,
  TableColumnsRemoveAfterIconThin,
  TableColumnsRemoveBeforeIconLight,
  TableColumnsRemoveBeforeIconRegular,
  TableColumnsRemoveBeforeIconSolid,
  TableColumnsRemoveBeforeIconThin,
  TableDiningIconLight,
  TableDiningIconRegular,
  TableDiningIconSolid,
  TableDiningIconThin,
  TableLayoutIconLight,
  TableLayoutIconRegular,
  TableLayoutIconSolid,
  TableLayoutIconThin,
  TableListIconLight,
  TableListIconRegular,
  TableListIconSolid,
  TableListIconThin,
  TablePicnicIconLight,
  TablePicnicIconRegular,
  TablePicnicIconSolid,
  TablePicnicIconThin,
  TablePivotIconLight,
  TablePivotIconRegular,
  TablePivotIconSolid,
  TablePivotIconThin,
  TableRowsAddAboveIconLight,
  TableRowsAddAboveIconRegular,
  TableRowsAddAboveIconSolid,
  TableRowsAddAboveIconThin,
  TableRowsAddBelowIconLight,
  TableRowsAddBelowIconRegular,
  TableRowsAddBelowIconSolid,
  TableRowsAddBelowIconThin,
  TableRowsMergeNextIconLight,
  TableRowsMergeNextIconRegular,
  TableRowsMergeNextIconSolid,
  TableRowsMergeNextIconThin,
  TableRowsMergePreviousIconLight,
  TableRowsMergePreviousIconRegular,
  TableRowsMergePreviousIconSolid,
  TableRowsMergePreviousIconThin,
  TableRowsRemoveAboveIconLight,
  TableRowsRemoveAboveIconRegular,
  TableRowsRemoveAboveIconSolid,
  TableRowsRemoveAboveIconThin,
  TableRowsRemoveBelowIconLight,
  TableRowsRemoveBelowIconRegular,
  TableRowsRemoveBelowIconSolid,
  TableRowsRemoveBelowIconThin,
  TableSlashIconLight,
  TableSlashIconRegular,
  TableSlashIconSolid,
  TableSlashIconThin,
  TableTennisPaddleIconLight,
  TableTennisPaddleIconRegular,
  TableTennisPaddleIconSolid,
  TableTennisPaddleIconThin,
  TableTreeIconLight,
  TableTreeIconRegular,
  TableTreeIconSolid,
  TableTreeIconThin,
  TabletIconLight,
  TabletIconRegular,
  TabletIconSolid,
  TabletIconThin,
  TabletAltIconLight,
  TabletAltIconRegular,
  TabletAltIconSolid,
  TabletAltIconThin,
  TabletAndroidAltIconLight,
  TabletAndroidAltIconRegular,
  TabletAndroidAltIconSolid,
  TabletAndroidAltIconThin,
  TabletButtonIconLight,
  TabletButtonIconRegular,
  TabletButtonIconSolid,
  TabletButtonIconThin,
  TabletRuggedIconLight,
  TabletRuggedIconRegular,
  TabletRuggedIconSolid,
  TabletRuggedIconThin,
  TabletsIconLight,
  TabletsIconRegular,
  TabletsIconSolid,
  TabletsIconThin,
  TacoIconLight,
  TacoIconRegular,
  TacoIconSolid,
  TacoIconThin,
  TagIconLight,
  TagIconRegular,
  TagIconSolid,
  TagIconThin,
  TagsIconLight,
  TagsIconRegular,
  TagsIconSolid,
  TagsIconThin,
  TallyIconLight,
  TallyIconRegular,
  TallyIconSolid,
  TallyIconThin,
  Tally1IconLight,
  Tally1IconRegular,
  Tally1IconSolid,
  Tally1IconThin,
  Tally2IconLight,
  Tally2IconRegular,
  Tally2IconSolid,
  Tally2IconThin,
  Tally3IconLight,
  Tally3IconRegular,
  Tally3IconSolid,
  Tally3IconThin,
  Tally4IconLight,
  Tally4IconRegular,
  Tally4IconSolid,
  Tally4IconThin,
  TamaleIconLight,
  TamaleIconRegular,
  TamaleIconSolid,
  TamaleIconThin,
  TankRecoveryIconLight,
  TankRecoveryIconRegular,
  TankRecoveryIconSolid,
  TankRecoveryIconThin,
  TankWaterIconLight,
  TankWaterIconRegular,
  TankWaterIconSolid,
  TankWaterIconThin,
  TapeIconLight,
  TapeIconRegular,
  TapeIconSolid,
  TapeIconThin,
  TarpIconLight,
  TarpIconRegular,
  TarpIconSolid,
  TarpIconThin,
  TarpDropletIconLight,
  TarpDropletIconRegular,
  TarpDropletIconSolid,
  TarpDropletIconThin,
  TaurusIconLight,
  TaurusIconRegular,
  TaurusIconSolid,
  TaurusIconThin,
  TaxiBusIconLight,
  TaxiBusIconRegular,
  TaxiBusIconSolid,
  TaxiBusIconThin,
  TeddyBearIconLight,
  TeddyBearIconRegular,
  TeddyBearIconSolid,
  TeddyBearIconThin,
  TeethIconLight,
  TeethIconRegular,
  TeethIconSolid,
  TeethIconThin,
  TeethOpenIconLight,
  TeethOpenIconRegular,
  TeethOpenIconSolid,
  TeethOpenIconThin,
  TelescopeIconLight,
  TelescopeIconRegular,
  TelescopeIconSolid,
  TelescopeIconThin,
  TeletypeIconLight,
  TeletypeIconRegular,
  TeletypeIconSolid,
  TeletypeIconThin,
  TeletypeAnswerIconLight,
  TeletypeAnswerIconRegular,
  TeletypeAnswerIconSolid,
  TeletypeAnswerIconThin,
  TelevisionIconLight,
  TelevisionIconRegular,
  TelevisionIconSolid,
  TelevisionIconThin,
  Temperature0IconLight,
  Temperature0IconRegular,
  Temperature0IconSolid,
  Temperature0IconThin,
  Temperature1IconLight,
  Temperature1IconRegular,
  Temperature1IconSolid,
  Temperature1IconThin,
  Temperature2IconLight,
  Temperature2IconRegular,
  Temperature2IconSolid,
  Temperature2IconThin,
  Temperature3IconLight,
  Temperature3IconRegular,
  Temperature3IconSolid,
  Temperature3IconThin,
  Temperature4IconLight,
  Temperature4IconRegular,
  Temperature4IconSolid,
  Temperature4IconThin,
  TemperatureArrowDownIconLight,
  TemperatureArrowDownIconRegular,
  TemperatureArrowDownIconSolid,
  TemperatureArrowDownIconThin,
  TemperatureArrowUpIconLight,
  TemperatureArrowUpIconRegular,
  TemperatureArrowUpIconSolid,
  TemperatureArrowUpIconThin,
  TemperatureFrigidIconLight,
  TemperatureFrigidIconRegular,
  TemperatureFrigidIconSolid,
  TemperatureFrigidIconThin,
  TemperatureHighIconLight,
  TemperatureHighIconRegular,
  TemperatureHighIconSolid,
  TemperatureHighIconThin,
  TemperatureHotIconLight,
  TemperatureHotIconRegular,
  TemperatureHotIconSolid,
  TemperatureHotIconThin,
  TemperatureListIconLight,
  TemperatureListIconRegular,
  TemperatureListIconSolid,
  TemperatureListIconThin,
  TemperatureLowIconLight,
  TemperatureLowIconRegular,
  TemperatureLowIconSolid,
  TemperatureLowIconThin,
  TemperatureSlashIconLight,
  TemperatureSlashIconRegular,
  TemperatureSlashIconSolid,
  TemperatureSlashIconThin,
  TengeIconLight,
  TengeIconRegular,
  TengeIconSolid,
  TengeIconThin,
  TennisBallIconLight,
  TennisBallIconRegular,
  TennisBallIconSolid,
  TennisBallIconThin,
  TentIconLight,
  TentIconRegular,
  TentIconSolid,
  TentIconThin,
  TentArrowDownToLineIconLight,
  TentArrowDownToLineIconRegular,
  TentArrowDownToLineIconSolid,
  TentArrowDownToLineIconThin,
  TentArrowLeftRightIconLight,
  TentArrowLeftRightIconRegular,
  TentArrowLeftRightIconSolid,
  TentArrowLeftRightIconThin,
  TentArrowTurnLeftIconLight,
  TentArrowTurnLeftIconRegular,
  TentArrowTurnLeftIconSolid,
  TentArrowTurnLeftIconThin,
  TentArrowsDownIconLight,
  TentArrowsDownIconRegular,
  TentArrowsDownIconSolid,
  TentArrowsDownIconThin,
  TentCircusIconLight,
  TentCircusIconRegular,
  TentCircusIconSolid,
  TentCircusIconThin,
  TentDoublePeakIconLight,
  TentDoublePeakIconRegular,
  TentDoublePeakIconSolid,
  TentDoublePeakIconThin,
  TentsIconLight,
  TentsIconRegular,
  TentsIconSolid,
  TentsIconThin,
  TerminalIconLight,
  TerminalIconRegular,
  TerminalIconSolid,
  TerminalIconThin,
  TextIconLight,
  TextIconRegular,
  TextIconSolid,
  TextIconThin,
  TextHeightIconLight,
  TextHeightIconRegular,
  TextHeightIconSolid,
  TextHeightIconThin,
  TextSizeIconLight,
  TextSizeIconRegular,
  TextSizeIconSolid,
  TextSizeIconThin,
  TextWidthIconLight,
  TextWidthIconRegular,
  TextWidthIconSolid,
  TextWidthIconThin,
  ThermometerIconLight,
  ThermometerIconRegular,
  ThermometerIconSolid,
  ThermometerIconThin,
  ThetaIconLight,
  ThetaIconRegular,
  ThetaIconSolid,
  ThetaIconThin,
  ThoughtBubbleIconLight,
  ThoughtBubbleIconRegular,
  ThoughtBubbleIconSolid,
  ThoughtBubbleIconThin,
  ThumbTackIconLight,
  ThumbTackIconRegular,
  ThumbTackIconSolid,
  ThumbTackIconThin,
  ThumbTackSlashIconLight,
  ThumbTackSlashIconRegular,
  ThumbTackSlashIconSolid,
  ThumbTackSlashIconThin,
  ThumbsDownIconLight,
  ThumbsDownIconRegular,
  ThumbsDownIconSolid,
  ThumbsDownIconThin,
  ThumbsUpIconLight,
  ThumbsUpIconRegular,
  ThumbsUpIconSolid,
  ThumbsUpIconThin,
  ThumbtackAngleIconLight,
  ThumbtackAngleIconRegular,
  ThumbtackAngleIconSolid,
  ThumbtackAngleIconThin,
  ThumbtackAngleSlashIconLight,
  ThumbtackAngleSlashIconRegular,
  ThumbtackAngleSlashIconSolid,
  ThumbtackAngleSlashIconThin,
  TickIconLight,
  TickIconRegular,
  TickIconSolid,
  TickIconThin,
  TicketIconLight,
  TicketIconRegular,
  TicketIconSolid,
  TicketIconThin,
  TicketAirlineIconLight,
  TicketAirlineIconRegular,
  TicketAirlineIconSolid,
  TicketAirlineIconThin,
  TicketAltIconLight,
  TicketAltIconRegular,
  TicketAltIconSolid,
  TicketAltIconThin,
  TicketPerforatedIconLight,
  TicketPerforatedIconRegular,
  TicketPerforatedIconSolid,
  TicketPerforatedIconThin,
  TicketsIconLight,
  TicketsIconRegular,
  TicketsIconSolid,
  TicketsIconThin,
  TicketsAirlineIconLight,
  TicketsAirlineIconRegular,
  TicketsAirlineIconSolid,
  TicketsAirlineIconThin,
  TicketsPerforatedIconLight,
  TicketsPerforatedIconRegular,
  TicketsPerforatedIconSolid,
  TicketsPerforatedIconThin,
  TicketsSimpleIconLight,
  TicketsSimpleIconRegular,
  TicketsSimpleIconSolid,
  TicketsSimpleIconThin,
  TildeIconLight,
  TildeIconRegular,
  TildeIconSolid,
  TildeIconThin,
  TimelineIconLight,
  TimelineIconRegular,
  TimelineIconSolid,
  TimelineIconThin,
  TimelineArrowIconLight,
  TimelineArrowIconRegular,
  TimelineArrowIconSolid,
  TimelineArrowIconThin,
  TimerIconLight,
  TimerIconRegular,
  TimerIconSolid,
  TimerIconThin,
  TimesToSlotIconLight,
  TimesToSlotIconRegular,
  TimesToSlotIconSolid,
  TimesToSlotIconThin,
  TireIconLight,
  TireIconRegular,
  TireIconSolid,
  TireIconThin,
  TireFlatIconLight,
  TireFlatIconRegular,
  TireFlatIconSolid,
  TireFlatIconThin,
  TirePressureWarningIconLight,
  TirePressureWarningIconRegular,
  TirePressureWarningIconSolid,
  TirePressureWarningIconThin,
  TireRuggedIconLight,
  TireRuggedIconRegular,
  TireRuggedIconSolid,
  TireRuggedIconThin,
  ToggleLargeOffIconLight,
  ToggleLargeOffIconRegular,
  ToggleLargeOffIconSolid,
  ToggleLargeOffIconThin,
  ToggleLargeOnIconLight,
  ToggleLargeOnIconRegular,
  ToggleLargeOnIconSolid,
  ToggleLargeOnIconThin,
  ToggleOffIconLight,
  ToggleOffIconRegular,
  ToggleOffIconSolid,
  ToggleOffIconThin,
  ToggleOnIconLight,
  ToggleOnIconRegular,
  ToggleOnIconSolid,
  ToggleOnIconThin,
  ToiletIconLight,
  ToiletIconRegular,
  ToiletIconSolid,
  ToiletIconThin,
  ToiletPaperIconLight,
  ToiletPaperIconRegular,
  ToiletPaperIconSolid,
  ToiletPaperIconThin,
  ToiletPaperBlankUnderIconLight,
  ToiletPaperBlankUnderIconRegular,
  ToiletPaperBlankUnderIconSolid,
  ToiletPaperBlankUnderIconThin,
  ToiletPaperCheckIconLight,
  ToiletPaperCheckIconRegular,
  ToiletPaperCheckIconSolid,
  ToiletPaperCheckIconThin,
  ToiletPaperReverseSlashIconLight,
  ToiletPaperReverseSlashIconRegular,
  ToiletPaperReverseSlashIconSolid,
  ToiletPaperReverseSlashIconThin,
  ToiletPaperSlashIconLight,
  ToiletPaperSlashIconRegular,
  ToiletPaperSlashIconSolid,
  ToiletPaperSlashIconThin,
  ToiletPaperXmarkIconLight,
  ToiletPaperXmarkIconRegular,
  ToiletPaperXmarkIconSolid,
  ToiletPaperXmarkIconThin,
  ToiletPortableIconLight,
  ToiletPortableIconRegular,
  ToiletPortableIconSolid,
  ToiletPortableIconThin,
  ToiletsPortableIconLight,
  ToiletsPortableIconRegular,
  ToiletsPortableIconSolid,
  ToiletsPortableIconThin,
  TomatoIconLight,
  TomatoIconRegular,
  TomatoIconSolid,
  TomatoIconThin,
  TombstoneIconLight,
  TombstoneIconRegular,
  TombstoneIconSolid,
  TombstoneIconThin,
  TombstoneAltIconLight,
  TombstoneAltIconRegular,
  TombstoneAltIconSolid,
  TombstoneAltIconThin,
  ToolboxIconLight,
  ToolboxIconRegular,
  ToolboxIconSolid,
  ToolboxIconThin,
  ToothIconLight,
  ToothIconRegular,
  ToothIconSolid,
  ToothIconThin,
  ToothbrushIconLight,
  ToothbrushIconRegular,
  ToothbrushIconSolid,
  ToothbrushIconThin,
  ToriiGateIconLight,
  ToriiGateIconRegular,
  ToriiGateIconSolid,
  ToriiGateIconThin,
  TornadoIconLight,
  TornadoIconRegular,
  TornadoIconSolid,
  TornadoIconThin,
  TowerCellIconLight,
  TowerCellIconRegular,
  TowerCellIconSolid,
  TowerCellIconThin,
  TowerControlIconLight,
  TowerControlIconRegular,
  TowerControlIconSolid,
  TowerControlIconThin,
  TowerObservationIconLight,
  TowerObservationIconRegular,
  TowerObservationIconSolid,
  TowerObservationIconThin,
  TowerReceiveIconLight,
  TowerReceiveIconRegular,
  TowerReceiveIconSolid,
  TowerReceiveIconThin,
  TractorIconLight,
  TractorIconRegular,
  TractorIconSolid,
  TractorIconThin,
  TrademarkIconLight,
  TrademarkIconRegular,
  TrademarkIconSolid,
  TrademarkIconThin,
  TrafficConeIconLight,
  TrafficConeIconRegular,
  TrafficConeIconSolid,
  TrafficConeIconThin,
  TrafficLightIconLight,
  TrafficLightIconRegular,
  TrafficLightIconSolid,
  TrafficLightIconThin,
  TrafficLightGoIconLight,
  TrafficLightGoIconRegular,
  TrafficLightGoIconSolid,
  TrafficLightGoIconThin,
  TrafficLightSlowIconLight,
  TrafficLightSlowIconRegular,
  TrafficLightSlowIconSolid,
  TrafficLightSlowIconThin,
  TrafficLightStopIconLight,
  TrafficLightStopIconRegular,
  TrafficLightStopIconSolid,
  TrafficLightStopIconThin,
  TrailerIconLight,
  TrailerIconRegular,
  TrailerIconSolid,
  TrailerIconThin,
  TrainIconLight,
  TrainIconRegular,
  TrainIconSolid,
  TrainIconThin,
  TrainStopIconLight,
  TrainStopIconRegular,
  TrainStopIconSolid,
  TrainStopIconThin,
  TrainTrackIconLight,
  TrainTrackIconRegular,
  TrainTrackIconSolid,
  TrainTrackIconThin,
  TrainTramIconLight,
  TrainTramIconRegular,
  TrainTramIconSolid,
  TrainTramIconThin,
  TrainTunnelIconLight,
  TrainTunnelIconRegular,
  TrainTunnelIconSolid,
  TrainTunnelIconThin,
  TransducerIconLight,
  TransducerIconRegular,
  TransducerIconSolid,
  TransducerIconThin,
  TransformerBoltIconLight,
  TransformerBoltIconRegular,
  TransformerBoltIconSolid,
  TransformerBoltIconThin,
  TransgenderIconLight,
  TransgenderIconRegular,
  TransgenderIconSolid,
  TransgenderIconThin,
  TransmissionIconLight,
  TransmissionIconRegular,
  TransmissionIconSolid,
  TransmissionIconThin,
  TransporterIconLight,
  TransporterIconRegular,
  TransporterIconSolid,
  TransporterIconThin,
  Transporter1IconLight,
  Transporter1IconRegular,
  Transporter1IconSolid,
  Transporter1IconThin,
  Transporter2IconLight,
  Transporter2IconRegular,
  Transporter2IconSolid,
  Transporter2IconThin,
  Transporter3IconLight,
  Transporter3IconRegular,
  Transporter3IconSolid,
  Transporter3IconThin,
  Transporter4IconLight,
  Transporter4IconRegular,
  Transporter4IconSolid,
  Transporter4IconThin,
  Transporter5IconLight,
  Transporter5IconRegular,
  Transporter5IconSolid,
  Transporter5IconThin,
  Transporter6IconLight,
  Transporter6IconRegular,
  Transporter6IconSolid,
  Transporter6IconThin,
  Transporter7IconLight,
  Transporter7IconRegular,
  Transporter7IconSolid,
  Transporter7IconThin,
  TransporterEmptyIconLight,
  TransporterEmptyIconRegular,
  TransporterEmptyIconSolid,
  TransporterEmptyIconThin,
  TrashIconLight,
  TrashIconRegular,
  TrashIconSolid,
  TrashIconThin,
  TrashAltIconLight,
  TrashAltIconRegular,
  TrashAltIconSolid,
  TrashAltIconThin,
  TrashAltSlashIconLight,
  TrashAltSlashIconRegular,
  TrashAltSlashIconSolid,
  TrashAltSlashIconThin,
  TrashArrowTurnLeftIconLight,
  TrashArrowTurnLeftIconRegular,
  TrashArrowTurnLeftIconSolid,
  TrashArrowTurnLeftIconThin,
  TrashArrowUpIconLight,
  TrashArrowUpIconRegular,
  TrashArrowUpIconSolid,
  TrashArrowUpIconThin,
  TrashCanArrowTurnLeftIconLight,
  TrashCanArrowTurnLeftIconRegular,
  TrashCanArrowTurnLeftIconSolid,
  TrashCanArrowTurnLeftIconThin,
  TrashCanArrowUpIconLight,
  TrashCanArrowUpIconRegular,
  TrashCanArrowUpIconSolid,
  TrashCanArrowUpIconThin,
  TrashCanCheckIconLight,
  TrashCanCheckIconRegular,
  TrashCanCheckIconSolid,
  TrashCanCheckIconThin,
  TrashCanClockIconLight,
  TrashCanClockIconRegular,
  TrashCanClockIconSolid,
  TrashCanClockIconThin,
  TrashCanListIconLight,
  TrashCanListIconRegular,
  TrashCanListIconSolid,
  TrashCanListIconThin,
  TrashCanPlusIconLight,
  TrashCanPlusIconRegular,
  TrashCanPlusIconSolid,
  TrashCanPlusIconThin,
  TrashCanXmarkIconLight,
  TrashCanXmarkIconRegular,
  TrashCanXmarkIconSolid,
  TrashCanXmarkIconThin,
  TrashCheckIconLight,
  TrashCheckIconRegular,
  TrashCheckIconSolid,
  TrashCheckIconThin,
  TrashClockIconLight,
  TrashClockIconRegular,
  TrashClockIconSolid,
  TrashClockIconThin,
  TrashListIconLight,
  TrashListIconRegular,
  TrashListIconSolid,
  TrashListIconThin,
  TrashPlusIconLight,
  TrashPlusIconRegular,
  TrashPlusIconSolid,
  TrashPlusIconThin,
  TrashSlashIconLight,
  TrashSlashIconRegular,
  TrashSlashIconSolid,
  TrashSlashIconThin,
  TrashXmarkIconLight,
  TrashXmarkIconRegular,
  TrashXmarkIconSolid,
  TrashXmarkIconThin,
  TreasureChestIconLight,
  TreasureChestIconRegular,
  TreasureChestIconSolid,
  TreasureChestIconThin,
  TreeIconLight,
  TreeIconRegular,
  TreeIconSolid,
  TreeIconThin,
  TreeAltIconLight,
  TreeAltIconRegular,
  TreeAltIconSolid,
  TreeAltIconThin,
  TreeChristmasIconLight,
  TreeChristmasIconRegular,
  TreeChristmasIconSolid,
  TreeChristmasIconThin,
  TreeCityIconLight,
  TreeCityIconRegular,
  TreeCityIconSolid,
  TreeCityIconThin,
  TreeDecoratedIconLight,
  TreeDecoratedIconRegular,
  TreeDecoratedIconSolid,
  TreeDecoratedIconThin,
  TreeLargeIconLight,
  TreeLargeIconRegular,
  TreeLargeIconSolid,
  TreeLargeIconThin,
  TreePalmIconLight,
  TreePalmIconRegular,
  TreePalmIconSolid,
  TreePalmIconThin,
  TreesIconLight,
  TreesIconRegular,
  TreesIconSolid,
  TreesIconThin,
  TriangleIconLight,
  TriangleIconRegular,
  TriangleIconSolid,
  TriangleIconThin,
  TriangleInstrumentIconLight,
  TriangleInstrumentIconRegular,
  TriangleInstrumentIconSolid,
  TriangleInstrumentIconThin,
  TricycleIconLight,
  TricycleIconRegular,
  TricycleIconSolid,
  TricycleIconThin,
  TricycleAdultIconLight,
  TricycleAdultIconRegular,
  TricycleAdultIconSolid,
  TricycleAdultIconThin,
  TrilliumIconLight,
  TrilliumIconRegular,
  TrilliumIconSolid,
  TrilliumIconThin,
  TripleChevronsDownIconLight,
  TripleChevronsDownIconRegular,
  TripleChevronsDownIconSolid,
  TripleChevronsDownIconThin,
  TripleChevronsLeftIconLight,
  TripleChevronsLeftIconRegular,
  TripleChevronsLeftIconSolid,
  TripleChevronsLeftIconThin,
  TripleChevronsRightIconLight,
  TripleChevronsRightIconRegular,
  TripleChevronsRightIconSolid,
  TripleChevronsRightIconThin,
  TripleChevronsUpIconLight,
  TripleChevronsUpIconRegular,
  TripleChevronsUpIconSolid,
  TripleChevronsUpIconThin,
  TromboneIconLight,
  TromboneIconRegular,
  TromboneIconSolid,
  TromboneIconThin,
  TrophyIconLight,
  TrophyIconRegular,
  TrophyIconSolid,
  TrophyIconThin,
  TrophyAltIconLight,
  TrophyAltIconRegular,
  TrophyAltIconSolid,
  TrophyAltIconThin,
  TrowelIconLight,
  TrowelIconRegular,
  TrowelIconSolid,
  TrowelIconThin,
  TrowelBricksIconLight,
  TrowelBricksIconRegular,
  TrowelBricksIconSolid,
  TrowelBricksIconThin,
  TruckIconLight,
  TruckIconRegular,
  TruckIconSolid,
  TruckIconThin,
  TruckArrowRightIconLight,
  TruckArrowRightIconRegular,
  TruckArrowRightIconSolid,
  TruckArrowRightIconThin,
  TruckBoltIconLight,
  TruckBoltIconRegular,
  TruckBoltIconSolid,
  TruckBoltIconThin,
  TruckContainerIconLight,
  TruckContainerIconRegular,
  TruckContainerIconSolid,
  TruckContainerIconThin,
  TruckContainerEmptyIconLight,
  TruckContainerEmptyIconRegular,
  TruckContainerEmptyIconSolid,
  TruckContainerEmptyIconThin,
  TruckCouchIconLight,
  TruckCouchIconRegular,
  TruckCouchIconSolid,
  TruckCouchIconThin,
  TruckDropletIconLight,
  TruckDropletIconRegular,
  TruckDropletIconSolid,
  TruckDropletIconThin,
  TruckFieldIconLight,
  TruckFieldIconRegular,
  TruckFieldIconSolid,
  TruckFieldIconThin,
  TruckFieldUnIconLight,
  TruckFieldUnIconRegular,
  TruckFieldUnIconSolid,
  TruckFieldUnIconThin,
  TruckFireIconLight,
  TruckFireIconRegular,
  TruckFireIconSolid,
  TruckFireIconThin,
  TruckFlatbedIconLight,
  TruckFlatbedIconRegular,
  TruckFlatbedIconSolid,
  TruckFlatbedIconThin,
  TruckFrontIconLight,
  TruckFrontIconRegular,
  TruckFrontIconSolid,
  TruckFrontIconThin,
  TruckLadderIconLight,
  TruckLadderIconRegular,
  TruckLadderIconSolid,
  TruckLadderIconThin,
  TruckLoadingIconLight,
  TruckLoadingIconRegular,
  TruckLoadingIconSolid,
  TruckLoadingIconThin,
  TruckMonsterIconLight,
  TruckMonsterIconRegular,
  TruckMonsterIconSolid,
  TruckMonsterIconThin,
  TruckMovingIconLight,
  TruckMovingIconRegular,
  TruckMovingIconSolid,
  TruckMovingIconThin,
  TruckPickupIconLight,
  TruckPickupIconRegular,
  TruckPickupIconSolid,
  TruckPickupIconThin,
  TruckPlaneIconLight,
  TruckPlaneIconRegular,
  TruckPlaneIconSolid,
  TruckPlaneIconThin,
  TruckPlowIconLight,
  TruckPlowIconRegular,
  TruckPlowIconSolid,
  TruckPlowIconThin,
  TruckRampIconLight,
  TruckRampIconRegular,
  TruckRampIconSolid,
  TruckRampIconThin,
  TruckSuvIconLight,
  TruckSuvIconRegular,
  TruckSuvIconSolid,
  TruckSuvIconThin,
  TruckTowIconLight,
  TruckTowIconRegular,
  TruckTowIconSolid,
  TruckTowIconThin,
  TruckUtensilsIconLight,
  TruckUtensilsIconRegular,
  TruckUtensilsIconSolid,
  TruckUtensilsIconThin,
  TrumpetIconLight,
  TrumpetIconRegular,
  TrumpetIconSolid,
  TrumpetIconThin,
  TryIconLight,
  TryIconRegular,
  TryIconSolid,
  TryIconThin,
  TugrikSignIconLight,
  TugrikSignIconRegular,
  TugrikSignIconSolid,
  TugrikSignIconThin,
  TurkeyIconLight,
  TurkeyIconRegular,
  TurkeyIconSolid,
  TurkeyIconThin,
  TurnDownLeftIconLight,
  TurnDownLeftIconRegular,
  TurnDownLeftIconSolid,
  TurnDownLeftIconThin,
  TurnDownRightIconLight,
  TurnDownRightIconRegular,
  TurnDownRightIconSolid,
  TurnDownRightIconThin,
  TurnLeftIconLight,
  TurnLeftIconRegular,
  TurnLeftIconSolid,
  TurnLeftIconThin,
  TurnLeftDownIconLight,
  TurnLeftDownIconRegular,
  TurnLeftDownIconSolid,
  TurnLeftDownIconThin,
  TurnLeftUpIconLight,
  TurnLeftUpIconRegular,
  TurnLeftUpIconSolid,
  TurnLeftUpIconThin,
  TurnRightIconLight,
  TurnRightIconRegular,
  TurnRightIconSolid,
  TurnRightIconThin,
  TurntableIconLight,
  TurntableIconRegular,
  TurntableIconSolid,
  TurntableIconThin,
  TurtleIconLight,
  TurtleIconRegular,
  TurtleIconSolid,
  TurtleIconThin,
  TvMusicIconLight,
  TvMusicIconRegular,
  TvMusicIconSolid,
  TvMusicIconThin,
  TvRetroIconLight,
  TvRetroIconRegular,
  TvRetroIconSolid,
  TvRetroIconThin,
  TypewriterIconLight,
  TypewriterIconRegular,
  TypewriterIconSolid,
  TypewriterIconThin,
} from "../../../icons/static/classic/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TVariants = {
  "light": TIconLight,
  "regular": TIconRegular,
  "solid": TIconSolid,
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
  "light": TRexIconLight,
  "regular": TRexIconRegular,
  "solid": TRexIconSolid,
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
  "light": TableIconLight,
  "regular": TableIconRegular,
  "solid": TableIconSolid,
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
  "light": TableBarIconLight,
  "regular": TableBarIconRegular,
  "solid": TableBarIconSolid,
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
  "light": TableCellsIconLight,
  "regular": TableCellsIconRegular,
  "solid": TableCellsIconSolid,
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
  "light": TableCellsColumnLockIconLight,
  "regular": TableCellsColumnLockIconRegular,
  "solid": TableCellsColumnLockIconSolid,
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
  "light": TableCellsColumnUnlockIconLight,
  "regular": TableCellsColumnUnlockIconRegular,
  "solid": TableCellsColumnUnlockIconSolid,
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
  "light": TableCellsColumnsIconLight,
  "regular": TableCellsColumnsIconRegular,
  "solid": TableCellsColumnsIconSolid,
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
  "light": TableCellsHeaderIconLight,
  "regular": TableCellsHeaderIconRegular,
  "solid": TableCellsHeaderIconSolid,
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
  "light": TableCellsHeaderLockIconLight,
  "regular": TableCellsHeaderLockIconRegular,
  "solid": TableCellsHeaderLockIconSolid,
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
  "light": TableCellsHeaderUnlockIconLight,
  "regular": TableCellsHeaderUnlockIconRegular,
  "solid": TableCellsHeaderUnlockIconSolid,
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
  "light": TableCellsLargeIconLight,
  "regular": TableCellsLargeIconRegular,
  "solid": TableCellsLargeIconSolid,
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
  "light": TableCellsLockIconLight,
  "regular": TableCellsLockIconRegular,
  "solid": TableCellsLockIconSolid,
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
  "light": TableCellsMergeIconLight,
  "regular": TableCellsMergeIconRegular,
  "solid": TableCellsMergeIconSolid,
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
  "light": TableCellsRowLockIconLight,
  "regular": TableCellsRowLockIconRegular,
  "solid": TableCellsRowLockIconSolid,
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
  "light": TableCellsRowUnlockIconLight,
  "regular": TableCellsRowUnlockIconRegular,
  "solid": TableCellsRowUnlockIconSolid,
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
  "light": TableCellsRowsIconLight,
  "regular": TableCellsRowsIconRegular,
  "solid": TableCellsRowsIconSolid,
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
  "light": TableCellsSplitIconLight,
  "regular": TableCellsSplitIconRegular,
  "solid": TableCellsSplitIconSolid,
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
  "light": TableCellsUnlockIconLight,
  "regular": TableCellsUnlockIconRegular,
  "solid": TableCellsUnlockIconSolid,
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
  "light": TableColumnsAddAfterIconLight,
  "regular": TableColumnsAddAfterIconRegular,
  "solid": TableColumnsAddAfterIconSolid,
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
  "light": TableColumnsAddBeforeIconLight,
  "regular": TableColumnsAddBeforeIconRegular,
  "solid": TableColumnsAddBeforeIconSolid,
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
  "light": TableColumnsMergeNextIconLight,
  "regular": TableColumnsMergeNextIconRegular,
  "solid": TableColumnsMergeNextIconSolid,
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
  "light": TableColumnsMergePreviousIconLight,
  "regular": TableColumnsMergePreviousIconRegular,
  "solid": TableColumnsMergePreviousIconSolid,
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
  "light": TableColumnsRemoveAfterIconLight,
  "regular": TableColumnsRemoveAfterIconRegular,
  "solid": TableColumnsRemoveAfterIconSolid,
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
  "light": TableColumnsRemoveBeforeIconLight,
  "regular": TableColumnsRemoveBeforeIconRegular,
  "solid": TableColumnsRemoveBeforeIconSolid,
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
  "light": TableDiningIconLight,
  "regular": TableDiningIconRegular,
  "solid": TableDiningIconSolid,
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
  "light": TableLayoutIconLight,
  "regular": TableLayoutIconRegular,
  "solid": TableLayoutIconSolid,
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
  "light": TableListIconLight,
  "regular": TableListIconRegular,
  "solid": TableListIconSolid,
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
  "light": TablePicnicIconLight,
  "regular": TablePicnicIconRegular,
  "solid": TablePicnicIconSolid,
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
  "light": TablePivotIconLight,
  "regular": TablePivotIconRegular,
  "solid": TablePivotIconSolid,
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
  "light": TableRowsAddAboveIconLight,
  "regular": TableRowsAddAboveIconRegular,
  "solid": TableRowsAddAboveIconSolid,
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
  "light": TableRowsAddBelowIconLight,
  "regular": TableRowsAddBelowIconRegular,
  "solid": TableRowsAddBelowIconSolid,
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
  "light": TableRowsMergeNextIconLight,
  "regular": TableRowsMergeNextIconRegular,
  "solid": TableRowsMergeNextIconSolid,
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
  "light": TableRowsMergePreviousIconLight,
  "regular": TableRowsMergePreviousIconRegular,
  "solid": TableRowsMergePreviousIconSolid,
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
  "light": TableRowsRemoveAboveIconLight,
  "regular": TableRowsRemoveAboveIconRegular,
  "solid": TableRowsRemoveAboveIconSolid,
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
  "light": TableRowsRemoveBelowIconLight,
  "regular": TableRowsRemoveBelowIconRegular,
  "solid": TableRowsRemoveBelowIconSolid,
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
  "light": TableSlashIconLight,
  "regular": TableSlashIconRegular,
  "solid": TableSlashIconSolid,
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
  "light": TableTennisPaddleIconLight,
  "regular": TableTennisPaddleIconRegular,
  "solid": TableTennisPaddleIconSolid,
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
  "light": TableTreeIconLight,
  "regular": TableTreeIconRegular,
  "solid": TableTreeIconSolid,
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
  "light": TabletIconLight,
  "regular": TabletIconRegular,
  "solid": TabletIconSolid,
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
  "light": TabletAltIconLight,
  "regular": TabletAltIconRegular,
  "solid": TabletAltIconSolid,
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
  "light": TabletAndroidAltIconLight,
  "regular": TabletAndroidAltIconRegular,
  "solid": TabletAndroidAltIconSolid,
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
  "light": TabletButtonIconLight,
  "regular": TabletButtonIconRegular,
  "solid": TabletButtonIconSolid,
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
  "light": TabletRuggedIconLight,
  "regular": TabletRuggedIconRegular,
  "solid": TabletRuggedIconSolid,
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
  "light": TabletsIconLight,
  "regular": TabletsIconRegular,
  "solid": TabletsIconSolid,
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
  "light": TacoIconLight,
  "regular": TacoIconRegular,
  "solid": TacoIconSolid,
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
  "solid": TagIconSolid,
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
  "light": TagsIconLight,
  "regular": TagsIconRegular,
  "solid": TagsIconSolid,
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
  "light": TallyIconLight,
  "regular": TallyIconRegular,
  "solid": TallyIconSolid,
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
  "light": Tally1IconLight,
  "regular": Tally1IconRegular,
  "solid": Tally1IconSolid,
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
  "light": Tally2IconLight,
  "regular": Tally2IconRegular,
  "solid": Tally2IconSolid,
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
  "light": Tally3IconLight,
  "regular": Tally3IconRegular,
  "solid": Tally3IconSolid,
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
  "light": Tally4IconLight,
  "regular": Tally4IconRegular,
  "solid": Tally4IconSolid,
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
  "light": TamaleIconLight,
  "regular": TamaleIconRegular,
  "solid": TamaleIconSolid,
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
  "light": TankRecoveryIconLight,
  "regular": TankRecoveryIconRegular,
  "solid": TankRecoveryIconSolid,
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
  "light": TankWaterIconLight,
  "regular": TankWaterIconRegular,
  "solid": TankWaterIconSolid,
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
  "light": TapeIconLight,
  "regular": TapeIconRegular,
  "solid": TapeIconSolid,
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
  "light": TarpIconLight,
  "regular": TarpIconRegular,
  "solid": TarpIconSolid,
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
  "light": TarpDropletIconLight,
  "regular": TarpDropletIconRegular,
  "solid": TarpDropletIconSolid,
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
  "solid": TaurusIconSolid,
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
  "light": TaxiBusIconLight,
  "regular": TaxiBusIconRegular,
  "solid": TaxiBusIconSolid,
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
  "light": TeddyBearIconLight,
  "regular": TeddyBearIconRegular,
  "solid": TeddyBearIconSolid,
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
  "light": TeethIconLight,
  "regular": TeethIconRegular,
  "solid": TeethIconSolid,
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
  "light": TeethOpenIconLight,
  "regular": TeethOpenIconRegular,
  "solid": TeethOpenIconSolid,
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
  "light": TelescopeIconLight,
  "regular": TelescopeIconRegular,
  "solid": TelescopeIconSolid,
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
  "light": TeletypeIconLight,
  "regular": TeletypeIconRegular,
  "solid": TeletypeIconSolid,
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
  "light": TeletypeAnswerIconLight,
  "regular": TeletypeAnswerIconRegular,
  "solid": TeletypeAnswerIconSolid,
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
  "light": TelevisionIconLight,
  "regular": TelevisionIconRegular,
  "solid": TelevisionIconSolid,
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
  "light": Temperature0IconLight,
  "regular": Temperature0IconRegular,
  "solid": Temperature0IconSolid,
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
  "light": Temperature1IconLight,
  "regular": Temperature1IconRegular,
  "solid": Temperature1IconSolid,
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
  "light": Temperature2IconLight,
  "regular": Temperature2IconRegular,
  "solid": Temperature2IconSolid,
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
  "light": Temperature3IconLight,
  "regular": Temperature3IconRegular,
  "solid": Temperature3IconSolid,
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
  "light": Temperature4IconLight,
  "regular": Temperature4IconRegular,
  "solid": Temperature4IconSolid,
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
  "light": TemperatureArrowDownIconLight,
  "regular": TemperatureArrowDownIconRegular,
  "solid": TemperatureArrowDownIconSolid,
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
  "light": TemperatureArrowUpIconLight,
  "regular": TemperatureArrowUpIconRegular,
  "solid": TemperatureArrowUpIconSolid,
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
  "light": TemperatureFrigidIconLight,
  "regular": TemperatureFrigidIconRegular,
  "solid": TemperatureFrigidIconSolid,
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
  "light": TemperatureHighIconLight,
  "regular": TemperatureHighIconRegular,
  "solid": TemperatureHighIconSolid,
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
  "light": TemperatureHotIconLight,
  "regular": TemperatureHotIconRegular,
  "solid": TemperatureHotIconSolid,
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
  "light": TemperatureListIconLight,
  "regular": TemperatureListIconRegular,
  "solid": TemperatureListIconSolid,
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
  "light": TemperatureLowIconLight,
  "regular": TemperatureLowIconRegular,
  "solid": TemperatureLowIconSolid,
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
  "light": TemperatureSlashIconLight,
  "regular": TemperatureSlashIconRegular,
  "solid": TemperatureSlashIconSolid,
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
  "light": TengeIconLight,
  "regular": TengeIconRegular,
  "solid": TengeIconSolid,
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
  "light": TennisBallIconLight,
  "regular": TennisBallIconRegular,
  "solid": TennisBallIconSolid,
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
  "light": TentIconLight,
  "regular": TentIconRegular,
  "solid": TentIconSolid,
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
  "light": TentArrowDownToLineIconLight,
  "regular": TentArrowDownToLineIconRegular,
  "solid": TentArrowDownToLineIconSolid,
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
  "light": TentArrowLeftRightIconLight,
  "regular": TentArrowLeftRightIconRegular,
  "solid": TentArrowLeftRightIconSolid,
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
  "light": TentArrowTurnLeftIconLight,
  "regular": TentArrowTurnLeftIconRegular,
  "solid": TentArrowTurnLeftIconSolid,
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
  "light": TentArrowsDownIconLight,
  "regular": TentArrowsDownIconRegular,
  "solid": TentArrowsDownIconSolid,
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
  "light": TentCircusIconLight,
  "regular": TentCircusIconRegular,
  "solid": TentCircusIconSolid,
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
  "light": TentDoublePeakIconLight,
  "regular": TentDoublePeakIconRegular,
  "solid": TentDoublePeakIconSolid,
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
  "light": TentsIconLight,
  "regular": TentsIconRegular,
  "solid": TentsIconSolid,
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
  "light": TerminalIconLight,
  "regular": TerminalIconRegular,
  "solid": TerminalIconSolid,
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
  "solid": TextIconSolid,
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
  "light": TextHeightIconLight,
  "regular": TextHeightIconRegular,
  "solid": TextHeightIconSolid,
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
  "light": TextSizeIconLight,
  "regular": TextSizeIconRegular,
  "solid": TextSizeIconSolid,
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
  "light": TextWidthIconLight,
  "regular": TextWidthIconRegular,
  "solid": TextWidthIconSolid,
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
  "light": ThermometerIconLight,
  "regular": ThermometerIconRegular,
  "solid": ThermometerIconSolid,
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
  "light": ThetaIconLight,
  "regular": ThetaIconRegular,
  "solid": ThetaIconSolid,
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
  "light": ThoughtBubbleIconLight,
  "regular": ThoughtBubbleIconRegular,
  "solid": ThoughtBubbleIconSolid,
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
  "light": ThumbTackIconLight,
  "regular": ThumbTackIconRegular,
  "solid": ThumbTackIconSolid,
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
  "light": ThumbTackSlashIconLight,
  "regular": ThumbTackSlashIconRegular,
  "solid": ThumbTackSlashIconSolid,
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
  "light": ThumbsDownIconLight,
  "regular": ThumbsDownIconRegular,
  "solid": ThumbsDownIconSolid,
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
  "light": ThumbsUpIconLight,
  "regular": ThumbsUpIconRegular,
  "solid": ThumbsUpIconSolid,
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
  "light": ThumbtackAngleIconLight,
  "regular": ThumbtackAngleIconRegular,
  "solid": ThumbtackAngleIconSolid,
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
  "light": ThumbtackAngleSlashIconLight,
  "regular": ThumbtackAngleSlashIconRegular,
  "solid": ThumbtackAngleSlashIconSolid,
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
  "solid": TickIconSolid,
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
  "light": TicketIconLight,
  "regular": TicketIconRegular,
  "solid": TicketIconSolid,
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
  "light": TicketAirlineIconLight,
  "regular": TicketAirlineIconRegular,
  "solid": TicketAirlineIconSolid,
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
  "solid": TicketAltIconSolid,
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
  "light": TicketPerforatedIconLight,
  "regular": TicketPerforatedIconRegular,
  "solid": TicketPerforatedIconSolid,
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
  "light": TicketsIconLight,
  "regular": TicketsIconRegular,
  "solid": TicketsIconSolid,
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
  "light": TicketsAirlineIconLight,
  "regular": TicketsAirlineIconRegular,
  "solid": TicketsAirlineIconSolid,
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
  "light": TicketsPerforatedIconLight,
  "regular": TicketsPerforatedIconRegular,
  "solid": TicketsPerforatedIconSolid,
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
  "light": TicketsSimpleIconLight,
  "regular": TicketsSimpleIconRegular,
  "solid": TicketsSimpleIconSolid,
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
  "solid": TildeIconSolid,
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
  "light": TimelineIconLight,
  "regular": TimelineIconRegular,
  "solid": TimelineIconSolid,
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
  "light": TimelineArrowIconLight,
  "regular": TimelineArrowIconRegular,
  "solid": TimelineArrowIconSolid,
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
  "light": TimerIconLight,
  "regular": TimerIconRegular,
  "solid": TimerIconSolid,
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
  "light": TimesToSlotIconLight,
  "regular": TimesToSlotIconRegular,
  "solid": TimesToSlotIconSolid,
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
  "light": TireIconLight,
  "regular": TireIconRegular,
  "solid": TireIconSolid,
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
  "light": TireFlatIconLight,
  "regular": TireFlatIconRegular,
  "solid": TireFlatIconSolid,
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
  "light": TirePressureWarningIconLight,
  "regular": TirePressureWarningIconRegular,
  "solid": TirePressureWarningIconSolid,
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
  "light": TireRuggedIconLight,
  "regular": TireRuggedIconRegular,
  "solid": TireRuggedIconSolid,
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
  "light": ToggleLargeOffIconLight,
  "regular": ToggleLargeOffIconRegular,
  "solid": ToggleLargeOffIconSolid,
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
  "light": ToggleLargeOnIconLight,
  "regular": ToggleLargeOnIconRegular,
  "solid": ToggleLargeOnIconSolid,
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
  "light": ToggleOffIconLight,
  "regular": ToggleOffIconRegular,
  "solid": ToggleOffIconSolid,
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
  "light": ToggleOnIconLight,
  "regular": ToggleOnIconRegular,
  "solid": ToggleOnIconSolid,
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
  "light": ToiletIconLight,
  "regular": ToiletIconRegular,
  "solid": ToiletIconSolid,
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
  "light": ToiletPaperIconLight,
  "regular": ToiletPaperIconRegular,
  "solid": ToiletPaperIconSolid,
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
  "light": ToiletPaperBlankUnderIconLight,
  "regular": ToiletPaperBlankUnderIconRegular,
  "solid": ToiletPaperBlankUnderIconSolid,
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
  "light": ToiletPaperCheckIconLight,
  "regular": ToiletPaperCheckIconRegular,
  "solid": ToiletPaperCheckIconSolid,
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
  "light": ToiletPaperReverseSlashIconLight,
  "regular": ToiletPaperReverseSlashIconRegular,
  "solid": ToiletPaperReverseSlashIconSolid,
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
  "light": ToiletPaperSlashIconLight,
  "regular": ToiletPaperSlashIconRegular,
  "solid": ToiletPaperSlashIconSolid,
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
  "light": ToiletPaperXmarkIconLight,
  "regular": ToiletPaperXmarkIconRegular,
  "solid": ToiletPaperXmarkIconSolid,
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
  "light": ToiletPortableIconLight,
  "regular": ToiletPortableIconRegular,
  "solid": ToiletPortableIconSolid,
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
  "light": ToiletsPortableIconLight,
  "regular": ToiletsPortableIconRegular,
  "solid": ToiletsPortableIconSolid,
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
  "light": TomatoIconLight,
  "regular": TomatoIconRegular,
  "solid": TomatoIconSolid,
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
  "light": TombstoneIconLight,
  "regular": TombstoneIconRegular,
  "solid": TombstoneIconSolid,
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
  "light": TombstoneAltIconLight,
  "regular": TombstoneAltIconRegular,
  "solid": TombstoneAltIconSolid,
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
  "light": ToolboxIconLight,
  "regular": ToolboxIconRegular,
  "solid": ToolboxIconSolid,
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
  "solid": ToothIconSolid,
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
  "light": ToothbrushIconLight,
  "regular": ToothbrushIconRegular,
  "solid": ToothbrushIconSolid,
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
  "light": ToriiGateIconLight,
  "regular": ToriiGateIconRegular,
  "solid": ToriiGateIconSolid,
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
  "light": TornadoIconLight,
  "regular": TornadoIconRegular,
  "solid": TornadoIconSolid,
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
  "light": TowerCellIconLight,
  "regular": TowerCellIconRegular,
  "solid": TowerCellIconSolid,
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
  "light": TowerControlIconLight,
  "regular": TowerControlIconRegular,
  "solid": TowerControlIconSolid,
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
  "light": TowerObservationIconLight,
  "regular": TowerObservationIconRegular,
  "solid": TowerObservationIconSolid,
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
  "light": TowerReceiveIconLight,
  "regular": TowerReceiveIconRegular,
  "solid": TowerReceiveIconSolid,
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
  "light": TractorIconLight,
  "regular": TractorIconRegular,
  "solid": TractorIconSolid,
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
  "light": TrademarkIconLight,
  "regular": TrademarkIconRegular,
  "solid": TrademarkIconSolid,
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
  "light": TrafficConeIconLight,
  "regular": TrafficConeIconRegular,
  "solid": TrafficConeIconSolid,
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
  "light": TrafficLightIconLight,
  "regular": TrafficLightIconRegular,
  "solid": TrafficLightIconSolid,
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
  "light": TrafficLightGoIconLight,
  "regular": TrafficLightGoIconRegular,
  "solid": TrafficLightGoIconSolid,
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
  "light": TrafficLightSlowIconLight,
  "regular": TrafficLightSlowIconRegular,
  "solid": TrafficLightSlowIconSolid,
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
  "light": TrafficLightStopIconLight,
  "regular": TrafficLightStopIconRegular,
  "solid": TrafficLightStopIconSolid,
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
  "light": TrailerIconLight,
  "regular": TrailerIconRegular,
  "solid": TrailerIconSolid,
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
  "light": TrainIconLight,
  "regular": TrainIconRegular,
  "solid": TrainIconSolid,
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
  "light": TrainStopIconLight,
  "regular": TrainStopIconRegular,
  "solid": TrainStopIconSolid,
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
  "light": TrainTrackIconLight,
  "regular": TrainTrackIconRegular,
  "solid": TrainTrackIconSolid,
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
  "light": TrainTramIconLight,
  "regular": TrainTramIconRegular,
  "solid": TrainTramIconSolid,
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
  "light": TrainTunnelIconLight,
  "regular": TrainTunnelIconRegular,
  "solid": TrainTunnelIconSolid,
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
  "light": TransducerIconLight,
  "regular": TransducerIconRegular,
  "solid": TransducerIconSolid,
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
  "light": TransformerBoltIconLight,
  "regular": TransformerBoltIconRegular,
  "solid": TransformerBoltIconSolid,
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
  "light": TransgenderIconLight,
  "regular": TransgenderIconRegular,
  "solid": TransgenderIconSolid,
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
  "light": TransmissionIconLight,
  "regular": TransmissionIconRegular,
  "solid": TransmissionIconSolid,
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
  "light": TransporterIconLight,
  "regular": TransporterIconRegular,
  "solid": TransporterIconSolid,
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
  "light": Transporter1IconLight,
  "regular": Transporter1IconRegular,
  "solid": Transporter1IconSolid,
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
  "light": Transporter2IconLight,
  "regular": Transporter2IconRegular,
  "solid": Transporter2IconSolid,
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
  "light": Transporter3IconLight,
  "regular": Transporter3IconRegular,
  "solid": Transporter3IconSolid,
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
  "light": Transporter4IconLight,
  "regular": Transporter4IconRegular,
  "solid": Transporter4IconSolid,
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
  "light": Transporter5IconLight,
  "regular": Transporter5IconRegular,
  "solid": Transporter5IconSolid,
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
  "light": Transporter6IconLight,
  "regular": Transporter6IconRegular,
  "solid": Transporter6IconSolid,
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
  "light": Transporter7IconLight,
  "regular": Transporter7IconRegular,
  "solid": Transporter7IconSolid,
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
  "light": TransporterEmptyIconLight,
  "regular": TransporterEmptyIconRegular,
  "solid": TransporterEmptyIconSolid,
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
  "light": TrashIconLight,
  "regular": TrashIconRegular,
  "solid": TrashIconSolid,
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
  "light": TrashAltIconLight,
  "regular": TrashAltIconRegular,
  "solid": TrashAltIconSolid,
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
  "light": TrashAltSlashIconLight,
  "regular": TrashAltSlashIconRegular,
  "solid": TrashAltSlashIconSolid,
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
  "light": TrashArrowTurnLeftIconLight,
  "regular": TrashArrowTurnLeftIconRegular,
  "solid": TrashArrowTurnLeftIconSolid,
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
  "light": TrashArrowUpIconLight,
  "regular": TrashArrowUpIconRegular,
  "solid": TrashArrowUpIconSolid,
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
  "light": TrashCanArrowTurnLeftIconLight,
  "regular": TrashCanArrowTurnLeftIconRegular,
  "solid": TrashCanArrowTurnLeftIconSolid,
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
  "light": TrashCanArrowUpIconLight,
  "regular": TrashCanArrowUpIconRegular,
  "solid": TrashCanArrowUpIconSolid,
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
  "light": TrashCanCheckIconLight,
  "regular": TrashCanCheckIconRegular,
  "solid": TrashCanCheckIconSolid,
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
  "light": TrashCanClockIconLight,
  "regular": TrashCanClockIconRegular,
  "solid": TrashCanClockIconSolid,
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
  "light": TrashCanListIconLight,
  "regular": TrashCanListIconRegular,
  "solid": TrashCanListIconSolid,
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
  "light": TrashCanPlusIconLight,
  "regular": TrashCanPlusIconRegular,
  "solid": TrashCanPlusIconSolid,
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
  "light": TrashCanXmarkIconLight,
  "regular": TrashCanXmarkIconRegular,
  "solid": TrashCanXmarkIconSolid,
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
  "light": TrashCheckIconLight,
  "regular": TrashCheckIconRegular,
  "solid": TrashCheckIconSolid,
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
  "light": TrashClockIconLight,
  "regular": TrashClockIconRegular,
  "solid": TrashClockIconSolid,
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
  "light": TrashListIconLight,
  "regular": TrashListIconRegular,
  "solid": TrashListIconSolid,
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
  "light": TrashPlusIconLight,
  "regular": TrashPlusIconRegular,
  "solid": TrashPlusIconSolid,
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
  "light": TrashSlashIconLight,
  "regular": TrashSlashIconRegular,
  "solid": TrashSlashIconSolid,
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
  "light": TrashXmarkIconLight,
  "regular": TrashXmarkIconRegular,
  "solid": TrashXmarkIconSolid,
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
  "light": TreasureChestIconLight,
  "regular": TreasureChestIconRegular,
  "solid": TreasureChestIconSolid,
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
  "light": TreeIconLight,
  "regular": TreeIconRegular,
  "solid": TreeIconSolid,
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
  "light": TreeAltIconLight,
  "regular": TreeAltIconRegular,
  "solid": TreeAltIconSolid,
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
  "light": TreeChristmasIconLight,
  "regular": TreeChristmasIconRegular,
  "solid": TreeChristmasIconSolid,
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
  "light": TreeCityIconLight,
  "regular": TreeCityIconRegular,
  "solid": TreeCityIconSolid,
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
  "light": TreeDecoratedIconLight,
  "regular": TreeDecoratedIconRegular,
  "solid": TreeDecoratedIconSolid,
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
  "light": TreeLargeIconLight,
  "regular": TreeLargeIconRegular,
  "solid": TreeLargeIconSolid,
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
  "light": TreePalmIconLight,
  "regular": TreePalmIconRegular,
  "solid": TreePalmIconSolid,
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
  "light": TreesIconLight,
  "regular": TreesIconRegular,
  "solid": TreesIconSolid,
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
  "solid": TriangleIconSolid,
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
  "light": TriangleInstrumentIconLight,
  "regular": TriangleInstrumentIconRegular,
  "solid": TriangleInstrumentIconSolid,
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
  "light": TricycleIconLight,
  "regular": TricycleIconRegular,
  "solid": TricycleIconSolid,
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
  "light": TricycleAdultIconLight,
  "regular": TricycleAdultIconRegular,
  "solid": TricycleAdultIconSolid,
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
  "light": TrilliumIconLight,
  "regular": TrilliumIconRegular,
  "solid": TrilliumIconSolid,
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
  "light": TripleChevronsDownIconLight,
  "regular": TripleChevronsDownIconRegular,
  "solid": TripleChevronsDownIconSolid,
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
  "light": TripleChevronsLeftIconLight,
  "regular": TripleChevronsLeftIconRegular,
  "solid": TripleChevronsLeftIconSolid,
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
  "light": TripleChevronsRightIconLight,
  "regular": TripleChevronsRightIconRegular,
  "solid": TripleChevronsRightIconSolid,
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
  "light": TripleChevronsUpIconLight,
  "regular": TripleChevronsUpIconRegular,
  "solid": TripleChevronsUpIconSolid,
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
  "light": TromboneIconLight,
  "regular": TromboneIconRegular,
  "solid": TromboneIconSolid,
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
  "light": TrophyIconLight,
  "regular": TrophyIconRegular,
  "solid": TrophyIconSolid,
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
  "light": TrophyAltIconLight,
  "regular": TrophyAltIconRegular,
  "solid": TrophyAltIconSolid,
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
  "light": TrowelIconLight,
  "regular": TrowelIconRegular,
  "solid": TrowelIconSolid,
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
  "light": TrowelBricksIconLight,
  "regular": TrowelBricksIconRegular,
  "solid": TrowelBricksIconSolid,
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
  "light": TruckIconLight,
  "regular": TruckIconRegular,
  "solid": TruckIconSolid,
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
  "light": TruckArrowRightIconLight,
  "regular": TruckArrowRightIconRegular,
  "solid": TruckArrowRightIconSolid,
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
  "light": TruckBoltIconLight,
  "regular": TruckBoltIconRegular,
  "solid": TruckBoltIconSolid,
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
  "light": TruckContainerIconLight,
  "regular": TruckContainerIconRegular,
  "solid": TruckContainerIconSolid,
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
  "light": TruckContainerEmptyIconLight,
  "regular": TruckContainerEmptyIconRegular,
  "solid": TruckContainerEmptyIconSolid,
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
  "light": TruckCouchIconLight,
  "regular": TruckCouchIconRegular,
  "solid": TruckCouchIconSolid,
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
  "light": TruckDropletIconLight,
  "regular": TruckDropletIconRegular,
  "solid": TruckDropletIconSolid,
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
  "light": TruckFieldIconLight,
  "regular": TruckFieldIconRegular,
  "solid": TruckFieldIconSolid,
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
  "light": TruckFieldUnIconLight,
  "regular": TruckFieldUnIconRegular,
  "solid": TruckFieldUnIconSolid,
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
  "light": TruckFireIconLight,
  "regular": TruckFireIconRegular,
  "solid": TruckFireIconSolid,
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
  "light": TruckFlatbedIconLight,
  "regular": TruckFlatbedIconRegular,
  "solid": TruckFlatbedIconSolid,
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
  "light": TruckFrontIconLight,
  "regular": TruckFrontIconRegular,
  "solid": TruckFrontIconSolid,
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
  "light": TruckLadderIconLight,
  "regular": TruckLadderIconRegular,
  "solid": TruckLadderIconSolid,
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
  "light": TruckLoadingIconLight,
  "regular": TruckLoadingIconRegular,
  "solid": TruckLoadingIconSolid,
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
  "light": TruckMonsterIconLight,
  "regular": TruckMonsterIconRegular,
  "solid": TruckMonsterIconSolid,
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
  "light": TruckMovingIconLight,
  "regular": TruckMovingIconRegular,
  "solid": TruckMovingIconSolid,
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
  "light": TruckPickupIconLight,
  "regular": TruckPickupIconRegular,
  "solid": TruckPickupIconSolid,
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
  "light": TruckPlaneIconLight,
  "regular": TruckPlaneIconRegular,
  "solid": TruckPlaneIconSolid,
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
  "light": TruckPlowIconLight,
  "regular": TruckPlowIconRegular,
  "solid": TruckPlowIconSolid,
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
  "light": TruckRampIconLight,
  "regular": TruckRampIconRegular,
  "solid": TruckRampIconSolid,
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
  "light": TruckSuvIconLight,
  "regular": TruckSuvIconRegular,
  "solid": TruckSuvIconSolid,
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
  "light": TruckTowIconLight,
  "regular": TruckTowIconRegular,
  "solid": TruckTowIconSolid,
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
  "light": TruckUtensilsIconLight,
  "regular": TruckUtensilsIconRegular,
  "solid": TruckUtensilsIconSolid,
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
  "light": TrumpetIconLight,
  "regular": TrumpetIconRegular,
  "solid": TrumpetIconSolid,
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
  "light": TryIconLight,
  "regular": TryIconRegular,
  "solid": TryIconSolid,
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
  "light": TugrikSignIconLight,
  "regular": TugrikSignIconRegular,
  "solid": TugrikSignIconSolid,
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
  "light": TurkeyIconLight,
  "regular": TurkeyIconRegular,
  "solid": TurkeyIconSolid,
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
  "light": TurnDownLeftIconLight,
  "regular": TurnDownLeftIconRegular,
  "solid": TurnDownLeftIconSolid,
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
  "light": TurnDownRightIconLight,
  "regular": TurnDownRightIconRegular,
  "solid": TurnDownRightIconSolid,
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
  "light": TurnLeftIconLight,
  "regular": TurnLeftIconRegular,
  "solid": TurnLeftIconSolid,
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
  "light": TurnLeftDownIconLight,
  "regular": TurnLeftDownIconRegular,
  "solid": TurnLeftDownIconSolid,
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
  "light": TurnLeftUpIconLight,
  "regular": TurnLeftUpIconRegular,
  "solid": TurnLeftUpIconSolid,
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
  "light": TurnRightIconLight,
  "regular": TurnRightIconRegular,
  "solid": TurnRightIconSolid,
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
  "light": TurntableIconLight,
  "regular": TurntableIconRegular,
  "solid": TurntableIconSolid,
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
  "light": TurtleIconLight,
  "regular": TurtleIconRegular,
  "solid": TurtleIconSolid,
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
  "light": TvMusicIconLight,
  "regular": TvMusicIconRegular,
  "solid": TvMusicIconSolid,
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
  "light": TvRetroIconLight,
  "regular": TvRetroIconRegular,
  "solid": TvRetroIconSolid,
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
  "light": TypewriterIconLight,
  "regular": TypewriterIconRegular,
  "solid": TypewriterIconSolid,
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

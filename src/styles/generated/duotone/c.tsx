import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CIconLight,
  CIconRegular,
  CIconThin,
  CabIconDefault,
  CabIconLight,
  CabIconRegular,
  CabIconThin,
  CabinIconDefault,
  CabinIconLight,
  CabinIconRegular,
  CabinIconThin,
  CabinetFilingIconDefault,
  CabinetFilingIconLight,
  CabinetFilingIconRegular,
  CabinetFilingIconThin,
  CableCarIconDefault,
  CableCarIconLight,
  CableCarIconRegular,
  CableCarIconThin,
  CactusIconDefault,
  CactusIconLight,
  CactusIconRegular,
  CactusIconThin,
  CaduceusIconDefault,
  CaduceusIconLight,
  CaduceusIconRegular,
  CaduceusIconThin,
  CakeSliceIconDefault,
  CakeSliceIconLight,
  CakeSliceIconRegular,
  CakeSliceIconThin,
  CalculatorIconDefault,
  CalculatorIconLight,
  CalculatorIconRegular,
  CalculatorIconThin,
  CalculatorAltIconDefault,
  CalculatorAltIconLight,
  CalculatorAltIconRegular,
  CalculatorAltIconThin,
  CalendarIconDefault,
  CalendarIconLight,
  CalendarIconRegular,
  CalendarIconThin,
  CalendarAltIconDefault,
  CalendarAltIconLight,
  CalendarAltIconRegular,
  CalendarAltIconThin,
  CalendarArrowDownIconDefault,
  CalendarArrowDownIconLight,
  CalendarArrowDownIconRegular,
  CalendarArrowDownIconThin,
  CalendarArrowUpIconDefault,
  CalendarArrowUpIconLight,
  CalendarArrowUpIconRegular,
  CalendarArrowUpIconThin,
  CalendarCheckIconDefault,
  CalendarCheckIconLight,
  CalendarCheckIconRegular,
  CalendarCheckIconThin,
  CalendarCircleIconDefault,
  CalendarCircleIconLight,
  CalendarCircleIconRegular,
  CalendarCircleIconThin,
  CalendarCircleExclamationIconDefault,
  CalendarCircleExclamationIconLight,
  CalendarCircleExclamationIconRegular,
  CalendarCircleExclamationIconThin,
  CalendarCircleMinusIconDefault,
  CalendarCircleMinusIconLight,
  CalendarCircleMinusIconRegular,
  CalendarCircleMinusIconThin,
  CalendarCirclePlusIconDefault,
  CalendarCirclePlusIconLight,
  CalendarCirclePlusIconRegular,
  CalendarCirclePlusIconThin,
  CalendarCircleUserIconDefault,
  CalendarCircleUserIconLight,
  CalendarCircleUserIconRegular,
  CalendarCircleUserIconThin,
  CalendarClockIconDefault,
  CalendarClockIconLight,
  CalendarClockIconRegular,
  CalendarClockIconThin,
  CalendarDayIconDefault,
  CalendarDayIconLight,
  CalendarDayIconRegular,
  CalendarDayIconThin,
  CalendarEditIconDefault,
  CalendarEditIconLight,
  CalendarEditIconRegular,
  CalendarEditIconThin,
  CalendarExclamationIconDefault,
  CalendarExclamationIconLight,
  CalendarExclamationIconRegular,
  CalendarExclamationIconThin,
  CalendarHeartIconDefault,
  CalendarHeartIconLight,
  CalendarHeartIconRegular,
  CalendarHeartIconThin,
  CalendarImageIconDefault,
  CalendarImageIconLight,
  CalendarImageIconRegular,
  CalendarImageIconThin,
  CalendarLinesIconDefault,
  CalendarLinesIconLight,
  CalendarLinesIconRegular,
  CalendarLinesIconThin,
  CalendarLinesPenIconDefault,
  CalendarLinesPenIconLight,
  CalendarLinesPenIconRegular,
  CalendarLinesPenIconThin,
  CalendarMinusIconDefault,
  CalendarMinusIconLight,
  CalendarMinusIconRegular,
  CalendarMinusIconThin,
  CalendarPlusIconDefault,
  CalendarPlusIconLight,
  CalendarPlusIconRegular,
  CalendarPlusIconThin,
  CalendarRangeIconDefault,
  CalendarRangeIconLight,
  CalendarRangeIconRegular,
  CalendarRangeIconThin,
  CalendarStarIconDefault,
  CalendarStarIconLight,
  CalendarStarIconRegular,
  CalendarStarIconThin,
  CalendarTimesIconDefault,
  CalendarTimesIconLight,
  CalendarTimesIconRegular,
  CalendarTimesIconThin,
  CalendarUsersIconDefault,
  CalendarUsersIconLight,
  CalendarUsersIconRegular,
  CalendarUsersIconThin,
  CalendarWeekIconDefault,
  CalendarWeekIconLight,
  CalendarWeekIconRegular,
  CalendarWeekIconThin,
  CalendarsIconDefault,
  CalendarsIconLight,
  CalendarsIconRegular,
  CalendarsIconThin,
  CamcorderIconDefault,
  CamcorderIconLight,
  CamcorderIconRegular,
  CamcorderIconThin,
  CameraIconDefault,
  CameraIconLight,
  CameraIconRegular,
  CameraIconThin,
  CameraCctvIconDefault,
  CameraCctvIconLight,
  CameraCctvIconRegular,
  CameraCctvIconThin,
  CameraCircleIconDefault,
  CameraCircleIconLight,
  CameraCircleIconRegular,
  CameraCircleIconThin,
  CameraCircleEllipsisIconDefault,
  CameraCircleEllipsisIconLight,
  CameraCircleEllipsisIconRegular,
  CameraCircleEllipsisIconThin,
  CameraClockIconDefault,
  CameraClockIconLight,
  CameraClockIconRegular,
  CameraClockIconThin,
  CameraHomeIconDefault,
  CameraHomeIconLight,
  CameraHomeIconRegular,
  CameraHomeIconThin,
  CameraMovieIconDefault,
  CameraMovieIconLight,
  CameraMovieIconRegular,
  CameraMovieIconThin,
  CameraPolaroidIconDefault,
  CameraPolaroidIconLight,
  CameraPolaroidIconRegular,
  CameraPolaroidIconThin,
  CameraRetroIconDefault,
  CameraRetroIconLight,
  CameraRetroIconRegular,
  CameraRetroIconThin,
  CameraRotateIconDefault,
  CameraRotateIconLight,
  CameraRotateIconRegular,
  CameraRotateIconThin,
  CameraShutterIconDefault,
  CameraShutterIconLight,
  CameraShutterIconRegular,
  CameraShutterIconThin,
  CameraSlashIconDefault,
  CameraSlashIconLight,
  CameraSlashIconRegular,
  CameraSlashIconThin,
  CameraViewfinderIconDefault,
  CameraViewfinderIconLight,
  CameraViewfinderIconRegular,
  CameraViewfinderIconThin,
  CameraWebIconDefault,
  CameraWebIconLight,
  CameraWebIconRegular,
  CameraWebIconThin,
  CameraWebSlashIconDefault,
  CameraWebSlashIconLight,
  CameraWebSlashIconRegular,
  CameraWebSlashIconThin,
  CampfireIconDefault,
  CampfireIconLight,
  CampfireIconRegular,
  CampfireIconThin,
  CampgroundIconDefault,
  CampgroundIconLight,
  CampgroundIconRegular,
  CampgroundIconThin,
  CanFoodIconDefault,
  CanFoodIconLight,
  CanFoodIconRegular,
  CanFoodIconThin,
  CancerIconLight,
  CancerIconRegular,
  CancerIconThin,
  CandleHolderIconDefault,
  CandleHolderIconLight,
  CandleHolderIconRegular,
  CandleHolderIconThin,
  CandyIconDefault,
  CandyIconLight,
  CandyIconRegular,
  CandyIconThin,
  CandyBarIconDefault,
  CandyBarIconLight,
  CandyBarIconRegular,
  CandyBarIconThin,
  CandyCaneIconDefault,
  CandyCaneIconLight,
  CandyCaneIconRegular,
  CandyCaneIconThin,
  CandyCornIconDefault,
  CandyCornIconLight,
  CandyCornIconRegular,
  CandyCornIconThin,
  CannabisIconDefault,
  CannabisIconLight,
  CannabisIconRegular,
  CannabisIconThin,
  CannonIconDefault,
  CannonIconLight,
  CannonIconRegular,
  CannonIconThin,
  CanoePersonIconDefault,
  CanoePersonIconLight,
  CanoePersonIconRegular,
  CanoePersonIconThin,
  CapricornIconLight,
  CapricornIconRegular,
  CapricornIconThin,
  CapsuleIconDefault,
  CapsuleIconLight,
  CapsuleIconRegular,
  CapsuleIconThin,
  CapsulesIconDefault,
  CapsulesIconLight,
  CapsulesIconRegular,
  CapsulesIconThin,
  CarAltIconDefault,
  CarAltIconLight,
  CarAltIconRegular,
  CarAltIconThin,
  CarBoltIconDefault,
  CarBoltIconLight,
  CarBoltIconRegular,
  CarBoltIconThin,
  CarBuildingIconDefault,
  CarBuildingIconLight,
  CarBuildingIconRegular,
  CarBuildingIconThin,
  CarBumpIconDefault,
  CarBumpIconLight,
  CarBumpIconRegular,
  CarBumpIconThin,
  CarBurstIconDefault,
  CarBurstIconLight,
  CarBurstIconRegular,
  CarBurstIconThin,
  CarBusIconDefault,
  CarBusIconLight,
  CarBusIconRegular,
  CarBusIconThin,
  CarCircleBoltIconDefault,
  CarCircleBoltIconLight,
  CarCircleBoltIconRegular,
  CarCircleBoltIconThin,
  CarGarageIconDefault,
  CarGarageIconLight,
  CarGarageIconRegular,
  CarGarageIconThin,
  CarKeyIconDefault,
  CarKeyIconLight,
  CarKeyIconRegular,
  CarKeyIconThin,
  CarMechanicIconDefault,
  CarMechanicIconLight,
  CarMechanicIconRegular,
  CarMechanicIconThin,
  CarMirrorsIconDefault,
  CarMirrorsIconLight,
  CarMirrorsIconRegular,
  CarMirrorsIconThin,
  CarOnIconDefault,
  CarOnIconLight,
  CarOnIconRegular,
  CarOnIconThin,
  CarPeopleIconDefault,
  CarPeopleIconLight,
  CarPeopleIconRegular,
  CarPeopleIconThin,
  CarSideIconDefault,
  CarSideIconLight,
  CarSideIconRegular,
  CarSideIconThin,
  CarSideBoltIconDefault,
  CarSideBoltIconLight,
  CarSideBoltIconRegular,
  CarSideBoltIconThin,
  CarSirenIconDefault,
  CarSirenIconLight,
  CarSirenIconRegular,
  CarSirenIconThin,
  CarSirenOnIconDefault,
  CarSirenOnIconLight,
  CarSirenOnIconRegular,
  CarSirenOnIconThin,
  CarTiltIconDefault,
  CarTiltIconLight,
  CarTiltIconRegular,
  CarTiltIconThin,
  CarTunnelIconDefault,
  CarTunnelIconLight,
  CarTunnelIconRegular,
  CarTunnelIconThin,
  CarWashIconDefault,
  CarWashIconLight,
  CarWashIconRegular,
  CarWashIconThin,
  CaravanIconDefault,
  CaravanIconLight,
  CaravanIconRegular,
  CaravanIconThin,
  CaravanAltIconDefault,
  CaravanAltIconLight,
  CaravanAltIconRegular,
  CaravanAltIconThin,
  CardClubIconDefault,
  CardClubIconLight,
  CardClubIconRegular,
  CardClubIconThin,
  CardDiamondIconDefault,
  CardDiamondIconLight,
  CardDiamondIconRegular,
  CardDiamondIconThin,
  CardHeartIconDefault,
  CardHeartIconLight,
  CardHeartIconRegular,
  CardHeartIconThin,
  CardSpadeIconDefault,
  CardSpadeIconLight,
  CardSpadeIconRegular,
  CardSpadeIconThin,
  CardsIconDefault,
  CardsIconLight,
  CardsIconRegular,
  CardsIconThin,
  CardsBlankIconDefault,
  CardsBlankIconLight,
  CardsBlankIconRegular,
  CardsBlankIconThin,
  CaretCircleDownIconDefault,
  CaretCircleDownIconLight,
  CaretCircleDownIconRegular,
  CaretCircleDownIconThin,
  CaretCircleLeftIconDefault,
  CaretCircleLeftIconLight,
  CaretCircleLeftIconRegular,
  CaretCircleLeftIconThin,
  CaretCircleRightIconDefault,
  CaretCircleRightIconLight,
  CaretCircleRightIconRegular,
  CaretCircleRightIconThin,
  CaretCircleUpIconDefault,
  CaretCircleUpIconLight,
  CaretCircleUpIconRegular,
  CaretCircleUpIconThin,
  CaretDownIconLight,
  CaretDownIconRegular,
  CaretDownIconThin,
  CaretLargeDownIconLight,
  CaretLargeDownIconRegular,
  CaretLargeDownIconThin,
  CaretLargeLeftIconLight,
  CaretLargeLeftIconRegular,
  CaretLargeLeftIconThin,
  CaretLargeRightIconLight,
  CaretLargeRightIconRegular,
  CaretLargeRightIconThin,
  CaretLargeUpIconLight,
  CaretLargeUpIconRegular,
  CaretLargeUpIconThin,
  CaretLeftIconLight,
  CaretLeftIconRegular,
  CaretLeftIconThin,
  CaretRightIconLight,
  CaretRightIconRegular,
  CaretRightIconThin,
  CaretSquareDownIconDefault,
  CaretSquareDownIconLight,
  CaretSquareDownIconRegular,
  CaretSquareDownIconThin,
  CaretSquareLeftIconDefault,
  CaretSquareLeftIconLight,
  CaretSquareLeftIconRegular,
  CaretSquareLeftIconThin,
  CaretSquareRightIconDefault,
  CaretSquareRightIconLight,
  CaretSquareRightIconRegular,
  CaretSquareRightIconThin,
  CaretSquareUpIconDefault,
  CaretSquareUpIconLight,
  CaretSquareUpIconRegular,
  CaretSquareUpIconThin,
  CaretUpIconLight,
  CaretUpIconRegular,
  CaretUpIconThin,
  CarrotIconDefault,
  CarrotIconLight,
  CarrotIconRegular,
  CarrotIconThin,
  CarsIconDefault,
  CarsIconLight,
  CarsIconRegular,
  CarsIconThin,
  CartArrowDownIconDefault,
  CartArrowDownIconLight,
  CartArrowDownIconRegular,
  CartArrowDownIconThin,
  CartArrowUpIconDefault,
  CartArrowUpIconLight,
  CartArrowUpIconRegular,
  CartArrowUpIconThin,
  CartCircleArrowDownIconDefault,
  CartCircleArrowDownIconLight,
  CartCircleArrowDownIconRegular,
  CartCircleArrowDownIconThin,
  CartCircleArrowUpIconDefault,
  CartCircleArrowUpIconLight,
  CartCircleArrowUpIconRegular,
  CartCircleArrowUpIconThin,
  CartCircleCheckIconDefault,
  CartCircleCheckIconLight,
  CartCircleCheckIconRegular,
  CartCircleCheckIconThin,
  CartCircleExclamationIconDefault,
  CartCircleExclamationIconLight,
  CartCircleExclamationIconRegular,
  CartCircleExclamationIconThin,
  CartCirclePlusIconDefault,
  CartCirclePlusIconLight,
  CartCirclePlusIconRegular,
  CartCirclePlusIconThin,
  CartCircleXmarkIconDefault,
  CartCircleXmarkIconLight,
  CartCircleXmarkIconRegular,
  CartCircleXmarkIconThin,
  CartFlatbedIconDefault,
  CartFlatbedIconLight,
  CartFlatbedIconRegular,
  CartFlatbedIconThin,
  CartFlatbedBoxesIconDefault,
  CartFlatbedBoxesIconLight,
  CartFlatbedBoxesIconRegular,
  CartFlatbedBoxesIconThin,
  CartFlatbedEmptyIconDefault,
  CartFlatbedEmptyIconLight,
  CartFlatbedEmptyIconRegular,
  CartFlatbedEmptyIconThin,
  CartFlatbedSuitcaseIconDefault,
  CartFlatbedSuitcaseIconLight,
  CartFlatbedSuitcaseIconRegular,
  CartFlatbedSuitcaseIconThin,
  CartMinusIconDefault,
  CartMinusIconLight,
  CartMinusIconRegular,
  CartMinusIconThin,
  CartPlusIconDefault,
  CartPlusIconLight,
  CartPlusIconRegular,
  CartPlusIconThin,
  CartShoppingIconDefault,
  CartShoppingIconLight,
  CartShoppingIconRegular,
  CartShoppingIconThin,
  CartShoppingFastIconDefault,
  CartShoppingFastIconLight,
  CartShoppingFastIconRegular,
  CartShoppingFastIconThin,
  CartXmarkIconDefault,
  CartXmarkIconLight,
  CartXmarkIconRegular,
  CartXmarkIconThin,
  CashRegisterIconDefault,
  CashRegisterIconLight,
  CashRegisterIconRegular,
  CashRegisterIconThin,
  CassetteTapeIconDefault,
  CassetteTapeIconLight,
  CassetteTapeIconRegular,
  CassetteTapeIconThin,
  CassetteVhsIconDefault,
  CassetteVhsIconLight,
  CassetteVhsIconRegular,
  CassetteVhsIconThin,
  CastleIconDefault,
  CastleIconLight,
  CastleIconRegular,
  CastleIconThin,
  CatIconDefault,
  CatIconLight,
  CatIconRegular,
  CatIconThin,
  CatSpaceIconDefault,
  CatSpaceIconLight,
  CatSpaceIconRegular,
  CatSpaceIconThin,
  CauldronIconDefault,
  CauldronIconLight,
  CauldronIconRegular,
  CauldronIconThin,
  CediSignIconDefault,
  CediSignIconLight,
  CediSignIconRegular,
  CediSignIconThin,
  CentSignIconDefault,
  CentSignIconLight,
  CentSignIconRegular,
  CentSignIconThin,
  CertificateIconLight,
  CertificateIconRegular,
  CertificateIconThin,
  ChainIconDefault,
  ChainIconLight,
  ChainIconRegular,
  ChainIconThin,
  ChainBrokenIconDefault,
  ChainBrokenIconLight,
  ChainBrokenIconRegular,
  ChainBrokenIconThin,
  ChainHorizontalIconDefault,
  ChainHorizontalIconLight,
  ChainHorizontalIconRegular,
  ChainHorizontalIconThin,
  ChainHorizontalSlashIconDefault,
  ChainHorizontalSlashIconLight,
  ChainHorizontalSlashIconRegular,
  ChainHorizontalSlashIconThin,
  ChairIconDefault,
  ChairIconLight,
  ChairIconRegular,
  ChairIconThin,
  ChairOfficeIconDefault,
  ChairOfficeIconLight,
  ChairOfficeIconRegular,
  ChairOfficeIconThin,
  ChalkboardTeacherIconDefault,
  ChalkboardTeacherIconLight,
  ChalkboardTeacherIconRegular,
  ChalkboardTeacherIconThin,
  ChampagneGlassIconDefault,
  ChampagneGlassIconLight,
  ChampagneGlassIconRegular,
  ChampagneGlassIconThin,
  ChampagneGlassesIconDefault,
  ChampagneGlassesIconLight,
  ChampagneGlassesIconRegular,
  ChampagneGlassesIconThin,
  ChargingStationIconDefault,
  ChargingStationIconLight,
  ChargingStationIconRegular,
  ChargingStationIconThin,
  ChartBulletIconDefault,
  ChartBulletIconLight,
  ChartBulletIconRegular,
  ChartBulletIconThin,
  ChartCandlestickIconDefault,
  ChartCandlestickIconLight,
  ChartCandlestickIconRegular,
  ChartCandlestickIconThin,
  ChartColumnIconDefault,
  ChartColumnIconLight,
  ChartColumnIconRegular,
  ChartColumnIconThin,
  ChartDiagramIconDefault,
  ChartDiagramIconLight,
  ChartDiagramIconRegular,
  ChartDiagramIconThin,
  ChartFftIconDefault,
  ChartFftIconLight,
  ChartFftIconRegular,
  ChartFftIconThin,
  ChartGanttIconDefault,
  ChartGanttIconLight,
  ChartGanttIconRegular,
  ChartGanttIconThin,
  ChartKanbanIconDefault,
  ChartKanbanIconLight,
  ChartKanbanIconRegular,
  ChartKanbanIconThin,
  ChartLineIconDefault,
  ChartLineIconLight,
  ChartLineIconRegular,
  ChartLineIconThin,
  ChartLineDownIconDefault,
  ChartLineDownIconLight,
  ChartLineDownIconRegular,
  ChartLineDownIconThin,
  ChartLineUpIconDefault,
  ChartLineUpIconLight,
  ChartLineUpIconRegular,
  ChartLineUpIconThin,
  ChartLineUpDownIconDefault,
  ChartLineUpDownIconLight,
  ChartLineUpDownIconRegular,
  ChartLineUpDownIconThin,
  ChartMixedUpCircleCurrencyIconDefault,
  ChartMixedUpCircleCurrencyIconLight,
  ChartMixedUpCircleCurrencyIconRegular,
  ChartMixedUpCircleCurrencyIconThin,
  ChartMixedUpCircleDollarIconDefault,
  ChartMixedUpCircleDollarIconLight,
  ChartMixedUpCircleDollarIconRegular,
  ChartMixedUpCircleDollarIconThin,
  ChartNetworkIconDefault,
  ChartNetworkIconLight,
  ChartNetworkIconRegular,
  ChartNetworkIconThin,
  ChartPieIconDefault,
  ChartPieIconLight,
  ChartPieIconRegular,
  ChartPieIconThin,
  ChartPieAltIconDefault,
  ChartPieAltIconLight,
  ChartPieAltIconRegular,
  ChartPieAltIconThin,
  ChartPieSimpleCircleCurrencyIconDefault,
  ChartPieSimpleCircleCurrencyIconLight,
  ChartPieSimpleCircleCurrencyIconRegular,
  ChartPieSimpleCircleCurrencyIconThin,
  ChartPieSimpleCircleDollarIconDefault,
  ChartPieSimpleCircleDollarIconLight,
  ChartPieSimpleCircleDollarIconRegular,
  ChartPieSimpleCircleDollarIconThin,
  ChartPyramidIconDefault,
  ChartPyramidIconLight,
  ChartPyramidIconRegular,
  ChartPyramidIconThin,
  ChartRadarIconDefault,
  ChartRadarIconLight,
  ChartRadarIconRegular,
  ChartRadarIconThin,
  ChartScatterIconDefault,
  ChartScatterIconLight,
  ChartScatterIconRegular,
  ChartScatterIconThin,
  ChartScatter3dIconDefault,
  ChartScatter3dIconLight,
  ChartScatter3dIconRegular,
  ChartScatter3dIconThin,
  ChartScatterBubbleIconDefault,
  ChartScatterBubbleIconLight,
  ChartScatterBubbleIconRegular,
  ChartScatterBubbleIconThin,
  ChartSimpleIconDefault,
  ChartSimpleIconLight,
  ChartSimpleIconRegular,
  ChartSimpleIconThin,
  ChartSimpleHorizontalIconDefault,
  ChartSimpleHorizontalIconLight,
  ChartSimpleHorizontalIconRegular,
  ChartSimpleHorizontalIconThin,
  ChartSineIconDefault,
  ChartSineIconLight,
  ChartSineIconRegular,
  ChartSineIconThin,
  ChartTreeMapIconDefault,
  ChartTreeMapIconLight,
  ChartTreeMapIconRegular,
  ChartTreeMapIconThin,
  ChartUserIconDefault,
  ChartUserIconLight,
  ChartUserIconRegular,
  ChartUserIconThin,
  ChartWaterfallIconDefault,
  ChartWaterfallIconLight,
  ChartWaterfallIconRegular,
  ChartWaterfallIconThin,
  CheckIconLight,
  CheckIconRegular,
  CheckIconThin,
  CheckCircleIconDefault,
  CheckCircleIconLight,
  CheckCircleIconRegular,
  CheckCircleIconThin,
  CheckDoubleIconDefault,
  CheckDoubleIconLight,
  CheckDoubleIconRegular,
  CheckDoubleIconThin,
  CheckSquareIconDefault,
  CheckSquareIconLight,
  CheckSquareIconRegular,
  CheckSquareIconThin,
  CheckToSlotIconDefault,
  CheckToSlotIconLight,
  CheckToSlotIconRegular,
  CheckToSlotIconThin,
  CheeseIconDefault,
  CheeseIconLight,
  CheeseIconRegular,
  CheeseIconThin,
  CheeseSwissIconDefault,
  CheeseSwissIconLight,
  CheeseSwissIconRegular,
  CheeseSwissIconThin,
  ChemexIconDefault,
  ChemexIconLight,
  ChemexIconRegular,
  ChemexIconThin,
  CherriesIconDefault,
  CherriesIconLight,
  CherriesIconRegular,
  CherriesIconThin,
  ChessIconDefault,
  ChessIconLight,
  ChessIconRegular,
  ChessIconThin,
  ChessBishopIconDefault,
  ChessBishopIconLight,
  ChessBishopIconRegular,
  ChessBishopIconThin,
  ChessBishopAltIconDefault,
  ChessBishopAltIconLight,
  ChessBishopAltIconRegular,
  ChessBishopAltIconThin,
  ChessBoardIconDefault,
  ChessBoardIconLight,
  ChessBoardIconRegular,
  ChessBoardIconThin,
  ChessClockIconDefault,
  ChessClockIconLight,
  ChessClockIconRegular,
  ChessClockIconThin,
  ChessClockAltIconDefault,
  ChessClockAltIconLight,
  ChessClockAltIconRegular,
  ChessClockAltIconThin,
  ChessKingIconDefault,
  ChessKingIconLight,
  ChessKingIconRegular,
  ChessKingIconThin,
  ChessKingAltIconDefault,
  ChessKingAltIconLight,
  ChessKingAltIconRegular,
  ChessKingAltIconThin,
  ChessKnightIconDefault,
  ChessKnightIconLight,
  ChessKnightIconRegular,
  ChessKnightIconThin,
  ChessKnightAltIconDefault,
  ChessKnightAltIconLight,
  ChessKnightAltIconRegular,
  ChessKnightAltIconThin,
  ChessPawnIconDefault,
  ChessPawnIconLight,
  ChessPawnIconRegular,
  ChessPawnIconThin,
  ChessPawnAltIconDefault,
  ChessPawnAltIconLight,
  ChessPawnAltIconRegular,
  ChessPawnAltIconThin,
  ChessQueenIconDefault,
  ChessQueenIconLight,
  ChessQueenIconRegular,
  ChessQueenIconThin,
  ChessQueenAltIconDefault,
  ChessQueenAltIconLight,
  ChessQueenAltIconRegular,
  ChessQueenAltIconThin,
  ChessRookIconDefault,
  ChessRookIconLight,
  ChessRookIconRegular,
  ChessRookIconThin,
  ChessRookAltIconDefault,
  ChessRookAltIconLight,
  ChessRookAltIconRegular,
  ChessRookAltIconThin,
  ChestDrawersIconDefault,
  ChestDrawersIconLight,
  ChestDrawersIconRegular,
  ChestDrawersIconThin,
  ChestnutIconDefault,
  ChestnutIconLight,
  ChestnutIconRegular,
  ChestnutIconThin,
  ChevronCircleDownIconDefault,
  ChevronCircleDownIconLight,
  ChevronCircleDownIconRegular,
  ChevronCircleDownIconThin,
  ChevronCircleLeftIconDefault,
  ChevronCircleLeftIconLight,
  ChevronCircleLeftIconRegular,
  ChevronCircleLeftIconThin,
  ChevronCircleRightIconDefault,
  ChevronCircleRightIconLight,
  ChevronCircleRightIconRegular,
  ChevronCircleRightIconThin,
  ChevronCircleUpIconDefault,
  ChevronCircleUpIconLight,
  ChevronCircleUpIconRegular,
  ChevronCircleUpIconThin,
  ChevronDoubleDownIconDefault,
  ChevronDoubleDownIconLight,
  ChevronDoubleDownIconRegular,
  ChevronDoubleDownIconThin,
  ChevronDoubleLeftIconDefault,
  ChevronDoubleLeftIconLight,
  ChevronDoubleLeftIconRegular,
  ChevronDoubleLeftIconThin,
  ChevronDoubleRightIconDefault,
  ChevronDoubleRightIconLight,
  ChevronDoubleRightIconRegular,
  ChevronDoubleRightIconThin,
  ChevronDoubleUpIconDefault,
  ChevronDoubleUpIconLight,
  ChevronDoubleUpIconRegular,
  ChevronDoubleUpIconThin,
  ChevronDownIconLight,
  ChevronDownIconRegular,
  ChevronDownIconThin,
  ChevronLeftIconLight,
  ChevronLeftIconRegular,
  ChevronLeftIconThin,
  ChevronRightIconLight,
  ChevronRightIconRegular,
  ChevronRightIconThin,
  ChevronSquareDownIconDefault,
  ChevronSquareDownIconLight,
  ChevronSquareDownIconRegular,
  ChevronSquareDownIconThin,
  ChevronSquareLeftIconDefault,
  ChevronSquareLeftIconLight,
  ChevronSquareLeftIconRegular,
  ChevronSquareLeftIconThin,
  ChevronSquareRightIconDefault,
  ChevronSquareRightIconLight,
  ChevronSquareRightIconRegular,
  ChevronSquareRightIconThin,
  ChevronSquareUpIconDefault,
  ChevronSquareUpIconLight,
  ChevronSquareUpIconRegular,
  ChevronSquareUpIconThin,
  ChevronUpIconLight,
  ChevronUpIconRegular,
  ChevronUpIconThin,
  ChfSignIconDefault,
  ChfSignIconLight,
  ChfSignIconRegular,
  ChfSignIconThin,
  ChildIconDefault,
  ChildIconLight,
  ChildIconRegular,
  ChildIconThin,
  ChildCombatantIconDefault,
  ChildCombatantIconLight,
  ChildCombatantIconRegular,
  ChildCombatantIconThin,
  ChildDressIconDefault,
  ChildDressIconLight,
  ChildDressIconRegular,
  ChildDressIconThin,
  ChildReachingIconDefault,
  ChildReachingIconLight,
  ChildReachingIconRegular,
  ChildReachingIconThin,
  ChildrenIconDefault,
  ChildrenIconLight,
  ChildrenIconRegular,
  ChildrenIconThin,
  ChimneyIconDefault,
  ChimneyIconLight,
  ChimneyIconRegular,
  ChimneyIconThin,
  ChopsticksIconDefault,
  ChopsticksIconLight,
  ChopsticksIconRegular,
  ChopsticksIconThin,
  ChurchIconDefault,
  ChurchIconLight,
  ChurchIconRegular,
  ChurchIconThin,
  CircleIconLight,
  CircleIconRegular,
  CircleIconThin,
  Circle0IconDefault,
  Circle0IconLight,
  Circle0IconRegular,
  Circle0IconThin,
  Circle1IconDefault,
  Circle1IconLight,
  Circle1IconRegular,
  Circle1IconThin,
  Circle2IconDefault,
  Circle2IconLight,
  Circle2IconRegular,
  Circle2IconThin,
  Circle3IconDefault,
  Circle3IconLight,
  Circle3IconRegular,
  Circle3IconThin,
  Circle4IconDefault,
  Circle4IconLight,
  Circle4IconRegular,
  Circle4IconThin,
  Circle5IconDefault,
  Circle5IconLight,
  Circle5IconRegular,
  Circle5IconThin,
  Circle6IconDefault,
  Circle6IconLight,
  Circle6IconRegular,
  Circle6IconThin,
  Circle7IconDefault,
  Circle7IconLight,
  Circle7IconRegular,
  Circle7IconThin,
  Circle8IconDefault,
  Circle8IconLight,
  Circle8IconRegular,
  Circle8IconThin,
  Circle9IconDefault,
  Circle9IconLight,
  Circle9IconRegular,
  Circle9IconThin,
  CircleAIconDefault,
  CircleAIconLight,
  CircleAIconRegular,
  CircleAIconThin,
  CircleAmpersandIconDefault,
  CircleAmpersandIconLight,
  CircleAmpersandIconRegular,
  CircleAmpersandIconThin,
  CircleArrowDownLeftIconDefault,
  CircleArrowDownLeftIconLight,
  CircleArrowDownLeftIconRegular,
  CircleArrowDownLeftIconThin,
  CircleArrowDownRightIconDefault,
  CircleArrowDownRightIconLight,
  CircleArrowDownRightIconRegular,
  CircleArrowDownRightIconThin,
  CircleArrowUpLeftIconDefault,
  CircleArrowUpLeftIconLight,
  CircleArrowUpLeftIconRegular,
  CircleArrowUpLeftIconThin,
  CircleArrowUpRightIconDefault,
  CircleArrowUpRightIconLight,
  CircleArrowUpRightIconRegular,
  CircleArrowUpRightIconThin,
  CircleAustralIconDefault,
  CircleAustralIconLight,
  CircleAustralIconRegular,
  CircleAustralIconThin,
  CircleAustralianDollarIconDefault,
  CircleAustralianDollarIconLight,
  CircleAustralianDollarIconRegular,
  CircleAustralianDollarIconThin,
  CircleBIconDefault,
  CircleBIconLight,
  CircleBIconRegular,
  CircleBIconThin,
  CircleBahtIconDefault,
  CircleBahtIconLight,
  CircleBahtIconRegular,
  CircleBahtIconThin,
  CircleBangladeshiTakaIconDefault,
  CircleBangladeshiTakaIconLight,
  CircleBangladeshiTakaIconRegular,
  CircleBangladeshiTakaIconThin,
  CircleBitcoinIconDefault,
  CircleBitcoinIconLight,
  CircleBitcoinIconRegular,
  CircleBitcoinIconThin,
  CircleBoltIconDefault,
  CircleBoltIconLight,
  CircleBoltIconRegular,
  CircleBoltIconThin,
  CircleBrazilianRealIconDefault,
  CircleBrazilianRealIconLight,
  CircleBrazilianRealIconRegular,
  CircleBrazilianRealIconThin,
  CircleCIconDefault,
  CircleCIconLight,
  CircleCIconRegular,
  CircleCIconThin,
  CircleCediIconDefault,
  CircleCediIconLight,
  CircleCediIconRegular,
  CircleCediIconThin,
  CircleCentIconDefault,
  CircleCentIconLight,
  CircleCentIconRegular,
  CircleCentIconThin,
  CircleChfIconDefault,
  CircleChfIconLight,
  CircleChfIconRegular,
  CircleChfIconThin,
  CircleColonIconDefault,
  CircleColonIconLight,
  CircleColonIconRegular,
  CircleColonIconThin,
  CircleCruzeiroIconDefault,
  CircleCruzeiroIconLight,
  CircleCruzeiroIconRegular,
  CircleCruzeiroIconThin,
  CircleCurrencyIconDefault,
  CircleCurrencyIconLight,
  CircleCurrencyIconRegular,
  CircleCurrencyIconThin,
  CircleDIconDefault,
  CircleDIconLight,
  CircleDIconRegular,
  CircleDIconThin,
  CircleDanishKroneIconDefault,
  CircleDanishKroneIconLight,
  CircleDanishKroneIconRegular,
  CircleDanishKroneIconThin,
  CircleDashedIconDefault,
  CircleDashedIconLight,
  CircleDashedIconRegular,
  CircleDashedIconThin,
  CircleDivideIconDefault,
  CircleDivideIconLight,
  CircleDivideIconRegular,
  CircleDivideIconThin,
  CircleDollarIconDefault,
  CircleDollarIconLight,
  CircleDollarIconRegular,
  CircleDollarIconThin,
  CircleDollarToSlotIconDefault,
  CircleDollarToSlotIconLight,
  CircleDollarToSlotIconRegular,
  CircleDollarToSlotIconThin,
  CircleDongIconDefault,
  CircleDongIconLight,
  CircleDongIconRegular,
  CircleDongIconThin,
  CircleDotIconDefault,
  CircleDotIconLight,
  CircleDotIconRegular,
  CircleDotIconThin,
  CircleDownLeftIconDefault,
  CircleDownLeftIconLight,
  CircleDownLeftIconRegular,
  CircleDownLeftIconThin,
  CircleDownRightIconDefault,
  CircleDownRightIconLight,
  CircleDownRightIconRegular,
  CircleDownRightIconThin,
  CircleEIconDefault,
  CircleEIconLight,
  CircleEIconRegular,
  CircleEIconThin,
  CircleEllipsisIconDefault,
  CircleEllipsisIconLight,
  CircleEllipsisIconRegular,
  CircleEllipsisIconThin,
  CircleEllipsisVerticalIconDefault,
  CircleEllipsisVerticalIconLight,
  CircleEllipsisVerticalIconRegular,
  CircleEllipsisVerticalIconThin,
  CircleEnvelopeIconDefault,
  CircleEnvelopeIconLight,
  CircleEnvelopeIconRegular,
  CircleEnvelopeIconThin,
  CircleEqualsIconDefault,
  CircleEqualsIconLight,
  CircleEqualsIconRegular,
  CircleEqualsIconThin,
  CircleEuroIconDefault,
  CircleEuroIconLight,
  CircleEuroIconRegular,
  CircleEuroIconThin,
  CircleEurozoneIconDefault,
  CircleEurozoneIconLight,
  CircleEurozoneIconRegular,
  CircleEurozoneIconThin,
  CircleExclamationIconDefault,
  CircleExclamationIconLight,
  CircleExclamationIconRegular,
  CircleExclamationIconThin,
  CircleExclamationCheckIconDefault,
  CircleExclamationCheckIconLight,
  CircleExclamationCheckIconRegular,
  CircleExclamationCheckIconThin,
  CircleFIconDefault,
  CircleFIconLight,
  CircleFIconRegular,
  CircleFIconThin,
  CircleFlorinIconDefault,
  CircleFlorinIconLight,
  CircleFlorinIconRegular,
  CircleFlorinIconThin,
  CircleFrancIconDefault,
  CircleFrancIconLight,
  CircleFrancIconRegular,
  CircleFrancIconThin,
  CircleGIconDefault,
  CircleGIconLight,
  CircleGIconRegular,
  CircleGIconThin,
  CircleGfIconDefault,
  CircleGfIconLight,
  CircleGfIconRegular,
  CircleGfIconThin,
  CircleGuaraniIconDefault,
  CircleGuaraniIconLight,
  CircleGuaraniIconRegular,
  CircleGuaraniIconThin,
  CircleHIconDefault,
  CircleHIconLight,
  CircleHIconRegular,
  CircleHIconThin,
  CircleHalfIconDefault,
  CircleHalfIconLight,
  CircleHalfIconRegular,
  CircleHalfIconThin,
  CircleHalfHorizontalIconDefault,
  CircleHalfHorizontalIconLight,
  CircleHalfHorizontalIconRegular,
  CircleHalfHorizontalIconThin,
  CircleHalfStrokeHorizontalIconDefault,
  CircleHalfStrokeHorizontalIconLight,
  CircleHalfStrokeHorizontalIconRegular,
  CircleHalfStrokeHorizontalIconThin,
  CircleHeartIconDefault,
  CircleHeartIconLight,
  CircleHeartIconRegular,
  CircleHeartIconThin,
  CircleHouseIconDefault,
  CircleHouseIconLight,
  CircleHouseIconRegular,
  CircleHouseIconThin,
  CircleHryvniaIconDefault,
  CircleHryvniaIconLight,
  CircleHryvniaIconRegular,
  CircleHryvniaIconThin,
  CircleIIconDefault,
  CircleIIconLight,
  CircleIIconRegular,
  CircleIIconThin,
  CircleIndianRupeeIconDefault,
  CircleIndianRupeeIconLight,
  CircleIndianRupeeIconRegular,
  CircleIndianRupeeIconThin,
  CircleInfoIconDefault,
  CircleInfoIconLight,
  CircleInfoIconRegular,
  CircleInfoIconThin,
  CircleJIconDefault,
  CircleJIconLight,
  CircleJIconRegular,
  CircleJIconThin,
  CircleKIconDefault,
  CircleKIconLight,
  CircleKIconRegular,
  CircleKIconThin,
  CircleKipIconDefault,
  CircleKipIconLight,
  CircleKipIconRegular,
  CircleKipIconThin,
  CircleLIconDefault,
  CircleLIconLight,
  CircleLIconRegular,
  CircleLIconThin,
  CircleLariIconDefault,
  CircleLariIconLight,
  CircleLariIconRegular,
  CircleLariIconThin,
  CircleLiraIconDefault,
  CircleLiraIconLight,
  CircleLiraIconRegular,
  CircleLiraIconThin,
  CircleLitecoinIconDefault,
  CircleLitecoinIconLight,
  CircleLitecoinIconRegular,
  CircleLitecoinIconThin,
  CircleLocationArrowIconDefault,
  CircleLocationArrowIconLight,
  CircleLocationArrowIconRegular,
  CircleLocationArrowIconThin,
  CircleMIconDefault,
  CircleMIconLight,
  CircleMIconRegular,
  CircleMIconThin,
  CircleMalaysianRinggitIconDefault,
  CircleMalaysianRinggitIconLight,
  CircleMalaysianRinggitIconRegular,
  CircleMalaysianRinggitIconThin,
  CircleManatIconDefault,
  CircleManatIconLight,
  CircleManatIconRegular,
  CircleManatIconThin,
  CircleMicrophoneIconDefault,
  CircleMicrophoneIconLight,
  CircleMicrophoneIconRegular,
  CircleMicrophoneIconThin,
  CircleMicrophoneLinesIconDefault,
  CircleMicrophoneLinesIconLight,
  CircleMicrophoneLinesIconRegular,
  CircleMicrophoneLinesIconThin,
  CircleMillIconDefault,
  CircleMillIconLight,
  CircleMillIconRegular,
  CircleMillIconThin,
  CircleMinusIconDefault,
  CircleMinusIconLight,
  CircleMinusIconRegular,
  CircleMinusIconThin,
  CircleMoonIconDefault,
  CircleMoonIconLight,
  CircleMoonIconRegular,
  CircleMoonIconThin,
  CircleNIconDefault,
  CircleNIconLight,
  CircleNIconRegular,
  CircleNIconThin,
  CircleNairaIconDefault,
  CircleNairaIconLight,
  CircleNairaIconRegular,
  CircleNairaIconThin,
  CircleNodesIconDefault,
  CircleNodesIconLight,
  CircleNodesIconRegular,
  CircleNodesIconThin,
  CircleNorwegianKroneIconDefault,
  CircleNorwegianKroneIconLight,
  CircleNorwegianKroneIconRegular,
  CircleNorwegianKroneIconThin,
  CircleNotchIconLight,
  CircleNotchIconRegular,
  CircleNotchIconThin,
  CircleOIconDefault,
  CircleOIconLight,
  CircleOIconRegular,
  CircleOIconThin,
  CirclePIconDefault,
  CirclePIconLight,
  CirclePIconRegular,
  CirclePIconThin,
  CircleParkingIconDefault,
  CircleParkingIconLight,
  CircleParkingIconRegular,
  CircleParkingIconThin,
  CirclePauseIconDefault,
  CirclePauseIconLight,
  CirclePauseIconRegular,
  CirclePauseIconThin,
  CirclePeruvianSolesIconDefault,
  CirclePeruvianSolesIconLight,
  CirclePeruvianSolesIconRegular,
  CirclePeruvianSolesIconThin,
  CirclePesetaIconDefault,
  CirclePesetaIconLight,
  CirclePesetaIconRegular,
  CirclePesetaIconThin,
  CirclePesoIconDefault,
  CirclePesoIconLight,
  CirclePesoIconRegular,
  CirclePesoIconThin,
  CirclePhoneIconDefault,
  CirclePhoneIconLight,
  CirclePhoneIconRegular,
  CirclePhoneIconThin,
  CirclePhoneFlipIconDefault,
  CirclePhoneFlipIconLight,
  CirclePhoneFlipIconRegular,
  CirclePhoneFlipIconThin,
  CirclePhoneHangupIconDefault,
  CirclePhoneHangupIconLight,
  CirclePhoneHangupIconRegular,
  CirclePhoneHangupIconThin,
  CirclePlayIconDefault,
  CirclePlayIconLight,
  CirclePlayIconRegular,
  CirclePlayIconThin,
  CirclePlusIconDefault,
  CirclePlusIconLight,
  CirclePlusIconRegular,
  CirclePlusIconThin,
  CirclePolishZlotyIconDefault,
  CirclePolishZlotyIconLight,
  CirclePolishZlotyIconRegular,
  CirclePolishZlotyIconThin,
  CircleQIconDefault,
  CircleQIconLight,
  CircleQIconRegular,
  CircleQIconThin,
  CircleQuarterIconDefault,
  CircleQuarterIconLight,
  CircleQuarterIconRegular,
  CircleQuarterIconThin,
  CircleQuarterStrokeIconDefault,
  CircleQuarterStrokeIconLight,
  CircleQuarterStrokeIconRegular,
  CircleQuarterStrokeIconThin,
  CircleQuartersIconDefault,
  CircleQuartersIconLight,
  CircleQuartersIconRegular,
  CircleQuartersIconThin,
  CircleQuestionIconDefault,
  CircleQuestionIconLight,
  CircleQuestionIconRegular,
  CircleQuestionIconThin,
  CircleRIconDefault,
  CircleRIconLight,
  CircleRIconRegular,
  CircleRIconThin,
  CircleRadiationIconDefault,
  CircleRadiationIconLight,
  CircleRadiationIconRegular,
  CircleRadiationIconThin,
  CircleRenminbiIconDefault,
  CircleRenminbiIconLight,
  CircleRenminbiIconRegular,
  CircleRenminbiIconThin,
  CircleRubleIconDefault,
  CircleRubleIconLight,
  CircleRubleIconRegular,
  CircleRubleIconThin,
  CircleRupeeIconDefault,
  CircleRupeeIconLight,
  CircleRupeeIconRegular,
  CircleRupeeIconThin,
  CircleRupiahIconDefault,
  CircleRupiahIconLight,
  CircleRupiahIconRegular,
  CircleRupiahIconThin,
  CircleSIconDefault,
  CircleSIconLight,
  CircleSIconRegular,
  CircleSIconThin,
  CircleShareNodesIconDefault,
  CircleShareNodesIconLight,
  CircleShareNodesIconRegular,
  CircleShareNodesIconThin,
  CircleShekelIconDefault,
  CircleShekelIconLight,
  CircleShekelIconRegular,
  CircleShekelIconThin,
  CircleSmallIconLight,
  CircleSmallIconRegular,
  CircleSmallIconThin,
  CircleSortIconDefault,
  CircleSortIconLight,
  CircleSortIconRegular,
  CircleSortIconThin,
  CircleSortDownIconDefault,
  CircleSortDownIconLight,
  CircleSortDownIconRegular,
  CircleSortDownIconThin,
  CircleSortUpIconDefault,
  CircleSortUpIconLight,
  CircleSortUpIconRegular,
  CircleSortUpIconThin,
  CircleStarIconDefault,
  CircleStarIconLight,
  CircleStarIconRegular,
  CircleStarIconThin,
  CircleSterlingIconDefault,
  CircleSterlingIconLight,
  CircleSterlingIconRegular,
  CircleSterlingIconThin,
  CircleStopIconDefault,
  CircleStopIconLight,
  CircleStopIconRegular,
  CircleStopIconThin,
  CircleSwedishKronaIconDefault,
  CircleSwedishKronaIconLight,
  CircleSwedishKronaIconRegular,
  CircleSwedishKronaIconThin,
  CircleTIconDefault,
  CircleTIconLight,
  CircleTIconRegular,
  CircleTIconThin,
  CircleTengeIconDefault,
  CircleTengeIconLight,
  CircleTengeIconRegular,
  CircleTengeIconThin,
  CircleThreeQuartersIconDefault,
  CircleThreeQuartersIconLight,
  CircleThreeQuartersIconRegular,
  CircleThreeQuartersIconThin,
  CircleThreeQuartersStrokeIconDefault,
  CircleThreeQuartersStrokeIconLight,
  CircleThreeQuartersStrokeIconRegular,
  CircleThreeQuartersStrokeIconThin,
  CircleTrashIconDefault,
  CircleTrashIconLight,
  CircleTrashIconRegular,
  CircleTrashIconThin,
  CircleTugrikIconDefault,
  CircleTugrikIconLight,
  CircleTugrikIconRegular,
  CircleTugrikIconThin,
  CircleTurkishLiraIconDefault,
  CircleTurkishLiraIconLight,
  CircleTurkishLiraIconRegular,
  CircleTurkishLiraIconThin,
  CircleUIconDefault,
  CircleUIconLight,
  CircleUIconRegular,
  CircleUIconThin,
  CircleUpLeftIconDefault,
  CircleUpLeftIconLight,
  CircleUpLeftIconRegular,
  CircleUpLeftIconThin,
  CircleUpRightIconDefault,
  CircleUpRightIconLight,
  CircleUpRightIconRegular,
  CircleUpRightIconThin,
  CircleUserIconDefault,
  CircleUserIconLight,
  CircleUserIconRegular,
  CircleUserIconThin,
  CircleUserCircleCheckIconDefault,
  CircleUserCircleCheckIconLight,
  CircleUserCircleCheckIconRegular,
  CircleUserCircleCheckIconThin,
  CircleUserCircleExclamationIconDefault,
  CircleUserCircleExclamationIconLight,
  CircleUserCircleExclamationIconRegular,
  CircleUserCircleExclamationIconThin,
  CircleUserCircleMinusIconDefault,
  CircleUserCircleMinusIconLight,
  CircleUserCircleMinusIconRegular,
  CircleUserCircleMinusIconThin,
  CircleUserCircleMoonIconDefault,
  CircleUserCircleMoonIconLight,
  CircleUserCircleMoonIconRegular,
  CircleUserCircleMoonIconThin,
  CircleUserCirclePlusIconDefault,
  CircleUserCirclePlusIconLight,
  CircleUserCirclePlusIconRegular,
  CircleUserCirclePlusIconThin,
  CircleUserCircleQuestionIconDefault,
  CircleUserCircleQuestionIconLight,
  CircleUserCircleQuestionIconRegular,
  CircleUserCircleQuestionIconThin,
  CircleUserCircleUserIconDefault,
  CircleUserCircleUserIconLight,
  CircleUserCircleUserIconRegular,
  CircleUserCircleUserIconThin,
  CircleUserCircleXmarkIconDefault,
  CircleUserCircleXmarkIconLight,
  CircleUserCircleXmarkIconRegular,
  CircleUserCircleXmarkIconThin,
  CircleUserClockIconDefault,
  CircleUserClockIconLight,
  CircleUserClockIconRegular,
  CircleUserClockIconThin,
  CircleVIconDefault,
  CircleVIconLight,
  CircleVIconRegular,
  CircleVIconThin,
  CircleVideoIconDefault,
  CircleVideoIconLight,
  CircleVideoIconRegular,
  CircleVideoIconThin,
  CircleWIconDefault,
  CircleWIconLight,
  CircleWIconRegular,
  CircleWIconThin,
  CircleWaveformLinesIconDefault,
  CircleWaveformLinesIconLight,
  CircleWaveformLinesIconRegular,
  CircleWaveformLinesIconThin,
  CircleWifiIconDefault,
  CircleWifiIconLight,
  CircleWifiIconRegular,
  CircleWifiIconThin,
  CircleWifiCircleWifiIconDefault,
  CircleWifiCircleWifiIconLight,
  CircleWifiCircleWifiIconRegular,
  CircleWifiCircleWifiIconThin,
  CircleWonIconDefault,
  CircleWonIconLight,
  CircleWonIconRegular,
  CircleWonIconThin,
  CircleXIconDefault,
  CircleXIconLight,
  CircleXIconRegular,
  CircleXIconThin,
  CircleXmarkIconDefault,
  CircleXmarkIconLight,
  CircleXmarkIconRegular,
  CircleXmarkIconThin,
  CircleYIconDefault,
  CircleYIconLight,
  CircleYIconRegular,
  CircleYIconThin,
  CircleYenIconDefault,
  CircleYenIconLight,
  CircleYenIconRegular,
  CircleYenIconThin,
  CircleZIconDefault,
  CircleZIconLight,
  CircleZIconRegular,
  CircleZIconThin,
  CircleaporeDollarIconDefault,
  CircleaporeDollarIconLight,
  CircleaporeDollarIconRegular,
  CircleaporeDollarIconThin,
  CirclesOverlapIconDefault,
  CirclesOverlapIconLight,
  CirclesOverlapIconRegular,
  CirclesOverlapIconThin,
  CirclesOverlap3IconDefault,
  CirclesOverlap3IconLight,
  CirclesOverlap3IconRegular,
  CirclesOverlap3IconThin,
  CitrusIconDefault,
  CitrusIconLight,
  CitrusIconRegular,
  CitrusIconThin,
  CitrusSliceIconDefault,
  CitrusSliceIconLight,
  CitrusSliceIconRegular,
  CitrusSliceIconThin,
  CityIconDefault,
  CityIconLight,
  CityIconRegular,
  CityIconThin,
  ClapperboardIconDefault,
  ClapperboardIconLight,
  ClapperboardIconRegular,
  ClapperboardIconThin,
  ClapperboardPlayIconDefault,
  ClapperboardPlayIconLight,
  ClapperboardPlayIconRegular,
  ClapperboardPlayIconThin,
  ClarinetIconDefault,
  ClarinetIconLight,
  ClarinetIconRegular,
  ClarinetIconThin,
  ClawMarksIconDefault,
  ClawMarksIconLight,
  ClawMarksIconRegular,
  ClawMarksIconThin,
  ClinicMedicalIconDefault,
  ClinicMedicalIconLight,
  ClinicMedicalIconRegular,
  ClinicMedicalIconThin,
  ClipboardIconDefault,
  ClipboardIconLight,
  ClipboardIconRegular,
  ClipboardIconThin,
  ClipboardCheckIconDefault,
  ClipboardCheckIconLight,
  ClipboardCheckIconRegular,
  ClipboardCheckIconThin,
  ClipboardClockIconDefault,
  ClipboardClockIconLight,
  ClipboardClockIconRegular,
  ClipboardClockIconThin,
  ClipboardExclamationIconDefault,
  ClipboardExclamationIconLight,
  ClipboardExclamationIconRegular,
  ClipboardExclamationIconThin,
  ClipboardListIconDefault,
  ClipboardListIconLight,
  ClipboardListIconRegular,
  ClipboardListIconThin,
  ClipboardListCheckIconDefault,
  ClipboardListCheckIconLight,
  ClipboardListCheckIconRegular,
  ClipboardListCheckIconThin,
  ClipboardMedicalIconDefault,
  ClipboardMedicalIconLight,
  ClipboardMedicalIconRegular,
  ClipboardMedicalIconThin,
  ClipboardPrescriptionIconDefault,
  ClipboardPrescriptionIconLight,
  ClipboardPrescriptionIconRegular,
  ClipboardPrescriptionIconThin,
  ClipboardQuestionIconDefault,
  ClipboardQuestionIconLight,
  ClipboardQuestionIconRegular,
  ClipboardQuestionIconThin,
  ClipboardUserIconDefault,
  ClipboardUserIconLight,
  ClipboardUserIconRegular,
  ClipboardUserIconThin,
  ClockIconDefault,
  ClockIconLight,
  ClockIconRegular,
  ClockIconThin,
  ClockDeskIconDefault,
  ClockDeskIconLight,
  ClockDeskIconRegular,
  ClockDeskIconThin,
  ClockEightIconDefault,
  ClockEightIconLight,
  ClockEightIconRegular,
  ClockEightIconThin,
  ClockEightThirtyIconDefault,
  ClockEightThirtyIconLight,
  ClockEightThirtyIconRegular,
  ClockEightThirtyIconThin,
  ClockElevenIconDefault,
  ClockElevenIconLight,
  ClockElevenIconRegular,
  ClockElevenIconThin,
  ClockElevenThirtyIconDefault,
  ClockElevenThirtyIconLight,
  ClockElevenThirtyIconRegular,
  ClockElevenThirtyIconThin,
  ClockFiveIconDefault,
  ClockFiveIconLight,
  ClockFiveIconRegular,
  ClockFiveIconThin,
  ClockFiveThirtyIconDefault,
  ClockFiveThirtyIconLight,
  ClockFiveThirtyIconRegular,
  ClockFiveThirtyIconThin,
  ClockFourThirtyIconDefault,
  ClockFourThirtyIconLight,
  ClockFourThirtyIconRegular,
  ClockFourThirtyIconThin,
  ClockNineIconDefault,
  ClockNineIconLight,
  ClockNineIconRegular,
  ClockNineIconThin,
  ClockNineThirtyIconDefault,
  ClockNineThirtyIconLight,
  ClockNineThirtyIconRegular,
  ClockNineThirtyIconThin,
  ClockOneIconDefault,
  ClockOneIconLight,
  ClockOneIconRegular,
  ClockOneIconThin,
  ClockOneThirtyIconDefault,
  ClockOneThirtyIconLight,
  ClockOneThirtyIconRegular,
  ClockOneThirtyIconThin,
  ClockRotateLeftIconDefault,
  ClockRotateLeftIconLight,
  ClockRotateLeftIconRegular,
  ClockRotateLeftIconThin,
  ClockSevenIconDefault,
  ClockSevenIconLight,
  ClockSevenIconRegular,
  ClockSevenIconThin,
  ClockSevenThirtyIconDefault,
  ClockSevenThirtyIconLight,
  ClockSevenThirtyIconRegular,
  ClockSevenThirtyIconThin,
  ClockSixIconDefault,
  ClockSixIconLight,
  ClockSixIconRegular,
  ClockSixIconThin,
  ClockSixThirtyIconDefault,
  ClockSixThirtyIconLight,
  ClockSixThirtyIconRegular,
  ClockSixThirtyIconThin,
  ClockTenIconDefault,
  ClockTenIconLight,
  ClockTenIconRegular,
  ClockTenIconThin,
  ClockTenThirtyIconDefault,
  ClockTenThirtyIconLight,
  ClockTenThirtyIconRegular,
  ClockTenThirtyIconThin,
  ClockThreeIconDefault,
  ClockThreeIconLight,
  ClockThreeIconRegular,
  ClockThreeIconThin,
  ClockThreeThirtyIconDefault,
  ClockThreeThirtyIconLight,
  ClockThreeThirtyIconRegular,
  ClockThreeThirtyIconThin,
  ClockTwelveIconDefault,
  ClockTwelveIconLight,
  ClockTwelveIconRegular,
  ClockTwelveIconThin,
  ClockTwelveThirtyIconDefault,
  ClockTwelveThirtyIconLight,
  ClockTwelveThirtyIconRegular,
  ClockTwelveThirtyIconThin,
  ClockTwoIconDefault,
  ClockTwoIconLight,
  ClockTwoIconRegular,
  ClockTwoIconThin,
  ClockTwoThirtyIconDefault,
  ClockTwoThirtyIconLight,
  ClockTwoThirtyIconRegular,
  ClockTwoThirtyIconThin,
  CloneIconDefault,
  CloneIconLight,
  CloneIconRegular,
  CloneIconThin,
  ClonePlusIconDefault,
  ClonePlusIconLight,
  ClonePlusIconRegular,
  ClonePlusIconThin,
  CloseIconLight,
  CloseIconRegular,
  CloseIconThin,
  ClosedCaptioningIconDefault,
  ClosedCaptioningIconLight,
  ClosedCaptioningIconRegular,
  ClosedCaptioningIconThin,
  ClosedCaptioningSlashIconDefault,
  ClosedCaptioningSlashIconLight,
  ClosedCaptioningSlashIconRegular,
  ClosedCaptioningSlashIconThin,
  ClothesHangerIconDefault,
  ClothesHangerIconLight,
  ClothesHangerIconRegular,
  ClothesHangerIconThin,
  CloudIconLight,
  CloudIconRegular,
  CloudIconThin,
  CloudArrowDownIconDefault,
  CloudArrowDownIconLight,
  CloudArrowDownIconRegular,
  CloudArrowDownIconThin,
  CloudArrowUpIconDefault,
  CloudArrowUpIconLight,
  CloudArrowUpIconRegular,
  CloudArrowUpIconThin,
  CloudBinaryIconDefault,
  CloudBinaryIconLight,
  CloudBinaryIconRegular,
  CloudBinaryIconThin,
  CloudBoltIconDefault,
  CloudBoltIconLight,
  CloudBoltIconRegular,
  CloudBoltIconThin,
  CloudBoltMoonIconDefault,
  CloudBoltMoonIconLight,
  CloudBoltMoonIconRegular,
  CloudBoltMoonIconThin,
  CloudBoltSunIconDefault,
  CloudBoltSunIconLight,
  CloudBoltSunIconRegular,
  CloudBoltSunIconThin,
  CloudCheckIconDefault,
  CloudCheckIconLight,
  CloudCheckIconRegular,
  CloudCheckIconThin,
  CloudDrizzleIconDefault,
  CloudDrizzleIconLight,
  CloudDrizzleIconRegular,
  CloudDrizzleIconThin,
  CloudExclamationIconDefault,
  CloudExclamationIconLight,
  CloudExclamationIconRegular,
  CloudExclamationIconThin,
  CloudFogIconDefault,
  CloudFogIconLight,
  CloudFogIconRegular,
  CloudFogIconThin,
  CloudHailIconDefault,
  CloudHailIconLight,
  CloudHailIconRegular,
  CloudHailIconThin,
  CloudHailMixedIconDefault,
  CloudHailMixedIconLight,
  CloudHailMixedIconRegular,
  CloudHailMixedIconThin,
  CloudMeatballIconDefault,
  CloudMeatballIconLight,
  CloudMeatballIconRegular,
  CloudMeatballIconThin,
  CloudMinusIconDefault,
  CloudMinusIconLight,
  CloudMinusIconRegular,
  CloudMinusIconThin,
  CloudMoonIconDefault,
  CloudMoonIconLight,
  CloudMoonIconRegular,
  CloudMoonIconThin,
  CloudMoonRainIconDefault,
  CloudMoonRainIconLight,
  CloudMoonRainIconRegular,
  CloudMoonRainIconThin,
  CloudMusicIconDefault,
  CloudMusicIconLight,
  CloudMusicIconRegular,
  CloudMusicIconThin,
  CloudPlusIconDefault,
  CloudPlusIconLight,
  CloudPlusIconRegular,
  CloudPlusIconThin,
  CloudQuestionIconDefault,
  CloudQuestionIconLight,
  CloudQuestionIconRegular,
  CloudQuestionIconThin,
  CloudRainIconDefault,
  CloudRainIconLight,
  CloudRainIconRegular,
  CloudRainIconThin,
  CloudRainbowIconDefault,
  CloudRainbowIconLight,
  CloudRainbowIconRegular,
  CloudRainbowIconThin,
  CloudShowersIconDefault,
  CloudShowersIconLight,
  CloudShowersIconRegular,
  CloudShowersIconThin,
  CloudShowersHeavyIconDefault,
  CloudShowersHeavyIconLight,
  CloudShowersHeavyIconRegular,
  CloudShowersHeavyIconThin,
  CloudShowersWaterIconDefault,
  CloudShowersWaterIconLight,
  CloudShowersWaterIconRegular,
  CloudShowersWaterIconThin,
  CloudSlashIconDefault,
  CloudSlashIconLight,
  CloudSlashIconRegular,
  CloudSlashIconThin,
  CloudSleetIconDefault,
  CloudSleetIconLight,
  CloudSleetIconRegular,
  CloudSleetIconThin,
  CloudSnowIconDefault,
  CloudSnowIconLight,
  CloudSnowIconRegular,
  CloudSnowIconThin,
  CloudSunIconDefault,
  CloudSunIconLight,
  CloudSunIconRegular,
  CloudSunIconThin,
  CloudSunRainIconDefault,
  CloudSunRainIconLight,
  CloudSunRainIconRegular,
  CloudSunRainIconThin,
  CloudWordIconDefault,
  CloudWordIconLight,
  CloudWordIconRegular,
  CloudWordIconThin,
  CloudXmarkIconDefault,
  CloudXmarkIconLight,
  CloudXmarkIconRegular,
  CloudXmarkIconThin,
  CloudsIconDefault,
  CloudsIconLight,
  CloudsIconRegular,
  CloudsIconThin,
  CloudsMoonIconDefault,
  CloudsMoonIconLight,
  CloudsMoonIconRegular,
  CloudsMoonIconThin,
  CloudsSunIconDefault,
  CloudsSunIconLight,
  CloudsSunIconRegular,
  CloudsSunIconThin,
  CloverIconLight,
  CloverIconRegular,
  CloverIconThin,
  ClubIconDefault,
  ClubIconLight,
  ClubIconRegular,
  ClubIconThin,
  CnyIconDefault,
  CnyIconLight,
  CnyIconRegular,
  CnyIconThin,
  CocktailIconDefault,
  CocktailIconLight,
  CocktailIconRegular,
  CocktailIconThin,
  CoconutIconDefault,
  CoconutIconLight,
  CoconutIconRegular,
  CoconutIconThin,
  CodeIconDefault,
  CodeIconLight,
  CodeIconRegular,
  CodeIconThin,
  CodeBranchIconDefault,
  CodeBranchIconLight,
  CodeBranchIconRegular,
  CodeBranchIconThin,
  CodeCommitIconDefault,
  CodeCommitIconLight,
  CodeCommitIconRegular,
  CodeCommitIconThin,
  CodeCompareIconDefault,
  CodeCompareIconLight,
  CodeCompareIconRegular,
  CodeCompareIconThin,
  CodeForkIconDefault,
  CodeForkIconLight,
  CodeForkIconRegular,
  CodeForkIconThin,
  CodeMergeIconDefault,
  CodeMergeIconLight,
  CodeMergeIconRegular,
  CodeMergeIconThin,
  CodePullRequestIconDefault,
  CodePullRequestIconLight,
  CodePullRequestIconRegular,
  CodePullRequestIconThin,
  CodePullRequestClosedIconDefault,
  CodePullRequestClosedIconLight,
  CodePullRequestClosedIconRegular,
  CodePullRequestClosedIconThin,
  CodePullRequestDraftIconDefault,
  CodePullRequestDraftIconLight,
  CodePullRequestDraftIconRegular,
  CodePullRequestDraftIconThin,
  CodeSimpleIconDefault,
  CodeSimpleIconLight,
  CodeSimpleIconRegular,
  CodeSimpleIconThin,
  CoffeeIconDefault,
  CoffeeIconLight,
  CoffeeIconRegular,
  CoffeeIconThin,
  CoffeeBeanIconDefault,
  CoffeeBeanIconLight,
  CoffeeBeanIconRegular,
  CoffeeBeanIconThin,
  CoffeeBeansIconDefault,
  CoffeeBeansIconLight,
  CoffeeBeansIconRegular,
  CoffeeBeansIconThin,
  CoffeePotIconDefault,
  CoffeePotIconLight,
  CoffeePotIconRegular,
  CoffeePotIconThin,
  CoffeeTogoIconDefault,
  CoffeeTogoIconLight,
  CoffeeTogoIconRegular,
  CoffeeTogoIconThin,
  CoffinIconLight,
  CoffinIconRegular,
  CoffinIconThin,
  CoffinCrossIconDefault,
  CoffinCrossIconLight,
  CoffinCrossIconRegular,
  CoffinCrossIconThin,
  CogIconDefault,
  CogIconLight,
  CogIconRegular,
  CogIconThin,
  CogsIconDefault,
  CogsIconLight,
  CogsIconRegular,
  CogsIconThin,
  CoinIconDefault,
  CoinIconLight,
  CoinIconRegular,
  CoinIconThin,
  CoinBlankIconDefault,
  CoinBlankIconLight,
  CoinBlankIconRegular,
  CoinBlankIconThin,
  CoinFrontIconDefault,
  CoinFrontIconLight,
  CoinFrontIconRegular,
  CoinFrontIconThin,
  CoinVerticalIconDefault,
  CoinVerticalIconLight,
  CoinVerticalIconRegular,
  CoinVerticalIconThin,
  CoinsIconDefault,
  CoinsIconLight,
  CoinsIconRegular,
  CoinsIconThin,
  ColonIconDefault,
  ColonIconLight,
  ColonIconRegular,
  ColonIconThin,
  ColonSignIconDefault,
  ColonSignIconLight,
  ColonSignIconRegular,
  ColonSignIconThin,
  ColumnsIconDefault,
  ColumnsIconLight,
  ColumnsIconRegular,
  ColumnsIconThin,
  Columns3IconDefault,
  Columns3IconLight,
  Columns3IconRegular,
  Columns3IconThin,
  CometIconDefault,
  CometIconLight,
  CometIconRegular,
  CometIconThin,
  CommaIconLight,
  CommaIconRegular,
  CommaIconThin,
  CommandIconDefault,
  CommandIconLight,
  CommandIconRegular,
  CommandIconThin,
  CommentIconLight,
  CommentIconRegular,
  CommentIconThin,
  CommentAltIconLight,
  CommentAltIconRegular,
  CommentAltIconThin,
  CommentAltArrowDownIconDefault,
  CommentAltArrowDownIconLight,
  CommentAltArrowDownIconRegular,
  CommentAltArrowDownIconThin,
  CommentAltArrowUpIconDefault,
  CommentAltArrowUpIconLight,
  CommentAltArrowUpIconRegular,
  CommentAltArrowUpIconThin,
  CommentAltCaptionsIconDefault,
  CommentAltCaptionsIconLight,
  CommentAltCaptionsIconRegular,
  CommentAltCaptionsIconThin,
  CommentAltCheckIconDefault,
  CommentAltCheckIconLight,
  CommentAltCheckIconRegular,
  CommentAltCheckIconThin,
  CommentAltDollarIconDefault,
  CommentAltDollarIconLight,
  CommentAltDollarIconRegular,
  CommentAltDollarIconThin,
  CommentAltDotsIconDefault,
  CommentAltDotsIconLight,
  CommentAltDotsIconRegular,
  CommentAltDotsIconThin,
  CommentAltEditIconDefault,
  CommentAltEditIconLight,
  CommentAltEditIconRegular,
  CommentAltEditIconThin,
  CommentAltExclamationIconDefault,
  CommentAltExclamationIconLight,
  CommentAltExclamationIconRegular,
  CommentAltExclamationIconThin,
  CommentAltImageIconDefault,
  CommentAltImageIconLight,
  CommentAltImageIconRegular,
  CommentAltImageIconThin,
  CommentAltLinesIconDefault,
  CommentAltLinesIconLight,
  CommentAltLinesIconRegular,
  CommentAltLinesIconThin,
  CommentAltMedicalIconDefault,
  CommentAltMedicalIconLight,
  CommentAltMedicalIconRegular,
  CommentAltMedicalIconThin,
  CommentAltMinusIconDefault,
  CommentAltMinusIconLight,
  CommentAltMinusIconRegular,
  CommentAltMinusIconThin,
  CommentAltMusicIconDefault,
  CommentAltMusicIconLight,
  CommentAltMusicIconRegular,
  CommentAltMusicIconThin,
  CommentAltPlusIconDefault,
  CommentAltPlusIconLight,
  CommentAltPlusIconRegular,
  CommentAltPlusIconThin,
  CommentAltQuoteIconDefault,
  CommentAltQuoteIconLight,
  CommentAltQuoteIconRegular,
  CommentAltQuoteIconThin,
  CommentAltSlashIconDefault,
  CommentAltSlashIconLight,
  CommentAltSlashIconRegular,
  CommentAltSlashIconThin,
  CommentAltSmileIconDefault,
  CommentAltSmileIconLight,
  CommentAltSmileIconRegular,
  CommentAltSmileIconThin,
  CommentAltTextIconDefault,
  CommentAltTextIconLight,
  CommentAltTextIconRegular,
  CommentAltTextIconThin,
  CommentAltTimesIconDefault,
  CommentAltTimesIconLight,
  CommentAltTimesIconRegular,
  CommentAltTimesIconThin,
  CommentArrowDownIconDefault,
  CommentArrowDownIconLight,
  CommentArrowDownIconRegular,
  CommentArrowDownIconThin,
  CommentArrowUpIconDefault,
  CommentArrowUpIconLight,
  CommentArrowUpIconRegular,
  CommentArrowUpIconThin,
  CommentArrowUpRightIconDefault,
  CommentArrowUpRightIconLight,
  CommentArrowUpRightIconRegular,
  CommentArrowUpRightIconThin,
  CommentCaptionsIconDefault,
  CommentCaptionsIconLight,
  CommentCaptionsIconRegular,
  CommentCaptionsIconThin,
  CommentCheckIconDefault,
  CommentCheckIconLight,
  CommentCheckIconRegular,
  CommentCheckIconThin,
  CommentCodeIconDefault,
  CommentCodeIconLight,
  CommentCodeIconRegular,
  CommentCodeIconThin,
  CommentDollarIconDefault,
  CommentDollarIconLight,
  CommentDollarIconRegular,
  CommentDollarIconThin,
  CommentDotIconDefault,
  CommentDotIconLight,
  CommentDotIconRegular,
  CommentDotIconThin,
  CommentDotsIconDefault,
  CommentDotsIconLight,
  CommentDotsIconRegular,
  CommentDotsIconThin,
  CommentEditIconDefault,
  CommentEditIconLight,
  CommentEditIconRegular,
  CommentEditIconThin,
  CommentExclamationIconDefault,
  CommentExclamationIconLight,
  CommentExclamationIconRegular,
  CommentExclamationIconThin,
  CommentHeartIconDefault,
  CommentHeartIconLight,
  CommentHeartIconRegular,
  CommentHeartIconThin,
  CommentImageIconDefault,
  CommentImageIconLight,
  CommentImageIconRegular,
  CommentImageIconThin,
  CommentLinesIconDefault,
  CommentLinesIconLight,
  CommentLinesIconRegular,
  CommentLinesIconThin,
  CommentMedicalIconDefault,
  CommentMedicalIconLight,
  CommentMedicalIconRegular,
  CommentMedicalIconThin,
  CommentMiddleIconLight,
  CommentMiddleIconRegular,
  CommentMiddleIconThin,
  CommentMiddleAltIconLight,
  CommentMiddleAltIconRegular,
  CommentMiddleAltIconThin,
  CommentMiddleTopIconLight,
  CommentMiddleTopIconRegular,
  CommentMiddleTopIconThin,
  CommentMiddleTopAltIconLight,
  CommentMiddleTopAltIconRegular,
  CommentMiddleTopAltIconThin,
  CommentMinusIconDefault,
  CommentMinusIconLight,
  CommentMinusIconRegular,
  CommentMinusIconThin,
  CommentMusicIconDefault,
  CommentMusicIconLight,
  CommentMusicIconRegular,
  CommentMusicIconThin,
  CommentNodesIconDefault,
  CommentNodesIconLight,
  CommentNodesIconRegular,
  CommentNodesIconThin,
  CommentPlusIconDefault,
  CommentPlusIconLight,
  CommentPlusIconRegular,
  CommentPlusIconThin,
  CommentQuestionIconDefault,
  CommentQuestionIconLight,
  CommentQuestionIconRegular,
  CommentQuestionIconThin,
  CommentQuoteIconDefault,
  CommentQuoteIconLight,
  CommentQuoteIconRegular,
  CommentQuoteIconThin,
  CommentSlashIconDefault,
  CommentSlashIconLight,
  CommentSlashIconRegular,
  CommentSlashIconThin,
  CommentSmileIconDefault,
  CommentSmileIconLight,
  CommentSmileIconRegular,
  CommentSmileIconThin,
  CommentSmsIconDefault,
  CommentSmsIconLight,
  CommentSmsIconRegular,
  CommentSmsIconThin,
  CommentTextIconDefault,
  CommentTextIconLight,
  CommentTextIconRegular,
  CommentTextIconThin,
  CommentTimesIconDefault,
  CommentTimesIconLight,
  CommentTimesIconRegular,
  CommentTimesIconThin,
  CommentWaveformIconDefault,
  CommentWaveformIconLight,
  CommentWaveformIconRegular,
  CommentWaveformIconThin,
  CommentsIconDefault,
  CommentsIconLight,
  CommentsIconRegular,
  CommentsIconThin,
  CommentsAltIconDefault,
  CommentsAltIconLight,
  CommentsAltIconRegular,
  CommentsAltIconThin,
  CommentsAltDollarIconDefault,
  CommentsAltDollarIconLight,
  CommentsAltDollarIconRegular,
  CommentsAltDollarIconThin,
  CommentsDollarIconDefault,
  CommentsDollarIconLight,
  CommentsDollarIconRegular,
  CommentsDollarIconThin,
  CommentsQuestionIconDefault,
  CommentsQuestionIconLight,
  CommentsQuestionIconRegular,
  CommentsQuestionIconThin,
  CommentsQuestionCheckIconDefault,
  CommentsQuestionCheckIconLight,
  CommentsQuestionCheckIconRegular,
  CommentsQuestionCheckIconThin,
  CompactDiscIconDefault,
  CompactDiscIconLight,
  CompactDiscIconRegular,
  CompactDiscIconThin,
  CompassIconDefault,
  CompassIconLight,
  CompassIconRegular,
  CompassIconThin,
  CompassDraftingIconDefault,
  CompassDraftingIconLight,
  CompassDraftingIconRegular,
  CompassDraftingIconThin,
  CompassSlashIconDefault,
  CompassSlashIconLight,
  CompassSlashIconRegular,
  CompassSlashIconThin,
  CompressIconDefault,
  CompressIconLight,
  CompressIconRegular,
  CompressIconThin,
  CompressAltIconDefault,
  CompressAltIconLight,
  CompressAltIconRegular,
  CompressAltIconThin,
  CompressArrowsAltIconDefault,
  CompressArrowsAltIconLight,
  CompressArrowsAltIconRegular,
  CompressArrowsAltIconThin,
  CompressWideIconDefault,
  CompressWideIconLight,
  CompressWideIconRegular,
  CompressWideIconThin,
  ComputerIconDefault,
  ComputerIconLight,
  ComputerIconRegular,
  ComputerIconThin,
  ComputerClassicIconDefault,
  ComputerClassicIconLight,
  ComputerClassicIconRegular,
  ComputerClassicIconThin,
  ComputerMouseIconDefault,
  ComputerMouseIconLight,
  ComputerMouseIconRegular,
  ComputerMouseIconThin,
  ComputerMouseButtonLeftIconDefault,
  ComputerMouseButtonLeftIconLight,
  ComputerMouseButtonLeftIconRegular,
  ComputerMouseButtonLeftIconThin,
  ComputerMouseButtonRightIconDefault,
  ComputerMouseButtonRightIconLight,
  ComputerMouseButtonRightIconRegular,
  ComputerMouseButtonRightIconThin,
  ComputerMouseScrollwheelIconDefault,
  ComputerMouseScrollwheelIconLight,
  ComputerMouseScrollwheelIconRegular,
  ComputerMouseScrollwheelIconThin,
  ComputerSpeakerIconDefault,
  ComputerSpeakerIconLight,
  ComputerSpeakerIconRegular,
  ComputerSpeakerIconThin,
  ConstructionIconDefault,
  ConstructionIconLight,
  ConstructionIconRegular,
  ConstructionIconThin,
  ContainerStorageIconDefault,
  ContainerStorageIconLight,
  ContainerStorageIconRegular,
  ContainerStorageIconThin,
  ConveyorBeltIconDefault,
  ConveyorBeltIconLight,
  ConveyorBeltIconRegular,
  ConveyorBeltIconThin,
  ConveyorBeltAltIconDefault,
  ConveyorBeltAltIconLight,
  ConveyorBeltAltIconRegular,
  ConveyorBeltAltIconThin,
  ConveyorBeltArmIconDefault,
  ConveyorBeltArmIconLight,
  ConveyorBeltArmIconRegular,
  ConveyorBeltArmIconThin,
  ConveyorBeltEmptyIconDefault,
  ConveyorBeltEmptyIconLight,
  ConveyorBeltEmptyIconRegular,
  ConveyorBeltEmptyIconThin,
  CookieIconDefault,
  CookieIconLight,
  CookieIconRegular,
  CookieIconThin,
  CookieBiteIconDefault,
  CookieBiteIconLight,
  CookieBiteIconRegular,
  CookieBiteIconThin,
  CopyIconDefault,
  CopyIconLight,
  CopyIconRegular,
  CopyIconThin,
  CopyrightIconDefault,
  CopyrightIconLight,
  CopyrightIconRegular,
  CopyrightIconThin,
  CornIconDefault,
  CornIconLight,
  CornIconRegular,
  CornIconThin,
  CornerIconLight,
  CornerIconRegular,
  CornerIconThin,
  CouchIconDefault,
  CouchIconLight,
  CouchIconRegular,
  CouchIconThin,
  CouchSmallIconDefault,
  CouchSmallIconLight,
  CouchSmallIconRegular,
  CouchSmallIconThin,
  CourtSportIconDefault,
  CourtSportIconLight,
  CourtSportIconRegular,
  CourtSportIconThin,
  CowIconDefault,
  CowIconLight,
  CowIconRegular,
  CowIconThin,
  CowbellIconDefault,
  CowbellIconLight,
  CowbellIconRegular,
  CowbellIconThin,
  CowbellCirclePlusIconDefault,
  CowbellCirclePlusIconLight,
  CowbellCirclePlusIconRegular,
  CowbellCirclePlusIconThin,
  CrabIconDefault,
  CrabIconLight,
  CrabIconRegular,
  CrabIconThin,
  CrateAppleIconDefault,
  CrateAppleIconLight,
  CrateAppleIconRegular,
  CrateAppleIconThin,
  CrateEmptyIconDefault,
  CrateEmptyIconLight,
  CrateEmptyIconRegular,
  CrateEmptyIconThin,
  CreditCardIconDefault,
  CreditCardIconLight,
  CreditCardIconRegular,
  CreditCardIconThin,
  CreditCardBlankIconDefault,
  CreditCardBlankIconLight,
  CreditCardBlankIconRegular,
  CreditCardBlankIconThin,
  CreditCardFrontIconDefault,
  CreditCardFrontIconLight,
  CreditCardFrontIconRegular,
  CreditCardFrontIconThin,
  CreemeeIconDefault,
  CreemeeIconLight,
  CreemeeIconRegular,
  CreemeeIconThin,
  CricketIconDefault,
  CricketIconLight,
  CricketIconRegular,
  CricketIconThin,
  CricketBatIconDefault,
  CricketBatIconLight,
  CricketBatIconRegular,
  CricketBatIconThin,
  CroissantIconDefault,
  CroissantIconLight,
  CroissantIconRegular,
  CroissantIconThin,
  CropIconDefault,
  CropIconLight,
  CropIconRegular,
  CropIconThin,
  CropAltIconDefault,
  CropAltIconLight,
  CropAltIconRegular,
  CropAltIconThin,
  CrossIconDefault,
  CrossIconLight,
  CrossIconRegular,
  CrossIconThin,
  CrosshairsIconDefault,
  CrosshairsIconLight,
  CrosshairsIconRegular,
  CrosshairsIconThin,
  CrosshairsSimpleIconDefault,
  CrosshairsSimpleIconLight,
  CrosshairsSimpleIconRegular,
  CrosshairsSimpleIconThin,
  CrowIconDefault,
  CrowIconLight,
  CrowIconRegular,
  CrowIconThin,
  CrownIconDefault,
  CrownIconLight,
  CrownIconRegular,
  CrownIconThin,
  CrutchIconDefault,
  CrutchIconLight,
  CrutchIconRegular,
  CrutchIconThin,
  CrutchesIconDefault,
  CrutchesIconLight,
  CrutchesIconRegular,
  CrutchesIconThin,
  CruzeiroSignIconDefault,
  CruzeiroSignIconLight,
  CruzeiroSignIconRegular,
  CruzeiroSignIconThin,
  CrystalBallIconDefault,
  CrystalBallIconLight,
  CrystalBallIconRegular,
  CrystalBallIconThin,
  CubeIconDefault,
  CubeIconLight,
  CubeIconRegular,
  CubeIconThin,
  CubesIconDefault,
  CubesIconLight,
  CubesIconRegular,
  CubesIconThin,
  CubesStackedIconDefault,
  CubesStackedIconLight,
  CubesStackedIconRegular,
  CubesStackedIconThin,
  CucumberIconDefault,
  CucumberIconLight,
  CucumberIconRegular,
  CucumberIconThin,
  CupStrawIconDefault,
  CupStrawIconLight,
  CupStrawIconRegular,
  CupStrawIconThin,
  CupStrawSwooshIconDefault,
  CupStrawSwooshIconLight,
  CupStrawSwooshIconRegular,
  CupStrawSwooshIconThin,
  CupcakeIconDefault,
  CupcakeIconLight,
  CupcakeIconRegular,
  CupcakeIconThin,
  CurlingIconDefault,
  CurlingIconLight,
  CurlingIconRegular,
  CurlingIconThin,
  CurrencySignIconDefault,
  CurrencySignIconLight,
  CurrencySignIconRegular,
  CurrencySignIconThin,
  CustardIconDefault,
  CustardIconLight,
  CustardIconRegular,
  CustardIconThin,
  CutIconDefault,
  CutIconLight,
  CutIconRegular,
  CutIconThin,
  CutleryIconDefault,
  CutleryIconLight,
  CutleryIconRegular,
  CutleryIconThin,
} from "../../../icons/static/duotone/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CVariants = {
  "light": CIconLight,
  "regular": CIconRegular,
  "thin": CIconThin,
};

export const CIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CVariants[variant as keyof typeof CVariants]
      ?? CVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CIcon instead. */
export { CIcon as C };

const CabVariants = {
  "default": CabIconDefault,
  "light": CabIconLight,
  "regular": CabIconRegular,
  "thin": CabIconThin,
};

export const CabIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CabVariants[variant as keyof typeof CabVariants]
      ?? CabVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CabIcon instead. */
export { CabIcon as Cab };

const CabinVariants = {
  "default": CabinIconDefault,
  "light": CabinIconLight,
  "regular": CabinIconRegular,
  "thin": CabinIconThin,
};

export const CabinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CabinVariants[variant as keyof typeof CabinVariants]
      ?? CabinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CabinIcon instead. */
export { CabinIcon as Cabin };

const CabinetFilingVariants = {
  "default": CabinetFilingIconDefault,
  "light": CabinetFilingIconLight,
  "regular": CabinetFilingIconRegular,
  "thin": CabinetFilingIconThin,
};

export const CabinetFilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CabinetFilingVariants[variant as keyof typeof CabinetFilingVariants]
      ?? CabinetFilingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CabinetFilingIcon instead. */
export { CabinetFilingIcon as CabinetFiling };

const CableCarVariants = {
  "default": CableCarIconDefault,
  "light": CableCarIconLight,
  "regular": CableCarIconRegular,
  "thin": CableCarIconThin,
};

export const CableCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CableCarVariants[variant as keyof typeof CableCarVariants]
      ?? CableCarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CableCarIcon instead. */
export { CableCarIcon as CableCar };

const CactusVariants = {
  "default": CactusIconDefault,
  "light": CactusIconLight,
  "regular": CactusIconRegular,
  "thin": CactusIconThin,
};

export const CactusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CactusVariants[variant as keyof typeof CactusVariants]
      ?? CactusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CactusIcon instead. */
export { CactusIcon as Cactus };

const CaduceusVariants = {
  "default": CaduceusIconDefault,
  "light": CaduceusIconLight,
  "regular": CaduceusIconRegular,
  "thin": CaduceusIconThin,
};

export const CaduceusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaduceusVariants[variant as keyof typeof CaduceusVariants]
      ?? CaduceusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaduceusIcon instead. */
export { CaduceusIcon as Caduceus };

const CakeSliceVariants = {
  "default": CakeSliceIconDefault,
  "light": CakeSliceIconLight,
  "regular": CakeSliceIconRegular,
  "thin": CakeSliceIconThin,
};

export const CakeSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CakeSliceVariants[variant as keyof typeof CakeSliceVariants]
      ?? CakeSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CakeSliceIcon instead. */
export { CakeSliceIcon as CakeSlice };

const CalculatorVariants = {
  "default": CalculatorIconDefault,
  "light": CalculatorIconLight,
  "regular": CalculatorIconRegular,
  "thin": CalculatorIconThin,
};

export const CalculatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalculatorVariants[variant as keyof typeof CalculatorVariants]
      ?? CalculatorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalculatorIcon instead. */
export { CalculatorIcon as Calculator };

const CalculatorAltVariants = {
  "default": CalculatorAltIconDefault,
  "light": CalculatorAltIconLight,
  "regular": CalculatorAltIconRegular,
  "thin": CalculatorAltIconThin,
};

export const CalculatorAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalculatorAltVariants[variant as keyof typeof CalculatorAltVariants]
      ?? CalculatorAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalculatorAltIcon instead. */
export { CalculatorAltIcon as CalculatorAlt };

const CalendarVariants = {
  "default": CalendarIconDefault,
  "light": CalendarIconLight,
  "regular": CalendarIconRegular,
  "thin": CalendarIconThin,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CalendarAltVariants = {
  "default": CalendarAltIconDefault,
  "light": CalendarAltIconLight,
  "regular": CalendarAltIconRegular,
  "thin": CalendarAltIconThin,
};

export const CalendarAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarAltVariants[variant as keyof typeof CalendarAltVariants]
      ?? CalendarAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarAltIcon instead. */
export { CalendarAltIcon as CalendarAlt };

const CalendarArrowDownVariants = {
  "default": CalendarArrowDownIconDefault,
  "light": CalendarArrowDownIconLight,
  "regular": CalendarArrowDownIconRegular,
  "thin": CalendarArrowDownIconThin,
};

export const CalendarArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarArrowDownVariants[variant as keyof typeof CalendarArrowDownVariants]
      ?? CalendarArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarArrowDownIcon instead. */
export { CalendarArrowDownIcon as CalendarArrowDown };

const CalendarArrowUpVariants = {
  "default": CalendarArrowUpIconDefault,
  "light": CalendarArrowUpIconLight,
  "regular": CalendarArrowUpIconRegular,
  "thin": CalendarArrowUpIconThin,
};

export const CalendarArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarArrowUpVariants[variant as keyof typeof CalendarArrowUpVariants]
      ?? CalendarArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarArrowUpIcon instead. */
export { CalendarArrowUpIcon as CalendarArrowUp };

const CalendarCheckVariants = {
  "default": CalendarCheckIconDefault,
  "light": CalendarCheckIconLight,
  "regular": CalendarCheckIconRegular,
  "thin": CalendarCheckIconThin,
};

export const CalendarCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCheckVariants[variant as keyof typeof CalendarCheckVariants]
      ?? CalendarCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCheckIcon instead. */
export { CalendarCheckIcon as CalendarCheck };

const CalendarCircleVariants = {
  "default": CalendarCircleIconDefault,
  "light": CalendarCircleIconLight,
  "regular": CalendarCircleIconRegular,
  "thin": CalendarCircleIconThin,
};

export const CalendarCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCircleVariants[variant as keyof typeof CalendarCircleVariants]
      ?? CalendarCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCircleIcon instead. */
export { CalendarCircleIcon as CalendarCircle };

const CalendarCircleExclamationVariants = {
  "default": CalendarCircleExclamationIconDefault,
  "light": CalendarCircleExclamationIconLight,
  "regular": CalendarCircleExclamationIconRegular,
  "thin": CalendarCircleExclamationIconThin,
};

export const CalendarCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCircleExclamationVariants[variant as keyof typeof CalendarCircleExclamationVariants]
      ?? CalendarCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCircleExclamationIcon instead. */
export { CalendarCircleExclamationIcon as CalendarCircleExclamation };

const CalendarCircleMinusVariants = {
  "default": CalendarCircleMinusIconDefault,
  "light": CalendarCircleMinusIconLight,
  "regular": CalendarCircleMinusIconRegular,
  "thin": CalendarCircleMinusIconThin,
};

export const CalendarCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCircleMinusVariants[variant as keyof typeof CalendarCircleMinusVariants]
      ?? CalendarCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCircleMinusIcon instead. */
export { CalendarCircleMinusIcon as CalendarCircleMinus };

const CalendarCirclePlusVariants = {
  "default": CalendarCirclePlusIconDefault,
  "light": CalendarCirclePlusIconLight,
  "regular": CalendarCirclePlusIconRegular,
  "thin": CalendarCirclePlusIconThin,
};

export const CalendarCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCirclePlusVariants[variant as keyof typeof CalendarCirclePlusVariants]
      ?? CalendarCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCirclePlusIcon instead. */
export { CalendarCirclePlusIcon as CalendarCirclePlus };

const CalendarCircleUserVariants = {
  "default": CalendarCircleUserIconDefault,
  "light": CalendarCircleUserIconLight,
  "regular": CalendarCircleUserIconRegular,
  "thin": CalendarCircleUserIconThin,
};

export const CalendarCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCircleUserVariants[variant as keyof typeof CalendarCircleUserVariants]
      ?? CalendarCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCircleUserIcon instead. */
export { CalendarCircleUserIcon as CalendarCircleUser };

const CalendarClockVariants = {
  "default": CalendarClockIconDefault,
  "light": CalendarClockIconLight,
  "regular": CalendarClockIconRegular,
  "thin": CalendarClockIconThin,
};

export const CalendarClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarClockVariants[variant as keyof typeof CalendarClockVariants]
      ?? CalendarClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarClockIcon instead. */
export { CalendarClockIcon as CalendarClock };

const CalendarDayVariants = {
  "default": CalendarDayIconDefault,
  "light": CalendarDayIconLight,
  "regular": CalendarDayIconRegular,
  "thin": CalendarDayIconThin,
};

export const CalendarDayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarDayVariants[variant as keyof typeof CalendarDayVariants]
      ?? CalendarDayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarDayIcon instead. */
export { CalendarDayIcon as CalendarDay };

const CalendarEditVariants = {
  "default": CalendarEditIconDefault,
  "light": CalendarEditIconLight,
  "regular": CalendarEditIconRegular,
  "thin": CalendarEditIconThin,
};

export const CalendarEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarEditVariants[variant as keyof typeof CalendarEditVariants]
      ?? CalendarEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarEditIcon instead. */
export { CalendarEditIcon as CalendarEdit };

const CalendarExclamationVariants = {
  "default": CalendarExclamationIconDefault,
  "light": CalendarExclamationIconLight,
  "regular": CalendarExclamationIconRegular,
  "thin": CalendarExclamationIconThin,
};

export const CalendarExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarExclamationVariants[variant as keyof typeof CalendarExclamationVariants]
      ?? CalendarExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarExclamationIcon instead. */
export { CalendarExclamationIcon as CalendarExclamation };

const CalendarHeartVariants = {
  "default": CalendarHeartIconDefault,
  "light": CalendarHeartIconLight,
  "regular": CalendarHeartIconRegular,
  "thin": CalendarHeartIconThin,
};

export const CalendarHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarHeartVariants[variant as keyof typeof CalendarHeartVariants]
      ?? CalendarHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarHeartIcon instead. */
export { CalendarHeartIcon as CalendarHeart };

const CalendarImageVariants = {
  "default": CalendarImageIconDefault,
  "light": CalendarImageIconLight,
  "regular": CalendarImageIconRegular,
  "thin": CalendarImageIconThin,
};

export const CalendarImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarImageVariants[variant as keyof typeof CalendarImageVariants]
      ?? CalendarImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarImageIcon instead. */
export { CalendarImageIcon as CalendarImage };

const CalendarLinesVariants = {
  "default": CalendarLinesIconDefault,
  "light": CalendarLinesIconLight,
  "regular": CalendarLinesIconRegular,
  "thin": CalendarLinesIconThin,
};

export const CalendarLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarLinesVariants[variant as keyof typeof CalendarLinesVariants]
      ?? CalendarLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarLinesIcon instead. */
export { CalendarLinesIcon as CalendarLines };

const CalendarLinesPenVariants = {
  "default": CalendarLinesPenIconDefault,
  "light": CalendarLinesPenIconLight,
  "regular": CalendarLinesPenIconRegular,
  "thin": CalendarLinesPenIconThin,
};

export const CalendarLinesPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarLinesPenVariants[variant as keyof typeof CalendarLinesPenVariants]
      ?? CalendarLinesPenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarLinesPenIcon instead. */
export { CalendarLinesPenIcon as CalendarLinesPen };

const CalendarMinusVariants = {
  "default": CalendarMinusIconDefault,
  "light": CalendarMinusIconLight,
  "regular": CalendarMinusIconRegular,
  "thin": CalendarMinusIconThin,
};

export const CalendarMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarMinusVariants[variant as keyof typeof CalendarMinusVariants]
      ?? CalendarMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarMinusIcon instead. */
export { CalendarMinusIcon as CalendarMinus };

const CalendarPlusVariants = {
  "default": CalendarPlusIconDefault,
  "light": CalendarPlusIconLight,
  "regular": CalendarPlusIconRegular,
  "thin": CalendarPlusIconThin,
};

export const CalendarPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarPlusVariants[variant as keyof typeof CalendarPlusVariants]
      ?? CalendarPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarPlusIcon instead. */
export { CalendarPlusIcon as CalendarPlus };

const CalendarRangeVariants = {
  "default": CalendarRangeIconDefault,
  "light": CalendarRangeIconLight,
  "regular": CalendarRangeIconRegular,
  "thin": CalendarRangeIconThin,
};

export const CalendarRangeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarRangeVariants[variant as keyof typeof CalendarRangeVariants]
      ?? CalendarRangeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarRangeIcon instead. */
export { CalendarRangeIcon as CalendarRange };

const CalendarStarVariants = {
  "default": CalendarStarIconDefault,
  "light": CalendarStarIconLight,
  "regular": CalendarStarIconRegular,
  "thin": CalendarStarIconThin,
};

export const CalendarStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarStarVariants[variant as keyof typeof CalendarStarVariants]
      ?? CalendarStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarStarIcon instead. */
export { CalendarStarIcon as CalendarStar };

const CalendarTimesVariants = {
  "default": CalendarTimesIconDefault,
  "light": CalendarTimesIconLight,
  "regular": CalendarTimesIconRegular,
  "thin": CalendarTimesIconThin,
};

export const CalendarTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarTimesVariants[variant as keyof typeof CalendarTimesVariants]
      ?? CalendarTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarTimesIcon instead. */
export { CalendarTimesIcon as CalendarTimes };

const CalendarUsersVariants = {
  "default": CalendarUsersIconDefault,
  "light": CalendarUsersIconLight,
  "regular": CalendarUsersIconRegular,
  "thin": CalendarUsersIconThin,
};

export const CalendarUsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarUsersVariants[variant as keyof typeof CalendarUsersVariants]
      ?? CalendarUsersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarUsersIcon instead. */
export { CalendarUsersIcon as CalendarUsers };

const CalendarWeekVariants = {
  "default": CalendarWeekIconDefault,
  "light": CalendarWeekIconLight,
  "regular": CalendarWeekIconRegular,
  "thin": CalendarWeekIconThin,
};

export const CalendarWeekIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarWeekVariants[variant as keyof typeof CalendarWeekVariants]
      ?? CalendarWeekVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarWeekIcon instead. */
export { CalendarWeekIcon as CalendarWeek };

const CalendarsVariants = {
  "default": CalendarsIconDefault,
  "light": CalendarsIconLight,
  "regular": CalendarsIconRegular,
  "thin": CalendarsIconThin,
};

export const CalendarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarsVariants[variant as keyof typeof CalendarsVariants]
      ?? CalendarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarsIcon instead. */
export { CalendarsIcon as Calendars };

const CamcorderVariants = {
  "default": CamcorderIconDefault,
  "light": CamcorderIconLight,
  "regular": CamcorderIconRegular,
  "thin": CamcorderIconThin,
};

export const CamcorderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CamcorderVariants[variant as keyof typeof CamcorderVariants]
      ?? CamcorderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CamcorderIcon instead. */
export { CamcorderIcon as Camcorder };

const CameraVariants = {
  "default": CameraIconDefault,
  "light": CameraIconLight,
  "regular": CameraIconRegular,
  "thin": CameraIconThin,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CameraCctvVariants = {
  "default": CameraCctvIconDefault,
  "light": CameraCctvIconLight,
  "regular": CameraCctvIconRegular,
  "thin": CameraCctvIconThin,
};

export const CameraCctvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraCctvVariants[variant as keyof typeof CameraCctvVariants]
      ?? CameraCctvVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraCctvIcon instead. */
export { CameraCctvIcon as CameraCctv };

const CameraCircleVariants = {
  "default": CameraCircleIconDefault,
  "light": CameraCircleIconLight,
  "regular": CameraCircleIconRegular,
  "thin": CameraCircleIconThin,
};

export const CameraCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraCircleVariants[variant as keyof typeof CameraCircleVariants]
      ?? CameraCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraCircleIcon instead. */
export { CameraCircleIcon as CameraCircle };

const CameraCircleEllipsisVariants = {
  "default": CameraCircleEllipsisIconDefault,
  "light": CameraCircleEllipsisIconLight,
  "regular": CameraCircleEllipsisIconRegular,
  "thin": CameraCircleEllipsisIconThin,
};

export const CameraCircleEllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraCircleEllipsisVariants[variant as keyof typeof CameraCircleEllipsisVariants]
      ?? CameraCircleEllipsisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraCircleEllipsisIcon instead. */
export { CameraCircleEllipsisIcon as CameraCircleEllipsis };

const CameraClockVariants = {
  "default": CameraClockIconDefault,
  "light": CameraClockIconLight,
  "regular": CameraClockIconRegular,
  "thin": CameraClockIconThin,
};

export const CameraClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraClockVariants[variant as keyof typeof CameraClockVariants]
      ?? CameraClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraClockIcon instead. */
export { CameraClockIcon as CameraClock };

const CameraHomeVariants = {
  "default": CameraHomeIconDefault,
  "light": CameraHomeIconLight,
  "regular": CameraHomeIconRegular,
  "thin": CameraHomeIconThin,
};

export const CameraHomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraHomeVariants[variant as keyof typeof CameraHomeVariants]
      ?? CameraHomeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraHomeIcon instead. */
export { CameraHomeIcon as CameraHome };

const CameraMovieVariants = {
  "default": CameraMovieIconDefault,
  "light": CameraMovieIconLight,
  "regular": CameraMovieIconRegular,
  "thin": CameraMovieIconThin,
};

export const CameraMovieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraMovieVariants[variant as keyof typeof CameraMovieVariants]
      ?? CameraMovieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraMovieIcon instead. */
export { CameraMovieIcon as CameraMovie };

const CameraPolaroidVariants = {
  "default": CameraPolaroidIconDefault,
  "light": CameraPolaroidIconLight,
  "regular": CameraPolaroidIconRegular,
  "thin": CameraPolaroidIconThin,
};

export const CameraPolaroidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraPolaroidVariants[variant as keyof typeof CameraPolaroidVariants]
      ?? CameraPolaroidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraPolaroidIcon instead. */
export { CameraPolaroidIcon as CameraPolaroid };

const CameraRetroVariants = {
  "default": CameraRetroIconDefault,
  "light": CameraRetroIconLight,
  "regular": CameraRetroIconRegular,
  "thin": CameraRetroIconThin,
};

export const CameraRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraRetroVariants[variant as keyof typeof CameraRetroVariants]
      ?? CameraRetroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraRetroIcon instead. */
export { CameraRetroIcon as CameraRetro };

const CameraRotateVariants = {
  "default": CameraRotateIconDefault,
  "light": CameraRotateIconLight,
  "regular": CameraRotateIconRegular,
  "thin": CameraRotateIconThin,
};

export const CameraRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraRotateVariants[variant as keyof typeof CameraRotateVariants]
      ?? CameraRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraRotateIcon instead. */
export { CameraRotateIcon as CameraRotate };

const CameraShutterVariants = {
  "default": CameraShutterIconDefault,
  "light": CameraShutterIconLight,
  "regular": CameraShutterIconRegular,
  "thin": CameraShutterIconThin,
};

export const CameraShutterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraShutterVariants[variant as keyof typeof CameraShutterVariants]
      ?? CameraShutterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraShutterIcon instead. */
export { CameraShutterIcon as CameraShutter };

const CameraSlashVariants = {
  "default": CameraSlashIconDefault,
  "light": CameraSlashIconLight,
  "regular": CameraSlashIconRegular,
  "thin": CameraSlashIconThin,
};

export const CameraSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraSlashVariants[variant as keyof typeof CameraSlashVariants]
      ?? CameraSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraSlashIcon instead. */
export { CameraSlashIcon as CameraSlash };

const CameraViewfinderVariants = {
  "default": CameraViewfinderIconDefault,
  "light": CameraViewfinderIconLight,
  "regular": CameraViewfinderIconRegular,
  "thin": CameraViewfinderIconThin,
};

export const CameraViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraViewfinderVariants[variant as keyof typeof CameraViewfinderVariants]
      ?? CameraViewfinderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraViewfinderIcon instead. */
export { CameraViewfinderIcon as CameraViewfinder };

const CameraWebVariants = {
  "default": CameraWebIconDefault,
  "light": CameraWebIconLight,
  "regular": CameraWebIconRegular,
  "thin": CameraWebIconThin,
};

export const CameraWebIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraWebVariants[variant as keyof typeof CameraWebVariants]
      ?? CameraWebVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraWebIcon instead. */
export { CameraWebIcon as CameraWeb };

const CameraWebSlashVariants = {
  "default": CameraWebSlashIconDefault,
  "light": CameraWebSlashIconLight,
  "regular": CameraWebSlashIconRegular,
  "thin": CameraWebSlashIconThin,
};

export const CameraWebSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraWebSlashVariants[variant as keyof typeof CameraWebSlashVariants]
      ?? CameraWebSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraWebSlashIcon instead. */
export { CameraWebSlashIcon as CameraWebSlash };

const CampfireVariants = {
  "default": CampfireIconDefault,
  "light": CampfireIconLight,
  "regular": CampfireIconRegular,
  "thin": CampfireIconThin,
};

export const CampfireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CampfireVariants[variant as keyof typeof CampfireVariants]
      ?? CampfireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CampfireIcon instead. */
export { CampfireIcon as Campfire };

const CampgroundVariants = {
  "default": CampgroundIconDefault,
  "light": CampgroundIconLight,
  "regular": CampgroundIconRegular,
  "thin": CampgroundIconThin,
};

export const CampgroundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CampgroundVariants[variant as keyof typeof CampgroundVariants]
      ?? CampgroundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CampgroundIcon instead. */
export { CampgroundIcon as Campground };

const CanFoodVariants = {
  "default": CanFoodIconDefault,
  "light": CanFoodIconLight,
  "regular": CanFoodIconRegular,
  "thin": CanFoodIconThin,
};

export const CanFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CanFoodVariants[variant as keyof typeof CanFoodVariants]
      ?? CanFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CanFoodIcon instead. */
export { CanFoodIcon as CanFood };

const CancerVariants = {
  "light": CancerIconLight,
  "regular": CancerIconRegular,
  "thin": CancerIconThin,
};

export const CancerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CancerVariants[variant as keyof typeof CancerVariants]
      ?? CancerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CancerIcon instead. */
export { CancerIcon as Cancer };

const CandleHolderVariants = {
  "default": CandleHolderIconDefault,
  "light": CandleHolderIconLight,
  "regular": CandleHolderIconRegular,
  "thin": CandleHolderIconThin,
};

export const CandleHolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CandleHolderVariants[variant as keyof typeof CandleHolderVariants]
      ?? CandleHolderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CandleHolderIcon instead. */
export { CandleHolderIcon as CandleHolder };

const CandyVariants = {
  "default": CandyIconDefault,
  "light": CandyIconLight,
  "regular": CandyIconRegular,
  "thin": CandyIconThin,
};

export const CandyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CandyVariants[variant as keyof typeof CandyVariants]
      ?? CandyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CandyIcon instead. */
export { CandyIcon as Candy };

const CandyBarVariants = {
  "default": CandyBarIconDefault,
  "light": CandyBarIconLight,
  "regular": CandyBarIconRegular,
  "thin": CandyBarIconThin,
};

export const CandyBarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CandyBarVariants[variant as keyof typeof CandyBarVariants]
      ?? CandyBarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CandyBarIcon instead. */
export { CandyBarIcon as CandyBar };

const CandyCaneVariants = {
  "default": CandyCaneIconDefault,
  "light": CandyCaneIconLight,
  "regular": CandyCaneIconRegular,
  "thin": CandyCaneIconThin,
};

export const CandyCaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CandyCaneVariants[variant as keyof typeof CandyCaneVariants]
      ?? CandyCaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CandyCaneIcon instead. */
export { CandyCaneIcon as CandyCane };

const CandyCornVariants = {
  "default": CandyCornIconDefault,
  "light": CandyCornIconLight,
  "regular": CandyCornIconRegular,
  "thin": CandyCornIconThin,
};

export const CandyCornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CandyCornVariants[variant as keyof typeof CandyCornVariants]
      ?? CandyCornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CandyCornIcon instead. */
export { CandyCornIcon as CandyCorn };

const CannabisVariants = {
  "default": CannabisIconDefault,
  "light": CannabisIconLight,
  "regular": CannabisIconRegular,
  "thin": CannabisIconThin,
};

export const CannabisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CannabisVariants[variant as keyof typeof CannabisVariants]
      ?? CannabisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CannabisIcon instead. */
export { CannabisIcon as Cannabis };

const CannonVariants = {
  "default": CannonIconDefault,
  "light": CannonIconLight,
  "regular": CannonIconRegular,
  "thin": CannonIconThin,
};

export const CannonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CannonVariants[variant as keyof typeof CannonVariants]
      ?? CannonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CannonIcon instead. */
export { CannonIcon as Cannon };

const CanoePersonVariants = {
  "default": CanoePersonIconDefault,
  "light": CanoePersonIconLight,
  "regular": CanoePersonIconRegular,
  "thin": CanoePersonIconThin,
};

export const CanoePersonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CanoePersonVariants[variant as keyof typeof CanoePersonVariants]
      ?? CanoePersonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CanoePersonIcon instead. */
export { CanoePersonIcon as CanoePerson };

const CapricornVariants = {
  "light": CapricornIconLight,
  "regular": CapricornIconRegular,
  "thin": CapricornIconThin,
};

export const CapricornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CapricornVariants[variant as keyof typeof CapricornVariants]
      ?? CapricornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CapricornIcon instead. */
export { CapricornIcon as Capricorn };

const CapsuleVariants = {
  "default": CapsuleIconDefault,
  "light": CapsuleIconLight,
  "regular": CapsuleIconRegular,
  "thin": CapsuleIconThin,
};

export const CapsuleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CapsuleVariants[variant as keyof typeof CapsuleVariants]
      ?? CapsuleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CapsuleIcon instead. */
export { CapsuleIcon as Capsule };

const CapsulesVariants = {
  "default": CapsulesIconDefault,
  "light": CapsulesIconLight,
  "regular": CapsulesIconRegular,
  "thin": CapsulesIconThin,
};

export const CapsulesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CapsulesVariants[variant as keyof typeof CapsulesVariants]
      ?? CapsulesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CapsulesIcon instead. */
export { CapsulesIcon as Capsules };

const CarAltVariants = {
  "default": CarAltIconDefault,
  "light": CarAltIconLight,
  "regular": CarAltIconRegular,
  "thin": CarAltIconThin,
};

export const CarAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarAltVariants[variant as keyof typeof CarAltVariants]
      ?? CarAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarAltIcon instead. */
export { CarAltIcon as CarAlt };

const CarBoltVariants = {
  "default": CarBoltIconDefault,
  "light": CarBoltIconLight,
  "regular": CarBoltIconRegular,
  "thin": CarBoltIconThin,
};

export const CarBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarBoltVariants[variant as keyof typeof CarBoltVariants]
      ?? CarBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarBoltIcon instead. */
export { CarBoltIcon as CarBolt };

const CarBuildingVariants = {
  "default": CarBuildingIconDefault,
  "light": CarBuildingIconLight,
  "regular": CarBuildingIconRegular,
  "thin": CarBuildingIconThin,
};

export const CarBuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarBuildingVariants[variant as keyof typeof CarBuildingVariants]
      ?? CarBuildingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarBuildingIcon instead. */
export { CarBuildingIcon as CarBuilding };

const CarBumpVariants = {
  "default": CarBumpIconDefault,
  "light": CarBumpIconLight,
  "regular": CarBumpIconRegular,
  "thin": CarBumpIconThin,
};

export const CarBumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarBumpVariants[variant as keyof typeof CarBumpVariants]
      ?? CarBumpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarBumpIcon instead. */
export { CarBumpIcon as CarBump };

const CarBurstVariants = {
  "default": CarBurstIconDefault,
  "light": CarBurstIconLight,
  "regular": CarBurstIconRegular,
  "thin": CarBurstIconThin,
};

export const CarBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarBurstVariants[variant as keyof typeof CarBurstVariants]
      ?? CarBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarBurstIcon instead. */
export { CarBurstIcon as CarBurst };

const CarBusVariants = {
  "default": CarBusIconDefault,
  "light": CarBusIconLight,
  "regular": CarBusIconRegular,
  "thin": CarBusIconThin,
};

export const CarBusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarBusVariants[variant as keyof typeof CarBusVariants]
      ?? CarBusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarBusIcon instead. */
export { CarBusIcon as CarBus };

const CarCircleBoltVariants = {
  "default": CarCircleBoltIconDefault,
  "light": CarCircleBoltIconLight,
  "regular": CarCircleBoltIconRegular,
  "thin": CarCircleBoltIconThin,
};

export const CarCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarCircleBoltVariants[variant as keyof typeof CarCircleBoltVariants]
      ?? CarCircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarCircleBoltIcon instead. */
export { CarCircleBoltIcon as CarCircleBolt };

const CarGarageVariants = {
  "default": CarGarageIconDefault,
  "light": CarGarageIconLight,
  "regular": CarGarageIconRegular,
  "thin": CarGarageIconThin,
};

export const CarGarageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarGarageVariants[variant as keyof typeof CarGarageVariants]
      ?? CarGarageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarGarageIcon instead. */
export { CarGarageIcon as CarGarage };

const CarKeyVariants = {
  "default": CarKeyIconDefault,
  "light": CarKeyIconLight,
  "regular": CarKeyIconRegular,
  "thin": CarKeyIconThin,
};

export const CarKeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarKeyVariants[variant as keyof typeof CarKeyVariants]
      ?? CarKeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarKeyIcon instead. */
export { CarKeyIcon as CarKey };

const CarMechanicVariants = {
  "default": CarMechanicIconDefault,
  "light": CarMechanicIconLight,
  "regular": CarMechanicIconRegular,
  "thin": CarMechanicIconThin,
};

export const CarMechanicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarMechanicVariants[variant as keyof typeof CarMechanicVariants]
      ?? CarMechanicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarMechanicIcon instead. */
export { CarMechanicIcon as CarMechanic };

const CarMirrorsVariants = {
  "default": CarMirrorsIconDefault,
  "light": CarMirrorsIconLight,
  "regular": CarMirrorsIconRegular,
  "thin": CarMirrorsIconThin,
};

export const CarMirrorsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarMirrorsVariants[variant as keyof typeof CarMirrorsVariants]
      ?? CarMirrorsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarMirrorsIcon instead. */
export { CarMirrorsIcon as CarMirrors };

const CarOnVariants = {
  "default": CarOnIconDefault,
  "light": CarOnIconLight,
  "regular": CarOnIconRegular,
  "thin": CarOnIconThin,
};

export const CarOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarOnVariants[variant as keyof typeof CarOnVariants]
      ?? CarOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarOnIcon instead. */
export { CarOnIcon as CarOn };

const CarPeopleVariants = {
  "default": CarPeopleIconDefault,
  "light": CarPeopleIconLight,
  "regular": CarPeopleIconRegular,
  "thin": CarPeopleIconThin,
};

export const CarPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarPeopleVariants[variant as keyof typeof CarPeopleVariants]
      ?? CarPeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarPeopleIcon instead. */
export { CarPeopleIcon as CarPeople };

const CarSideVariants = {
  "default": CarSideIconDefault,
  "light": CarSideIconLight,
  "regular": CarSideIconRegular,
  "thin": CarSideIconThin,
};

export const CarSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarSideVariants[variant as keyof typeof CarSideVariants]
      ?? CarSideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarSideIcon instead. */
export { CarSideIcon as CarSide };

const CarSideBoltVariants = {
  "default": CarSideBoltIconDefault,
  "light": CarSideBoltIconLight,
  "regular": CarSideBoltIconRegular,
  "thin": CarSideBoltIconThin,
};

export const CarSideBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarSideBoltVariants[variant as keyof typeof CarSideBoltVariants]
      ?? CarSideBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarSideBoltIcon instead. */
export { CarSideBoltIcon as CarSideBolt };

const CarSirenVariants = {
  "default": CarSirenIconDefault,
  "light": CarSirenIconLight,
  "regular": CarSirenIconRegular,
  "thin": CarSirenIconThin,
};

export const CarSirenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarSirenVariants[variant as keyof typeof CarSirenVariants]
      ?? CarSirenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarSirenIcon instead. */
export { CarSirenIcon as CarSiren };

const CarSirenOnVariants = {
  "default": CarSirenOnIconDefault,
  "light": CarSirenOnIconLight,
  "regular": CarSirenOnIconRegular,
  "thin": CarSirenOnIconThin,
};

export const CarSirenOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarSirenOnVariants[variant as keyof typeof CarSirenOnVariants]
      ?? CarSirenOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarSirenOnIcon instead. */
export { CarSirenOnIcon as CarSirenOn };

const CarTiltVariants = {
  "default": CarTiltIconDefault,
  "light": CarTiltIconLight,
  "regular": CarTiltIconRegular,
  "thin": CarTiltIconThin,
};

export const CarTiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarTiltVariants[variant as keyof typeof CarTiltVariants]
      ?? CarTiltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarTiltIcon instead. */
export { CarTiltIcon as CarTilt };

const CarTunnelVariants = {
  "default": CarTunnelIconDefault,
  "light": CarTunnelIconLight,
  "regular": CarTunnelIconRegular,
  "thin": CarTunnelIconThin,
};

export const CarTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarTunnelVariants[variant as keyof typeof CarTunnelVariants]
      ?? CarTunnelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarTunnelIcon instead. */
export { CarTunnelIcon as CarTunnel };

const CarWashVariants = {
  "default": CarWashIconDefault,
  "light": CarWashIconLight,
  "regular": CarWashIconRegular,
  "thin": CarWashIconThin,
};

export const CarWashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarWashVariants[variant as keyof typeof CarWashVariants]
      ?? CarWashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarWashIcon instead. */
export { CarWashIcon as CarWash };

const CaravanVariants = {
  "default": CaravanIconDefault,
  "light": CaravanIconLight,
  "regular": CaravanIconRegular,
  "thin": CaravanIconThin,
};

export const CaravanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaravanVariants[variant as keyof typeof CaravanVariants]
      ?? CaravanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaravanIcon instead. */
export { CaravanIcon as Caravan };

const CaravanAltVariants = {
  "default": CaravanAltIconDefault,
  "light": CaravanAltIconLight,
  "regular": CaravanAltIconRegular,
  "thin": CaravanAltIconThin,
};

export const CaravanAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaravanAltVariants[variant as keyof typeof CaravanAltVariants]
      ?? CaravanAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaravanAltIcon instead. */
export { CaravanAltIcon as CaravanAlt };

const CardClubVariants = {
  "default": CardClubIconDefault,
  "light": CardClubIconLight,
  "regular": CardClubIconRegular,
  "thin": CardClubIconThin,
};

export const CardClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardClubVariants[variant as keyof typeof CardClubVariants]
      ?? CardClubVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardClubIcon instead. */
export { CardClubIcon as CardClub };

const CardDiamondVariants = {
  "default": CardDiamondIconDefault,
  "light": CardDiamondIconLight,
  "regular": CardDiamondIconRegular,
  "thin": CardDiamondIconThin,
};

export const CardDiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardDiamondVariants[variant as keyof typeof CardDiamondVariants]
      ?? CardDiamondVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardDiamondIcon instead. */
export { CardDiamondIcon as CardDiamond };

const CardHeartVariants = {
  "default": CardHeartIconDefault,
  "light": CardHeartIconLight,
  "regular": CardHeartIconRegular,
  "thin": CardHeartIconThin,
};

export const CardHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardHeartVariants[variant as keyof typeof CardHeartVariants]
      ?? CardHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardHeartIcon instead. */
export { CardHeartIcon as CardHeart };

const CardSpadeVariants = {
  "default": CardSpadeIconDefault,
  "light": CardSpadeIconLight,
  "regular": CardSpadeIconRegular,
  "thin": CardSpadeIconThin,
};

export const CardSpadeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardSpadeVariants[variant as keyof typeof CardSpadeVariants]
      ?? CardSpadeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardSpadeIcon instead. */
export { CardSpadeIcon as CardSpade };

const CardsVariants = {
  "default": CardsIconDefault,
  "light": CardsIconLight,
  "regular": CardsIconRegular,
  "thin": CardsIconThin,
};

export const CardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardsVariants[variant as keyof typeof CardsVariants]
      ?? CardsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardsIcon instead. */
export { CardsIcon as Cards };

const CardsBlankVariants = {
  "default": CardsBlankIconDefault,
  "light": CardsBlankIconLight,
  "regular": CardsBlankIconRegular,
  "thin": CardsBlankIconThin,
};

export const CardsBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CardsBlankVariants[variant as keyof typeof CardsBlankVariants]
      ?? CardsBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CardsBlankIcon instead. */
export { CardsBlankIcon as CardsBlank };

const CaretCircleDownVariants = {
  "default": CaretCircleDownIconDefault,
  "light": CaretCircleDownIconLight,
  "regular": CaretCircleDownIconRegular,
  "thin": CaretCircleDownIconThin,
};

export const CaretCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretCircleDownVariants[variant as keyof typeof CaretCircleDownVariants]
      ?? CaretCircleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretCircleDownIcon instead. */
export { CaretCircleDownIcon as CaretCircleDown };

const CaretCircleLeftVariants = {
  "default": CaretCircleLeftIconDefault,
  "light": CaretCircleLeftIconLight,
  "regular": CaretCircleLeftIconRegular,
  "thin": CaretCircleLeftIconThin,
};

export const CaretCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretCircleLeftVariants[variant as keyof typeof CaretCircleLeftVariants]
      ?? CaretCircleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretCircleLeftIcon instead. */
export { CaretCircleLeftIcon as CaretCircleLeft };

const CaretCircleRightVariants = {
  "default": CaretCircleRightIconDefault,
  "light": CaretCircleRightIconLight,
  "regular": CaretCircleRightIconRegular,
  "thin": CaretCircleRightIconThin,
};

export const CaretCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretCircleRightVariants[variant as keyof typeof CaretCircleRightVariants]
      ?? CaretCircleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretCircleRightIcon instead. */
export { CaretCircleRightIcon as CaretCircleRight };

const CaretCircleUpVariants = {
  "default": CaretCircleUpIconDefault,
  "light": CaretCircleUpIconLight,
  "regular": CaretCircleUpIconRegular,
  "thin": CaretCircleUpIconThin,
};

export const CaretCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretCircleUpVariants[variant as keyof typeof CaretCircleUpVariants]
      ?? CaretCircleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretCircleUpIcon instead. */
export { CaretCircleUpIcon as CaretCircleUp };

const CaretDownVariants = {
  "light": CaretDownIconLight,
  "regular": CaretDownIconRegular,
  "thin": CaretDownIconThin,
};

export const CaretDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretDownVariants[variant as keyof typeof CaretDownVariants]
      ?? CaretDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretDownIcon instead. */
export { CaretDownIcon as CaretDown };

const CaretLargeDownVariants = {
  "light": CaretLargeDownIconLight,
  "regular": CaretLargeDownIconRegular,
  "thin": CaretLargeDownIconThin,
};

export const CaretLargeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretLargeDownVariants[variant as keyof typeof CaretLargeDownVariants]
      ?? CaretLargeDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretLargeDownIcon instead. */
export { CaretLargeDownIcon as CaretLargeDown };

const CaretLargeLeftVariants = {
  "light": CaretLargeLeftIconLight,
  "regular": CaretLargeLeftIconRegular,
  "thin": CaretLargeLeftIconThin,
};

export const CaretLargeLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretLargeLeftVariants[variant as keyof typeof CaretLargeLeftVariants]
      ?? CaretLargeLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretLargeLeftIcon instead. */
export { CaretLargeLeftIcon as CaretLargeLeft };

const CaretLargeRightVariants = {
  "light": CaretLargeRightIconLight,
  "regular": CaretLargeRightIconRegular,
  "thin": CaretLargeRightIconThin,
};

export const CaretLargeRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretLargeRightVariants[variant as keyof typeof CaretLargeRightVariants]
      ?? CaretLargeRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretLargeRightIcon instead. */
export { CaretLargeRightIcon as CaretLargeRight };

const CaretLargeUpVariants = {
  "light": CaretLargeUpIconLight,
  "regular": CaretLargeUpIconRegular,
  "thin": CaretLargeUpIconThin,
};

export const CaretLargeUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretLargeUpVariants[variant as keyof typeof CaretLargeUpVariants]
      ?? CaretLargeUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretLargeUpIcon instead. */
export { CaretLargeUpIcon as CaretLargeUp };

const CaretLeftVariants = {
  "light": CaretLeftIconLight,
  "regular": CaretLeftIconRegular,
  "thin": CaretLeftIconThin,
};

export const CaretLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretLeftVariants[variant as keyof typeof CaretLeftVariants]
      ?? CaretLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretLeftIcon instead. */
export { CaretLeftIcon as CaretLeft };

const CaretRightVariants = {
  "light": CaretRightIconLight,
  "regular": CaretRightIconRegular,
  "thin": CaretRightIconThin,
};

export const CaretRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretRightVariants[variant as keyof typeof CaretRightVariants]
      ?? CaretRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretRightIcon instead. */
export { CaretRightIcon as CaretRight };

const CaretSquareDownVariants = {
  "default": CaretSquareDownIconDefault,
  "light": CaretSquareDownIconLight,
  "regular": CaretSquareDownIconRegular,
  "thin": CaretSquareDownIconThin,
};

export const CaretSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretSquareDownVariants[variant as keyof typeof CaretSquareDownVariants]
      ?? CaretSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretSquareDownIcon instead. */
export { CaretSquareDownIcon as CaretSquareDown };

const CaretSquareLeftVariants = {
  "default": CaretSquareLeftIconDefault,
  "light": CaretSquareLeftIconLight,
  "regular": CaretSquareLeftIconRegular,
  "thin": CaretSquareLeftIconThin,
};

export const CaretSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretSquareLeftVariants[variant as keyof typeof CaretSquareLeftVariants]
      ?? CaretSquareLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretSquareLeftIcon instead. */
export { CaretSquareLeftIcon as CaretSquareLeft };

const CaretSquareRightVariants = {
  "default": CaretSquareRightIconDefault,
  "light": CaretSquareRightIconLight,
  "regular": CaretSquareRightIconRegular,
  "thin": CaretSquareRightIconThin,
};

export const CaretSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretSquareRightVariants[variant as keyof typeof CaretSquareRightVariants]
      ?? CaretSquareRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretSquareRightIcon instead. */
export { CaretSquareRightIcon as CaretSquareRight };

const CaretSquareUpVariants = {
  "default": CaretSquareUpIconDefault,
  "light": CaretSquareUpIconLight,
  "regular": CaretSquareUpIconRegular,
  "thin": CaretSquareUpIconThin,
};

export const CaretSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretSquareUpVariants[variant as keyof typeof CaretSquareUpVariants]
      ?? CaretSquareUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretSquareUpIcon instead. */
export { CaretSquareUpIcon as CaretSquareUp };

const CaretUpVariants = {
  "light": CaretUpIconLight,
  "regular": CaretUpIconRegular,
  "thin": CaretUpIconThin,
};

export const CaretUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CaretUpVariants[variant as keyof typeof CaretUpVariants]
      ?? CaretUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CaretUpIcon instead. */
export { CaretUpIcon as CaretUp };

const CarrotVariants = {
  "default": CarrotIconDefault,
  "light": CarrotIconLight,
  "regular": CarrotIconRegular,
  "thin": CarrotIconThin,
};

export const CarrotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarrotVariants[variant as keyof typeof CarrotVariants]
      ?? CarrotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarrotIcon instead. */
export { CarrotIcon as Carrot };

const CarsVariants = {
  "default": CarsIconDefault,
  "light": CarsIconLight,
  "regular": CarsIconRegular,
  "thin": CarsIconThin,
};

export const CarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CarsVariants[variant as keyof typeof CarsVariants]
      ?? CarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CarsIcon instead. */
export { CarsIcon as Cars };

const CartArrowDownVariants = {
  "default": CartArrowDownIconDefault,
  "light": CartArrowDownIconLight,
  "regular": CartArrowDownIconRegular,
  "thin": CartArrowDownIconThin,
};

export const CartArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartArrowDownVariants[variant as keyof typeof CartArrowDownVariants]
      ?? CartArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartArrowDownIcon instead. */
export { CartArrowDownIcon as CartArrowDown };

const CartArrowUpVariants = {
  "default": CartArrowUpIconDefault,
  "light": CartArrowUpIconLight,
  "regular": CartArrowUpIconRegular,
  "thin": CartArrowUpIconThin,
};

export const CartArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartArrowUpVariants[variant as keyof typeof CartArrowUpVariants]
      ?? CartArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartArrowUpIcon instead. */
export { CartArrowUpIcon as CartArrowUp };

const CartCircleArrowDownVariants = {
  "default": CartCircleArrowDownIconDefault,
  "light": CartCircleArrowDownIconLight,
  "regular": CartCircleArrowDownIconRegular,
  "thin": CartCircleArrowDownIconThin,
};

export const CartCircleArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCircleArrowDownVariants[variant as keyof typeof CartCircleArrowDownVariants]
      ?? CartCircleArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCircleArrowDownIcon instead. */
export { CartCircleArrowDownIcon as CartCircleArrowDown };

const CartCircleArrowUpVariants = {
  "default": CartCircleArrowUpIconDefault,
  "light": CartCircleArrowUpIconLight,
  "regular": CartCircleArrowUpIconRegular,
  "thin": CartCircleArrowUpIconThin,
};

export const CartCircleArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCircleArrowUpVariants[variant as keyof typeof CartCircleArrowUpVariants]
      ?? CartCircleArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCircleArrowUpIcon instead. */
export { CartCircleArrowUpIcon as CartCircleArrowUp };

const CartCircleCheckVariants = {
  "default": CartCircleCheckIconDefault,
  "light": CartCircleCheckIconLight,
  "regular": CartCircleCheckIconRegular,
  "thin": CartCircleCheckIconThin,
};

export const CartCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCircleCheckVariants[variant as keyof typeof CartCircleCheckVariants]
      ?? CartCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCircleCheckIcon instead. */
export { CartCircleCheckIcon as CartCircleCheck };

const CartCircleExclamationVariants = {
  "default": CartCircleExclamationIconDefault,
  "light": CartCircleExclamationIconLight,
  "regular": CartCircleExclamationIconRegular,
  "thin": CartCircleExclamationIconThin,
};

export const CartCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCircleExclamationVariants[variant as keyof typeof CartCircleExclamationVariants]
      ?? CartCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCircleExclamationIcon instead. */
export { CartCircleExclamationIcon as CartCircleExclamation };

const CartCirclePlusVariants = {
  "default": CartCirclePlusIconDefault,
  "light": CartCirclePlusIconLight,
  "regular": CartCirclePlusIconRegular,
  "thin": CartCirclePlusIconThin,
};

export const CartCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCirclePlusVariants[variant as keyof typeof CartCirclePlusVariants]
      ?? CartCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCirclePlusIcon instead. */
export { CartCirclePlusIcon as CartCirclePlus };

const CartCircleXmarkVariants = {
  "default": CartCircleXmarkIconDefault,
  "light": CartCircleXmarkIconLight,
  "regular": CartCircleXmarkIconRegular,
  "thin": CartCircleXmarkIconThin,
};

export const CartCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartCircleXmarkVariants[variant as keyof typeof CartCircleXmarkVariants]
      ?? CartCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartCircleXmarkIcon instead. */
export { CartCircleXmarkIcon as CartCircleXmark };

const CartFlatbedVariants = {
  "default": CartFlatbedIconDefault,
  "light": CartFlatbedIconLight,
  "regular": CartFlatbedIconRegular,
  "thin": CartFlatbedIconThin,
};

export const CartFlatbedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartFlatbedVariants[variant as keyof typeof CartFlatbedVariants]
      ?? CartFlatbedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartFlatbedIcon instead. */
export { CartFlatbedIcon as CartFlatbed };

const CartFlatbedBoxesVariants = {
  "default": CartFlatbedBoxesIconDefault,
  "light": CartFlatbedBoxesIconLight,
  "regular": CartFlatbedBoxesIconRegular,
  "thin": CartFlatbedBoxesIconThin,
};

export const CartFlatbedBoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartFlatbedBoxesVariants[variant as keyof typeof CartFlatbedBoxesVariants]
      ?? CartFlatbedBoxesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartFlatbedBoxesIcon instead. */
export { CartFlatbedBoxesIcon as CartFlatbedBoxes };

const CartFlatbedEmptyVariants = {
  "default": CartFlatbedEmptyIconDefault,
  "light": CartFlatbedEmptyIconLight,
  "regular": CartFlatbedEmptyIconRegular,
  "thin": CartFlatbedEmptyIconThin,
};

export const CartFlatbedEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartFlatbedEmptyVariants[variant as keyof typeof CartFlatbedEmptyVariants]
      ?? CartFlatbedEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartFlatbedEmptyIcon instead. */
export { CartFlatbedEmptyIcon as CartFlatbedEmpty };

const CartFlatbedSuitcaseVariants = {
  "default": CartFlatbedSuitcaseIconDefault,
  "light": CartFlatbedSuitcaseIconLight,
  "regular": CartFlatbedSuitcaseIconRegular,
  "thin": CartFlatbedSuitcaseIconThin,
};

export const CartFlatbedSuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartFlatbedSuitcaseVariants[variant as keyof typeof CartFlatbedSuitcaseVariants]
      ?? CartFlatbedSuitcaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartFlatbedSuitcaseIcon instead. */
export { CartFlatbedSuitcaseIcon as CartFlatbedSuitcase };

const CartMinusVariants = {
  "default": CartMinusIconDefault,
  "light": CartMinusIconLight,
  "regular": CartMinusIconRegular,
  "thin": CartMinusIconThin,
};

export const CartMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartMinusVariants[variant as keyof typeof CartMinusVariants]
      ?? CartMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartMinusIcon instead. */
export { CartMinusIcon as CartMinus };

const CartPlusVariants = {
  "default": CartPlusIconDefault,
  "light": CartPlusIconLight,
  "regular": CartPlusIconRegular,
  "thin": CartPlusIconThin,
};

export const CartPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartPlusVariants[variant as keyof typeof CartPlusVariants]
      ?? CartPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartPlusIcon instead. */
export { CartPlusIcon as CartPlus };

const CartShoppingVariants = {
  "default": CartShoppingIconDefault,
  "light": CartShoppingIconLight,
  "regular": CartShoppingIconRegular,
  "thin": CartShoppingIconThin,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const CartShoppingFastVariants = {
  "default": CartShoppingFastIconDefault,
  "light": CartShoppingFastIconLight,
  "regular": CartShoppingFastIconRegular,
  "thin": CartShoppingFastIconThin,
};

export const CartShoppingFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingFastVariants[variant as keyof typeof CartShoppingFastVariants]
      ?? CartShoppingFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingFastIcon instead. */
export { CartShoppingFastIcon as CartShoppingFast };

const CartXmarkVariants = {
  "default": CartXmarkIconDefault,
  "light": CartXmarkIconLight,
  "regular": CartXmarkIconRegular,
  "thin": CartXmarkIconThin,
};

export const CartXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartXmarkVariants[variant as keyof typeof CartXmarkVariants]
      ?? CartXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartXmarkIcon instead. */
export { CartXmarkIcon as CartXmark };

const CashRegisterVariants = {
  "default": CashRegisterIconDefault,
  "light": CashRegisterIconLight,
  "regular": CashRegisterIconRegular,
  "thin": CashRegisterIconThin,
};

export const CashRegisterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CashRegisterVariants[variant as keyof typeof CashRegisterVariants]
      ?? CashRegisterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CashRegisterIcon instead. */
export { CashRegisterIcon as CashRegister };

const CassetteTapeVariants = {
  "default": CassetteTapeIconDefault,
  "light": CassetteTapeIconLight,
  "regular": CassetteTapeIconRegular,
  "thin": CassetteTapeIconThin,
};

export const CassetteTapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CassetteTapeVariants[variant as keyof typeof CassetteTapeVariants]
      ?? CassetteTapeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CassetteTapeIcon instead. */
export { CassetteTapeIcon as CassetteTape };

const CassetteVhsVariants = {
  "default": CassetteVhsIconDefault,
  "light": CassetteVhsIconLight,
  "regular": CassetteVhsIconRegular,
  "thin": CassetteVhsIconThin,
};

export const CassetteVhsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CassetteVhsVariants[variant as keyof typeof CassetteVhsVariants]
      ?? CassetteVhsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CassetteVhsIcon instead. */
export { CassetteVhsIcon as CassetteVhs };

const CastleVariants = {
  "default": CastleIconDefault,
  "light": CastleIconLight,
  "regular": CastleIconRegular,
  "thin": CastleIconThin,
};

export const CastleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CastleVariants[variant as keyof typeof CastleVariants]
      ?? CastleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CastleIcon instead. */
export { CastleIcon as Castle };

const CatVariants = {
  "default": CatIconDefault,
  "light": CatIconLight,
  "regular": CatIconRegular,
  "thin": CatIconThin,
};

export const CatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CatVariants[variant as keyof typeof CatVariants]
      ?? CatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CatIcon instead. */
export { CatIcon as Cat };

const CatSpaceVariants = {
  "default": CatSpaceIconDefault,
  "light": CatSpaceIconLight,
  "regular": CatSpaceIconRegular,
  "thin": CatSpaceIconThin,
};

export const CatSpaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CatSpaceVariants[variant as keyof typeof CatSpaceVariants]
      ?? CatSpaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CatSpaceIcon instead. */
export { CatSpaceIcon as CatSpace };

const CauldronVariants = {
  "default": CauldronIconDefault,
  "light": CauldronIconLight,
  "regular": CauldronIconRegular,
  "thin": CauldronIconThin,
};

export const CauldronIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CauldronVariants[variant as keyof typeof CauldronVariants]
      ?? CauldronVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CauldronIcon instead. */
export { CauldronIcon as Cauldron };

const CediSignVariants = {
  "default": CediSignIconDefault,
  "light": CediSignIconLight,
  "regular": CediSignIconRegular,
  "thin": CediSignIconThin,
};

export const CediSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CediSignVariants[variant as keyof typeof CediSignVariants]
      ?? CediSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CediSignIcon instead. */
export { CediSignIcon as CediSign };

const CentSignVariants = {
  "default": CentSignIconDefault,
  "light": CentSignIconLight,
  "regular": CentSignIconRegular,
  "thin": CentSignIconThin,
};

export const CentSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CentSignVariants[variant as keyof typeof CentSignVariants]
      ?? CentSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CentSignIcon instead. */
export { CentSignIcon as CentSign };

const CertificateVariants = {
  "light": CertificateIconLight,
  "regular": CertificateIconRegular,
  "thin": CertificateIconThin,
};

export const CertificateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CertificateVariants[variant as keyof typeof CertificateVariants]
      ?? CertificateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CertificateIcon instead. */
export { CertificateIcon as Certificate };

const ChainVariants = {
  "default": ChainIconDefault,
  "light": ChainIconLight,
  "regular": ChainIconRegular,
  "thin": ChainIconThin,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChainBrokenVariants = {
  "default": ChainBrokenIconDefault,
  "light": ChainBrokenIconLight,
  "regular": ChainBrokenIconRegular,
  "thin": ChainBrokenIconThin,
};

export const ChainBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainBrokenVariants[variant as keyof typeof ChainBrokenVariants]
      ?? ChainBrokenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainBrokenIcon instead. */
export { ChainBrokenIcon as ChainBroken };

const ChainHorizontalVariants = {
  "default": ChainHorizontalIconDefault,
  "light": ChainHorizontalIconLight,
  "regular": ChainHorizontalIconRegular,
  "thin": ChainHorizontalIconThin,
};

export const ChainHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainHorizontalVariants[variant as keyof typeof ChainHorizontalVariants]
      ?? ChainHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainHorizontalIcon instead. */
export { ChainHorizontalIcon as ChainHorizontal };

const ChainHorizontalSlashVariants = {
  "default": ChainHorizontalSlashIconDefault,
  "light": ChainHorizontalSlashIconLight,
  "regular": ChainHorizontalSlashIconRegular,
  "thin": ChainHorizontalSlashIconThin,
};

export const ChainHorizontalSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainHorizontalSlashVariants[variant as keyof typeof ChainHorizontalSlashVariants]
      ?? ChainHorizontalSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainHorizontalSlashIcon instead. */
export { ChainHorizontalSlashIcon as ChainHorizontalSlash };

const ChairVariants = {
  "default": ChairIconDefault,
  "light": ChairIconLight,
  "regular": ChairIconRegular,
  "thin": ChairIconThin,
};

export const ChairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChairVariants[variant as keyof typeof ChairVariants]
      ?? ChairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChairIcon instead. */
export { ChairIcon as Chair };

const ChairOfficeVariants = {
  "default": ChairOfficeIconDefault,
  "light": ChairOfficeIconLight,
  "regular": ChairOfficeIconRegular,
  "thin": ChairOfficeIconThin,
};

export const ChairOfficeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChairOfficeVariants[variant as keyof typeof ChairOfficeVariants]
      ?? ChairOfficeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChairOfficeIcon instead. */
export { ChairOfficeIcon as ChairOffice };

const ChalkboardTeacherVariants = {
  "default": ChalkboardTeacherIconDefault,
  "light": ChalkboardTeacherIconLight,
  "regular": ChalkboardTeacherIconRegular,
  "thin": ChalkboardTeacherIconThin,
};

export const ChalkboardTeacherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChalkboardTeacherVariants[variant as keyof typeof ChalkboardTeacherVariants]
      ?? ChalkboardTeacherVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChalkboardTeacherIcon instead. */
export { ChalkboardTeacherIcon as ChalkboardTeacher };

const ChampagneGlassVariants = {
  "default": ChampagneGlassIconDefault,
  "light": ChampagneGlassIconLight,
  "regular": ChampagneGlassIconRegular,
  "thin": ChampagneGlassIconThin,
};

export const ChampagneGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChampagneGlassVariants[variant as keyof typeof ChampagneGlassVariants]
      ?? ChampagneGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChampagneGlassIcon instead. */
export { ChampagneGlassIcon as ChampagneGlass };

const ChampagneGlassesVariants = {
  "default": ChampagneGlassesIconDefault,
  "light": ChampagneGlassesIconLight,
  "regular": ChampagneGlassesIconRegular,
  "thin": ChampagneGlassesIconThin,
};

export const ChampagneGlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChampagneGlassesVariants[variant as keyof typeof ChampagneGlassesVariants]
      ?? ChampagneGlassesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChampagneGlassesIcon instead. */
export { ChampagneGlassesIcon as ChampagneGlasses };

const ChargingStationVariants = {
  "default": ChargingStationIconDefault,
  "light": ChargingStationIconLight,
  "regular": ChargingStationIconRegular,
  "thin": ChargingStationIconThin,
};

export const ChargingStationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChargingStationVariants[variant as keyof typeof ChargingStationVariants]
      ?? ChargingStationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChargingStationIcon instead. */
export { ChargingStationIcon as ChargingStation };

const ChartBulletVariants = {
  "default": ChartBulletIconDefault,
  "light": ChartBulletIconLight,
  "regular": ChartBulletIconRegular,
  "thin": ChartBulletIconThin,
};

export const ChartBulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartBulletVariants[variant as keyof typeof ChartBulletVariants]
      ?? ChartBulletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartBulletIcon instead. */
export { ChartBulletIcon as ChartBullet };

const ChartCandlestickVariants = {
  "default": ChartCandlestickIconDefault,
  "light": ChartCandlestickIconLight,
  "regular": ChartCandlestickIconRegular,
  "thin": ChartCandlestickIconThin,
};

export const ChartCandlestickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartCandlestickVariants[variant as keyof typeof ChartCandlestickVariants]
      ?? ChartCandlestickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartCandlestickIcon instead. */
export { ChartCandlestickIcon as ChartCandlestick };

const ChartColumnVariants = {
  "default": ChartColumnIconDefault,
  "light": ChartColumnIconLight,
  "regular": ChartColumnIconRegular,
  "thin": ChartColumnIconThin,
};

export const ChartColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartColumnVariants[variant as keyof typeof ChartColumnVariants]
      ?? ChartColumnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartColumnIcon instead. */
export { ChartColumnIcon as ChartColumn };

const ChartDiagramVariants = {
  "default": ChartDiagramIconDefault,
  "light": ChartDiagramIconLight,
  "regular": ChartDiagramIconRegular,
  "thin": ChartDiagramIconThin,
};

export const ChartDiagramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartDiagramVariants[variant as keyof typeof ChartDiagramVariants]
      ?? ChartDiagramVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartDiagramIcon instead. */
export { ChartDiagramIcon as ChartDiagram };

const ChartFftVariants = {
  "default": ChartFftIconDefault,
  "light": ChartFftIconLight,
  "regular": ChartFftIconRegular,
  "thin": ChartFftIconThin,
};

export const ChartFftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartFftVariants[variant as keyof typeof ChartFftVariants]
      ?? ChartFftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartFftIcon instead. */
export { ChartFftIcon as ChartFft };

const ChartGanttVariants = {
  "default": ChartGanttIconDefault,
  "light": ChartGanttIconLight,
  "regular": ChartGanttIconRegular,
  "thin": ChartGanttIconThin,
};

export const ChartGanttIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartGanttVariants[variant as keyof typeof ChartGanttVariants]
      ?? ChartGanttVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartGanttIcon instead. */
export { ChartGanttIcon as ChartGantt };

const ChartKanbanVariants = {
  "default": ChartKanbanIconDefault,
  "light": ChartKanbanIconLight,
  "regular": ChartKanbanIconRegular,
  "thin": ChartKanbanIconThin,
};

export const ChartKanbanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartKanbanVariants[variant as keyof typeof ChartKanbanVariants]
      ?? ChartKanbanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartKanbanIcon instead. */
export { ChartKanbanIcon as ChartKanban };

const ChartLineVariants = {
  "default": ChartLineIconDefault,
  "light": ChartLineIconLight,
  "regular": ChartLineIconRegular,
  "thin": ChartLineIconThin,
};

export const ChartLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartLineVariants[variant as keyof typeof ChartLineVariants]
      ?? ChartLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartLineIcon instead. */
export { ChartLineIcon as ChartLine };

const ChartLineDownVariants = {
  "default": ChartLineDownIconDefault,
  "light": ChartLineDownIconLight,
  "regular": ChartLineDownIconRegular,
  "thin": ChartLineDownIconThin,
};

export const ChartLineDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartLineDownVariants[variant as keyof typeof ChartLineDownVariants]
      ?? ChartLineDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartLineDownIcon instead. */
export { ChartLineDownIcon as ChartLineDown };

const ChartLineUpVariants = {
  "default": ChartLineUpIconDefault,
  "light": ChartLineUpIconLight,
  "regular": ChartLineUpIconRegular,
  "thin": ChartLineUpIconThin,
};

export const ChartLineUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartLineUpVariants[variant as keyof typeof ChartLineUpVariants]
      ?? ChartLineUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartLineUpIcon instead. */
export { ChartLineUpIcon as ChartLineUp };

const ChartLineUpDownVariants = {
  "default": ChartLineUpDownIconDefault,
  "light": ChartLineUpDownIconLight,
  "regular": ChartLineUpDownIconRegular,
  "thin": ChartLineUpDownIconThin,
};

export const ChartLineUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartLineUpDownVariants[variant as keyof typeof ChartLineUpDownVariants]
      ?? ChartLineUpDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartLineUpDownIcon instead. */
export { ChartLineUpDownIcon as ChartLineUpDown };

const ChartMixedUpCircleCurrencyVariants = {
  "default": ChartMixedUpCircleCurrencyIconDefault,
  "light": ChartMixedUpCircleCurrencyIconLight,
  "regular": ChartMixedUpCircleCurrencyIconRegular,
  "thin": ChartMixedUpCircleCurrencyIconThin,
};

export const ChartMixedUpCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartMixedUpCircleCurrencyVariants[variant as keyof typeof ChartMixedUpCircleCurrencyVariants]
      ?? ChartMixedUpCircleCurrencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartMixedUpCircleCurrencyIcon instead. */
export { ChartMixedUpCircleCurrencyIcon as ChartMixedUpCircleCurrency };

const ChartMixedUpCircleDollarVariants = {
  "default": ChartMixedUpCircleDollarIconDefault,
  "light": ChartMixedUpCircleDollarIconLight,
  "regular": ChartMixedUpCircleDollarIconRegular,
  "thin": ChartMixedUpCircleDollarIconThin,
};

export const ChartMixedUpCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartMixedUpCircleDollarVariants[variant as keyof typeof ChartMixedUpCircleDollarVariants]
      ?? ChartMixedUpCircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartMixedUpCircleDollarIcon instead. */
export { ChartMixedUpCircleDollarIcon as ChartMixedUpCircleDollar };

const ChartNetworkVariants = {
  "default": ChartNetworkIconDefault,
  "light": ChartNetworkIconLight,
  "regular": ChartNetworkIconRegular,
  "thin": ChartNetworkIconThin,
};

export const ChartNetworkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartNetworkVariants[variant as keyof typeof ChartNetworkVariants]
      ?? ChartNetworkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartNetworkIcon instead. */
export { ChartNetworkIcon as ChartNetwork };

const ChartPieVariants = {
  "default": ChartPieIconDefault,
  "light": ChartPieIconLight,
  "regular": ChartPieIconRegular,
  "thin": ChartPieIconThin,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const ChartPieAltVariants = {
  "default": ChartPieAltIconDefault,
  "light": ChartPieAltIconLight,
  "regular": ChartPieAltIconRegular,
  "thin": ChartPieAltIconThin,
};

export const ChartPieAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieAltVariants[variant as keyof typeof ChartPieAltVariants]
      ?? ChartPieAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieAltIcon instead. */
export { ChartPieAltIcon as ChartPieAlt };

const ChartPieSimpleCircleCurrencyVariants = {
  "default": ChartPieSimpleCircleCurrencyIconDefault,
  "light": ChartPieSimpleCircleCurrencyIconLight,
  "regular": ChartPieSimpleCircleCurrencyIconRegular,
  "thin": ChartPieSimpleCircleCurrencyIconThin,
};

export const ChartPieSimpleCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieSimpleCircleCurrencyVariants[variant as keyof typeof ChartPieSimpleCircleCurrencyVariants]
      ?? ChartPieSimpleCircleCurrencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieSimpleCircleCurrencyIcon instead. */
export { ChartPieSimpleCircleCurrencyIcon as ChartPieSimpleCircleCurrency };

const ChartPieSimpleCircleDollarVariants = {
  "default": ChartPieSimpleCircleDollarIconDefault,
  "light": ChartPieSimpleCircleDollarIconLight,
  "regular": ChartPieSimpleCircleDollarIconRegular,
  "thin": ChartPieSimpleCircleDollarIconThin,
};

export const ChartPieSimpleCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieSimpleCircleDollarVariants[variant as keyof typeof ChartPieSimpleCircleDollarVariants]
      ?? ChartPieSimpleCircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieSimpleCircleDollarIcon instead. */
export { ChartPieSimpleCircleDollarIcon as ChartPieSimpleCircleDollar };

const ChartPyramidVariants = {
  "default": ChartPyramidIconDefault,
  "light": ChartPyramidIconLight,
  "regular": ChartPyramidIconRegular,
  "thin": ChartPyramidIconThin,
};

export const ChartPyramidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPyramidVariants[variant as keyof typeof ChartPyramidVariants]
      ?? ChartPyramidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPyramidIcon instead. */
export { ChartPyramidIcon as ChartPyramid };

const ChartRadarVariants = {
  "default": ChartRadarIconDefault,
  "light": ChartRadarIconLight,
  "regular": ChartRadarIconRegular,
  "thin": ChartRadarIconThin,
};

export const ChartRadarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartRadarVariants[variant as keyof typeof ChartRadarVariants]
      ?? ChartRadarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartRadarIcon instead. */
export { ChartRadarIcon as ChartRadar };

const ChartScatterVariants = {
  "default": ChartScatterIconDefault,
  "light": ChartScatterIconLight,
  "regular": ChartScatterIconRegular,
  "thin": ChartScatterIconThin,
};

export const ChartScatterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartScatterVariants[variant as keyof typeof ChartScatterVariants]
      ?? ChartScatterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartScatterIcon instead. */
export { ChartScatterIcon as ChartScatter };

const ChartScatter3dVariants = {
  "default": ChartScatter3dIconDefault,
  "light": ChartScatter3dIconLight,
  "regular": ChartScatter3dIconRegular,
  "thin": ChartScatter3dIconThin,
};

export const ChartScatter3dIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartScatter3dVariants[variant as keyof typeof ChartScatter3dVariants]
      ?? ChartScatter3dVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartScatter3dIcon instead. */
export { ChartScatter3dIcon as ChartScatter3d };

const ChartScatterBubbleVariants = {
  "default": ChartScatterBubbleIconDefault,
  "light": ChartScatterBubbleIconLight,
  "regular": ChartScatterBubbleIconRegular,
  "thin": ChartScatterBubbleIconThin,
};

export const ChartScatterBubbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartScatterBubbleVariants[variant as keyof typeof ChartScatterBubbleVariants]
      ?? ChartScatterBubbleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartScatterBubbleIcon instead. */
export { ChartScatterBubbleIcon as ChartScatterBubble };

const ChartSimpleVariants = {
  "default": ChartSimpleIconDefault,
  "light": ChartSimpleIconLight,
  "regular": ChartSimpleIconRegular,
  "thin": ChartSimpleIconThin,
};

export const ChartSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSimpleVariants[variant as keyof typeof ChartSimpleVariants]
      ?? ChartSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSimpleIcon instead. */
export { ChartSimpleIcon as ChartSimple };

const ChartSimpleHorizontalVariants = {
  "default": ChartSimpleHorizontalIconDefault,
  "light": ChartSimpleHorizontalIconLight,
  "regular": ChartSimpleHorizontalIconRegular,
  "thin": ChartSimpleHorizontalIconThin,
};

export const ChartSimpleHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSimpleHorizontalVariants[variant as keyof typeof ChartSimpleHorizontalVariants]
      ?? ChartSimpleHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSimpleHorizontalIcon instead. */
export { ChartSimpleHorizontalIcon as ChartSimpleHorizontal };

const ChartSineVariants = {
  "default": ChartSineIconDefault,
  "light": ChartSineIconLight,
  "regular": ChartSineIconRegular,
  "thin": ChartSineIconThin,
};

export const ChartSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSineVariants[variant as keyof typeof ChartSineVariants]
      ?? ChartSineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSineIcon instead. */
export { ChartSineIcon as ChartSine };

const ChartTreeMapVariants = {
  "default": ChartTreeMapIconDefault,
  "light": ChartTreeMapIconLight,
  "regular": ChartTreeMapIconRegular,
  "thin": ChartTreeMapIconThin,
};

export const ChartTreeMapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartTreeMapVariants[variant as keyof typeof ChartTreeMapVariants]
      ?? ChartTreeMapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartTreeMapIcon instead. */
export { ChartTreeMapIcon as ChartTreeMap };

const ChartUserVariants = {
  "default": ChartUserIconDefault,
  "light": ChartUserIconLight,
  "regular": ChartUserIconRegular,
  "thin": ChartUserIconThin,
};

export const ChartUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartUserVariants[variant as keyof typeof ChartUserVariants]
      ?? ChartUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartUserIcon instead. */
export { ChartUserIcon as ChartUser };

const ChartWaterfallVariants = {
  "default": ChartWaterfallIconDefault,
  "light": ChartWaterfallIconLight,
  "regular": ChartWaterfallIconRegular,
  "thin": ChartWaterfallIconThin,
};

export const ChartWaterfallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartWaterfallVariants[variant as keyof typeof ChartWaterfallVariants]
      ?? ChartWaterfallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartWaterfallIcon instead. */
export { ChartWaterfallIcon as ChartWaterfall };

const CheckVariants = {
  "light": CheckIconLight,
  "regular": CheckIconRegular,
  "thin": CheckIconThin,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CheckCircleVariants = {
  "default": CheckCircleIconDefault,
  "light": CheckCircleIconLight,
  "regular": CheckCircleIconRegular,
  "thin": CheckCircleIconThin,
};

export const CheckCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckCircleVariants[variant as keyof typeof CheckCircleVariants]
      ?? CheckCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckCircleIcon instead. */
export { CheckCircleIcon as CheckCircle };

const CheckDoubleVariants = {
  "default": CheckDoubleIconDefault,
  "light": CheckDoubleIconLight,
  "regular": CheckDoubleIconRegular,
  "thin": CheckDoubleIconThin,
};

export const CheckDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckDoubleVariants[variant as keyof typeof CheckDoubleVariants]
      ?? CheckDoubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckDoubleIcon instead. */
export { CheckDoubleIcon as CheckDouble };

const CheckSquareVariants = {
  "default": CheckSquareIconDefault,
  "light": CheckSquareIconLight,
  "regular": CheckSquareIconRegular,
  "thin": CheckSquareIconThin,
};

export const CheckSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckSquareVariants[variant as keyof typeof CheckSquareVariants]
      ?? CheckSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckSquareIcon instead. */
export { CheckSquareIcon as CheckSquare };

const CheckToSlotVariants = {
  "default": CheckToSlotIconDefault,
  "light": CheckToSlotIconLight,
  "regular": CheckToSlotIconRegular,
  "thin": CheckToSlotIconThin,
};

export const CheckToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckToSlotVariants[variant as keyof typeof CheckToSlotVariants]
      ?? CheckToSlotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckToSlotIcon instead. */
export { CheckToSlotIcon as CheckToSlot };

const CheeseVariants = {
  "default": CheeseIconDefault,
  "light": CheeseIconLight,
  "regular": CheeseIconRegular,
  "thin": CheeseIconThin,
};

export const CheeseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheeseVariants[variant as keyof typeof CheeseVariants]
      ?? CheeseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheeseIcon instead. */
export { CheeseIcon as Cheese };

const CheeseSwissVariants = {
  "default": CheeseSwissIconDefault,
  "light": CheeseSwissIconLight,
  "regular": CheeseSwissIconRegular,
  "thin": CheeseSwissIconThin,
};

export const CheeseSwissIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheeseSwissVariants[variant as keyof typeof CheeseSwissVariants]
      ?? CheeseSwissVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheeseSwissIcon instead. */
export { CheeseSwissIcon as CheeseSwiss };

const ChemexVariants = {
  "default": ChemexIconDefault,
  "light": ChemexIconLight,
  "regular": ChemexIconRegular,
  "thin": ChemexIconThin,
};

export const ChemexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChemexVariants[variant as keyof typeof ChemexVariants]
      ?? ChemexVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChemexIcon instead. */
export { ChemexIcon as Chemex };

const CherriesVariants = {
  "default": CherriesIconDefault,
  "light": CherriesIconLight,
  "regular": CherriesIconRegular,
  "thin": CherriesIconThin,
};

export const CherriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CherriesVariants[variant as keyof typeof CherriesVariants]
      ?? CherriesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CherriesIcon instead. */
export { CherriesIcon as Cherries };

const ChessVariants = {
  "default": ChessIconDefault,
  "light": ChessIconLight,
  "regular": ChessIconRegular,
  "thin": ChessIconThin,
};

export const ChessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessVariants[variant as keyof typeof ChessVariants]
      ?? ChessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessIcon instead. */
export { ChessIcon as Chess };

const ChessBishopVariants = {
  "default": ChessBishopIconDefault,
  "light": ChessBishopIconLight,
  "regular": ChessBishopIconRegular,
  "thin": ChessBishopIconThin,
};

export const ChessBishopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessBishopVariants[variant as keyof typeof ChessBishopVariants]
      ?? ChessBishopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessBishopIcon instead. */
export { ChessBishopIcon as ChessBishop };

const ChessBishopAltVariants = {
  "default": ChessBishopAltIconDefault,
  "light": ChessBishopAltIconLight,
  "regular": ChessBishopAltIconRegular,
  "thin": ChessBishopAltIconThin,
};

export const ChessBishopAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessBishopAltVariants[variant as keyof typeof ChessBishopAltVariants]
      ?? ChessBishopAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessBishopAltIcon instead. */
export { ChessBishopAltIcon as ChessBishopAlt };

const ChessBoardVariants = {
  "default": ChessBoardIconDefault,
  "light": ChessBoardIconLight,
  "regular": ChessBoardIconRegular,
  "thin": ChessBoardIconThin,
};

export const ChessBoardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessBoardVariants[variant as keyof typeof ChessBoardVariants]
      ?? ChessBoardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessBoardIcon instead. */
export { ChessBoardIcon as ChessBoard };

const ChessClockVariants = {
  "default": ChessClockIconDefault,
  "light": ChessClockIconLight,
  "regular": ChessClockIconRegular,
  "thin": ChessClockIconThin,
};

export const ChessClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessClockVariants[variant as keyof typeof ChessClockVariants]
      ?? ChessClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessClockIcon instead. */
export { ChessClockIcon as ChessClock };

const ChessClockAltVariants = {
  "default": ChessClockAltIconDefault,
  "light": ChessClockAltIconLight,
  "regular": ChessClockAltIconRegular,
  "thin": ChessClockAltIconThin,
};

export const ChessClockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessClockAltVariants[variant as keyof typeof ChessClockAltVariants]
      ?? ChessClockAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessClockAltIcon instead. */
export { ChessClockAltIcon as ChessClockAlt };

const ChessKingVariants = {
  "default": ChessKingIconDefault,
  "light": ChessKingIconLight,
  "regular": ChessKingIconRegular,
  "thin": ChessKingIconThin,
};

export const ChessKingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessKingVariants[variant as keyof typeof ChessKingVariants]
      ?? ChessKingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessKingIcon instead. */
export { ChessKingIcon as ChessKing };

const ChessKingAltVariants = {
  "default": ChessKingAltIconDefault,
  "light": ChessKingAltIconLight,
  "regular": ChessKingAltIconRegular,
  "thin": ChessKingAltIconThin,
};

export const ChessKingAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessKingAltVariants[variant as keyof typeof ChessKingAltVariants]
      ?? ChessKingAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessKingAltIcon instead. */
export { ChessKingAltIcon as ChessKingAlt };

const ChessKnightVariants = {
  "default": ChessKnightIconDefault,
  "light": ChessKnightIconLight,
  "regular": ChessKnightIconRegular,
  "thin": ChessKnightIconThin,
};

export const ChessKnightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessKnightVariants[variant as keyof typeof ChessKnightVariants]
      ?? ChessKnightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessKnightIcon instead. */
export { ChessKnightIcon as ChessKnight };

const ChessKnightAltVariants = {
  "default": ChessKnightAltIconDefault,
  "light": ChessKnightAltIconLight,
  "regular": ChessKnightAltIconRegular,
  "thin": ChessKnightAltIconThin,
};

export const ChessKnightAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessKnightAltVariants[variant as keyof typeof ChessKnightAltVariants]
      ?? ChessKnightAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessKnightAltIcon instead. */
export { ChessKnightAltIcon as ChessKnightAlt };

const ChessPawnVariants = {
  "default": ChessPawnIconDefault,
  "light": ChessPawnIconLight,
  "regular": ChessPawnIconRegular,
  "thin": ChessPawnIconThin,
};

export const ChessPawnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessPawnVariants[variant as keyof typeof ChessPawnVariants]
      ?? ChessPawnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessPawnIcon instead. */
export { ChessPawnIcon as ChessPawn };

const ChessPawnAltVariants = {
  "default": ChessPawnAltIconDefault,
  "light": ChessPawnAltIconLight,
  "regular": ChessPawnAltIconRegular,
  "thin": ChessPawnAltIconThin,
};

export const ChessPawnAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessPawnAltVariants[variant as keyof typeof ChessPawnAltVariants]
      ?? ChessPawnAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessPawnAltIcon instead. */
export { ChessPawnAltIcon as ChessPawnAlt };

const ChessQueenVariants = {
  "default": ChessQueenIconDefault,
  "light": ChessQueenIconLight,
  "regular": ChessQueenIconRegular,
  "thin": ChessQueenIconThin,
};

export const ChessQueenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessQueenVariants[variant as keyof typeof ChessQueenVariants]
      ?? ChessQueenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessQueenIcon instead. */
export { ChessQueenIcon as ChessQueen };

const ChessQueenAltVariants = {
  "default": ChessQueenAltIconDefault,
  "light": ChessQueenAltIconLight,
  "regular": ChessQueenAltIconRegular,
  "thin": ChessQueenAltIconThin,
};

export const ChessQueenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessQueenAltVariants[variant as keyof typeof ChessQueenAltVariants]
      ?? ChessQueenAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessQueenAltIcon instead. */
export { ChessQueenAltIcon as ChessQueenAlt };

const ChessRookVariants = {
  "default": ChessRookIconDefault,
  "light": ChessRookIconLight,
  "regular": ChessRookIconRegular,
  "thin": ChessRookIconThin,
};

export const ChessRookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessRookVariants[variant as keyof typeof ChessRookVariants]
      ?? ChessRookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessRookIcon instead. */
export { ChessRookIcon as ChessRook };

const ChessRookAltVariants = {
  "default": ChessRookAltIconDefault,
  "light": ChessRookAltIconLight,
  "regular": ChessRookAltIconRegular,
  "thin": ChessRookAltIconThin,
};

export const ChessRookAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChessRookAltVariants[variant as keyof typeof ChessRookAltVariants]
      ?? ChessRookAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChessRookAltIcon instead. */
export { ChessRookAltIcon as ChessRookAlt };

const ChestDrawersVariants = {
  "default": ChestDrawersIconDefault,
  "light": ChestDrawersIconLight,
  "regular": ChestDrawersIconRegular,
  "thin": ChestDrawersIconThin,
};

export const ChestDrawersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChestDrawersVariants[variant as keyof typeof ChestDrawersVariants]
      ?? ChestDrawersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChestDrawersIcon instead. */
export { ChestDrawersIcon as ChestDrawers };

const ChestnutVariants = {
  "default": ChestnutIconDefault,
  "light": ChestnutIconLight,
  "regular": ChestnutIconRegular,
  "thin": ChestnutIconThin,
};

export const ChestnutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChestnutVariants[variant as keyof typeof ChestnutVariants]
      ?? ChestnutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChestnutIcon instead. */
export { ChestnutIcon as Chestnut };

const ChevronCircleDownVariants = {
  "default": ChevronCircleDownIconDefault,
  "light": ChevronCircleDownIconLight,
  "regular": ChevronCircleDownIconRegular,
  "thin": ChevronCircleDownIconThin,
};

export const ChevronCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronCircleDownVariants[variant as keyof typeof ChevronCircleDownVariants]
      ?? ChevronCircleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronCircleDownIcon instead. */
export { ChevronCircleDownIcon as ChevronCircleDown };

const ChevronCircleLeftVariants = {
  "default": ChevronCircleLeftIconDefault,
  "light": ChevronCircleLeftIconLight,
  "regular": ChevronCircleLeftIconRegular,
  "thin": ChevronCircleLeftIconThin,
};

export const ChevronCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronCircleLeftVariants[variant as keyof typeof ChevronCircleLeftVariants]
      ?? ChevronCircleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronCircleLeftIcon instead. */
export { ChevronCircleLeftIcon as ChevronCircleLeft };

const ChevronCircleRightVariants = {
  "default": ChevronCircleRightIconDefault,
  "light": ChevronCircleRightIconLight,
  "regular": ChevronCircleRightIconRegular,
  "thin": ChevronCircleRightIconThin,
};

export const ChevronCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronCircleRightVariants[variant as keyof typeof ChevronCircleRightVariants]
      ?? ChevronCircleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronCircleRightIcon instead. */
export { ChevronCircleRightIcon as ChevronCircleRight };

const ChevronCircleUpVariants = {
  "default": ChevronCircleUpIconDefault,
  "light": ChevronCircleUpIconLight,
  "regular": ChevronCircleUpIconRegular,
  "thin": ChevronCircleUpIconThin,
};

export const ChevronCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronCircleUpVariants[variant as keyof typeof ChevronCircleUpVariants]
      ?? ChevronCircleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronCircleUpIcon instead. */
export { ChevronCircleUpIcon as ChevronCircleUp };

const ChevronDoubleDownVariants = {
  "default": ChevronDoubleDownIconDefault,
  "light": ChevronDoubleDownIconLight,
  "regular": ChevronDoubleDownIconRegular,
  "thin": ChevronDoubleDownIconThin,
};

export const ChevronDoubleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronDoubleDownVariants[variant as keyof typeof ChevronDoubleDownVariants]
      ?? ChevronDoubleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronDoubleDownIcon instead. */
export { ChevronDoubleDownIcon as ChevronDoubleDown };

const ChevronDoubleLeftVariants = {
  "default": ChevronDoubleLeftIconDefault,
  "light": ChevronDoubleLeftIconLight,
  "regular": ChevronDoubleLeftIconRegular,
  "thin": ChevronDoubleLeftIconThin,
};

export const ChevronDoubleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronDoubleLeftVariants[variant as keyof typeof ChevronDoubleLeftVariants]
      ?? ChevronDoubleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronDoubleLeftIcon instead. */
export { ChevronDoubleLeftIcon as ChevronDoubleLeft };

const ChevronDoubleRightVariants = {
  "default": ChevronDoubleRightIconDefault,
  "light": ChevronDoubleRightIconLight,
  "regular": ChevronDoubleRightIconRegular,
  "thin": ChevronDoubleRightIconThin,
};

export const ChevronDoubleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronDoubleRightVariants[variant as keyof typeof ChevronDoubleRightVariants]
      ?? ChevronDoubleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronDoubleRightIcon instead. */
export { ChevronDoubleRightIcon as ChevronDoubleRight };

const ChevronDoubleUpVariants = {
  "default": ChevronDoubleUpIconDefault,
  "light": ChevronDoubleUpIconLight,
  "regular": ChevronDoubleUpIconRegular,
  "thin": ChevronDoubleUpIconThin,
};

export const ChevronDoubleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronDoubleUpVariants[variant as keyof typeof ChevronDoubleUpVariants]
      ?? ChevronDoubleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronDoubleUpIcon instead. */
export { ChevronDoubleUpIcon as ChevronDoubleUp };

const ChevronDownVariants = {
  "light": ChevronDownIconLight,
  "regular": ChevronDownIconRegular,
  "thin": ChevronDownIconThin,
};

export const ChevronDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronDownVariants[variant as keyof typeof ChevronDownVariants]
      ?? ChevronDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronDownIcon instead. */
export { ChevronDownIcon as ChevronDown };

const ChevronLeftVariants = {
  "light": ChevronLeftIconLight,
  "regular": ChevronLeftIconRegular,
  "thin": ChevronLeftIconThin,
};

export const ChevronLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronLeftVariants[variant as keyof typeof ChevronLeftVariants]
      ?? ChevronLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronLeftIcon instead. */
export { ChevronLeftIcon as ChevronLeft };

const ChevronRightVariants = {
  "light": ChevronRightIconLight,
  "regular": ChevronRightIconRegular,
  "thin": ChevronRightIconThin,
};

export const ChevronRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronRightVariants[variant as keyof typeof ChevronRightVariants]
      ?? ChevronRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronRightIcon instead. */
export { ChevronRightIcon as ChevronRight };

const ChevronSquareDownVariants = {
  "default": ChevronSquareDownIconDefault,
  "light": ChevronSquareDownIconLight,
  "regular": ChevronSquareDownIconRegular,
  "thin": ChevronSquareDownIconThin,
};

export const ChevronSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronSquareDownVariants[variant as keyof typeof ChevronSquareDownVariants]
      ?? ChevronSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronSquareDownIcon instead. */
export { ChevronSquareDownIcon as ChevronSquareDown };

const ChevronSquareLeftVariants = {
  "default": ChevronSquareLeftIconDefault,
  "light": ChevronSquareLeftIconLight,
  "regular": ChevronSquareLeftIconRegular,
  "thin": ChevronSquareLeftIconThin,
};

export const ChevronSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronSquareLeftVariants[variant as keyof typeof ChevronSquareLeftVariants]
      ?? ChevronSquareLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronSquareLeftIcon instead. */
export { ChevronSquareLeftIcon as ChevronSquareLeft };

const ChevronSquareRightVariants = {
  "default": ChevronSquareRightIconDefault,
  "light": ChevronSquareRightIconLight,
  "regular": ChevronSquareRightIconRegular,
  "thin": ChevronSquareRightIconThin,
};

export const ChevronSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronSquareRightVariants[variant as keyof typeof ChevronSquareRightVariants]
      ?? ChevronSquareRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronSquareRightIcon instead. */
export { ChevronSquareRightIcon as ChevronSquareRight };

const ChevronSquareUpVariants = {
  "default": ChevronSquareUpIconDefault,
  "light": ChevronSquareUpIconLight,
  "regular": ChevronSquareUpIconRegular,
  "thin": ChevronSquareUpIconThin,
};

export const ChevronSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronSquareUpVariants[variant as keyof typeof ChevronSquareUpVariants]
      ?? ChevronSquareUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronSquareUpIcon instead. */
export { ChevronSquareUpIcon as ChevronSquareUp };

const ChevronUpVariants = {
  "light": ChevronUpIconLight,
  "regular": ChevronUpIconRegular,
  "thin": ChevronUpIconThin,
};

export const ChevronUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChevronUpVariants[variant as keyof typeof ChevronUpVariants]
      ?? ChevronUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChevronUpIcon instead. */
export { ChevronUpIcon as ChevronUp };

const ChfSignVariants = {
  "default": ChfSignIconDefault,
  "light": ChfSignIconLight,
  "regular": ChfSignIconRegular,
  "thin": ChfSignIconThin,
};

export const ChfSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChfSignVariants[variant as keyof typeof ChfSignVariants]
      ?? ChfSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChfSignIcon instead. */
export { ChfSignIcon as ChfSign };

const ChildVariants = {
  "default": ChildIconDefault,
  "light": ChildIconLight,
  "regular": ChildIconRegular,
  "thin": ChildIconThin,
};

export const ChildIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChildVariants[variant as keyof typeof ChildVariants]
      ?? ChildVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChildIcon instead. */
export { ChildIcon as Child };

const ChildCombatantVariants = {
  "default": ChildCombatantIconDefault,
  "light": ChildCombatantIconLight,
  "regular": ChildCombatantIconRegular,
  "thin": ChildCombatantIconThin,
};

export const ChildCombatantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChildCombatantVariants[variant as keyof typeof ChildCombatantVariants]
      ?? ChildCombatantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChildCombatantIcon instead. */
export { ChildCombatantIcon as ChildCombatant };

const ChildDressVariants = {
  "default": ChildDressIconDefault,
  "light": ChildDressIconLight,
  "regular": ChildDressIconRegular,
  "thin": ChildDressIconThin,
};

export const ChildDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChildDressVariants[variant as keyof typeof ChildDressVariants]
      ?? ChildDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChildDressIcon instead. */
export { ChildDressIcon as ChildDress };

const ChildReachingVariants = {
  "default": ChildReachingIconDefault,
  "light": ChildReachingIconLight,
  "regular": ChildReachingIconRegular,
  "thin": ChildReachingIconThin,
};

export const ChildReachingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChildReachingVariants[variant as keyof typeof ChildReachingVariants]
      ?? ChildReachingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChildReachingIcon instead. */
export { ChildReachingIcon as ChildReaching };

const ChildrenVariants = {
  "default": ChildrenIconDefault,
  "light": ChildrenIconLight,
  "regular": ChildrenIconRegular,
  "thin": ChildrenIconThin,
};

export const ChildrenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChildrenVariants[variant as keyof typeof ChildrenVariants]
      ?? ChildrenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChildrenIcon instead. */
export { ChildrenIcon as Children };

const ChimneyVariants = {
  "default": ChimneyIconDefault,
  "light": ChimneyIconLight,
  "regular": ChimneyIconRegular,
  "thin": ChimneyIconThin,
};

export const ChimneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChimneyVariants[variant as keyof typeof ChimneyVariants]
      ?? ChimneyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChimneyIcon instead. */
export { ChimneyIcon as Chimney };

const ChopsticksVariants = {
  "default": ChopsticksIconDefault,
  "light": ChopsticksIconLight,
  "regular": ChopsticksIconRegular,
  "thin": ChopsticksIconThin,
};

export const ChopsticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChopsticksVariants[variant as keyof typeof ChopsticksVariants]
      ?? ChopsticksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChopsticksIcon instead. */
export { ChopsticksIcon as Chopsticks };

const ChurchVariants = {
  "default": ChurchIconDefault,
  "light": ChurchIconLight,
  "regular": ChurchIconRegular,
  "thin": ChurchIconThin,
};

export const ChurchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChurchVariants[variant as keyof typeof ChurchVariants]
      ?? ChurchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChurchIcon instead. */
export { ChurchIcon as Church };

const CircleVariants = {
  "light": CircleIconLight,
  "regular": CircleIconRegular,
  "thin": CircleIconThin,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const Circle0Variants = {
  "default": Circle0IconDefault,
  "light": Circle0IconLight,
  "regular": Circle0IconRegular,
  "thin": Circle0IconThin,
};

export const Circle0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle0Variants[variant as keyof typeof Circle0Variants]
      ?? Circle0Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle0Icon instead. */
export { Circle0Icon as Circle0 };

const Circle1Variants = {
  "default": Circle1IconDefault,
  "light": Circle1IconLight,
  "regular": Circle1IconRegular,
  "thin": Circle1IconThin,
};

export const Circle1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle1Variants[variant as keyof typeof Circle1Variants]
      ?? Circle1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle1Icon instead. */
export { Circle1Icon as Circle1 };

const Circle2Variants = {
  "default": Circle2IconDefault,
  "light": Circle2IconLight,
  "regular": Circle2IconRegular,
  "thin": Circle2IconThin,
};

export const Circle2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle2Variants[variant as keyof typeof Circle2Variants]
      ?? Circle2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle2Icon instead. */
export { Circle2Icon as Circle2 };

const Circle3Variants = {
  "default": Circle3IconDefault,
  "light": Circle3IconLight,
  "regular": Circle3IconRegular,
  "thin": Circle3IconThin,
};

export const Circle3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle3Variants[variant as keyof typeof Circle3Variants]
      ?? Circle3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle3Icon instead. */
export { Circle3Icon as Circle3 };

const Circle4Variants = {
  "default": Circle4IconDefault,
  "light": Circle4IconLight,
  "regular": Circle4IconRegular,
  "thin": Circle4IconThin,
};

export const Circle4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle4Variants[variant as keyof typeof Circle4Variants]
      ?? Circle4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle4Icon instead. */
export { Circle4Icon as Circle4 };

const Circle5Variants = {
  "default": Circle5IconDefault,
  "light": Circle5IconLight,
  "regular": Circle5IconRegular,
  "thin": Circle5IconThin,
};

export const Circle5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle5Variants[variant as keyof typeof Circle5Variants]
      ?? Circle5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle5Icon instead. */
export { Circle5Icon as Circle5 };

const Circle6Variants = {
  "default": Circle6IconDefault,
  "light": Circle6IconLight,
  "regular": Circle6IconRegular,
  "thin": Circle6IconThin,
};

export const Circle6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle6Variants[variant as keyof typeof Circle6Variants]
      ?? Circle6Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle6Icon instead. */
export { Circle6Icon as Circle6 };

const Circle7Variants = {
  "default": Circle7IconDefault,
  "light": Circle7IconLight,
  "regular": Circle7IconRegular,
  "thin": Circle7IconThin,
};

export const Circle7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle7Variants[variant as keyof typeof Circle7Variants]
      ?? Circle7Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle7Icon instead. */
export { Circle7Icon as Circle7 };

const Circle8Variants = {
  "default": Circle8IconDefault,
  "light": Circle8IconLight,
  "regular": Circle8IconRegular,
  "thin": Circle8IconThin,
};

export const Circle8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle8Variants[variant as keyof typeof Circle8Variants]
      ?? Circle8Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle8Icon instead. */
export { Circle8Icon as Circle8 };

const Circle9Variants = {
  "default": Circle9IconDefault,
  "light": Circle9IconLight,
  "regular": Circle9IconRegular,
  "thin": Circle9IconThin,
};

export const Circle9Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Circle9Variants[variant as keyof typeof Circle9Variants]
      ?? Circle9Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Circle9Icon instead. */
export { Circle9Icon as Circle9 };

const CircleAVariants = {
  "default": CircleAIconDefault,
  "light": CircleAIconLight,
  "regular": CircleAIconRegular,
  "thin": CircleAIconThin,
};

export const CircleAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleAVariants[variant as keyof typeof CircleAVariants]
      ?? CircleAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleAIcon instead. */
export { CircleAIcon as CircleA };

const CircleAmpersandVariants = {
  "default": CircleAmpersandIconDefault,
  "light": CircleAmpersandIconLight,
  "regular": CircleAmpersandIconRegular,
  "thin": CircleAmpersandIconThin,
};

export const CircleAmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleAmpersandVariants[variant as keyof typeof CircleAmpersandVariants]
      ?? CircleAmpersandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleAmpersandIcon instead. */
export { CircleAmpersandIcon as CircleAmpersand };

const CircleArrowDownLeftVariants = {
  "default": CircleArrowDownLeftIconDefault,
  "light": CircleArrowDownLeftIconLight,
  "regular": CircleArrowDownLeftIconRegular,
  "thin": CircleArrowDownLeftIconThin,
};

export const CircleArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleArrowDownLeftVariants[variant as keyof typeof CircleArrowDownLeftVariants]
      ?? CircleArrowDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleArrowDownLeftIcon instead. */
export { CircleArrowDownLeftIcon as CircleArrowDownLeft };

const CircleArrowDownRightVariants = {
  "default": CircleArrowDownRightIconDefault,
  "light": CircleArrowDownRightIconLight,
  "regular": CircleArrowDownRightIconRegular,
  "thin": CircleArrowDownRightIconThin,
};

export const CircleArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleArrowDownRightVariants[variant as keyof typeof CircleArrowDownRightVariants]
      ?? CircleArrowDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleArrowDownRightIcon instead. */
export { CircleArrowDownRightIcon as CircleArrowDownRight };

const CircleArrowUpLeftVariants = {
  "default": CircleArrowUpLeftIconDefault,
  "light": CircleArrowUpLeftIconLight,
  "regular": CircleArrowUpLeftIconRegular,
  "thin": CircleArrowUpLeftIconThin,
};

export const CircleArrowUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleArrowUpLeftVariants[variant as keyof typeof CircleArrowUpLeftVariants]
      ?? CircleArrowUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleArrowUpLeftIcon instead. */
export { CircleArrowUpLeftIcon as CircleArrowUpLeft };

const CircleArrowUpRightVariants = {
  "default": CircleArrowUpRightIconDefault,
  "light": CircleArrowUpRightIconLight,
  "regular": CircleArrowUpRightIconRegular,
  "thin": CircleArrowUpRightIconThin,
};

export const CircleArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleArrowUpRightVariants[variant as keyof typeof CircleArrowUpRightVariants]
      ?? CircleArrowUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleArrowUpRightIcon instead. */
export { CircleArrowUpRightIcon as CircleArrowUpRight };

const CircleAustralVariants = {
  "default": CircleAustralIconDefault,
  "light": CircleAustralIconLight,
  "regular": CircleAustralIconRegular,
  "thin": CircleAustralIconThin,
};

export const CircleAustralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleAustralVariants[variant as keyof typeof CircleAustralVariants]
      ?? CircleAustralVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleAustralIcon instead. */
export { CircleAustralIcon as CircleAustral };

const CircleAustralianDollarVariants = {
  "default": CircleAustralianDollarIconDefault,
  "light": CircleAustralianDollarIconLight,
  "regular": CircleAustralianDollarIconRegular,
  "thin": CircleAustralianDollarIconThin,
};

export const CircleAustralianDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleAustralianDollarVariants[variant as keyof typeof CircleAustralianDollarVariants]
      ?? CircleAustralianDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleAustralianDollarIcon instead. */
export { CircleAustralianDollarIcon as CircleAustralianDollar };

const CircleBVariants = {
  "default": CircleBIconDefault,
  "light": CircleBIconLight,
  "regular": CircleBIconRegular,
  "thin": CircleBIconThin,
};

export const CircleBIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBVariants[variant as keyof typeof CircleBVariants]
      ?? CircleBVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBIcon instead. */
export { CircleBIcon as CircleB };

const CircleBahtVariants = {
  "default": CircleBahtIconDefault,
  "light": CircleBahtIconLight,
  "regular": CircleBahtIconRegular,
  "thin": CircleBahtIconThin,
};

export const CircleBahtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBahtVariants[variant as keyof typeof CircleBahtVariants]
      ?? CircleBahtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBahtIcon instead. */
export { CircleBahtIcon as CircleBaht };

const CircleBangladeshiTakaVariants = {
  "default": CircleBangladeshiTakaIconDefault,
  "light": CircleBangladeshiTakaIconLight,
  "regular": CircleBangladeshiTakaIconRegular,
  "thin": CircleBangladeshiTakaIconThin,
};

export const CircleBangladeshiTakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBangladeshiTakaVariants[variant as keyof typeof CircleBangladeshiTakaVariants]
      ?? CircleBangladeshiTakaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBangladeshiTakaIcon instead. */
export { CircleBangladeshiTakaIcon as CircleBangladeshiTaka };

const CircleBitcoinVariants = {
  "default": CircleBitcoinIconDefault,
  "light": CircleBitcoinIconLight,
  "regular": CircleBitcoinIconRegular,
  "thin": CircleBitcoinIconThin,
};

export const CircleBitcoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBitcoinVariants[variant as keyof typeof CircleBitcoinVariants]
      ?? CircleBitcoinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBitcoinIcon instead. */
export { CircleBitcoinIcon as CircleBitcoin };

const CircleBoltVariants = {
  "default": CircleBoltIconDefault,
  "light": CircleBoltIconLight,
  "regular": CircleBoltIconRegular,
  "thin": CircleBoltIconThin,
};

export const CircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBoltVariants[variant as keyof typeof CircleBoltVariants]
      ?? CircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBoltIcon instead. */
export { CircleBoltIcon as CircleBolt };

const CircleBrazilianRealVariants = {
  "default": CircleBrazilianRealIconDefault,
  "light": CircleBrazilianRealIconLight,
  "regular": CircleBrazilianRealIconRegular,
  "thin": CircleBrazilianRealIconThin,
};

export const CircleBrazilianRealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleBrazilianRealVariants[variant as keyof typeof CircleBrazilianRealVariants]
      ?? CircleBrazilianRealVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleBrazilianRealIcon instead. */
export { CircleBrazilianRealIcon as CircleBrazilianReal };

const CircleCVariants = {
  "default": CircleCIconDefault,
  "light": CircleCIconLight,
  "regular": CircleCIconRegular,
  "thin": CircleCIconThin,
};

export const CircleCIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleCVariants[variant as keyof typeof CircleCVariants]
      ?? CircleCVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleCIcon instead. */
export { CircleCIcon as CircleC };

const CircleCediVariants = {
  "default": CircleCediIconDefault,
  "light": CircleCediIconLight,
  "regular": CircleCediIconRegular,
  "thin": CircleCediIconThin,
};

export const CircleCediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleCediVariants[variant as keyof typeof CircleCediVariants]
      ?? CircleCediVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleCediIcon instead. */
export { CircleCediIcon as CircleCedi };

const CircleCentVariants = {
  "default": CircleCentIconDefault,
  "light": CircleCentIconLight,
  "regular": CircleCentIconRegular,
  "thin": CircleCentIconThin,
};

export const CircleCentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleCentVariants[variant as keyof typeof CircleCentVariants]
      ?? CircleCentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleCentIcon instead. */
export { CircleCentIcon as CircleCent };

const CircleChfVariants = {
  "default": CircleChfIconDefault,
  "light": CircleChfIconLight,
  "regular": CircleChfIconRegular,
  "thin": CircleChfIconThin,
};

export const CircleChfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleChfVariants[variant as keyof typeof CircleChfVariants]
      ?? CircleChfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleChfIcon instead. */
export { CircleChfIcon as CircleChf };

const CircleColonVariants = {
  "default": CircleColonIconDefault,
  "light": CircleColonIconLight,
  "regular": CircleColonIconRegular,
  "thin": CircleColonIconThin,
};

export const CircleColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleColonVariants[variant as keyof typeof CircleColonVariants]
      ?? CircleColonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleColonIcon instead. */
export { CircleColonIcon as CircleColon };

const CircleCruzeiroVariants = {
  "default": CircleCruzeiroIconDefault,
  "light": CircleCruzeiroIconLight,
  "regular": CircleCruzeiroIconRegular,
  "thin": CircleCruzeiroIconThin,
};

export const CircleCruzeiroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleCruzeiroVariants[variant as keyof typeof CircleCruzeiroVariants]
      ?? CircleCruzeiroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleCruzeiroIcon instead. */
export { CircleCruzeiroIcon as CircleCruzeiro };

const CircleCurrencyVariants = {
  "default": CircleCurrencyIconDefault,
  "light": CircleCurrencyIconLight,
  "regular": CircleCurrencyIconRegular,
  "thin": CircleCurrencyIconThin,
};

export const CircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleCurrencyVariants[variant as keyof typeof CircleCurrencyVariants]
      ?? CircleCurrencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleCurrencyIcon instead. */
export { CircleCurrencyIcon as CircleCurrency };

const CircleDVariants = {
  "default": CircleDIconDefault,
  "light": CircleDIconLight,
  "regular": CircleDIconRegular,
  "thin": CircleDIconThin,
};

export const CircleDIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDVariants[variant as keyof typeof CircleDVariants]
      ?? CircleDVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDIcon instead. */
export { CircleDIcon as CircleD };

const CircleDanishKroneVariants = {
  "default": CircleDanishKroneIconDefault,
  "light": CircleDanishKroneIconLight,
  "regular": CircleDanishKroneIconRegular,
  "thin": CircleDanishKroneIconThin,
};

export const CircleDanishKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDanishKroneVariants[variant as keyof typeof CircleDanishKroneVariants]
      ?? CircleDanishKroneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDanishKroneIcon instead. */
export { CircleDanishKroneIcon as CircleDanishKrone };

const CircleDashedVariants = {
  "default": CircleDashedIconDefault,
  "light": CircleDashedIconLight,
  "regular": CircleDashedIconRegular,
  "thin": CircleDashedIconThin,
};

export const CircleDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDashedVariants[variant as keyof typeof CircleDashedVariants]
      ?? CircleDashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDashedIcon instead. */
export { CircleDashedIcon as CircleDashed };

const CircleDivideVariants = {
  "default": CircleDivideIconDefault,
  "light": CircleDivideIconLight,
  "regular": CircleDivideIconRegular,
  "thin": CircleDivideIconThin,
};

export const CircleDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDivideVariants[variant as keyof typeof CircleDivideVariants]
      ?? CircleDivideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDivideIcon instead. */
export { CircleDivideIcon as CircleDivide };

const CircleDollarVariants = {
  "default": CircleDollarIconDefault,
  "light": CircleDollarIconLight,
  "regular": CircleDollarIconRegular,
  "thin": CircleDollarIconThin,
};

export const CircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDollarVariants[variant as keyof typeof CircleDollarVariants]
      ?? CircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDollarIcon instead. */
export { CircleDollarIcon as CircleDollar };

const CircleDollarToSlotVariants = {
  "default": CircleDollarToSlotIconDefault,
  "light": CircleDollarToSlotIconLight,
  "regular": CircleDollarToSlotIconRegular,
  "thin": CircleDollarToSlotIconThin,
};

export const CircleDollarToSlotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDollarToSlotVariants[variant as keyof typeof CircleDollarToSlotVariants]
      ?? CircleDollarToSlotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDollarToSlotIcon instead. */
export { CircleDollarToSlotIcon as CircleDollarToSlot };

const CircleDongVariants = {
  "default": CircleDongIconDefault,
  "light": CircleDongIconLight,
  "regular": CircleDongIconRegular,
  "thin": CircleDongIconThin,
};

export const CircleDongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDongVariants[variant as keyof typeof CircleDongVariants]
      ?? CircleDongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDongIcon instead. */
export { CircleDongIcon as CircleDong };

const CircleDotVariants = {
  "default": CircleDotIconDefault,
  "light": CircleDotIconLight,
  "regular": CircleDotIconRegular,
  "thin": CircleDotIconThin,
};

export const CircleDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDotVariants[variant as keyof typeof CircleDotVariants]
      ?? CircleDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDotIcon instead. */
export { CircleDotIcon as CircleDot };

const CircleDownLeftVariants = {
  "default": CircleDownLeftIconDefault,
  "light": CircleDownLeftIconLight,
  "regular": CircleDownLeftIconRegular,
  "thin": CircleDownLeftIconThin,
};

export const CircleDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDownLeftVariants[variant as keyof typeof CircleDownLeftVariants]
      ?? CircleDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDownLeftIcon instead. */
export { CircleDownLeftIcon as CircleDownLeft };

const CircleDownRightVariants = {
  "default": CircleDownRightIconDefault,
  "light": CircleDownRightIconLight,
  "regular": CircleDownRightIconRegular,
  "thin": CircleDownRightIconThin,
};

export const CircleDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDownRightVariants[variant as keyof typeof CircleDownRightVariants]
      ?? CircleDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDownRightIcon instead. */
export { CircleDownRightIcon as CircleDownRight };

const CircleEVariants = {
  "default": CircleEIconDefault,
  "light": CircleEIconLight,
  "regular": CircleEIconRegular,
  "thin": CircleEIconThin,
};

export const CircleEIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEVariants[variant as keyof typeof CircleEVariants]
      ?? CircleEVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEIcon instead. */
export { CircleEIcon as CircleE };

const CircleEllipsisVariants = {
  "default": CircleEllipsisIconDefault,
  "light": CircleEllipsisIconLight,
  "regular": CircleEllipsisIconRegular,
  "thin": CircleEllipsisIconThin,
};

export const CircleEllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEllipsisVariants[variant as keyof typeof CircleEllipsisVariants]
      ?? CircleEllipsisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEllipsisIcon instead. */
export { CircleEllipsisIcon as CircleEllipsis };

const CircleEllipsisVerticalVariants = {
  "default": CircleEllipsisVerticalIconDefault,
  "light": CircleEllipsisVerticalIconLight,
  "regular": CircleEllipsisVerticalIconRegular,
  "thin": CircleEllipsisVerticalIconThin,
};

export const CircleEllipsisVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEllipsisVerticalVariants[variant as keyof typeof CircleEllipsisVerticalVariants]
      ?? CircleEllipsisVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEllipsisVerticalIcon instead. */
export { CircleEllipsisVerticalIcon as CircleEllipsisVertical };

const CircleEnvelopeVariants = {
  "default": CircleEnvelopeIconDefault,
  "light": CircleEnvelopeIconLight,
  "regular": CircleEnvelopeIconRegular,
  "thin": CircleEnvelopeIconThin,
};

export const CircleEnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEnvelopeVariants[variant as keyof typeof CircleEnvelopeVariants]
      ?? CircleEnvelopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEnvelopeIcon instead. */
export { CircleEnvelopeIcon as CircleEnvelope };

const CircleEqualsVariants = {
  "default": CircleEqualsIconDefault,
  "light": CircleEqualsIconLight,
  "regular": CircleEqualsIconRegular,
  "thin": CircleEqualsIconThin,
};

export const CircleEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEqualsVariants[variant as keyof typeof CircleEqualsVariants]
      ?? CircleEqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEqualsIcon instead. */
export { CircleEqualsIcon as CircleEquals };

const CircleEuroVariants = {
  "default": CircleEuroIconDefault,
  "light": CircleEuroIconLight,
  "regular": CircleEuroIconRegular,
  "thin": CircleEuroIconThin,
};

export const CircleEuroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEuroVariants[variant as keyof typeof CircleEuroVariants]
      ?? CircleEuroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEuroIcon instead. */
export { CircleEuroIcon as CircleEuro };

const CircleEurozoneVariants = {
  "default": CircleEurozoneIconDefault,
  "light": CircleEurozoneIconLight,
  "regular": CircleEurozoneIconRegular,
  "thin": CircleEurozoneIconThin,
};

export const CircleEurozoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleEurozoneVariants[variant as keyof typeof CircleEurozoneVariants]
      ?? CircleEurozoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleEurozoneIcon instead. */
export { CircleEurozoneIcon as CircleEurozone };

const CircleExclamationVariants = {
  "default": CircleExclamationIconDefault,
  "light": CircleExclamationIconLight,
  "regular": CircleExclamationIconRegular,
  "thin": CircleExclamationIconThin,
};

export const CircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleExclamationVariants[variant as keyof typeof CircleExclamationVariants]
      ?? CircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleExclamationIcon instead. */
export { CircleExclamationIcon as CircleExclamation };

const CircleExclamationCheckVariants = {
  "default": CircleExclamationCheckIconDefault,
  "light": CircleExclamationCheckIconLight,
  "regular": CircleExclamationCheckIconRegular,
  "thin": CircleExclamationCheckIconThin,
};

export const CircleExclamationCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleExclamationCheckVariants[variant as keyof typeof CircleExclamationCheckVariants]
      ?? CircleExclamationCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleExclamationCheckIcon instead. */
export { CircleExclamationCheckIcon as CircleExclamationCheck };

const CircleFVariants = {
  "default": CircleFIconDefault,
  "light": CircleFIconLight,
  "regular": CircleFIconRegular,
  "thin": CircleFIconThin,
};

export const CircleFIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleFVariants[variant as keyof typeof CircleFVariants]
      ?? CircleFVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleFIcon instead. */
export { CircleFIcon as CircleF };

const CircleFlorinVariants = {
  "default": CircleFlorinIconDefault,
  "light": CircleFlorinIconLight,
  "regular": CircleFlorinIconRegular,
  "thin": CircleFlorinIconThin,
};

export const CircleFlorinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleFlorinVariants[variant as keyof typeof CircleFlorinVariants]
      ?? CircleFlorinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleFlorinIcon instead. */
export { CircleFlorinIcon as CircleFlorin };

const CircleFrancVariants = {
  "default": CircleFrancIconDefault,
  "light": CircleFrancIconLight,
  "regular": CircleFrancIconRegular,
  "thin": CircleFrancIconThin,
};

export const CircleFrancIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleFrancVariants[variant as keyof typeof CircleFrancVariants]
      ?? CircleFrancVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleFrancIcon instead. */
export { CircleFrancIcon as CircleFranc };

const CircleGVariants = {
  "default": CircleGIconDefault,
  "light": CircleGIconLight,
  "regular": CircleGIconRegular,
  "thin": CircleGIconThin,
};

export const CircleGIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleGVariants[variant as keyof typeof CircleGVariants]
      ?? CircleGVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleGIcon instead. */
export { CircleGIcon as CircleG };

const CircleGfVariants = {
  "default": CircleGfIconDefault,
  "light": CircleGfIconLight,
  "regular": CircleGfIconRegular,
  "thin": CircleGfIconThin,
};

export const CircleGfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleGfVariants[variant as keyof typeof CircleGfVariants]
      ?? CircleGfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleGfIcon instead. */
export { CircleGfIcon as CircleGf };

const CircleGuaraniVariants = {
  "default": CircleGuaraniIconDefault,
  "light": CircleGuaraniIconLight,
  "regular": CircleGuaraniIconRegular,
  "thin": CircleGuaraniIconThin,
};

export const CircleGuaraniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleGuaraniVariants[variant as keyof typeof CircleGuaraniVariants]
      ?? CircleGuaraniVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleGuaraniIcon instead. */
export { CircleGuaraniIcon as CircleGuarani };

const CircleHVariants = {
  "default": CircleHIconDefault,
  "light": CircleHIconLight,
  "regular": CircleHIconRegular,
  "thin": CircleHIconThin,
};

export const CircleHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHVariants[variant as keyof typeof CircleHVariants]
      ?? CircleHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHIcon instead. */
export { CircleHIcon as CircleH };

const CircleHalfVariants = {
  "default": CircleHalfIconDefault,
  "light": CircleHalfIconLight,
  "regular": CircleHalfIconRegular,
  "thin": CircleHalfIconThin,
};

export const CircleHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHalfVariants[variant as keyof typeof CircleHalfVariants]
      ?? CircleHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHalfIcon instead. */
export { CircleHalfIcon as CircleHalf };

const CircleHalfHorizontalVariants = {
  "default": CircleHalfHorizontalIconDefault,
  "light": CircleHalfHorizontalIconLight,
  "regular": CircleHalfHorizontalIconRegular,
  "thin": CircleHalfHorizontalIconThin,
};

export const CircleHalfHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHalfHorizontalVariants[variant as keyof typeof CircleHalfHorizontalVariants]
      ?? CircleHalfHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHalfHorizontalIcon instead. */
export { CircleHalfHorizontalIcon as CircleHalfHorizontal };

const CircleHalfStrokeHorizontalVariants = {
  "default": CircleHalfStrokeHorizontalIconDefault,
  "light": CircleHalfStrokeHorizontalIconLight,
  "regular": CircleHalfStrokeHorizontalIconRegular,
  "thin": CircleHalfStrokeHorizontalIconThin,
};

export const CircleHalfStrokeHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHalfStrokeHorizontalVariants[variant as keyof typeof CircleHalfStrokeHorizontalVariants]
      ?? CircleHalfStrokeHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHalfStrokeHorizontalIcon instead. */
export { CircleHalfStrokeHorizontalIcon as CircleHalfStrokeHorizontal };

const CircleHeartVariants = {
  "default": CircleHeartIconDefault,
  "light": CircleHeartIconLight,
  "regular": CircleHeartIconRegular,
  "thin": CircleHeartIconThin,
};

export const CircleHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHeartVariants[variant as keyof typeof CircleHeartVariants]
      ?? CircleHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHeartIcon instead. */
export { CircleHeartIcon as CircleHeart };

const CircleHouseVariants = {
  "default": CircleHouseIconDefault,
  "light": CircleHouseIconLight,
  "regular": CircleHouseIconRegular,
  "thin": CircleHouseIconThin,
};

export const CircleHouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHouseVariants[variant as keyof typeof CircleHouseVariants]
      ?? CircleHouseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHouseIcon instead. */
export { CircleHouseIcon as CircleHouse };

const CircleHryvniaVariants = {
  "default": CircleHryvniaIconDefault,
  "light": CircleHryvniaIconLight,
  "regular": CircleHryvniaIconRegular,
  "thin": CircleHryvniaIconThin,
};

export const CircleHryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleHryvniaVariants[variant as keyof typeof CircleHryvniaVariants]
      ?? CircleHryvniaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleHryvniaIcon instead. */
export { CircleHryvniaIcon as CircleHryvnia };

const CircleIVariants = {
  "default": CircleIIconDefault,
  "light": CircleIIconLight,
  "regular": CircleIIconRegular,
  "thin": CircleIIconThin,
};

export const CircleIIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleIVariants[variant as keyof typeof CircleIVariants]
      ?? CircleIVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIIcon instead. */
export { CircleIIcon as CircleI };

const CircleIndianRupeeVariants = {
  "default": CircleIndianRupeeIconDefault,
  "light": CircleIndianRupeeIconLight,
  "regular": CircleIndianRupeeIconRegular,
  "thin": CircleIndianRupeeIconThin,
};

export const CircleIndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleIndianRupeeVariants[variant as keyof typeof CircleIndianRupeeVariants]
      ?? CircleIndianRupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIndianRupeeIcon instead. */
export { CircleIndianRupeeIcon as CircleIndianRupee };

const CircleInfoVariants = {
  "default": CircleInfoIconDefault,
  "light": CircleInfoIconLight,
  "regular": CircleInfoIconRegular,
  "thin": CircleInfoIconThin,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CircleJVariants = {
  "default": CircleJIconDefault,
  "light": CircleJIconLight,
  "regular": CircleJIconRegular,
  "thin": CircleJIconThin,
};

export const CircleJIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleJVariants[variant as keyof typeof CircleJVariants]
      ?? CircleJVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleJIcon instead. */
export { CircleJIcon as CircleJ };

const CircleKVariants = {
  "default": CircleKIconDefault,
  "light": CircleKIconLight,
  "regular": CircleKIconRegular,
  "thin": CircleKIconThin,
};

export const CircleKIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleKVariants[variant as keyof typeof CircleKVariants]
      ?? CircleKVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleKIcon instead. */
export { CircleKIcon as CircleK };

const CircleKipVariants = {
  "default": CircleKipIconDefault,
  "light": CircleKipIconLight,
  "regular": CircleKipIconRegular,
  "thin": CircleKipIconThin,
};

export const CircleKipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleKipVariants[variant as keyof typeof CircleKipVariants]
      ?? CircleKipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleKipIcon instead. */
export { CircleKipIcon as CircleKip };

const CircleLVariants = {
  "default": CircleLIconDefault,
  "light": CircleLIconLight,
  "regular": CircleLIconRegular,
  "thin": CircleLIconThin,
};

export const CircleLIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleLVariants[variant as keyof typeof CircleLVariants]
      ?? CircleLVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleLIcon instead. */
export { CircleLIcon as CircleL };

const CircleLariVariants = {
  "default": CircleLariIconDefault,
  "light": CircleLariIconLight,
  "regular": CircleLariIconRegular,
  "thin": CircleLariIconThin,
};

export const CircleLariIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleLariVariants[variant as keyof typeof CircleLariVariants]
      ?? CircleLariVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleLariIcon instead. */
export { CircleLariIcon as CircleLari };

const CircleLiraVariants = {
  "default": CircleLiraIconDefault,
  "light": CircleLiraIconLight,
  "regular": CircleLiraIconRegular,
  "thin": CircleLiraIconThin,
};

export const CircleLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleLiraVariants[variant as keyof typeof CircleLiraVariants]
      ?? CircleLiraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleLiraIcon instead. */
export { CircleLiraIcon as CircleLira };

const CircleLitecoinVariants = {
  "default": CircleLitecoinIconDefault,
  "light": CircleLitecoinIconLight,
  "regular": CircleLitecoinIconRegular,
  "thin": CircleLitecoinIconThin,
};

export const CircleLitecoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleLitecoinVariants[variant as keyof typeof CircleLitecoinVariants]
      ?? CircleLitecoinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleLitecoinIcon instead. */
export { CircleLitecoinIcon as CircleLitecoin };

const CircleLocationArrowVariants = {
  "default": CircleLocationArrowIconDefault,
  "light": CircleLocationArrowIconLight,
  "regular": CircleLocationArrowIconRegular,
  "thin": CircleLocationArrowIconThin,
};

export const CircleLocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleLocationArrowVariants[variant as keyof typeof CircleLocationArrowVariants]
      ?? CircleLocationArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleLocationArrowIcon instead. */
export { CircleLocationArrowIcon as CircleLocationArrow };

const CircleMVariants = {
  "default": CircleMIconDefault,
  "light": CircleMIconLight,
  "regular": CircleMIconRegular,
  "thin": CircleMIconThin,
};

export const CircleMIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMVariants[variant as keyof typeof CircleMVariants]
      ?? CircleMVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMIcon instead. */
export { CircleMIcon as CircleM };

const CircleMalaysianRinggitVariants = {
  "default": CircleMalaysianRinggitIconDefault,
  "light": CircleMalaysianRinggitIconLight,
  "regular": CircleMalaysianRinggitIconRegular,
  "thin": CircleMalaysianRinggitIconThin,
};

export const CircleMalaysianRinggitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMalaysianRinggitVariants[variant as keyof typeof CircleMalaysianRinggitVariants]
      ?? CircleMalaysianRinggitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMalaysianRinggitIcon instead. */
export { CircleMalaysianRinggitIcon as CircleMalaysianRinggit };

const CircleManatVariants = {
  "default": CircleManatIconDefault,
  "light": CircleManatIconLight,
  "regular": CircleManatIconRegular,
  "thin": CircleManatIconThin,
};

export const CircleManatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleManatVariants[variant as keyof typeof CircleManatVariants]
      ?? CircleManatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleManatIcon instead. */
export { CircleManatIcon as CircleManat };

const CircleMicrophoneVariants = {
  "default": CircleMicrophoneIconDefault,
  "light": CircleMicrophoneIconLight,
  "regular": CircleMicrophoneIconRegular,
  "thin": CircleMicrophoneIconThin,
};

export const CircleMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMicrophoneVariants[variant as keyof typeof CircleMicrophoneVariants]
      ?? CircleMicrophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMicrophoneIcon instead. */
export { CircleMicrophoneIcon as CircleMicrophone };

const CircleMicrophoneLinesVariants = {
  "default": CircleMicrophoneLinesIconDefault,
  "light": CircleMicrophoneLinesIconLight,
  "regular": CircleMicrophoneLinesIconRegular,
  "thin": CircleMicrophoneLinesIconThin,
};

export const CircleMicrophoneLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMicrophoneLinesVariants[variant as keyof typeof CircleMicrophoneLinesVariants]
      ?? CircleMicrophoneLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMicrophoneLinesIcon instead. */
export { CircleMicrophoneLinesIcon as CircleMicrophoneLines };

const CircleMillVariants = {
  "default": CircleMillIconDefault,
  "light": CircleMillIconLight,
  "regular": CircleMillIconRegular,
  "thin": CircleMillIconThin,
};

export const CircleMillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMillVariants[variant as keyof typeof CircleMillVariants]
      ?? CircleMillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMillIcon instead. */
export { CircleMillIcon as CircleMill };

const CircleMinusVariants = {
  "default": CircleMinusIconDefault,
  "light": CircleMinusIconLight,
  "regular": CircleMinusIconRegular,
  "thin": CircleMinusIconThin,
};

export const CircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMinusVariants[variant as keyof typeof CircleMinusVariants]
      ?? CircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMinusIcon instead. */
export { CircleMinusIcon as CircleMinus };

const CircleMoonVariants = {
  "default": CircleMoonIconDefault,
  "light": CircleMoonIconLight,
  "regular": CircleMoonIconRegular,
  "thin": CircleMoonIconThin,
};

export const CircleMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleMoonVariants[variant as keyof typeof CircleMoonVariants]
      ?? CircleMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleMoonIcon instead. */
export { CircleMoonIcon as CircleMoon };

const CircleNVariants = {
  "default": CircleNIconDefault,
  "light": CircleNIconLight,
  "regular": CircleNIconRegular,
  "thin": CircleNIconThin,
};

export const CircleNIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleNVariants[variant as keyof typeof CircleNVariants]
      ?? CircleNVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleNIcon instead. */
export { CircleNIcon as CircleN };

const CircleNairaVariants = {
  "default": CircleNairaIconDefault,
  "light": CircleNairaIconLight,
  "regular": CircleNairaIconRegular,
  "thin": CircleNairaIconThin,
};

export const CircleNairaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleNairaVariants[variant as keyof typeof CircleNairaVariants]
      ?? CircleNairaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleNairaIcon instead. */
export { CircleNairaIcon as CircleNaira };

const CircleNodesVariants = {
  "default": CircleNodesIconDefault,
  "light": CircleNodesIconLight,
  "regular": CircleNodesIconRegular,
  "thin": CircleNodesIconThin,
};

export const CircleNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleNodesVariants[variant as keyof typeof CircleNodesVariants]
      ?? CircleNodesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleNodesIcon instead. */
export { CircleNodesIcon as CircleNodes };

const CircleNorwegianKroneVariants = {
  "default": CircleNorwegianKroneIconDefault,
  "light": CircleNorwegianKroneIconLight,
  "regular": CircleNorwegianKroneIconRegular,
  "thin": CircleNorwegianKroneIconThin,
};

export const CircleNorwegianKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleNorwegianKroneVariants[variant as keyof typeof CircleNorwegianKroneVariants]
      ?? CircleNorwegianKroneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleNorwegianKroneIcon instead. */
export { CircleNorwegianKroneIcon as CircleNorwegianKrone };

const CircleNotchVariants = {
  "light": CircleNotchIconLight,
  "regular": CircleNotchIconRegular,
  "thin": CircleNotchIconThin,
};

export const CircleNotchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleNotchVariants[variant as keyof typeof CircleNotchVariants]
      ?? CircleNotchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleNotchIcon instead. */
export { CircleNotchIcon as CircleNotch };

const CircleOVariants = {
  "default": CircleOIconDefault,
  "light": CircleOIconLight,
  "regular": CircleOIconRegular,
  "thin": CircleOIconThin,
};

export const CircleOIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleOVariants[variant as keyof typeof CircleOVariants]
      ?? CircleOVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleOIcon instead. */
export { CircleOIcon as CircleO };

const CirclePVariants = {
  "default": CirclePIconDefault,
  "light": CirclePIconLight,
  "regular": CirclePIconRegular,
  "thin": CirclePIconThin,
};

export const CirclePIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePVariants[variant as keyof typeof CirclePVariants]
      ?? CirclePVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePIcon instead. */
export { CirclePIcon as CircleP };

const CircleParkingVariants = {
  "default": CircleParkingIconDefault,
  "light": CircleParkingIconLight,
  "regular": CircleParkingIconRegular,
  "thin": CircleParkingIconThin,
};

export const CircleParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleParkingVariants[variant as keyof typeof CircleParkingVariants]
      ?? CircleParkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleParkingIcon instead. */
export { CircleParkingIcon as CircleParking };

const CirclePauseVariants = {
  "default": CirclePauseIconDefault,
  "light": CirclePauseIconLight,
  "regular": CirclePauseIconRegular,
  "thin": CirclePauseIconThin,
};

export const CirclePauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePauseVariants[variant as keyof typeof CirclePauseVariants]
      ?? CirclePauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePauseIcon instead. */
export { CirclePauseIcon as CirclePause };

const CirclePeruvianSolesVariants = {
  "default": CirclePeruvianSolesIconDefault,
  "light": CirclePeruvianSolesIconLight,
  "regular": CirclePeruvianSolesIconRegular,
  "thin": CirclePeruvianSolesIconThin,
};

export const CirclePeruvianSolesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePeruvianSolesVariants[variant as keyof typeof CirclePeruvianSolesVariants]
      ?? CirclePeruvianSolesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePeruvianSolesIcon instead. */
export { CirclePeruvianSolesIcon as CirclePeruvianSoles };

const CirclePesetaVariants = {
  "default": CirclePesetaIconDefault,
  "light": CirclePesetaIconLight,
  "regular": CirclePesetaIconRegular,
  "thin": CirclePesetaIconThin,
};

export const CirclePesetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePesetaVariants[variant as keyof typeof CirclePesetaVariants]
      ?? CirclePesetaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePesetaIcon instead. */
export { CirclePesetaIcon as CirclePeseta };

const CirclePesoVariants = {
  "default": CirclePesoIconDefault,
  "light": CirclePesoIconLight,
  "regular": CirclePesoIconRegular,
  "thin": CirclePesoIconThin,
};

export const CirclePesoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePesoVariants[variant as keyof typeof CirclePesoVariants]
      ?? CirclePesoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePesoIcon instead. */
export { CirclePesoIcon as CirclePeso };

const CirclePhoneVariants = {
  "default": CirclePhoneIconDefault,
  "light": CirclePhoneIconLight,
  "regular": CirclePhoneIconRegular,
  "thin": CirclePhoneIconThin,
};

export const CirclePhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePhoneVariants[variant as keyof typeof CirclePhoneVariants]
      ?? CirclePhoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePhoneIcon instead. */
export { CirclePhoneIcon as CirclePhone };

const CirclePhoneFlipVariants = {
  "default": CirclePhoneFlipIconDefault,
  "light": CirclePhoneFlipIconLight,
  "regular": CirclePhoneFlipIconRegular,
  "thin": CirclePhoneFlipIconThin,
};

export const CirclePhoneFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePhoneFlipVariants[variant as keyof typeof CirclePhoneFlipVariants]
      ?? CirclePhoneFlipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePhoneFlipIcon instead. */
export { CirclePhoneFlipIcon as CirclePhoneFlip };

const CirclePhoneHangupVariants = {
  "default": CirclePhoneHangupIconDefault,
  "light": CirclePhoneHangupIconLight,
  "regular": CirclePhoneHangupIconRegular,
  "thin": CirclePhoneHangupIconThin,
};

export const CirclePhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePhoneHangupVariants[variant as keyof typeof CirclePhoneHangupVariants]
      ?? CirclePhoneHangupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePhoneHangupIcon instead. */
export { CirclePhoneHangupIcon as CirclePhoneHangup };

const CirclePlayVariants = {
  "default": CirclePlayIconDefault,
  "light": CirclePlayIconLight,
  "regular": CirclePlayIconRegular,
  "thin": CirclePlayIconThin,
};

export const CirclePlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePlayVariants[variant as keyof typeof CirclePlayVariants]
      ?? CirclePlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePlayIcon instead. */
export { CirclePlayIcon as CirclePlay };

const CirclePlusVariants = {
  "default": CirclePlusIconDefault,
  "light": CirclePlusIconLight,
  "regular": CirclePlusIconRegular,
  "thin": CirclePlusIconThin,
};

export const CirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePlusVariants[variant as keyof typeof CirclePlusVariants]
      ?? CirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePlusIcon instead. */
export { CirclePlusIcon as CirclePlus };

const CirclePolishZlotyVariants = {
  "default": CirclePolishZlotyIconDefault,
  "light": CirclePolishZlotyIconLight,
  "regular": CirclePolishZlotyIconRegular,
  "thin": CirclePolishZlotyIconThin,
};

export const CirclePolishZlotyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePolishZlotyVariants[variant as keyof typeof CirclePolishZlotyVariants]
      ?? CirclePolishZlotyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePolishZlotyIcon instead. */
export { CirclePolishZlotyIcon as CirclePolishZloty };

const CircleQVariants = {
  "default": CircleQIconDefault,
  "light": CircleQIconLight,
  "regular": CircleQIconRegular,
  "thin": CircleQIconThin,
};

export const CircleQIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQVariants[variant as keyof typeof CircleQVariants]
      ?? CircleQVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQIcon instead. */
export { CircleQIcon as CircleQ };

const CircleQuarterVariants = {
  "default": CircleQuarterIconDefault,
  "light": CircleQuarterIconLight,
  "regular": CircleQuarterIconRegular,
  "thin": CircleQuarterIconThin,
};

export const CircleQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuarterVariants[variant as keyof typeof CircleQuarterVariants]
      ?? CircleQuarterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuarterIcon instead. */
export { CircleQuarterIcon as CircleQuarter };

const CircleQuarterStrokeVariants = {
  "default": CircleQuarterStrokeIconDefault,
  "light": CircleQuarterStrokeIconLight,
  "regular": CircleQuarterStrokeIconRegular,
  "thin": CircleQuarterStrokeIconThin,
};

export const CircleQuarterStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuarterStrokeVariants[variant as keyof typeof CircleQuarterStrokeVariants]
      ?? CircleQuarterStrokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuarterStrokeIcon instead. */
export { CircleQuarterStrokeIcon as CircleQuarterStroke };

const CircleQuartersVariants = {
  "default": CircleQuartersIconDefault,
  "light": CircleQuartersIconLight,
  "regular": CircleQuartersIconRegular,
  "thin": CircleQuartersIconThin,
};

export const CircleQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuartersVariants[variant as keyof typeof CircleQuartersVariants]
      ?? CircleQuartersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuartersIcon instead. */
export { CircleQuartersIcon as CircleQuarters };

const CircleQuestionVariants = {
  "default": CircleQuestionIconDefault,
  "light": CircleQuestionIconLight,
  "regular": CircleQuestionIconRegular,
  "thin": CircleQuestionIconThin,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleRVariants = {
  "default": CircleRIconDefault,
  "light": CircleRIconLight,
  "regular": CircleRIconRegular,
  "thin": CircleRIconThin,
};

export const CircleRIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRVariants[variant as keyof typeof CircleRVariants]
      ?? CircleRVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRIcon instead. */
export { CircleRIcon as CircleR };

const CircleRadiationVariants = {
  "default": CircleRadiationIconDefault,
  "light": CircleRadiationIconLight,
  "regular": CircleRadiationIconRegular,
  "thin": CircleRadiationIconThin,
};

export const CircleRadiationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRadiationVariants[variant as keyof typeof CircleRadiationVariants]
      ?? CircleRadiationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRadiationIcon instead. */
export { CircleRadiationIcon as CircleRadiation };

const CircleRenminbiVariants = {
  "default": CircleRenminbiIconDefault,
  "light": CircleRenminbiIconLight,
  "regular": CircleRenminbiIconRegular,
  "thin": CircleRenminbiIconThin,
};

export const CircleRenminbiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRenminbiVariants[variant as keyof typeof CircleRenminbiVariants]
      ?? CircleRenminbiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRenminbiIcon instead. */
export { CircleRenminbiIcon as CircleRenminbi };

const CircleRubleVariants = {
  "default": CircleRubleIconDefault,
  "light": CircleRubleIconLight,
  "regular": CircleRubleIconRegular,
  "thin": CircleRubleIconThin,
};

export const CircleRubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRubleVariants[variant as keyof typeof CircleRubleVariants]
      ?? CircleRubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRubleIcon instead. */
export { CircleRubleIcon as CircleRuble };

const CircleRupeeVariants = {
  "default": CircleRupeeIconDefault,
  "light": CircleRupeeIconLight,
  "regular": CircleRupeeIconRegular,
  "thin": CircleRupeeIconThin,
};

export const CircleRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRupeeVariants[variant as keyof typeof CircleRupeeVariants]
      ?? CircleRupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRupeeIcon instead. */
export { CircleRupeeIcon as CircleRupee };

const CircleRupiahVariants = {
  "default": CircleRupiahIconDefault,
  "light": CircleRupiahIconLight,
  "regular": CircleRupiahIconRegular,
  "thin": CircleRupiahIconThin,
};

export const CircleRupiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleRupiahVariants[variant as keyof typeof CircleRupiahVariants]
      ?? CircleRupiahVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleRupiahIcon instead. */
export { CircleRupiahIcon as CircleRupiah };

const CircleSVariants = {
  "default": CircleSIconDefault,
  "light": CircleSIconLight,
  "regular": CircleSIconRegular,
  "thin": CircleSIconThin,
};

export const CircleSIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSVariants[variant as keyof typeof CircleSVariants]
      ?? CircleSVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSIcon instead. */
export { CircleSIcon as CircleS };

const CircleShareNodesVariants = {
  "default": CircleShareNodesIconDefault,
  "light": CircleShareNodesIconLight,
  "regular": CircleShareNodesIconRegular,
  "thin": CircleShareNodesIconThin,
};

export const CircleShareNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleShareNodesVariants[variant as keyof typeof CircleShareNodesVariants]
      ?? CircleShareNodesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleShareNodesIcon instead. */
export { CircleShareNodesIcon as CircleShareNodes };

const CircleShekelVariants = {
  "default": CircleShekelIconDefault,
  "light": CircleShekelIconLight,
  "regular": CircleShekelIconRegular,
  "thin": CircleShekelIconThin,
};

export const CircleShekelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleShekelVariants[variant as keyof typeof CircleShekelVariants]
      ?? CircleShekelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleShekelIcon instead. */
export { CircleShekelIcon as CircleShekel };

const CircleSmallVariants = {
  "light": CircleSmallIconLight,
  "regular": CircleSmallIconRegular,
  "thin": CircleSmallIconThin,
};

export const CircleSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSmallVariants[variant as keyof typeof CircleSmallVariants]
      ?? CircleSmallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSmallIcon instead. */
export { CircleSmallIcon as CircleSmall };

const CircleSortVariants = {
  "default": CircleSortIconDefault,
  "light": CircleSortIconLight,
  "regular": CircleSortIconRegular,
  "thin": CircleSortIconThin,
};

export const CircleSortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSortVariants[variant as keyof typeof CircleSortVariants]
      ?? CircleSortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSortIcon instead. */
export { CircleSortIcon as CircleSort };

const CircleSortDownVariants = {
  "default": CircleSortDownIconDefault,
  "light": CircleSortDownIconLight,
  "regular": CircleSortDownIconRegular,
  "thin": CircleSortDownIconThin,
};

export const CircleSortDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSortDownVariants[variant as keyof typeof CircleSortDownVariants]
      ?? CircleSortDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSortDownIcon instead. */
export { CircleSortDownIcon as CircleSortDown };

const CircleSortUpVariants = {
  "default": CircleSortUpIconDefault,
  "light": CircleSortUpIconLight,
  "regular": CircleSortUpIconRegular,
  "thin": CircleSortUpIconThin,
};

export const CircleSortUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSortUpVariants[variant as keyof typeof CircleSortUpVariants]
      ?? CircleSortUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSortUpIcon instead. */
export { CircleSortUpIcon as CircleSortUp };

const CircleStarVariants = {
  "default": CircleStarIconDefault,
  "light": CircleStarIconLight,
  "regular": CircleStarIconRegular,
  "thin": CircleStarIconThin,
};

export const CircleStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleStarVariants[variant as keyof typeof CircleStarVariants]
      ?? CircleStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleStarIcon instead. */
export { CircleStarIcon as CircleStar };

const CircleSterlingVariants = {
  "default": CircleSterlingIconDefault,
  "light": CircleSterlingIconLight,
  "regular": CircleSterlingIconRegular,
  "thin": CircleSterlingIconThin,
};

export const CircleSterlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSterlingVariants[variant as keyof typeof CircleSterlingVariants]
      ?? CircleSterlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSterlingIcon instead. */
export { CircleSterlingIcon as CircleSterling };

const CircleStopVariants = {
  "default": CircleStopIconDefault,
  "light": CircleStopIconLight,
  "regular": CircleStopIconRegular,
  "thin": CircleStopIconThin,
};

export const CircleStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleStopVariants[variant as keyof typeof CircleStopVariants]
      ?? CircleStopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleStopIcon instead. */
export { CircleStopIcon as CircleStop };

const CircleSwedishKronaVariants = {
  "default": CircleSwedishKronaIconDefault,
  "light": CircleSwedishKronaIconLight,
  "regular": CircleSwedishKronaIconRegular,
  "thin": CircleSwedishKronaIconThin,
};

export const CircleSwedishKronaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleSwedishKronaVariants[variant as keyof typeof CircleSwedishKronaVariants]
      ?? CircleSwedishKronaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleSwedishKronaIcon instead. */
export { CircleSwedishKronaIcon as CircleSwedishKrona };

const CircleTVariants = {
  "default": CircleTIconDefault,
  "light": CircleTIconLight,
  "regular": CircleTIconRegular,
  "thin": CircleTIconThin,
};

export const CircleTIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleTVariants[variant as keyof typeof CircleTVariants]
      ?? CircleTVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleTIcon instead. */
export { CircleTIcon as CircleT };

const CircleTengeVariants = {
  "default": CircleTengeIconDefault,
  "light": CircleTengeIconLight,
  "regular": CircleTengeIconRegular,
  "thin": CircleTengeIconThin,
};

export const CircleTengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleTengeVariants[variant as keyof typeof CircleTengeVariants]
      ?? CircleTengeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleTengeIcon instead. */
export { CircleTengeIcon as CircleTenge };

const CircleThreeQuartersVariants = {
  "default": CircleThreeQuartersIconDefault,
  "light": CircleThreeQuartersIconLight,
  "regular": CircleThreeQuartersIconRegular,
  "thin": CircleThreeQuartersIconThin,
};

export const CircleThreeQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleThreeQuartersVariants[variant as keyof typeof CircleThreeQuartersVariants]
      ?? CircleThreeQuartersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleThreeQuartersIcon instead. */
export { CircleThreeQuartersIcon as CircleThreeQuarters };

const CircleThreeQuartersStrokeVariants = {
  "default": CircleThreeQuartersStrokeIconDefault,
  "light": CircleThreeQuartersStrokeIconLight,
  "regular": CircleThreeQuartersStrokeIconRegular,
  "thin": CircleThreeQuartersStrokeIconThin,
};

export const CircleThreeQuartersStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleThreeQuartersStrokeVariants[variant as keyof typeof CircleThreeQuartersStrokeVariants]
      ?? CircleThreeQuartersStrokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleThreeQuartersStrokeIcon instead. */
export { CircleThreeQuartersStrokeIcon as CircleThreeQuartersStroke };

const CircleTrashVariants = {
  "default": CircleTrashIconDefault,
  "light": CircleTrashIconLight,
  "regular": CircleTrashIconRegular,
  "thin": CircleTrashIconThin,
};

export const CircleTrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleTrashVariants[variant as keyof typeof CircleTrashVariants]
      ?? CircleTrashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleTrashIcon instead. */
export { CircleTrashIcon as CircleTrash };

const CircleTugrikVariants = {
  "default": CircleTugrikIconDefault,
  "light": CircleTugrikIconLight,
  "regular": CircleTugrikIconRegular,
  "thin": CircleTugrikIconThin,
};

export const CircleTugrikIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleTugrikVariants[variant as keyof typeof CircleTugrikVariants]
      ?? CircleTugrikVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleTugrikIcon instead. */
export { CircleTugrikIcon as CircleTugrik };

const CircleTurkishLiraVariants = {
  "default": CircleTurkishLiraIconDefault,
  "light": CircleTurkishLiraIconLight,
  "regular": CircleTurkishLiraIconRegular,
  "thin": CircleTurkishLiraIconThin,
};

export const CircleTurkishLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleTurkishLiraVariants[variant as keyof typeof CircleTurkishLiraVariants]
      ?? CircleTurkishLiraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleTurkishLiraIcon instead. */
export { CircleTurkishLiraIcon as CircleTurkishLira };

const CircleUVariants = {
  "default": CircleUIconDefault,
  "light": CircleUIconLight,
  "regular": CircleUIconRegular,
  "thin": CircleUIconThin,
};

export const CircleUIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUVariants[variant as keyof typeof CircleUVariants]
      ?? CircleUVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUIcon instead. */
export { CircleUIcon as CircleU };

const CircleUpLeftVariants = {
  "default": CircleUpLeftIconDefault,
  "light": CircleUpLeftIconLight,
  "regular": CircleUpLeftIconRegular,
  "thin": CircleUpLeftIconThin,
};

export const CircleUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUpLeftVariants[variant as keyof typeof CircleUpLeftVariants]
      ?? CircleUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUpLeftIcon instead. */
export { CircleUpLeftIcon as CircleUpLeft };

const CircleUpRightVariants = {
  "default": CircleUpRightIconDefault,
  "light": CircleUpRightIconLight,
  "regular": CircleUpRightIconRegular,
  "thin": CircleUpRightIconThin,
};

export const CircleUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUpRightVariants[variant as keyof typeof CircleUpRightVariants]
      ?? CircleUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUpRightIcon instead. */
export { CircleUpRightIcon as CircleUpRight };

const CircleUserVariants = {
  "default": CircleUserIconDefault,
  "light": CircleUserIconLight,
  "regular": CircleUserIconRegular,
  "thin": CircleUserIconThin,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const CircleUserCircleCheckVariants = {
  "default": CircleUserCircleCheckIconDefault,
  "light": CircleUserCircleCheckIconLight,
  "regular": CircleUserCircleCheckIconRegular,
  "thin": CircleUserCircleCheckIconThin,
};

export const CircleUserCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleCheckVariants[variant as keyof typeof CircleUserCircleCheckVariants]
      ?? CircleUserCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleCheckIcon instead. */
export { CircleUserCircleCheckIcon as CircleUserCircleCheck };

const CircleUserCircleExclamationVariants = {
  "default": CircleUserCircleExclamationIconDefault,
  "light": CircleUserCircleExclamationIconLight,
  "regular": CircleUserCircleExclamationIconRegular,
  "thin": CircleUserCircleExclamationIconThin,
};

export const CircleUserCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleExclamationVariants[variant as keyof typeof CircleUserCircleExclamationVariants]
      ?? CircleUserCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleExclamationIcon instead. */
export { CircleUserCircleExclamationIcon as CircleUserCircleExclamation };

const CircleUserCircleMinusVariants = {
  "default": CircleUserCircleMinusIconDefault,
  "light": CircleUserCircleMinusIconLight,
  "regular": CircleUserCircleMinusIconRegular,
  "thin": CircleUserCircleMinusIconThin,
};

export const CircleUserCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleMinusVariants[variant as keyof typeof CircleUserCircleMinusVariants]
      ?? CircleUserCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleMinusIcon instead. */
export { CircleUserCircleMinusIcon as CircleUserCircleMinus };

const CircleUserCircleMoonVariants = {
  "default": CircleUserCircleMoonIconDefault,
  "light": CircleUserCircleMoonIconLight,
  "regular": CircleUserCircleMoonIconRegular,
  "thin": CircleUserCircleMoonIconThin,
};

export const CircleUserCircleMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleMoonVariants[variant as keyof typeof CircleUserCircleMoonVariants]
      ?? CircleUserCircleMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleMoonIcon instead. */
export { CircleUserCircleMoonIcon as CircleUserCircleMoon };

const CircleUserCirclePlusVariants = {
  "default": CircleUserCirclePlusIconDefault,
  "light": CircleUserCirclePlusIconLight,
  "regular": CircleUserCirclePlusIconRegular,
  "thin": CircleUserCirclePlusIconThin,
};

export const CircleUserCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCirclePlusVariants[variant as keyof typeof CircleUserCirclePlusVariants]
      ?? CircleUserCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCirclePlusIcon instead. */
export { CircleUserCirclePlusIcon as CircleUserCirclePlus };

const CircleUserCircleQuestionVariants = {
  "default": CircleUserCircleQuestionIconDefault,
  "light": CircleUserCircleQuestionIconLight,
  "regular": CircleUserCircleQuestionIconRegular,
  "thin": CircleUserCircleQuestionIconThin,
};

export const CircleUserCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleQuestionVariants[variant as keyof typeof CircleUserCircleQuestionVariants]
      ?? CircleUserCircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleQuestionIcon instead. */
export { CircleUserCircleQuestionIcon as CircleUserCircleQuestion };

const CircleUserCircleUserVariants = {
  "default": CircleUserCircleUserIconDefault,
  "light": CircleUserCircleUserIconLight,
  "regular": CircleUserCircleUserIconRegular,
  "thin": CircleUserCircleUserIconThin,
};

export const CircleUserCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleUserVariants[variant as keyof typeof CircleUserCircleUserVariants]
      ?? CircleUserCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleUserIcon instead. */
export { CircleUserCircleUserIcon as CircleUserCircleUser };

const CircleUserCircleXmarkVariants = {
  "default": CircleUserCircleXmarkIconDefault,
  "light": CircleUserCircleXmarkIconLight,
  "regular": CircleUserCircleXmarkIconRegular,
  "thin": CircleUserCircleXmarkIconThin,
};

export const CircleUserCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserCircleXmarkVariants[variant as keyof typeof CircleUserCircleXmarkVariants]
      ?? CircleUserCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserCircleXmarkIcon instead. */
export { CircleUserCircleXmarkIcon as CircleUserCircleXmark };

const CircleUserClockVariants = {
  "default": CircleUserClockIconDefault,
  "light": CircleUserClockIconLight,
  "regular": CircleUserClockIconRegular,
  "thin": CircleUserClockIconThin,
};

export const CircleUserClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserClockVariants[variant as keyof typeof CircleUserClockVariants]
      ?? CircleUserClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserClockIcon instead. */
export { CircleUserClockIcon as CircleUserClock };

const CircleVVariants = {
  "default": CircleVIconDefault,
  "light": CircleVIconLight,
  "regular": CircleVIconRegular,
  "thin": CircleVIconThin,
};

export const CircleVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVVariants[variant as keyof typeof CircleVVariants]
      ?? CircleVVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleVIcon instead. */
export { CircleVIcon as CircleV };

const CircleVideoVariants = {
  "default": CircleVideoIconDefault,
  "light": CircleVideoIconLight,
  "regular": CircleVideoIconRegular,
  "thin": CircleVideoIconThin,
};

export const CircleVideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVideoVariants[variant as keyof typeof CircleVideoVariants]
      ?? CircleVideoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleVideoIcon instead. */
export { CircleVideoIcon as CircleVideo };

const CircleWVariants = {
  "default": CircleWIconDefault,
  "light": CircleWIconLight,
  "regular": CircleWIconRegular,
  "thin": CircleWIconThin,
};

export const CircleWIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleWVariants[variant as keyof typeof CircleWVariants]
      ?? CircleWVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleWIcon instead. */
export { CircleWIcon as CircleW };

const CircleWaveformLinesVariants = {
  "default": CircleWaveformLinesIconDefault,
  "light": CircleWaveformLinesIconLight,
  "regular": CircleWaveformLinesIconRegular,
  "thin": CircleWaveformLinesIconThin,
};

export const CircleWaveformLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleWaveformLinesVariants[variant as keyof typeof CircleWaveformLinesVariants]
      ?? CircleWaveformLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleWaveformLinesIcon instead. */
export { CircleWaveformLinesIcon as CircleWaveformLines };

const CircleWifiVariants = {
  "default": CircleWifiIconDefault,
  "light": CircleWifiIconLight,
  "regular": CircleWifiIconRegular,
  "thin": CircleWifiIconThin,
};

export const CircleWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleWifiVariants[variant as keyof typeof CircleWifiVariants]
      ?? CircleWifiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleWifiIcon instead. */
export { CircleWifiIcon as CircleWifi };

const CircleWifiCircleWifiVariants = {
  "default": CircleWifiCircleWifiIconDefault,
  "light": CircleWifiCircleWifiIconLight,
  "regular": CircleWifiCircleWifiIconRegular,
  "thin": CircleWifiCircleWifiIconThin,
};

export const CircleWifiCircleWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleWifiCircleWifiVariants[variant as keyof typeof CircleWifiCircleWifiVariants]
      ?? CircleWifiCircleWifiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleWifiCircleWifiIcon instead. */
export { CircleWifiCircleWifiIcon as CircleWifiCircleWifi };

const CircleWonVariants = {
  "default": CircleWonIconDefault,
  "light": CircleWonIconLight,
  "regular": CircleWonIconRegular,
  "thin": CircleWonIconThin,
};

export const CircleWonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleWonVariants[variant as keyof typeof CircleWonVariants]
      ?? CircleWonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleWonIcon instead. */
export { CircleWonIcon as CircleWon };

const CircleXVariants = {
  "default": CircleXIconDefault,
  "light": CircleXIconLight,
  "regular": CircleXIconRegular,
  "thin": CircleXIconThin,
};

export const CircleXIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleXVariants[variant as keyof typeof CircleXVariants]
      ?? CircleXVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleXIcon instead. */
export { CircleXIcon as CircleX };

const CircleXmarkVariants = {
  "default": CircleXmarkIconDefault,
  "light": CircleXmarkIconLight,
  "regular": CircleXmarkIconRegular,
  "thin": CircleXmarkIconThin,
};

export const CircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleXmarkVariants[variant as keyof typeof CircleXmarkVariants]
      ?? CircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleXmarkIcon instead. */
export { CircleXmarkIcon as CircleXmark };

const CircleYVariants = {
  "default": CircleYIconDefault,
  "light": CircleYIconLight,
  "regular": CircleYIconRegular,
  "thin": CircleYIconThin,
};

export const CircleYIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleYVariants[variant as keyof typeof CircleYVariants]
      ?? CircleYVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleYIcon instead. */
export { CircleYIcon as CircleY };

const CircleYenVariants = {
  "default": CircleYenIconDefault,
  "light": CircleYenIconLight,
  "regular": CircleYenIconRegular,
  "thin": CircleYenIconThin,
};

export const CircleYenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleYenVariants[variant as keyof typeof CircleYenVariants]
      ?? CircleYenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleYenIcon instead. */
export { CircleYenIcon as CircleYen };

const CircleZVariants = {
  "default": CircleZIconDefault,
  "light": CircleZIconLight,
  "regular": CircleZIconRegular,
  "thin": CircleZIconThin,
};

export const CircleZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleZVariants[variant as keyof typeof CircleZVariants]
      ?? CircleZVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleZIcon instead. */
export { CircleZIcon as CircleZ };

const CircleaporeDollarVariants = {
  "default": CircleaporeDollarIconDefault,
  "light": CircleaporeDollarIconLight,
  "regular": CircleaporeDollarIconRegular,
  "thin": CircleaporeDollarIconThin,
};

export const CircleaporeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleaporeDollarVariants[variant as keyof typeof CircleaporeDollarVariants]
      ?? CircleaporeDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleaporeDollarIcon instead. */
export { CircleaporeDollarIcon as CircleaporeDollar };

const CirclesOverlapVariants = {
  "default": CirclesOverlapIconDefault,
  "light": CirclesOverlapIconLight,
  "regular": CirclesOverlapIconRegular,
  "thin": CirclesOverlapIconThin,
};

export const CirclesOverlapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclesOverlapVariants[variant as keyof typeof CirclesOverlapVariants]
      ?? CirclesOverlapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclesOverlapIcon instead. */
export { CirclesOverlapIcon as CirclesOverlap };

const CirclesOverlap3Variants = {
  "default": CirclesOverlap3IconDefault,
  "light": CirclesOverlap3IconLight,
  "regular": CirclesOverlap3IconRegular,
  "thin": CirclesOverlap3IconThin,
};

export const CirclesOverlap3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclesOverlap3Variants[variant as keyof typeof CirclesOverlap3Variants]
      ?? CirclesOverlap3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclesOverlap3Icon instead. */
export { CirclesOverlap3Icon as CirclesOverlap3 };

const CitrusVariants = {
  "default": CitrusIconDefault,
  "light": CitrusIconLight,
  "regular": CitrusIconRegular,
  "thin": CitrusIconThin,
};

export const CitrusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CitrusVariants[variant as keyof typeof CitrusVariants]
      ?? CitrusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CitrusIcon instead. */
export { CitrusIcon as Citrus };

const CitrusSliceVariants = {
  "default": CitrusSliceIconDefault,
  "light": CitrusSliceIconLight,
  "regular": CitrusSliceIconRegular,
  "thin": CitrusSliceIconThin,
};

export const CitrusSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CitrusSliceVariants[variant as keyof typeof CitrusSliceVariants]
      ?? CitrusSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CitrusSliceIcon instead. */
export { CitrusSliceIcon as CitrusSlice };

const CityVariants = {
  "default": CityIconDefault,
  "light": CityIconLight,
  "regular": CityIconRegular,
  "thin": CityIconThin,
};

export const CityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CityVariants[variant as keyof typeof CityVariants]
      ?? CityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CityIcon instead. */
export { CityIcon as City };

const ClapperboardVariants = {
  "default": ClapperboardIconDefault,
  "light": ClapperboardIconLight,
  "regular": ClapperboardIconRegular,
  "thin": ClapperboardIconThin,
};

export const ClapperboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClapperboardVariants[variant as keyof typeof ClapperboardVariants]
      ?? ClapperboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClapperboardIcon instead. */
export { ClapperboardIcon as Clapperboard };

const ClapperboardPlayVariants = {
  "default": ClapperboardPlayIconDefault,
  "light": ClapperboardPlayIconLight,
  "regular": ClapperboardPlayIconRegular,
  "thin": ClapperboardPlayIconThin,
};

export const ClapperboardPlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClapperboardPlayVariants[variant as keyof typeof ClapperboardPlayVariants]
      ?? ClapperboardPlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClapperboardPlayIcon instead. */
export { ClapperboardPlayIcon as ClapperboardPlay };

const ClarinetVariants = {
  "default": ClarinetIconDefault,
  "light": ClarinetIconLight,
  "regular": ClarinetIconRegular,
  "thin": ClarinetIconThin,
};

export const ClarinetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClarinetVariants[variant as keyof typeof ClarinetVariants]
      ?? ClarinetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClarinetIcon instead. */
export { ClarinetIcon as Clarinet };

const ClawMarksVariants = {
  "default": ClawMarksIconDefault,
  "light": ClawMarksIconLight,
  "regular": ClawMarksIconRegular,
  "thin": ClawMarksIconThin,
};

export const ClawMarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClawMarksVariants[variant as keyof typeof ClawMarksVariants]
      ?? ClawMarksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClawMarksIcon instead. */
export { ClawMarksIcon as ClawMarks };

const ClinicMedicalVariants = {
  "default": ClinicMedicalIconDefault,
  "light": ClinicMedicalIconLight,
  "regular": ClinicMedicalIconRegular,
  "thin": ClinicMedicalIconThin,
};

export const ClinicMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClinicMedicalVariants[variant as keyof typeof ClinicMedicalVariants]
      ?? ClinicMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClinicMedicalIcon instead. */
export { ClinicMedicalIcon as ClinicMedical };

const ClipboardVariants = {
  "default": ClipboardIconDefault,
  "light": ClipboardIconLight,
  "regular": ClipboardIconRegular,
  "thin": ClipboardIconThin,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClipboardCheckVariants = {
  "default": ClipboardCheckIconDefault,
  "light": ClipboardCheckIconLight,
  "regular": ClipboardCheckIconRegular,
  "thin": ClipboardCheckIconThin,
};

export const ClipboardCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardCheckVariants[variant as keyof typeof ClipboardCheckVariants]
      ?? ClipboardCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardCheckIcon instead. */
export { ClipboardCheckIcon as ClipboardCheck };

const ClipboardClockVariants = {
  "default": ClipboardClockIconDefault,
  "light": ClipboardClockIconLight,
  "regular": ClipboardClockIconRegular,
  "thin": ClipboardClockIconThin,
};

export const ClipboardClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardClockVariants[variant as keyof typeof ClipboardClockVariants]
      ?? ClipboardClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardClockIcon instead. */
export { ClipboardClockIcon as ClipboardClock };

const ClipboardExclamationVariants = {
  "default": ClipboardExclamationIconDefault,
  "light": ClipboardExclamationIconLight,
  "regular": ClipboardExclamationIconRegular,
  "thin": ClipboardExclamationIconThin,
};

export const ClipboardExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardExclamationVariants[variant as keyof typeof ClipboardExclamationVariants]
      ?? ClipboardExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardExclamationIcon instead. */
export { ClipboardExclamationIcon as ClipboardExclamation };

const ClipboardListVariants = {
  "default": ClipboardListIconDefault,
  "light": ClipboardListIconLight,
  "regular": ClipboardListIconRegular,
  "thin": ClipboardListIconThin,
};

export const ClipboardListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardListVariants[variant as keyof typeof ClipboardListVariants]
      ?? ClipboardListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardListIcon instead. */
export { ClipboardListIcon as ClipboardList };

const ClipboardListCheckVariants = {
  "default": ClipboardListCheckIconDefault,
  "light": ClipboardListCheckIconLight,
  "regular": ClipboardListCheckIconRegular,
  "thin": ClipboardListCheckIconThin,
};

export const ClipboardListCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardListCheckVariants[variant as keyof typeof ClipboardListCheckVariants]
      ?? ClipboardListCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardListCheckIcon instead. */
export { ClipboardListCheckIcon as ClipboardListCheck };

const ClipboardMedicalVariants = {
  "default": ClipboardMedicalIconDefault,
  "light": ClipboardMedicalIconLight,
  "regular": ClipboardMedicalIconRegular,
  "thin": ClipboardMedicalIconThin,
};

export const ClipboardMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardMedicalVariants[variant as keyof typeof ClipboardMedicalVariants]
      ?? ClipboardMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardMedicalIcon instead. */
export { ClipboardMedicalIcon as ClipboardMedical };

const ClipboardPrescriptionVariants = {
  "default": ClipboardPrescriptionIconDefault,
  "light": ClipboardPrescriptionIconLight,
  "regular": ClipboardPrescriptionIconRegular,
  "thin": ClipboardPrescriptionIconThin,
};

export const ClipboardPrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardPrescriptionVariants[variant as keyof typeof ClipboardPrescriptionVariants]
      ?? ClipboardPrescriptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardPrescriptionIcon instead. */
export { ClipboardPrescriptionIcon as ClipboardPrescription };

const ClipboardQuestionVariants = {
  "default": ClipboardQuestionIconDefault,
  "light": ClipboardQuestionIconLight,
  "regular": ClipboardQuestionIconRegular,
  "thin": ClipboardQuestionIconThin,
};

export const ClipboardQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardQuestionVariants[variant as keyof typeof ClipboardQuestionVariants]
      ?? ClipboardQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardQuestionIcon instead. */
export { ClipboardQuestionIcon as ClipboardQuestion };

const ClipboardUserVariants = {
  "default": ClipboardUserIconDefault,
  "light": ClipboardUserIconLight,
  "regular": ClipboardUserIconRegular,
  "thin": ClipboardUserIconThin,
};

export const ClipboardUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardUserVariants[variant as keyof typeof ClipboardUserVariants]
      ?? ClipboardUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardUserIcon instead. */
export { ClipboardUserIcon as ClipboardUser };

const ClockVariants = {
  "default": ClockIconDefault,
  "light": ClockIconLight,
  "regular": ClockIconRegular,
  "thin": ClockIconThin,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const ClockDeskVariants = {
  "default": ClockDeskIconDefault,
  "light": ClockDeskIconLight,
  "regular": ClockDeskIconRegular,
  "thin": ClockDeskIconThin,
};

export const ClockDeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockDeskVariants[variant as keyof typeof ClockDeskVariants]
      ?? ClockDeskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockDeskIcon instead. */
export { ClockDeskIcon as ClockDesk };

const ClockEightVariants = {
  "default": ClockEightIconDefault,
  "light": ClockEightIconLight,
  "regular": ClockEightIconRegular,
  "thin": ClockEightIconThin,
};

export const ClockEightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockEightVariants[variant as keyof typeof ClockEightVariants]
      ?? ClockEightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockEightIcon instead. */
export { ClockEightIcon as ClockEight };

const ClockEightThirtyVariants = {
  "default": ClockEightThirtyIconDefault,
  "light": ClockEightThirtyIconLight,
  "regular": ClockEightThirtyIconRegular,
  "thin": ClockEightThirtyIconThin,
};

export const ClockEightThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockEightThirtyVariants[variant as keyof typeof ClockEightThirtyVariants]
      ?? ClockEightThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockEightThirtyIcon instead. */
export { ClockEightThirtyIcon as ClockEightThirty };

const ClockElevenVariants = {
  "default": ClockElevenIconDefault,
  "light": ClockElevenIconLight,
  "regular": ClockElevenIconRegular,
  "thin": ClockElevenIconThin,
};

export const ClockElevenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockElevenVariants[variant as keyof typeof ClockElevenVariants]
      ?? ClockElevenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockElevenIcon instead. */
export { ClockElevenIcon as ClockEleven };

const ClockElevenThirtyVariants = {
  "default": ClockElevenThirtyIconDefault,
  "light": ClockElevenThirtyIconLight,
  "regular": ClockElevenThirtyIconRegular,
  "thin": ClockElevenThirtyIconThin,
};

export const ClockElevenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockElevenThirtyVariants[variant as keyof typeof ClockElevenThirtyVariants]
      ?? ClockElevenThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockElevenThirtyIcon instead. */
export { ClockElevenThirtyIcon as ClockElevenThirty };

const ClockFiveVariants = {
  "default": ClockFiveIconDefault,
  "light": ClockFiveIconLight,
  "regular": ClockFiveIconRegular,
  "thin": ClockFiveIconThin,
};

export const ClockFiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockFiveVariants[variant as keyof typeof ClockFiveVariants]
      ?? ClockFiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockFiveIcon instead. */
export { ClockFiveIcon as ClockFive };

const ClockFiveThirtyVariants = {
  "default": ClockFiveThirtyIconDefault,
  "light": ClockFiveThirtyIconLight,
  "regular": ClockFiveThirtyIconRegular,
  "thin": ClockFiveThirtyIconThin,
};

export const ClockFiveThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockFiveThirtyVariants[variant as keyof typeof ClockFiveThirtyVariants]
      ?? ClockFiveThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockFiveThirtyIcon instead. */
export { ClockFiveThirtyIcon as ClockFiveThirty };

const ClockFourThirtyVariants = {
  "default": ClockFourThirtyIconDefault,
  "light": ClockFourThirtyIconLight,
  "regular": ClockFourThirtyIconRegular,
  "thin": ClockFourThirtyIconThin,
};

export const ClockFourThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockFourThirtyVariants[variant as keyof typeof ClockFourThirtyVariants]
      ?? ClockFourThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockFourThirtyIcon instead. */
export { ClockFourThirtyIcon as ClockFourThirty };

const ClockNineVariants = {
  "default": ClockNineIconDefault,
  "light": ClockNineIconLight,
  "regular": ClockNineIconRegular,
  "thin": ClockNineIconThin,
};

export const ClockNineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockNineVariants[variant as keyof typeof ClockNineVariants]
      ?? ClockNineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockNineIcon instead. */
export { ClockNineIcon as ClockNine };

const ClockNineThirtyVariants = {
  "default": ClockNineThirtyIconDefault,
  "light": ClockNineThirtyIconLight,
  "regular": ClockNineThirtyIconRegular,
  "thin": ClockNineThirtyIconThin,
};

export const ClockNineThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockNineThirtyVariants[variant as keyof typeof ClockNineThirtyVariants]
      ?? ClockNineThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockNineThirtyIcon instead. */
export { ClockNineThirtyIcon as ClockNineThirty };

const ClockOneVariants = {
  "default": ClockOneIconDefault,
  "light": ClockOneIconLight,
  "regular": ClockOneIconRegular,
  "thin": ClockOneIconThin,
};

export const ClockOneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockOneVariants[variant as keyof typeof ClockOneVariants]
      ?? ClockOneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockOneIcon instead. */
export { ClockOneIcon as ClockOne };

const ClockOneThirtyVariants = {
  "default": ClockOneThirtyIconDefault,
  "light": ClockOneThirtyIconLight,
  "regular": ClockOneThirtyIconRegular,
  "thin": ClockOneThirtyIconThin,
};

export const ClockOneThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockOneThirtyVariants[variant as keyof typeof ClockOneThirtyVariants]
      ?? ClockOneThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockOneThirtyIcon instead. */
export { ClockOneThirtyIcon as ClockOneThirty };

const ClockRotateLeftVariants = {
  "default": ClockRotateLeftIconDefault,
  "light": ClockRotateLeftIconLight,
  "regular": ClockRotateLeftIconRegular,
  "thin": ClockRotateLeftIconThin,
};

export const ClockRotateLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockRotateLeftVariants[variant as keyof typeof ClockRotateLeftVariants]
      ?? ClockRotateLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockRotateLeftIcon instead. */
export { ClockRotateLeftIcon as ClockRotateLeft };

const ClockSevenVariants = {
  "default": ClockSevenIconDefault,
  "light": ClockSevenIconLight,
  "regular": ClockSevenIconRegular,
  "thin": ClockSevenIconThin,
};

export const ClockSevenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockSevenVariants[variant as keyof typeof ClockSevenVariants]
      ?? ClockSevenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockSevenIcon instead. */
export { ClockSevenIcon as ClockSeven };

const ClockSevenThirtyVariants = {
  "default": ClockSevenThirtyIconDefault,
  "light": ClockSevenThirtyIconLight,
  "regular": ClockSevenThirtyIconRegular,
  "thin": ClockSevenThirtyIconThin,
};

export const ClockSevenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockSevenThirtyVariants[variant as keyof typeof ClockSevenThirtyVariants]
      ?? ClockSevenThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockSevenThirtyIcon instead. */
export { ClockSevenThirtyIcon as ClockSevenThirty };

const ClockSixVariants = {
  "default": ClockSixIconDefault,
  "light": ClockSixIconLight,
  "regular": ClockSixIconRegular,
  "thin": ClockSixIconThin,
};

export const ClockSixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockSixVariants[variant as keyof typeof ClockSixVariants]
      ?? ClockSixVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockSixIcon instead. */
export { ClockSixIcon as ClockSix };

const ClockSixThirtyVariants = {
  "default": ClockSixThirtyIconDefault,
  "light": ClockSixThirtyIconLight,
  "regular": ClockSixThirtyIconRegular,
  "thin": ClockSixThirtyIconThin,
};

export const ClockSixThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockSixThirtyVariants[variant as keyof typeof ClockSixThirtyVariants]
      ?? ClockSixThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockSixThirtyIcon instead. */
export { ClockSixThirtyIcon as ClockSixThirty };

const ClockTenVariants = {
  "default": ClockTenIconDefault,
  "light": ClockTenIconLight,
  "regular": ClockTenIconRegular,
  "thin": ClockTenIconThin,
};

export const ClockTenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTenVariants[variant as keyof typeof ClockTenVariants]
      ?? ClockTenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTenIcon instead. */
export { ClockTenIcon as ClockTen };

const ClockTenThirtyVariants = {
  "default": ClockTenThirtyIconDefault,
  "light": ClockTenThirtyIconLight,
  "regular": ClockTenThirtyIconRegular,
  "thin": ClockTenThirtyIconThin,
};

export const ClockTenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTenThirtyVariants[variant as keyof typeof ClockTenThirtyVariants]
      ?? ClockTenThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTenThirtyIcon instead. */
export { ClockTenThirtyIcon as ClockTenThirty };

const ClockThreeVariants = {
  "default": ClockThreeIconDefault,
  "light": ClockThreeIconLight,
  "regular": ClockThreeIconRegular,
  "thin": ClockThreeIconThin,
};

export const ClockThreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockThreeVariants[variant as keyof typeof ClockThreeVariants]
      ?? ClockThreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockThreeIcon instead. */
export { ClockThreeIcon as ClockThree };

const ClockThreeThirtyVariants = {
  "default": ClockThreeThirtyIconDefault,
  "light": ClockThreeThirtyIconLight,
  "regular": ClockThreeThirtyIconRegular,
  "thin": ClockThreeThirtyIconThin,
};

export const ClockThreeThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockThreeThirtyVariants[variant as keyof typeof ClockThreeThirtyVariants]
      ?? ClockThreeThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockThreeThirtyIcon instead. */
export { ClockThreeThirtyIcon as ClockThreeThirty };

const ClockTwelveVariants = {
  "default": ClockTwelveIconDefault,
  "light": ClockTwelveIconLight,
  "regular": ClockTwelveIconRegular,
  "thin": ClockTwelveIconThin,
};

export const ClockTwelveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTwelveVariants[variant as keyof typeof ClockTwelveVariants]
      ?? ClockTwelveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTwelveIcon instead. */
export { ClockTwelveIcon as ClockTwelve };

const ClockTwelveThirtyVariants = {
  "default": ClockTwelveThirtyIconDefault,
  "light": ClockTwelveThirtyIconLight,
  "regular": ClockTwelveThirtyIconRegular,
  "thin": ClockTwelveThirtyIconThin,
};

export const ClockTwelveThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTwelveThirtyVariants[variant as keyof typeof ClockTwelveThirtyVariants]
      ?? ClockTwelveThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTwelveThirtyIcon instead. */
export { ClockTwelveThirtyIcon as ClockTwelveThirty };

const ClockTwoVariants = {
  "default": ClockTwoIconDefault,
  "light": ClockTwoIconLight,
  "regular": ClockTwoIconRegular,
  "thin": ClockTwoIconThin,
};

export const ClockTwoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTwoVariants[variant as keyof typeof ClockTwoVariants]
      ?? ClockTwoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTwoIcon instead. */
export { ClockTwoIcon as ClockTwo };

const ClockTwoThirtyVariants = {
  "default": ClockTwoThirtyIconDefault,
  "light": ClockTwoThirtyIconLight,
  "regular": ClockTwoThirtyIconRegular,
  "thin": ClockTwoThirtyIconThin,
};

export const ClockTwoThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockTwoThirtyVariants[variant as keyof typeof ClockTwoThirtyVariants]
      ?? ClockTwoThirtyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockTwoThirtyIcon instead. */
export { ClockTwoThirtyIcon as ClockTwoThirty };

const CloneVariants = {
  "default": CloneIconDefault,
  "light": CloneIconLight,
  "regular": CloneIconRegular,
  "thin": CloneIconThin,
};

export const CloneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloneVariants[variant as keyof typeof CloneVariants]
      ?? CloneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloneIcon instead. */
export { CloneIcon as Clone };

const ClonePlusVariants = {
  "default": ClonePlusIconDefault,
  "light": ClonePlusIconLight,
  "regular": ClonePlusIconRegular,
  "thin": ClonePlusIconThin,
};

export const ClonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClonePlusVariants[variant as keyof typeof ClonePlusVariants]
      ?? ClonePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClonePlusIcon instead. */
export { ClonePlusIcon as ClonePlus };

const CloseVariants = {
  "light": CloseIconLight,
  "regular": CloseIconRegular,
  "thin": CloseIconThin,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const ClosedCaptioningVariants = {
  "default": ClosedCaptioningIconDefault,
  "light": ClosedCaptioningIconLight,
  "regular": ClosedCaptioningIconRegular,
  "thin": ClosedCaptioningIconThin,
};

export const ClosedCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClosedCaptioningVariants[variant as keyof typeof ClosedCaptioningVariants]
      ?? ClosedCaptioningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClosedCaptioningIcon instead. */
export { ClosedCaptioningIcon as ClosedCaptioning };

const ClosedCaptioningSlashVariants = {
  "default": ClosedCaptioningSlashIconDefault,
  "light": ClosedCaptioningSlashIconLight,
  "regular": ClosedCaptioningSlashIconRegular,
  "thin": ClosedCaptioningSlashIconThin,
};

export const ClosedCaptioningSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClosedCaptioningSlashVariants[variant as keyof typeof ClosedCaptioningSlashVariants]
      ?? ClosedCaptioningSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClosedCaptioningSlashIcon instead. */
export { ClosedCaptioningSlashIcon as ClosedCaptioningSlash };

const ClothesHangerVariants = {
  "default": ClothesHangerIconDefault,
  "light": ClothesHangerIconLight,
  "regular": ClothesHangerIconRegular,
  "thin": ClothesHangerIconThin,
};

export const ClothesHangerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClothesHangerVariants[variant as keyof typeof ClothesHangerVariants]
      ?? ClothesHangerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClothesHangerIcon instead. */
export { ClothesHangerIcon as ClothesHanger };

const CloudVariants = {
  "light": CloudIconLight,
  "regular": CloudIconRegular,
  "thin": CloudIconThin,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CloudArrowDownVariants = {
  "default": CloudArrowDownIconDefault,
  "light": CloudArrowDownIconLight,
  "regular": CloudArrowDownIconRegular,
  "thin": CloudArrowDownIconThin,
};

export const CloudArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowDownVariants[variant as keyof typeof CloudArrowDownVariants]
      ?? CloudArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowDownIcon instead. */
export { CloudArrowDownIcon as CloudArrowDown };

const CloudArrowUpVariants = {
  "default": CloudArrowUpIconDefault,
  "light": CloudArrowUpIconLight,
  "regular": CloudArrowUpIconRegular,
  "thin": CloudArrowUpIconThin,
};

export const CloudArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowUpVariants[variant as keyof typeof CloudArrowUpVariants]
      ?? CloudArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowUpIcon instead. */
export { CloudArrowUpIcon as CloudArrowUp };

const CloudBinaryVariants = {
  "default": CloudBinaryIconDefault,
  "light": CloudBinaryIconLight,
  "regular": CloudBinaryIconRegular,
  "thin": CloudBinaryIconThin,
};

export const CloudBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBinaryVariants[variant as keyof typeof CloudBinaryVariants]
      ?? CloudBinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBinaryIcon instead. */
export { CloudBinaryIcon as CloudBinary };

const CloudBoltVariants = {
  "default": CloudBoltIconDefault,
  "light": CloudBoltIconLight,
  "regular": CloudBoltIconRegular,
  "thin": CloudBoltIconThin,
};

export const CloudBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBoltVariants[variant as keyof typeof CloudBoltVariants]
      ?? CloudBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBoltIcon instead. */
export { CloudBoltIcon as CloudBolt };

const CloudBoltMoonVariants = {
  "default": CloudBoltMoonIconDefault,
  "light": CloudBoltMoonIconLight,
  "regular": CloudBoltMoonIconRegular,
  "thin": CloudBoltMoonIconThin,
};

export const CloudBoltMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBoltMoonVariants[variant as keyof typeof CloudBoltMoonVariants]
      ?? CloudBoltMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBoltMoonIcon instead. */
export { CloudBoltMoonIcon as CloudBoltMoon };

const CloudBoltSunVariants = {
  "default": CloudBoltSunIconDefault,
  "light": CloudBoltSunIconLight,
  "regular": CloudBoltSunIconRegular,
  "thin": CloudBoltSunIconThin,
};

export const CloudBoltSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBoltSunVariants[variant as keyof typeof CloudBoltSunVariants]
      ?? CloudBoltSunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBoltSunIcon instead. */
export { CloudBoltSunIcon as CloudBoltSun };

const CloudCheckVariants = {
  "default": CloudCheckIconDefault,
  "light": CloudCheckIconLight,
  "regular": CloudCheckIconRegular,
  "thin": CloudCheckIconThin,
};

export const CloudCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudCheckVariants[variant as keyof typeof CloudCheckVariants]
      ?? CloudCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudCheckIcon instead. */
export { CloudCheckIcon as CloudCheck };

const CloudDrizzleVariants = {
  "default": CloudDrizzleIconDefault,
  "light": CloudDrizzleIconLight,
  "regular": CloudDrizzleIconRegular,
  "thin": CloudDrizzleIconThin,
};

export const CloudDrizzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudDrizzleVariants[variant as keyof typeof CloudDrizzleVariants]
      ?? CloudDrizzleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudDrizzleIcon instead. */
export { CloudDrizzleIcon as CloudDrizzle };

const CloudExclamationVariants = {
  "default": CloudExclamationIconDefault,
  "light": CloudExclamationIconLight,
  "regular": CloudExclamationIconRegular,
  "thin": CloudExclamationIconThin,
};

export const CloudExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudExclamationVariants[variant as keyof typeof CloudExclamationVariants]
      ?? CloudExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudExclamationIcon instead. */
export { CloudExclamationIcon as CloudExclamation };

const CloudFogVariants = {
  "default": CloudFogIconDefault,
  "light": CloudFogIconLight,
  "regular": CloudFogIconRegular,
  "thin": CloudFogIconThin,
};

export const CloudFogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudFogVariants[variant as keyof typeof CloudFogVariants]
      ?? CloudFogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudFogIcon instead. */
export { CloudFogIcon as CloudFog };

const CloudHailVariants = {
  "default": CloudHailIconDefault,
  "light": CloudHailIconLight,
  "regular": CloudHailIconRegular,
  "thin": CloudHailIconThin,
};

export const CloudHailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudHailVariants[variant as keyof typeof CloudHailVariants]
      ?? CloudHailVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudHailIcon instead. */
export { CloudHailIcon as CloudHail };

const CloudHailMixedVariants = {
  "default": CloudHailMixedIconDefault,
  "light": CloudHailMixedIconLight,
  "regular": CloudHailMixedIconRegular,
  "thin": CloudHailMixedIconThin,
};

export const CloudHailMixedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudHailMixedVariants[variant as keyof typeof CloudHailMixedVariants]
      ?? CloudHailMixedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudHailMixedIcon instead. */
export { CloudHailMixedIcon as CloudHailMixed };

const CloudMeatballVariants = {
  "default": CloudMeatballIconDefault,
  "light": CloudMeatballIconLight,
  "regular": CloudMeatballIconRegular,
  "thin": CloudMeatballIconThin,
};

export const CloudMeatballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMeatballVariants[variant as keyof typeof CloudMeatballVariants]
      ?? CloudMeatballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMeatballIcon instead. */
export { CloudMeatballIcon as CloudMeatball };

const CloudMinusVariants = {
  "default": CloudMinusIconDefault,
  "light": CloudMinusIconLight,
  "regular": CloudMinusIconRegular,
  "thin": CloudMinusIconThin,
};

export const CloudMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMinusVariants[variant as keyof typeof CloudMinusVariants]
      ?? CloudMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMinusIcon instead. */
export { CloudMinusIcon as CloudMinus };

const CloudMoonVariants = {
  "default": CloudMoonIconDefault,
  "light": CloudMoonIconLight,
  "regular": CloudMoonIconRegular,
  "thin": CloudMoonIconThin,
};

export const CloudMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMoonVariants[variant as keyof typeof CloudMoonVariants]
      ?? CloudMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMoonIcon instead. */
export { CloudMoonIcon as CloudMoon };

const CloudMoonRainVariants = {
  "default": CloudMoonRainIconDefault,
  "light": CloudMoonRainIconLight,
  "regular": CloudMoonRainIconRegular,
  "thin": CloudMoonRainIconThin,
};

export const CloudMoonRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMoonRainVariants[variant as keyof typeof CloudMoonRainVariants]
      ?? CloudMoonRainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMoonRainIcon instead. */
export { CloudMoonRainIcon as CloudMoonRain };

const CloudMusicVariants = {
  "default": CloudMusicIconDefault,
  "light": CloudMusicIconLight,
  "regular": CloudMusicIconRegular,
  "thin": CloudMusicIconThin,
};

export const CloudMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMusicVariants[variant as keyof typeof CloudMusicVariants]
      ?? CloudMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMusicIcon instead. */
export { CloudMusicIcon as CloudMusic };

const CloudPlusVariants = {
  "default": CloudPlusIconDefault,
  "light": CloudPlusIconLight,
  "regular": CloudPlusIconRegular,
  "thin": CloudPlusIconThin,
};

export const CloudPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudPlusVariants[variant as keyof typeof CloudPlusVariants]
      ?? CloudPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudPlusIcon instead. */
export { CloudPlusIcon as CloudPlus };

const CloudQuestionVariants = {
  "default": CloudQuestionIconDefault,
  "light": CloudQuestionIconLight,
  "regular": CloudQuestionIconRegular,
  "thin": CloudQuestionIconThin,
};

export const CloudQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudQuestionVariants[variant as keyof typeof CloudQuestionVariants]
      ?? CloudQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudQuestionIcon instead. */
export { CloudQuestionIcon as CloudQuestion };

const CloudRainVariants = {
  "default": CloudRainIconDefault,
  "light": CloudRainIconLight,
  "regular": CloudRainIconRegular,
  "thin": CloudRainIconThin,
};

export const CloudRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudRainVariants[variant as keyof typeof CloudRainVariants]
      ?? CloudRainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudRainIcon instead. */
export { CloudRainIcon as CloudRain };

const CloudRainbowVariants = {
  "default": CloudRainbowIconDefault,
  "light": CloudRainbowIconLight,
  "regular": CloudRainbowIconRegular,
  "thin": CloudRainbowIconThin,
};

export const CloudRainbowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudRainbowVariants[variant as keyof typeof CloudRainbowVariants]
      ?? CloudRainbowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudRainbowIcon instead. */
export { CloudRainbowIcon as CloudRainbow };

const CloudShowersVariants = {
  "default": CloudShowersIconDefault,
  "light": CloudShowersIconLight,
  "regular": CloudShowersIconRegular,
  "thin": CloudShowersIconThin,
};

export const CloudShowersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudShowersVariants[variant as keyof typeof CloudShowersVariants]
      ?? CloudShowersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudShowersIcon instead. */
export { CloudShowersIcon as CloudShowers };

const CloudShowersHeavyVariants = {
  "default": CloudShowersHeavyIconDefault,
  "light": CloudShowersHeavyIconLight,
  "regular": CloudShowersHeavyIconRegular,
  "thin": CloudShowersHeavyIconThin,
};

export const CloudShowersHeavyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudShowersHeavyVariants[variant as keyof typeof CloudShowersHeavyVariants]
      ?? CloudShowersHeavyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudShowersHeavyIcon instead. */
export { CloudShowersHeavyIcon as CloudShowersHeavy };

const CloudShowersWaterVariants = {
  "default": CloudShowersWaterIconDefault,
  "light": CloudShowersWaterIconLight,
  "regular": CloudShowersWaterIconRegular,
  "thin": CloudShowersWaterIconThin,
};

export const CloudShowersWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudShowersWaterVariants[variant as keyof typeof CloudShowersWaterVariants]
      ?? CloudShowersWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudShowersWaterIcon instead. */
export { CloudShowersWaterIcon as CloudShowersWater };

const CloudSlashVariants = {
  "default": CloudSlashIconDefault,
  "light": CloudSlashIconLight,
  "regular": CloudSlashIconRegular,
  "thin": CloudSlashIconThin,
};

export const CloudSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSlashVariants[variant as keyof typeof CloudSlashVariants]
      ?? CloudSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSlashIcon instead. */
export { CloudSlashIcon as CloudSlash };

const CloudSleetVariants = {
  "default": CloudSleetIconDefault,
  "light": CloudSleetIconLight,
  "regular": CloudSleetIconRegular,
  "thin": CloudSleetIconThin,
};

export const CloudSleetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSleetVariants[variant as keyof typeof CloudSleetVariants]
      ?? CloudSleetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSleetIcon instead. */
export { CloudSleetIcon as CloudSleet };

const CloudSnowVariants = {
  "default": CloudSnowIconDefault,
  "light": CloudSnowIconLight,
  "regular": CloudSnowIconRegular,
  "thin": CloudSnowIconThin,
};

export const CloudSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSnowVariants[variant as keyof typeof CloudSnowVariants]
      ?? CloudSnowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSnowIcon instead. */
export { CloudSnowIcon as CloudSnow };

const CloudSunVariants = {
  "default": CloudSunIconDefault,
  "light": CloudSunIconLight,
  "regular": CloudSunIconRegular,
  "thin": CloudSunIconThin,
};

export const CloudSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSunVariants[variant as keyof typeof CloudSunVariants]
      ?? CloudSunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSunIcon instead. */
export { CloudSunIcon as CloudSun };

const CloudSunRainVariants = {
  "default": CloudSunRainIconDefault,
  "light": CloudSunRainIconLight,
  "regular": CloudSunRainIconRegular,
  "thin": CloudSunRainIconThin,
};

export const CloudSunRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSunRainVariants[variant as keyof typeof CloudSunRainVariants]
      ?? CloudSunRainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSunRainIcon instead. */
export { CloudSunRainIcon as CloudSunRain };

const CloudWordVariants = {
  "default": CloudWordIconDefault,
  "light": CloudWordIconLight,
  "regular": CloudWordIconRegular,
  "thin": CloudWordIconThin,
};

export const CloudWordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudWordVariants[variant as keyof typeof CloudWordVariants]
      ?? CloudWordVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudWordIcon instead. */
export { CloudWordIcon as CloudWord };

const CloudXmarkVariants = {
  "default": CloudXmarkIconDefault,
  "light": CloudXmarkIconLight,
  "regular": CloudXmarkIconRegular,
  "thin": CloudXmarkIconThin,
};

export const CloudXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudXmarkVariants[variant as keyof typeof CloudXmarkVariants]
      ?? CloudXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudXmarkIcon instead. */
export { CloudXmarkIcon as CloudXmark };

const CloudsVariants = {
  "default": CloudsIconDefault,
  "light": CloudsIconLight,
  "regular": CloudsIconRegular,
  "thin": CloudsIconThin,
};

export const CloudsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudsVariants[variant as keyof typeof CloudsVariants]
      ?? CloudsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudsIcon instead. */
export { CloudsIcon as Clouds };

const CloudsMoonVariants = {
  "default": CloudsMoonIconDefault,
  "light": CloudsMoonIconLight,
  "regular": CloudsMoonIconRegular,
  "thin": CloudsMoonIconThin,
};

export const CloudsMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudsMoonVariants[variant as keyof typeof CloudsMoonVariants]
      ?? CloudsMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudsMoonIcon instead. */
export { CloudsMoonIcon as CloudsMoon };

const CloudsSunVariants = {
  "default": CloudsSunIconDefault,
  "light": CloudsSunIconLight,
  "regular": CloudsSunIconRegular,
  "thin": CloudsSunIconThin,
};

export const CloudsSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudsSunVariants[variant as keyof typeof CloudsSunVariants]
      ?? CloudsSunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudsSunIcon instead. */
export { CloudsSunIcon as CloudsSun };

const CloverVariants = {
  "light": CloverIconLight,
  "regular": CloverIconRegular,
  "thin": CloverIconThin,
};

export const CloverIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloverVariants[variant as keyof typeof CloverVariants]
      ?? CloverVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloverIcon instead. */
export { CloverIcon as Clover };

const ClubVariants = {
  "default": ClubIconDefault,
  "light": ClubIconLight,
  "regular": ClubIconRegular,
  "thin": ClubIconThin,
};

export const ClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClubVariants[variant as keyof typeof ClubVariants]
      ?? ClubVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClubIcon instead. */
export { ClubIcon as Club };

const CnyVariants = {
  "default": CnyIconDefault,
  "light": CnyIconLight,
  "regular": CnyIconRegular,
  "thin": CnyIconThin,
};

export const CnyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CnyVariants[variant as keyof typeof CnyVariants]
      ?? CnyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CnyIcon instead. */
export { CnyIcon as Cny };

const CocktailVariants = {
  "default": CocktailIconDefault,
  "light": CocktailIconLight,
  "regular": CocktailIconRegular,
  "thin": CocktailIconThin,
};

export const CocktailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CocktailVariants[variant as keyof typeof CocktailVariants]
      ?? CocktailVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CocktailIcon instead. */
export { CocktailIcon as Cocktail };

const CoconutVariants = {
  "default": CoconutIconDefault,
  "light": CoconutIconLight,
  "regular": CoconutIconRegular,
  "thin": CoconutIconThin,
};

export const CoconutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoconutVariants[variant as keyof typeof CoconutVariants]
      ?? CoconutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoconutIcon instead. */
export { CoconutIcon as Coconut };

const CodeVariants = {
  "default": CodeIconDefault,
  "light": CodeIconLight,
  "regular": CodeIconRegular,
  "thin": CodeIconThin,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CodeBranchVariants = {
  "default": CodeBranchIconDefault,
  "light": CodeBranchIconLight,
  "regular": CodeBranchIconRegular,
  "thin": CodeBranchIconThin,
};

export const CodeBranchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeBranchVariants[variant as keyof typeof CodeBranchVariants]
      ?? CodeBranchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeBranchIcon instead. */
export { CodeBranchIcon as CodeBranch };

const CodeCommitVariants = {
  "default": CodeCommitIconDefault,
  "light": CodeCommitIconLight,
  "regular": CodeCommitIconRegular,
  "thin": CodeCommitIconThin,
};

export const CodeCommitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeCommitVariants[variant as keyof typeof CodeCommitVariants]
      ?? CodeCommitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeCommitIcon instead. */
export { CodeCommitIcon as CodeCommit };

const CodeCompareVariants = {
  "default": CodeCompareIconDefault,
  "light": CodeCompareIconLight,
  "regular": CodeCompareIconRegular,
  "thin": CodeCompareIconThin,
};

export const CodeCompareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeCompareVariants[variant as keyof typeof CodeCompareVariants]
      ?? CodeCompareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeCompareIcon instead. */
export { CodeCompareIcon as CodeCompare };

const CodeForkVariants = {
  "default": CodeForkIconDefault,
  "light": CodeForkIconLight,
  "regular": CodeForkIconRegular,
  "thin": CodeForkIconThin,
};

export const CodeForkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeForkVariants[variant as keyof typeof CodeForkVariants]
      ?? CodeForkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeForkIcon instead. */
export { CodeForkIcon as CodeFork };

const CodeMergeVariants = {
  "default": CodeMergeIconDefault,
  "light": CodeMergeIconLight,
  "regular": CodeMergeIconRegular,
  "thin": CodeMergeIconThin,
};

export const CodeMergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeMergeVariants[variant as keyof typeof CodeMergeVariants]
      ?? CodeMergeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeMergeIcon instead. */
export { CodeMergeIcon as CodeMerge };

const CodePullRequestVariants = {
  "default": CodePullRequestIconDefault,
  "light": CodePullRequestIconLight,
  "regular": CodePullRequestIconRegular,
  "thin": CodePullRequestIconThin,
};

export const CodePullRequestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodePullRequestVariants[variant as keyof typeof CodePullRequestVariants]
      ?? CodePullRequestVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodePullRequestIcon instead. */
export { CodePullRequestIcon as CodePullRequest };

const CodePullRequestClosedVariants = {
  "default": CodePullRequestClosedIconDefault,
  "light": CodePullRequestClosedIconLight,
  "regular": CodePullRequestClosedIconRegular,
  "thin": CodePullRequestClosedIconThin,
};

export const CodePullRequestClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodePullRequestClosedVariants[variant as keyof typeof CodePullRequestClosedVariants]
      ?? CodePullRequestClosedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodePullRequestClosedIcon instead. */
export { CodePullRequestClosedIcon as CodePullRequestClosed };

const CodePullRequestDraftVariants = {
  "default": CodePullRequestDraftIconDefault,
  "light": CodePullRequestDraftIconLight,
  "regular": CodePullRequestDraftIconRegular,
  "thin": CodePullRequestDraftIconThin,
};

export const CodePullRequestDraftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodePullRequestDraftVariants[variant as keyof typeof CodePullRequestDraftVariants]
      ?? CodePullRequestDraftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodePullRequestDraftIcon instead. */
export { CodePullRequestDraftIcon as CodePullRequestDraft };

const CodeSimpleVariants = {
  "default": CodeSimpleIconDefault,
  "light": CodeSimpleIconLight,
  "regular": CodeSimpleIconRegular,
  "thin": CodeSimpleIconThin,
};

export const CodeSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeSimpleVariants[variant as keyof typeof CodeSimpleVariants]
      ?? CodeSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeSimpleIcon instead. */
export { CodeSimpleIcon as CodeSimple };

const CoffeeVariants = {
  "default": CoffeeIconDefault,
  "light": CoffeeIconLight,
  "regular": CoffeeIconRegular,
  "thin": CoffeeIconThin,
};

export const CoffeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeVariants[variant as keyof typeof CoffeeVariants]
      ?? CoffeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeIcon instead. */
export { CoffeeIcon as Coffee };

const CoffeeBeanVariants = {
  "default": CoffeeBeanIconDefault,
  "light": CoffeeBeanIconLight,
  "regular": CoffeeBeanIconRegular,
  "thin": CoffeeBeanIconThin,
};

export const CoffeeBeanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeBeanVariants[variant as keyof typeof CoffeeBeanVariants]
      ?? CoffeeBeanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeBeanIcon instead. */
export { CoffeeBeanIcon as CoffeeBean };

const CoffeeBeansVariants = {
  "default": CoffeeBeansIconDefault,
  "light": CoffeeBeansIconLight,
  "regular": CoffeeBeansIconRegular,
  "thin": CoffeeBeansIconThin,
};

export const CoffeeBeansIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeBeansVariants[variant as keyof typeof CoffeeBeansVariants]
      ?? CoffeeBeansVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeBeansIcon instead. */
export { CoffeeBeansIcon as CoffeeBeans };

const CoffeePotVariants = {
  "default": CoffeePotIconDefault,
  "light": CoffeePotIconLight,
  "regular": CoffeePotIconRegular,
  "thin": CoffeePotIconThin,
};

export const CoffeePotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeePotVariants[variant as keyof typeof CoffeePotVariants]
      ?? CoffeePotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeePotIcon instead. */
export { CoffeePotIcon as CoffeePot };

const CoffeeTogoVariants = {
  "default": CoffeeTogoIconDefault,
  "light": CoffeeTogoIconLight,
  "regular": CoffeeTogoIconRegular,
  "thin": CoffeeTogoIconThin,
};

export const CoffeeTogoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeTogoVariants[variant as keyof typeof CoffeeTogoVariants]
      ?? CoffeeTogoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeTogoIcon instead. */
export { CoffeeTogoIcon as CoffeeTogo };

const CoffinVariants = {
  "light": CoffinIconLight,
  "regular": CoffinIconRegular,
  "thin": CoffinIconThin,
};

export const CoffinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffinVariants[variant as keyof typeof CoffinVariants]
      ?? CoffinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffinIcon instead. */
export { CoffinIcon as Coffin };

const CoffinCrossVariants = {
  "default": CoffinCrossIconDefault,
  "light": CoffinCrossIconLight,
  "regular": CoffinCrossIconRegular,
  "thin": CoffinCrossIconThin,
};

export const CoffinCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffinCrossVariants[variant as keyof typeof CoffinCrossVariants]
      ?? CoffinCrossVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffinCrossIcon instead. */
export { CoffinCrossIcon as CoffinCross };

const CogVariants = {
  "default": CogIconDefault,
  "light": CogIconLight,
  "regular": CogIconRegular,
  "thin": CogIconThin,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CogsVariants = {
  "default": CogsIconDefault,
  "light": CogsIconLight,
  "regular": CogsIconRegular,
  "thin": CogsIconThin,
};

export const CogsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogsVariants[variant as keyof typeof CogsVariants]
      ?? CogsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogsIcon instead. */
export { CogsIcon as Cogs };

const CoinVariants = {
  "default": CoinIconDefault,
  "light": CoinIconLight,
  "regular": CoinIconRegular,
  "thin": CoinIconThin,
};

export const CoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoinVariants[variant as keyof typeof CoinVariants]
      ?? CoinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoinIcon instead. */
export { CoinIcon as Coin };

const CoinBlankVariants = {
  "default": CoinBlankIconDefault,
  "light": CoinBlankIconLight,
  "regular": CoinBlankIconRegular,
  "thin": CoinBlankIconThin,
};

export const CoinBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoinBlankVariants[variant as keyof typeof CoinBlankVariants]
      ?? CoinBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoinBlankIcon instead. */
export { CoinBlankIcon as CoinBlank };

const CoinFrontVariants = {
  "default": CoinFrontIconDefault,
  "light": CoinFrontIconLight,
  "regular": CoinFrontIconRegular,
  "thin": CoinFrontIconThin,
};

export const CoinFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoinFrontVariants[variant as keyof typeof CoinFrontVariants]
      ?? CoinFrontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoinFrontIcon instead. */
export { CoinFrontIcon as CoinFront };

const CoinVerticalVariants = {
  "default": CoinVerticalIconDefault,
  "light": CoinVerticalIconLight,
  "regular": CoinVerticalIconRegular,
  "thin": CoinVerticalIconThin,
};

export const CoinVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoinVerticalVariants[variant as keyof typeof CoinVerticalVariants]
      ?? CoinVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoinVerticalIcon instead. */
export { CoinVerticalIcon as CoinVertical };

const CoinsVariants = {
  "default": CoinsIconDefault,
  "light": CoinsIconLight,
  "regular": CoinsIconRegular,
  "thin": CoinsIconThin,
};

export const CoinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoinsVariants[variant as keyof typeof CoinsVariants]
      ?? CoinsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoinsIcon instead. */
export { CoinsIcon as Coins };

const ColonVariants = {
  "default": ColonIconDefault,
  "light": ColonIconLight,
  "regular": ColonIconRegular,
  "thin": ColonIconThin,
};

export const ColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ColonVariants[variant as keyof typeof ColonVariants]
      ?? ColonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ColonIcon instead. */
export { ColonIcon as Colon };

const ColonSignVariants = {
  "default": ColonSignIconDefault,
  "light": ColonSignIconLight,
  "regular": ColonSignIconRegular,
  "thin": ColonSignIconThin,
};

export const ColonSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ColonSignVariants[variant as keyof typeof ColonSignVariants]
      ?? ColonSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ColonSignIcon instead. */
export { ColonSignIcon as ColonSign };

const ColumnsVariants = {
  "default": ColumnsIconDefault,
  "light": ColumnsIconLight,
  "regular": ColumnsIconRegular,
  "thin": ColumnsIconThin,
};

export const ColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ColumnsVariants[variant as keyof typeof ColumnsVariants]
      ?? ColumnsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ColumnsIcon instead. */
export { ColumnsIcon as Columns };

const Columns3Variants = {
  "default": Columns3IconDefault,
  "light": Columns3IconLight,
  "regular": Columns3IconRegular,
  "thin": Columns3IconThin,
};

export const Columns3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Columns3Variants[variant as keyof typeof Columns3Variants]
      ?? Columns3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Columns3Icon instead. */
export { Columns3Icon as Columns3 };

const CometVariants = {
  "default": CometIconDefault,
  "light": CometIconLight,
  "regular": CometIconRegular,
  "thin": CometIconThin,
};

export const CometIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CometVariants[variant as keyof typeof CometVariants]
      ?? CometVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CometIcon instead. */
export { CometIcon as Comet };

const CommaVariants = {
  "light": CommaIconLight,
  "regular": CommaIconRegular,
  "thin": CommaIconThin,
};

export const CommaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommaVariants[variant as keyof typeof CommaVariants]
      ?? CommaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommaIcon instead. */
export { CommaIcon as Comma };

const CommandVariants = {
  "default": CommandIconDefault,
  "light": CommandIconLight,
  "regular": CommandIconRegular,
  "thin": CommandIconThin,
};

export const CommandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommandVariants[variant as keyof typeof CommandVariants]
      ?? CommandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommandIcon instead. */
export { CommandIcon as Command };

const CommentVariants = {
  "light": CommentIconLight,
  "regular": CommentIconRegular,
  "thin": CommentIconThin,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentAltVariants = {
  "light": CommentAltIconLight,
  "regular": CommentAltIconRegular,
  "thin": CommentAltIconThin,
};

export const CommentAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltVariants[variant as keyof typeof CommentAltVariants]
      ?? CommentAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltIcon instead. */
export { CommentAltIcon as CommentAlt };

const CommentAltArrowDownVariants = {
  "default": CommentAltArrowDownIconDefault,
  "light": CommentAltArrowDownIconLight,
  "regular": CommentAltArrowDownIconRegular,
  "thin": CommentAltArrowDownIconThin,
};

export const CommentAltArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltArrowDownVariants[variant as keyof typeof CommentAltArrowDownVariants]
      ?? CommentAltArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltArrowDownIcon instead. */
export { CommentAltArrowDownIcon as CommentAltArrowDown };

const CommentAltArrowUpVariants = {
  "default": CommentAltArrowUpIconDefault,
  "light": CommentAltArrowUpIconLight,
  "regular": CommentAltArrowUpIconRegular,
  "thin": CommentAltArrowUpIconThin,
};

export const CommentAltArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltArrowUpVariants[variant as keyof typeof CommentAltArrowUpVariants]
      ?? CommentAltArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltArrowUpIcon instead. */
export { CommentAltArrowUpIcon as CommentAltArrowUp };

const CommentAltCaptionsVariants = {
  "default": CommentAltCaptionsIconDefault,
  "light": CommentAltCaptionsIconLight,
  "regular": CommentAltCaptionsIconRegular,
  "thin": CommentAltCaptionsIconThin,
};

export const CommentAltCaptionsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltCaptionsVariants[variant as keyof typeof CommentAltCaptionsVariants]
      ?? CommentAltCaptionsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltCaptionsIcon instead. */
export { CommentAltCaptionsIcon as CommentAltCaptions };

const CommentAltCheckVariants = {
  "default": CommentAltCheckIconDefault,
  "light": CommentAltCheckIconLight,
  "regular": CommentAltCheckIconRegular,
  "thin": CommentAltCheckIconThin,
};

export const CommentAltCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltCheckVariants[variant as keyof typeof CommentAltCheckVariants]
      ?? CommentAltCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltCheckIcon instead. */
export { CommentAltCheckIcon as CommentAltCheck };

const CommentAltDollarVariants = {
  "default": CommentAltDollarIconDefault,
  "light": CommentAltDollarIconLight,
  "regular": CommentAltDollarIconRegular,
  "thin": CommentAltDollarIconThin,
};

export const CommentAltDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltDollarVariants[variant as keyof typeof CommentAltDollarVariants]
      ?? CommentAltDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltDollarIcon instead. */
export { CommentAltDollarIcon as CommentAltDollar };

const CommentAltDotsVariants = {
  "default": CommentAltDotsIconDefault,
  "light": CommentAltDotsIconLight,
  "regular": CommentAltDotsIconRegular,
  "thin": CommentAltDotsIconThin,
};

export const CommentAltDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltDotsVariants[variant as keyof typeof CommentAltDotsVariants]
      ?? CommentAltDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltDotsIcon instead. */
export { CommentAltDotsIcon as CommentAltDots };

const CommentAltEditVariants = {
  "default": CommentAltEditIconDefault,
  "light": CommentAltEditIconLight,
  "regular": CommentAltEditIconRegular,
  "thin": CommentAltEditIconThin,
};

export const CommentAltEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltEditVariants[variant as keyof typeof CommentAltEditVariants]
      ?? CommentAltEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltEditIcon instead. */
export { CommentAltEditIcon as CommentAltEdit };

const CommentAltExclamationVariants = {
  "default": CommentAltExclamationIconDefault,
  "light": CommentAltExclamationIconLight,
  "regular": CommentAltExclamationIconRegular,
  "thin": CommentAltExclamationIconThin,
};

export const CommentAltExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltExclamationVariants[variant as keyof typeof CommentAltExclamationVariants]
      ?? CommentAltExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltExclamationIcon instead. */
export { CommentAltExclamationIcon as CommentAltExclamation };

const CommentAltImageVariants = {
  "default": CommentAltImageIconDefault,
  "light": CommentAltImageIconLight,
  "regular": CommentAltImageIconRegular,
  "thin": CommentAltImageIconThin,
};

export const CommentAltImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltImageVariants[variant as keyof typeof CommentAltImageVariants]
      ?? CommentAltImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltImageIcon instead. */
export { CommentAltImageIcon as CommentAltImage };

const CommentAltLinesVariants = {
  "default": CommentAltLinesIconDefault,
  "light": CommentAltLinesIconLight,
  "regular": CommentAltLinesIconRegular,
  "thin": CommentAltLinesIconThin,
};

export const CommentAltLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltLinesVariants[variant as keyof typeof CommentAltLinesVariants]
      ?? CommentAltLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltLinesIcon instead. */
export { CommentAltLinesIcon as CommentAltLines };

const CommentAltMedicalVariants = {
  "default": CommentAltMedicalIconDefault,
  "light": CommentAltMedicalIconLight,
  "regular": CommentAltMedicalIconRegular,
  "thin": CommentAltMedicalIconThin,
};

export const CommentAltMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltMedicalVariants[variant as keyof typeof CommentAltMedicalVariants]
      ?? CommentAltMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltMedicalIcon instead. */
export { CommentAltMedicalIcon as CommentAltMedical };

const CommentAltMinusVariants = {
  "default": CommentAltMinusIconDefault,
  "light": CommentAltMinusIconLight,
  "regular": CommentAltMinusIconRegular,
  "thin": CommentAltMinusIconThin,
};

export const CommentAltMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltMinusVariants[variant as keyof typeof CommentAltMinusVariants]
      ?? CommentAltMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltMinusIcon instead. */
export { CommentAltMinusIcon as CommentAltMinus };

const CommentAltMusicVariants = {
  "default": CommentAltMusicIconDefault,
  "light": CommentAltMusicIconLight,
  "regular": CommentAltMusicIconRegular,
  "thin": CommentAltMusicIconThin,
};

export const CommentAltMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltMusicVariants[variant as keyof typeof CommentAltMusicVariants]
      ?? CommentAltMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltMusicIcon instead. */
export { CommentAltMusicIcon as CommentAltMusic };

const CommentAltPlusVariants = {
  "default": CommentAltPlusIconDefault,
  "light": CommentAltPlusIconLight,
  "regular": CommentAltPlusIconRegular,
  "thin": CommentAltPlusIconThin,
};

export const CommentAltPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltPlusVariants[variant as keyof typeof CommentAltPlusVariants]
      ?? CommentAltPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltPlusIcon instead. */
export { CommentAltPlusIcon as CommentAltPlus };

const CommentAltQuoteVariants = {
  "default": CommentAltQuoteIconDefault,
  "light": CommentAltQuoteIconLight,
  "regular": CommentAltQuoteIconRegular,
  "thin": CommentAltQuoteIconThin,
};

export const CommentAltQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltQuoteVariants[variant as keyof typeof CommentAltQuoteVariants]
      ?? CommentAltQuoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltQuoteIcon instead. */
export { CommentAltQuoteIcon as CommentAltQuote };

const CommentAltSlashVariants = {
  "default": CommentAltSlashIconDefault,
  "light": CommentAltSlashIconLight,
  "regular": CommentAltSlashIconRegular,
  "thin": CommentAltSlashIconThin,
};

export const CommentAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltSlashVariants[variant as keyof typeof CommentAltSlashVariants]
      ?? CommentAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltSlashIcon instead. */
export { CommentAltSlashIcon as CommentAltSlash };

const CommentAltSmileVariants = {
  "default": CommentAltSmileIconDefault,
  "light": CommentAltSmileIconLight,
  "regular": CommentAltSmileIconRegular,
  "thin": CommentAltSmileIconThin,
};

export const CommentAltSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltSmileVariants[variant as keyof typeof CommentAltSmileVariants]
      ?? CommentAltSmileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltSmileIcon instead. */
export { CommentAltSmileIcon as CommentAltSmile };

const CommentAltTextVariants = {
  "default": CommentAltTextIconDefault,
  "light": CommentAltTextIconLight,
  "regular": CommentAltTextIconRegular,
  "thin": CommentAltTextIconThin,
};

export const CommentAltTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltTextVariants[variant as keyof typeof CommentAltTextVariants]
      ?? CommentAltTextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltTextIcon instead. */
export { CommentAltTextIcon as CommentAltText };

const CommentAltTimesVariants = {
  "default": CommentAltTimesIconDefault,
  "light": CommentAltTimesIconLight,
  "regular": CommentAltTimesIconRegular,
  "thin": CommentAltTimesIconThin,
};

export const CommentAltTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentAltTimesVariants[variant as keyof typeof CommentAltTimesVariants]
      ?? CommentAltTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentAltTimesIcon instead. */
export { CommentAltTimesIcon as CommentAltTimes };

const CommentArrowDownVariants = {
  "default": CommentArrowDownIconDefault,
  "light": CommentArrowDownIconLight,
  "regular": CommentArrowDownIconRegular,
  "thin": CommentArrowDownIconThin,
};

export const CommentArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentArrowDownVariants[variant as keyof typeof CommentArrowDownVariants]
      ?? CommentArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentArrowDownIcon instead. */
export { CommentArrowDownIcon as CommentArrowDown };

const CommentArrowUpVariants = {
  "default": CommentArrowUpIconDefault,
  "light": CommentArrowUpIconLight,
  "regular": CommentArrowUpIconRegular,
  "thin": CommentArrowUpIconThin,
};

export const CommentArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentArrowUpVariants[variant as keyof typeof CommentArrowUpVariants]
      ?? CommentArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentArrowUpIcon instead. */
export { CommentArrowUpIcon as CommentArrowUp };

const CommentArrowUpRightVariants = {
  "default": CommentArrowUpRightIconDefault,
  "light": CommentArrowUpRightIconLight,
  "regular": CommentArrowUpRightIconRegular,
  "thin": CommentArrowUpRightIconThin,
};

export const CommentArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentArrowUpRightVariants[variant as keyof typeof CommentArrowUpRightVariants]
      ?? CommentArrowUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentArrowUpRightIcon instead. */
export { CommentArrowUpRightIcon as CommentArrowUpRight };

const CommentCaptionsVariants = {
  "default": CommentCaptionsIconDefault,
  "light": CommentCaptionsIconLight,
  "regular": CommentCaptionsIconRegular,
  "thin": CommentCaptionsIconThin,
};

export const CommentCaptionsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentCaptionsVariants[variant as keyof typeof CommentCaptionsVariants]
      ?? CommentCaptionsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentCaptionsIcon instead. */
export { CommentCaptionsIcon as CommentCaptions };

const CommentCheckVariants = {
  "default": CommentCheckIconDefault,
  "light": CommentCheckIconLight,
  "regular": CommentCheckIconRegular,
  "thin": CommentCheckIconThin,
};

export const CommentCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentCheckVariants[variant as keyof typeof CommentCheckVariants]
      ?? CommentCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentCheckIcon instead. */
export { CommentCheckIcon as CommentCheck };

const CommentCodeVariants = {
  "default": CommentCodeIconDefault,
  "light": CommentCodeIconLight,
  "regular": CommentCodeIconRegular,
  "thin": CommentCodeIconThin,
};

export const CommentCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentCodeVariants[variant as keyof typeof CommentCodeVariants]
      ?? CommentCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentCodeIcon instead. */
export { CommentCodeIcon as CommentCode };

const CommentDollarVariants = {
  "default": CommentDollarIconDefault,
  "light": CommentDollarIconLight,
  "regular": CommentDollarIconRegular,
  "thin": CommentDollarIconThin,
};

export const CommentDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentDollarVariants[variant as keyof typeof CommentDollarVariants]
      ?? CommentDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentDollarIcon instead. */
export { CommentDollarIcon as CommentDollar };

const CommentDotVariants = {
  "default": CommentDotIconDefault,
  "light": CommentDotIconLight,
  "regular": CommentDotIconRegular,
  "thin": CommentDotIconThin,
};

export const CommentDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentDotVariants[variant as keyof typeof CommentDotVariants]
      ?? CommentDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentDotIcon instead. */
export { CommentDotIcon as CommentDot };

const CommentDotsVariants = {
  "default": CommentDotsIconDefault,
  "light": CommentDotsIconLight,
  "regular": CommentDotsIconRegular,
  "thin": CommentDotsIconThin,
};

export const CommentDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentDotsVariants[variant as keyof typeof CommentDotsVariants]
      ?? CommentDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentDotsIcon instead. */
export { CommentDotsIcon as CommentDots };

const CommentEditVariants = {
  "default": CommentEditIconDefault,
  "light": CommentEditIconLight,
  "regular": CommentEditIconRegular,
  "thin": CommentEditIconThin,
};

export const CommentEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentEditVariants[variant as keyof typeof CommentEditVariants]
      ?? CommentEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentEditIcon instead. */
export { CommentEditIcon as CommentEdit };

const CommentExclamationVariants = {
  "default": CommentExclamationIconDefault,
  "light": CommentExclamationIconLight,
  "regular": CommentExclamationIconRegular,
  "thin": CommentExclamationIconThin,
};

export const CommentExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentExclamationVariants[variant as keyof typeof CommentExclamationVariants]
      ?? CommentExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentExclamationIcon instead. */
export { CommentExclamationIcon as CommentExclamation };

const CommentHeartVariants = {
  "default": CommentHeartIconDefault,
  "light": CommentHeartIconLight,
  "regular": CommentHeartIconRegular,
  "thin": CommentHeartIconThin,
};

export const CommentHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentHeartVariants[variant as keyof typeof CommentHeartVariants]
      ?? CommentHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentHeartIcon instead. */
export { CommentHeartIcon as CommentHeart };

const CommentImageVariants = {
  "default": CommentImageIconDefault,
  "light": CommentImageIconLight,
  "regular": CommentImageIconRegular,
  "thin": CommentImageIconThin,
};

export const CommentImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentImageVariants[variant as keyof typeof CommentImageVariants]
      ?? CommentImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentImageIcon instead. */
export { CommentImageIcon as CommentImage };

const CommentLinesVariants = {
  "default": CommentLinesIconDefault,
  "light": CommentLinesIconLight,
  "regular": CommentLinesIconRegular,
  "thin": CommentLinesIconThin,
};

export const CommentLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentLinesVariants[variant as keyof typeof CommentLinesVariants]
      ?? CommentLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentLinesIcon instead. */
export { CommentLinesIcon as CommentLines };

const CommentMedicalVariants = {
  "default": CommentMedicalIconDefault,
  "light": CommentMedicalIconLight,
  "regular": CommentMedicalIconRegular,
  "thin": CommentMedicalIconThin,
};

export const CommentMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMedicalVariants[variant as keyof typeof CommentMedicalVariants]
      ?? CommentMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMedicalIcon instead. */
export { CommentMedicalIcon as CommentMedical };

const CommentMiddleVariants = {
  "light": CommentMiddleIconLight,
  "regular": CommentMiddleIconRegular,
  "thin": CommentMiddleIconThin,
};

export const CommentMiddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMiddleVariants[variant as keyof typeof CommentMiddleVariants]
      ?? CommentMiddleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMiddleIcon instead. */
export { CommentMiddleIcon as CommentMiddle };

const CommentMiddleAltVariants = {
  "light": CommentMiddleAltIconLight,
  "regular": CommentMiddleAltIconRegular,
  "thin": CommentMiddleAltIconThin,
};

export const CommentMiddleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMiddleAltVariants[variant as keyof typeof CommentMiddleAltVariants]
      ?? CommentMiddleAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMiddleAltIcon instead. */
export { CommentMiddleAltIcon as CommentMiddleAlt };

const CommentMiddleTopVariants = {
  "light": CommentMiddleTopIconLight,
  "regular": CommentMiddleTopIconRegular,
  "thin": CommentMiddleTopIconThin,
};

export const CommentMiddleTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMiddleTopVariants[variant as keyof typeof CommentMiddleTopVariants]
      ?? CommentMiddleTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMiddleTopIcon instead. */
export { CommentMiddleTopIcon as CommentMiddleTop };

const CommentMiddleTopAltVariants = {
  "light": CommentMiddleTopAltIconLight,
  "regular": CommentMiddleTopAltIconRegular,
  "thin": CommentMiddleTopAltIconThin,
};

export const CommentMiddleTopAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMiddleTopAltVariants[variant as keyof typeof CommentMiddleTopAltVariants]
      ?? CommentMiddleTopAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMiddleTopAltIcon instead. */
export { CommentMiddleTopAltIcon as CommentMiddleTopAlt };

const CommentMinusVariants = {
  "default": CommentMinusIconDefault,
  "light": CommentMinusIconLight,
  "regular": CommentMinusIconRegular,
  "thin": CommentMinusIconThin,
};

export const CommentMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMinusVariants[variant as keyof typeof CommentMinusVariants]
      ?? CommentMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMinusIcon instead. */
export { CommentMinusIcon as CommentMinus };

const CommentMusicVariants = {
  "default": CommentMusicIconDefault,
  "light": CommentMusicIconLight,
  "regular": CommentMusicIconRegular,
  "thin": CommentMusicIconThin,
};

export const CommentMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentMusicVariants[variant as keyof typeof CommentMusicVariants]
      ?? CommentMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentMusicIcon instead. */
export { CommentMusicIcon as CommentMusic };

const CommentNodesVariants = {
  "default": CommentNodesIconDefault,
  "light": CommentNodesIconLight,
  "regular": CommentNodesIconRegular,
  "thin": CommentNodesIconThin,
};

export const CommentNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentNodesVariants[variant as keyof typeof CommentNodesVariants]
      ?? CommentNodesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentNodesIcon instead. */
export { CommentNodesIcon as CommentNodes };

const CommentPlusVariants = {
  "default": CommentPlusIconDefault,
  "light": CommentPlusIconLight,
  "regular": CommentPlusIconRegular,
  "thin": CommentPlusIconThin,
};

export const CommentPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentPlusVariants[variant as keyof typeof CommentPlusVariants]
      ?? CommentPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentPlusIcon instead. */
export { CommentPlusIcon as CommentPlus };

const CommentQuestionVariants = {
  "default": CommentQuestionIconDefault,
  "light": CommentQuestionIconLight,
  "regular": CommentQuestionIconRegular,
  "thin": CommentQuestionIconThin,
};

export const CommentQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentQuestionVariants[variant as keyof typeof CommentQuestionVariants]
      ?? CommentQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentQuestionIcon instead. */
export { CommentQuestionIcon as CommentQuestion };

const CommentQuoteVariants = {
  "default": CommentQuoteIconDefault,
  "light": CommentQuoteIconLight,
  "regular": CommentQuoteIconRegular,
  "thin": CommentQuoteIconThin,
};

export const CommentQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentQuoteVariants[variant as keyof typeof CommentQuoteVariants]
      ?? CommentQuoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentQuoteIcon instead. */
export { CommentQuoteIcon as CommentQuote };

const CommentSlashVariants = {
  "default": CommentSlashIconDefault,
  "light": CommentSlashIconLight,
  "regular": CommentSlashIconRegular,
  "thin": CommentSlashIconThin,
};

export const CommentSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentSlashVariants[variant as keyof typeof CommentSlashVariants]
      ?? CommentSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentSlashIcon instead. */
export { CommentSlashIcon as CommentSlash };

const CommentSmileVariants = {
  "default": CommentSmileIconDefault,
  "light": CommentSmileIconLight,
  "regular": CommentSmileIconRegular,
  "thin": CommentSmileIconThin,
};

export const CommentSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentSmileVariants[variant as keyof typeof CommentSmileVariants]
      ?? CommentSmileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentSmileIcon instead. */
export { CommentSmileIcon as CommentSmile };

const CommentSmsVariants = {
  "default": CommentSmsIconDefault,
  "light": CommentSmsIconLight,
  "regular": CommentSmsIconRegular,
  "thin": CommentSmsIconThin,
};

export const CommentSmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentSmsVariants[variant as keyof typeof CommentSmsVariants]
      ?? CommentSmsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentSmsIcon instead. */
export { CommentSmsIcon as CommentSms };

const CommentTextVariants = {
  "default": CommentTextIconDefault,
  "light": CommentTextIconLight,
  "regular": CommentTextIconRegular,
  "thin": CommentTextIconThin,
};

export const CommentTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentTextVariants[variant as keyof typeof CommentTextVariants]
      ?? CommentTextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentTextIcon instead. */
export { CommentTextIcon as CommentText };

const CommentTimesVariants = {
  "default": CommentTimesIconDefault,
  "light": CommentTimesIconLight,
  "regular": CommentTimesIconRegular,
  "thin": CommentTimesIconThin,
};

export const CommentTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentTimesVariants[variant as keyof typeof CommentTimesVariants]
      ?? CommentTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentTimesIcon instead. */
export { CommentTimesIcon as CommentTimes };

const CommentWaveformVariants = {
  "default": CommentWaveformIconDefault,
  "light": CommentWaveformIconLight,
  "regular": CommentWaveformIconRegular,
  "thin": CommentWaveformIconThin,
};

export const CommentWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentWaveformVariants[variant as keyof typeof CommentWaveformVariants]
      ?? CommentWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentWaveformIcon instead. */
export { CommentWaveformIcon as CommentWaveform };

const CommentsVariants = {
  "default": CommentsIconDefault,
  "light": CommentsIconLight,
  "regular": CommentsIconRegular,
  "thin": CommentsIconThin,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CommentsAltVariants = {
  "default": CommentsAltIconDefault,
  "light": CommentsAltIconLight,
  "regular": CommentsAltIconRegular,
  "thin": CommentsAltIconThin,
};

export const CommentsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsAltVariants[variant as keyof typeof CommentsAltVariants]
      ?? CommentsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsAltIcon instead. */
export { CommentsAltIcon as CommentsAlt };

const CommentsAltDollarVariants = {
  "default": CommentsAltDollarIconDefault,
  "light": CommentsAltDollarIconLight,
  "regular": CommentsAltDollarIconRegular,
  "thin": CommentsAltDollarIconThin,
};

export const CommentsAltDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsAltDollarVariants[variant as keyof typeof CommentsAltDollarVariants]
      ?? CommentsAltDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsAltDollarIcon instead. */
export { CommentsAltDollarIcon as CommentsAltDollar };

const CommentsDollarVariants = {
  "default": CommentsDollarIconDefault,
  "light": CommentsDollarIconLight,
  "regular": CommentsDollarIconRegular,
  "thin": CommentsDollarIconThin,
};

export const CommentsDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsDollarVariants[variant as keyof typeof CommentsDollarVariants]
      ?? CommentsDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsDollarIcon instead. */
export { CommentsDollarIcon as CommentsDollar };

const CommentsQuestionVariants = {
  "default": CommentsQuestionIconDefault,
  "light": CommentsQuestionIconLight,
  "regular": CommentsQuestionIconRegular,
  "thin": CommentsQuestionIconThin,
};

export const CommentsQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsQuestionVariants[variant as keyof typeof CommentsQuestionVariants]
      ?? CommentsQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsQuestionIcon instead. */
export { CommentsQuestionIcon as CommentsQuestion };

const CommentsQuestionCheckVariants = {
  "default": CommentsQuestionCheckIconDefault,
  "light": CommentsQuestionCheckIconLight,
  "regular": CommentsQuestionCheckIconRegular,
  "thin": CommentsQuestionCheckIconThin,
};

export const CommentsQuestionCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsQuestionCheckVariants[variant as keyof typeof CommentsQuestionCheckVariants]
      ?? CommentsQuestionCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsQuestionCheckIcon instead. */
export { CommentsQuestionCheckIcon as CommentsQuestionCheck };

const CompactDiscVariants = {
  "default": CompactDiscIconDefault,
  "light": CompactDiscIconLight,
  "regular": CompactDiscIconRegular,
  "thin": CompactDiscIconThin,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "default": CompassIconDefault,
  "light": CompassIconLight,
  "regular": CompassIconRegular,
  "thin": CompassIconThin,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompassDraftingVariants = {
  "default": CompassDraftingIconDefault,
  "light": CompassDraftingIconLight,
  "regular": CompassDraftingIconRegular,
  "thin": CompassDraftingIconThin,
};

export const CompassDraftingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassDraftingVariants[variant as keyof typeof CompassDraftingVariants]
      ?? CompassDraftingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassDraftingIcon instead. */
export { CompassDraftingIcon as CompassDrafting };

const CompassSlashVariants = {
  "default": CompassSlashIconDefault,
  "light": CompassSlashIconLight,
  "regular": CompassSlashIconRegular,
  "thin": CompassSlashIconThin,
};

export const CompassSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassSlashVariants[variant as keyof typeof CompassSlashVariants]
      ?? CompassSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassSlashIcon instead. */
export { CompassSlashIcon as CompassSlash };

const CompressVariants = {
  "default": CompressIconDefault,
  "light": CompressIconLight,
  "regular": CompressIconRegular,
  "thin": CompressIconThin,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const CompressAltVariants = {
  "default": CompressAltIconDefault,
  "light": CompressAltIconLight,
  "regular": CompressAltIconRegular,
  "thin": CompressAltIconThin,
};

export const CompressAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressAltVariants[variant as keyof typeof CompressAltVariants]
      ?? CompressAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressAltIcon instead. */
export { CompressAltIcon as CompressAlt };

const CompressArrowsAltVariants = {
  "default": CompressArrowsAltIconDefault,
  "light": CompressArrowsAltIconLight,
  "regular": CompressArrowsAltIconRegular,
  "thin": CompressArrowsAltIconThin,
};

export const CompressArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressArrowsAltVariants[variant as keyof typeof CompressArrowsAltVariants]
      ?? CompressArrowsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressArrowsAltIcon instead. */
export { CompressArrowsAltIcon as CompressArrowsAlt };

const CompressWideVariants = {
  "default": CompressWideIconDefault,
  "light": CompressWideIconLight,
  "regular": CompressWideIconRegular,
  "thin": CompressWideIconThin,
};

export const CompressWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressWideVariants[variant as keyof typeof CompressWideVariants]
      ?? CompressWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressWideIcon instead. */
export { CompressWideIcon as CompressWide };

const ComputerVariants = {
  "default": ComputerIconDefault,
  "light": ComputerIconLight,
  "regular": ComputerIconRegular,
  "thin": ComputerIconThin,
};

export const ComputerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerVariants[variant as keyof typeof ComputerVariants]
      ?? ComputerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerIcon instead. */
export { ComputerIcon as Computer };

const ComputerClassicVariants = {
  "default": ComputerClassicIconDefault,
  "light": ComputerClassicIconLight,
  "regular": ComputerClassicIconRegular,
  "thin": ComputerClassicIconThin,
};

export const ComputerClassicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerClassicVariants[variant as keyof typeof ComputerClassicVariants]
      ?? ComputerClassicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerClassicIcon instead. */
export { ComputerClassicIcon as ComputerClassic };

const ComputerMouseVariants = {
  "default": ComputerMouseIconDefault,
  "light": ComputerMouseIconLight,
  "regular": ComputerMouseIconRegular,
  "thin": ComputerMouseIconThin,
};

export const ComputerMouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerMouseVariants[variant as keyof typeof ComputerMouseVariants]
      ?? ComputerMouseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerMouseIcon instead. */
export { ComputerMouseIcon as ComputerMouse };

const ComputerMouseButtonLeftVariants = {
  "default": ComputerMouseButtonLeftIconDefault,
  "light": ComputerMouseButtonLeftIconLight,
  "regular": ComputerMouseButtonLeftIconRegular,
  "thin": ComputerMouseButtonLeftIconThin,
};

export const ComputerMouseButtonLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerMouseButtonLeftVariants[variant as keyof typeof ComputerMouseButtonLeftVariants]
      ?? ComputerMouseButtonLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerMouseButtonLeftIcon instead. */
export { ComputerMouseButtonLeftIcon as ComputerMouseButtonLeft };

const ComputerMouseButtonRightVariants = {
  "default": ComputerMouseButtonRightIconDefault,
  "light": ComputerMouseButtonRightIconLight,
  "regular": ComputerMouseButtonRightIconRegular,
  "thin": ComputerMouseButtonRightIconThin,
};

export const ComputerMouseButtonRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerMouseButtonRightVariants[variant as keyof typeof ComputerMouseButtonRightVariants]
      ?? ComputerMouseButtonRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerMouseButtonRightIcon instead. */
export { ComputerMouseButtonRightIcon as ComputerMouseButtonRight };

const ComputerMouseScrollwheelVariants = {
  "default": ComputerMouseScrollwheelIconDefault,
  "light": ComputerMouseScrollwheelIconLight,
  "regular": ComputerMouseScrollwheelIconRegular,
  "thin": ComputerMouseScrollwheelIconThin,
};

export const ComputerMouseScrollwheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerMouseScrollwheelVariants[variant as keyof typeof ComputerMouseScrollwheelVariants]
      ?? ComputerMouseScrollwheelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerMouseScrollwheelIcon instead. */
export { ComputerMouseScrollwheelIcon as ComputerMouseScrollwheel };

const ComputerSpeakerVariants = {
  "default": ComputerSpeakerIconDefault,
  "light": ComputerSpeakerIconLight,
  "regular": ComputerSpeakerIconRegular,
  "thin": ComputerSpeakerIconThin,
};

export const ComputerSpeakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerSpeakerVariants[variant as keyof typeof ComputerSpeakerVariants]
      ?? ComputerSpeakerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerSpeakerIcon instead. */
export { ComputerSpeakerIcon as ComputerSpeaker };

const ConstructionVariants = {
  "default": ConstructionIconDefault,
  "light": ConstructionIconLight,
  "regular": ConstructionIconRegular,
  "thin": ConstructionIconThin,
};

export const ConstructionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ConstructionVariants[variant as keyof typeof ConstructionVariants]
      ?? ConstructionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ConstructionIcon instead. */
export { ConstructionIcon as Construction };

const ContainerStorageVariants = {
  "default": ContainerStorageIconDefault,
  "light": ContainerStorageIconLight,
  "regular": ContainerStorageIconRegular,
  "thin": ContainerStorageIconThin,
};

export const ContainerStorageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ContainerStorageVariants[variant as keyof typeof ContainerStorageVariants]
      ?? ContainerStorageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ContainerStorageIcon instead. */
export { ContainerStorageIcon as ContainerStorage };

const ConveyorBeltVariants = {
  "default": ConveyorBeltIconDefault,
  "light": ConveyorBeltIconLight,
  "regular": ConveyorBeltIconRegular,
  "thin": ConveyorBeltIconThin,
};

export const ConveyorBeltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ConveyorBeltVariants[variant as keyof typeof ConveyorBeltVariants]
      ?? ConveyorBeltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ConveyorBeltIcon instead. */
export { ConveyorBeltIcon as ConveyorBelt };

const ConveyorBeltAltVariants = {
  "default": ConveyorBeltAltIconDefault,
  "light": ConveyorBeltAltIconLight,
  "regular": ConveyorBeltAltIconRegular,
  "thin": ConveyorBeltAltIconThin,
};

export const ConveyorBeltAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ConveyorBeltAltVariants[variant as keyof typeof ConveyorBeltAltVariants]
      ?? ConveyorBeltAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ConveyorBeltAltIcon instead. */
export { ConveyorBeltAltIcon as ConveyorBeltAlt };

const ConveyorBeltArmVariants = {
  "default": ConveyorBeltArmIconDefault,
  "light": ConveyorBeltArmIconLight,
  "regular": ConveyorBeltArmIconRegular,
  "thin": ConveyorBeltArmIconThin,
};

export const ConveyorBeltArmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ConveyorBeltArmVariants[variant as keyof typeof ConveyorBeltArmVariants]
      ?? ConveyorBeltArmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ConveyorBeltArmIcon instead. */
export { ConveyorBeltArmIcon as ConveyorBeltArm };

const ConveyorBeltEmptyVariants = {
  "default": ConveyorBeltEmptyIconDefault,
  "light": ConveyorBeltEmptyIconLight,
  "regular": ConveyorBeltEmptyIconRegular,
  "thin": ConveyorBeltEmptyIconThin,
};

export const ConveyorBeltEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ConveyorBeltEmptyVariants[variant as keyof typeof ConveyorBeltEmptyVariants]
      ?? ConveyorBeltEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ConveyorBeltEmptyIcon instead. */
export { ConveyorBeltEmptyIcon as ConveyorBeltEmpty };

const CookieVariants = {
  "default": CookieIconDefault,
  "light": CookieIconLight,
  "regular": CookieIconRegular,
  "thin": CookieIconThin,
};

export const CookieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CookieVariants[variant as keyof typeof CookieVariants]
      ?? CookieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CookieIcon instead. */
export { CookieIcon as Cookie };

const CookieBiteVariants = {
  "default": CookieBiteIconDefault,
  "light": CookieBiteIconLight,
  "regular": CookieBiteIconRegular,
  "thin": CookieBiteIconThin,
};

export const CookieBiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CookieBiteVariants[variant as keyof typeof CookieBiteVariants]
      ?? CookieBiteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CookieBiteIcon instead. */
export { CookieBiteIcon as CookieBite };

const CopyVariants = {
  "default": CopyIconDefault,
  "light": CopyIconLight,
  "regular": CopyIconRegular,
  "thin": CopyIconThin,
};

export const CopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CopyVariants[variant as keyof typeof CopyVariants]
      ?? CopyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CopyIcon instead. */
export { CopyIcon as Copy };

const CopyrightVariants = {
  "default": CopyrightIconDefault,
  "light": CopyrightIconLight,
  "regular": CopyrightIconRegular,
  "thin": CopyrightIconThin,
};

export const CopyrightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CopyrightVariants[variant as keyof typeof CopyrightVariants]
      ?? CopyrightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CopyrightIcon instead. */
export { CopyrightIcon as Copyright };

const CornVariants = {
  "default": CornIconDefault,
  "light": CornIconLight,
  "regular": CornIconRegular,
  "thin": CornIconThin,
};

export const CornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CornVariants[variant as keyof typeof CornVariants]
      ?? CornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CornIcon instead. */
export { CornIcon as Corn };

const CornerVariants = {
  "light": CornerIconLight,
  "regular": CornerIconRegular,
  "thin": CornerIconThin,
};

export const CornerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CornerVariants[variant as keyof typeof CornerVariants]
      ?? CornerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CornerIcon instead. */
export { CornerIcon as Corner };

const CouchVariants = {
  "default": CouchIconDefault,
  "light": CouchIconLight,
  "regular": CouchIconRegular,
  "thin": CouchIconThin,
};

export const CouchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CouchVariants[variant as keyof typeof CouchVariants]
      ?? CouchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CouchIcon instead. */
export { CouchIcon as Couch };

const CouchSmallVariants = {
  "default": CouchSmallIconDefault,
  "light": CouchSmallIconLight,
  "regular": CouchSmallIconRegular,
  "thin": CouchSmallIconThin,
};

export const CouchSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CouchSmallVariants[variant as keyof typeof CouchSmallVariants]
      ?? CouchSmallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CouchSmallIcon instead. */
export { CouchSmallIcon as CouchSmall };

const CourtSportVariants = {
  "default": CourtSportIconDefault,
  "light": CourtSportIconLight,
  "regular": CourtSportIconRegular,
  "thin": CourtSportIconThin,
};

export const CourtSportIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CourtSportVariants[variant as keyof typeof CourtSportVariants]
      ?? CourtSportVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CourtSportIcon instead. */
export { CourtSportIcon as CourtSport };

const CowVariants = {
  "default": CowIconDefault,
  "light": CowIconLight,
  "regular": CowIconRegular,
  "thin": CowIconThin,
};

export const CowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CowVariants[variant as keyof typeof CowVariants]
      ?? CowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CowIcon instead. */
export { CowIcon as Cow };

const CowbellVariants = {
  "default": CowbellIconDefault,
  "light": CowbellIconLight,
  "regular": CowbellIconRegular,
  "thin": CowbellIconThin,
};

export const CowbellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CowbellVariants[variant as keyof typeof CowbellVariants]
      ?? CowbellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CowbellIcon instead. */
export { CowbellIcon as Cowbell };

const CowbellCirclePlusVariants = {
  "default": CowbellCirclePlusIconDefault,
  "light": CowbellCirclePlusIconLight,
  "regular": CowbellCirclePlusIconRegular,
  "thin": CowbellCirclePlusIconThin,
};

export const CowbellCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CowbellCirclePlusVariants[variant as keyof typeof CowbellCirclePlusVariants]
      ?? CowbellCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CowbellCirclePlusIcon instead. */
export { CowbellCirclePlusIcon as CowbellCirclePlus };

const CrabVariants = {
  "default": CrabIconDefault,
  "light": CrabIconLight,
  "regular": CrabIconRegular,
  "thin": CrabIconThin,
};

export const CrabIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrabVariants[variant as keyof typeof CrabVariants]
      ?? CrabVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrabIcon instead. */
export { CrabIcon as Crab };

const CrateAppleVariants = {
  "default": CrateAppleIconDefault,
  "light": CrateAppleIconLight,
  "regular": CrateAppleIconRegular,
  "thin": CrateAppleIconThin,
};

export const CrateAppleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrateAppleVariants[variant as keyof typeof CrateAppleVariants]
      ?? CrateAppleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrateAppleIcon instead. */
export { CrateAppleIcon as CrateApple };

const CrateEmptyVariants = {
  "default": CrateEmptyIconDefault,
  "light": CrateEmptyIconLight,
  "regular": CrateEmptyIconRegular,
  "thin": CrateEmptyIconThin,
};

export const CrateEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrateEmptyVariants[variant as keyof typeof CrateEmptyVariants]
      ?? CrateEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrateEmptyIcon instead. */
export { CrateEmptyIcon as CrateEmpty };

const CreditCardVariants = {
  "default": CreditCardIconDefault,
  "light": CreditCardIconLight,
  "regular": CreditCardIconRegular,
  "thin": CreditCardIconThin,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CreditCardBlankVariants = {
  "default": CreditCardBlankIconDefault,
  "light": CreditCardBlankIconLight,
  "regular": CreditCardBlankIconRegular,
  "thin": CreditCardBlankIconThin,
};

export const CreditCardBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardBlankVariants[variant as keyof typeof CreditCardBlankVariants]
      ?? CreditCardBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardBlankIcon instead. */
export { CreditCardBlankIcon as CreditCardBlank };

const CreditCardFrontVariants = {
  "default": CreditCardFrontIconDefault,
  "light": CreditCardFrontIconLight,
  "regular": CreditCardFrontIconRegular,
  "thin": CreditCardFrontIconThin,
};

export const CreditCardFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardFrontVariants[variant as keyof typeof CreditCardFrontVariants]
      ?? CreditCardFrontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardFrontIcon instead. */
export { CreditCardFrontIcon as CreditCardFront };

const CreemeeVariants = {
  "default": CreemeeIconDefault,
  "light": CreemeeIconLight,
  "regular": CreemeeIconRegular,
  "thin": CreemeeIconThin,
};

export const CreemeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreemeeVariants[variant as keyof typeof CreemeeVariants]
      ?? CreemeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreemeeIcon instead. */
export { CreemeeIcon as Creemee };

const CricketVariants = {
  "default": CricketIconDefault,
  "light": CricketIconLight,
  "regular": CricketIconRegular,
  "thin": CricketIconThin,
};

export const CricketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CricketVariants[variant as keyof typeof CricketVariants]
      ?? CricketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CricketIcon instead. */
export { CricketIcon as Cricket };

const CricketBatVariants = {
  "default": CricketBatIconDefault,
  "light": CricketBatIconLight,
  "regular": CricketBatIconRegular,
  "thin": CricketBatIconThin,
};

export const CricketBatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CricketBatVariants[variant as keyof typeof CricketBatVariants]
      ?? CricketBatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CricketBatIcon instead. */
export { CricketBatIcon as CricketBat };

const CroissantVariants = {
  "default": CroissantIconDefault,
  "light": CroissantIconLight,
  "regular": CroissantIconRegular,
  "thin": CroissantIconThin,
};

export const CroissantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CroissantVariants[variant as keyof typeof CroissantVariants]
      ?? CroissantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CroissantIcon instead. */
export { CroissantIcon as Croissant };

const CropVariants = {
  "default": CropIconDefault,
  "light": CropIconLight,
  "regular": CropIconRegular,
  "thin": CropIconThin,
};

export const CropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CropVariants[variant as keyof typeof CropVariants]
      ?? CropVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CropIcon instead. */
export { CropIcon as Crop };

const CropAltVariants = {
  "default": CropAltIconDefault,
  "light": CropAltIconLight,
  "regular": CropAltIconRegular,
  "thin": CropAltIconThin,
};

export const CropAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CropAltVariants[variant as keyof typeof CropAltVariants]
      ?? CropAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CropAltIcon instead. */
export { CropAltIcon as CropAlt };

const CrossVariants = {
  "default": CrossIconDefault,
  "light": CrossIconLight,
  "regular": CrossIconRegular,
  "thin": CrossIconThin,
};

export const CrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrossVariants[variant as keyof typeof CrossVariants]
      ?? CrossVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrossIcon instead. */
export { CrossIcon as Cross };

const CrosshairsVariants = {
  "default": CrosshairsIconDefault,
  "light": CrosshairsIconLight,
  "regular": CrosshairsIconRegular,
  "thin": CrosshairsIconThin,
};

export const CrosshairsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrosshairsVariants[variant as keyof typeof CrosshairsVariants]
      ?? CrosshairsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrosshairsIcon instead. */
export { CrosshairsIcon as Crosshairs };

const CrosshairsSimpleVariants = {
  "default": CrosshairsSimpleIconDefault,
  "light": CrosshairsSimpleIconLight,
  "regular": CrosshairsSimpleIconRegular,
  "thin": CrosshairsSimpleIconThin,
};

export const CrosshairsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrosshairsSimpleVariants[variant as keyof typeof CrosshairsSimpleVariants]
      ?? CrosshairsSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrosshairsSimpleIcon instead. */
export { CrosshairsSimpleIcon as CrosshairsSimple };

const CrowVariants = {
  "default": CrowIconDefault,
  "light": CrowIconLight,
  "regular": CrowIconRegular,
  "thin": CrowIconThin,
};

export const CrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrowVariants[variant as keyof typeof CrowVariants]
      ?? CrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrowIcon instead. */
export { CrowIcon as Crow };

const CrownVariants = {
  "default": CrownIconDefault,
  "light": CrownIconLight,
  "regular": CrownIconRegular,
  "thin": CrownIconThin,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CrutchVariants = {
  "default": CrutchIconDefault,
  "light": CrutchIconLight,
  "regular": CrutchIconRegular,
  "thin": CrutchIconThin,
};

export const CrutchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrutchVariants[variant as keyof typeof CrutchVariants]
      ?? CrutchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrutchIcon instead. */
export { CrutchIcon as Crutch };

const CrutchesVariants = {
  "default": CrutchesIconDefault,
  "light": CrutchesIconLight,
  "regular": CrutchesIconRegular,
  "thin": CrutchesIconThin,
};

export const CrutchesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrutchesVariants[variant as keyof typeof CrutchesVariants]
      ?? CrutchesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrutchesIcon instead. */
export { CrutchesIcon as Crutches };

const CruzeiroSignVariants = {
  "default": CruzeiroSignIconDefault,
  "light": CruzeiroSignIconLight,
  "regular": CruzeiroSignIconRegular,
  "thin": CruzeiroSignIconThin,
};

export const CruzeiroSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CruzeiroSignVariants[variant as keyof typeof CruzeiroSignVariants]
      ?? CruzeiroSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CruzeiroSignIcon instead. */
export { CruzeiroSignIcon as CruzeiroSign };

const CrystalBallVariants = {
  "default": CrystalBallIconDefault,
  "light": CrystalBallIconLight,
  "regular": CrystalBallIconRegular,
  "thin": CrystalBallIconThin,
};

export const CrystalBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrystalBallVariants[variant as keyof typeof CrystalBallVariants]
      ?? CrystalBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrystalBallIcon instead. */
export { CrystalBallIcon as CrystalBall };

const CubeVariants = {
  "default": CubeIconDefault,
  "light": CubeIconLight,
  "regular": CubeIconRegular,
  "thin": CubeIconThin,
};

export const CubeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CubeVariants[variant as keyof typeof CubeVariants]
      ?? CubeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CubeIcon instead. */
export { CubeIcon as Cube };

const CubesVariants = {
  "default": CubesIconDefault,
  "light": CubesIconLight,
  "regular": CubesIconRegular,
  "thin": CubesIconThin,
};

export const CubesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CubesVariants[variant as keyof typeof CubesVariants]
      ?? CubesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CubesIcon instead. */
export { CubesIcon as Cubes };

const CubesStackedVariants = {
  "default": CubesStackedIconDefault,
  "light": CubesStackedIconLight,
  "regular": CubesStackedIconRegular,
  "thin": CubesStackedIconThin,
};

export const CubesStackedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CubesStackedVariants[variant as keyof typeof CubesStackedVariants]
      ?? CubesStackedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CubesStackedIcon instead. */
export { CubesStackedIcon as CubesStacked };

const CucumberVariants = {
  "default": CucumberIconDefault,
  "light": CucumberIconLight,
  "regular": CucumberIconRegular,
  "thin": CucumberIconThin,
};

export const CucumberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CucumberVariants[variant as keyof typeof CucumberVariants]
      ?? CucumberVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CucumberIcon instead. */
export { CucumberIcon as Cucumber };

const CupStrawVariants = {
  "default": CupStrawIconDefault,
  "light": CupStrawIconLight,
  "regular": CupStrawIconRegular,
  "thin": CupStrawIconThin,
};

export const CupStrawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CupStrawVariants[variant as keyof typeof CupStrawVariants]
      ?? CupStrawVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CupStrawIcon instead. */
export { CupStrawIcon as CupStraw };

const CupStrawSwooshVariants = {
  "default": CupStrawSwooshIconDefault,
  "light": CupStrawSwooshIconLight,
  "regular": CupStrawSwooshIconRegular,
  "thin": CupStrawSwooshIconThin,
};

export const CupStrawSwooshIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CupStrawSwooshVariants[variant as keyof typeof CupStrawSwooshVariants]
      ?? CupStrawSwooshVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CupStrawSwooshIcon instead. */
export { CupStrawSwooshIcon as CupStrawSwoosh };

const CupcakeVariants = {
  "default": CupcakeIconDefault,
  "light": CupcakeIconLight,
  "regular": CupcakeIconRegular,
  "thin": CupcakeIconThin,
};

export const CupcakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CupcakeVariants[variant as keyof typeof CupcakeVariants]
      ?? CupcakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CupcakeIcon instead. */
export { CupcakeIcon as Cupcake };

const CurlingVariants = {
  "default": CurlingIconDefault,
  "light": CurlingIconLight,
  "regular": CurlingIconRegular,
  "thin": CurlingIconThin,
};

export const CurlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CurlingVariants[variant as keyof typeof CurlingVariants]
      ?? CurlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CurlingIcon instead. */
export { CurlingIcon as Curling };

const CurrencySignVariants = {
  "default": CurrencySignIconDefault,
  "light": CurrencySignIconLight,
  "regular": CurrencySignIconRegular,
  "thin": CurrencySignIconThin,
};

export const CurrencySignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CurrencySignVariants[variant as keyof typeof CurrencySignVariants]
      ?? CurrencySignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CurrencySignIcon instead. */
export { CurrencySignIcon as CurrencySign };

const CustardVariants = {
  "default": CustardIconDefault,
  "light": CustardIconLight,
  "regular": CustardIconRegular,
  "thin": CustardIconThin,
};

export const CustardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CustardVariants[variant as keyof typeof CustardVariants]
      ?? CustardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CustardIcon instead. */
export { CustardIcon as Custard };

const CutVariants = {
  "default": CutIconDefault,
  "light": CutIconLight,
  "regular": CutIconRegular,
  "thin": CutIconThin,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "default": CutleryIconDefault,
  "light": CutleryIconLight,
  "regular": CutleryIconRegular,
  "thin": CutleryIconThin,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };

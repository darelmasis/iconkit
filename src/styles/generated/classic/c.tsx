import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CIconLight,
  CIconRegular,
  CIconSolid,
  CIconThin,
  CabIconLight,
  CabIconRegular,
  CabIconSolid,
  CabIconThin,
  CabinIconLight,
  CabinIconRegular,
  CabinIconSolid,
  CabinIconThin,
  CabinetFilingIconLight,
  CabinetFilingIconRegular,
  CabinetFilingIconSolid,
  CabinetFilingIconThin,
  CableCarIconLight,
  CableCarIconRegular,
  CableCarIconSolid,
  CableCarIconThin,
  CactusIconLight,
  CactusIconRegular,
  CactusIconSolid,
  CactusIconThin,
  CaduceusIconLight,
  CaduceusIconRegular,
  CaduceusIconSolid,
  CaduceusIconThin,
  CakeSliceIconLight,
  CakeSliceIconRegular,
  CakeSliceIconSolid,
  CakeSliceIconThin,
  CalculatorIconLight,
  CalculatorIconRegular,
  CalculatorIconSolid,
  CalculatorIconThin,
  CalculatorAltIconLight,
  CalculatorAltIconRegular,
  CalculatorAltIconSolid,
  CalculatorAltIconThin,
  CalendarIconLight,
  CalendarIconRegular,
  CalendarIconSolid,
  CalendarIconThin,
  CalendarAltIconLight,
  CalendarAltIconRegular,
  CalendarAltIconSolid,
  CalendarAltIconThin,
  CalendarArrowDownIconLight,
  CalendarArrowDownIconRegular,
  CalendarArrowDownIconSolid,
  CalendarArrowDownIconThin,
  CalendarArrowUpIconLight,
  CalendarArrowUpIconRegular,
  CalendarArrowUpIconSolid,
  CalendarArrowUpIconThin,
  CalendarCheckIconLight,
  CalendarCheckIconRegular,
  CalendarCheckIconSolid,
  CalendarCheckIconThin,
  CalendarCircleIconLight,
  CalendarCircleIconRegular,
  CalendarCircleIconSolid,
  CalendarCircleIconThin,
  CalendarCircleExclamationIconLight,
  CalendarCircleExclamationIconRegular,
  CalendarCircleExclamationIconSolid,
  CalendarCircleExclamationIconThin,
  CalendarCircleMinusIconLight,
  CalendarCircleMinusIconRegular,
  CalendarCircleMinusIconSolid,
  CalendarCircleMinusIconThin,
  CalendarCirclePlusIconLight,
  CalendarCirclePlusIconRegular,
  CalendarCirclePlusIconSolid,
  CalendarCirclePlusIconThin,
  CalendarCircleUserIconLight,
  CalendarCircleUserIconRegular,
  CalendarCircleUserIconSolid,
  CalendarCircleUserIconThin,
  CalendarClockIconLight,
  CalendarClockIconRegular,
  CalendarClockIconSolid,
  CalendarClockIconThin,
  CalendarDayIconLight,
  CalendarDayIconRegular,
  CalendarDayIconSolid,
  CalendarDayIconThin,
  CalendarEditIconLight,
  CalendarEditIconRegular,
  CalendarEditIconSolid,
  CalendarEditIconThin,
  CalendarExclamationIconLight,
  CalendarExclamationIconRegular,
  CalendarExclamationIconSolid,
  CalendarExclamationIconThin,
  CalendarHeartIconLight,
  CalendarHeartIconRegular,
  CalendarHeartIconSolid,
  CalendarHeartIconThin,
  CalendarImageIconLight,
  CalendarImageIconRegular,
  CalendarImageIconSolid,
  CalendarImageIconThin,
  CalendarLinesIconLight,
  CalendarLinesIconRegular,
  CalendarLinesIconSolid,
  CalendarLinesIconThin,
  CalendarLinesPenIconLight,
  CalendarLinesPenIconRegular,
  CalendarLinesPenIconSolid,
  CalendarLinesPenIconThin,
  CalendarMinusIconLight,
  CalendarMinusIconRegular,
  CalendarMinusIconSolid,
  CalendarMinusIconThin,
  CalendarPlusIconLight,
  CalendarPlusIconRegular,
  CalendarPlusIconSolid,
  CalendarPlusIconThin,
  CalendarRangeIconLight,
  CalendarRangeIconRegular,
  CalendarRangeIconSolid,
  CalendarRangeIconThin,
  CalendarStarIconLight,
  CalendarStarIconRegular,
  CalendarStarIconSolid,
  CalendarStarIconThin,
  CalendarTimesIconLight,
  CalendarTimesIconRegular,
  CalendarTimesIconSolid,
  CalendarTimesIconThin,
  CalendarUsersIconLight,
  CalendarUsersIconRegular,
  CalendarUsersIconSolid,
  CalendarUsersIconThin,
  CalendarWeekIconLight,
  CalendarWeekIconRegular,
  CalendarWeekIconSolid,
  CalendarWeekIconThin,
  CalendarsIconLight,
  CalendarsIconRegular,
  CalendarsIconSolid,
  CalendarsIconThin,
  CamcorderIconLight,
  CamcorderIconRegular,
  CamcorderIconSolid,
  CamcorderIconThin,
  CameraIconLight,
  CameraIconRegular,
  CameraIconSolid,
  CameraIconThin,
  CameraCctvIconLight,
  CameraCctvIconRegular,
  CameraCctvIconSolid,
  CameraCctvIconThin,
  CameraCircleIconLight,
  CameraCircleIconRegular,
  CameraCircleIconSolid,
  CameraCircleIconThin,
  CameraCircleEllipsisIconLight,
  CameraCircleEllipsisIconRegular,
  CameraCircleEllipsisIconSolid,
  CameraCircleEllipsisIconThin,
  CameraClockIconLight,
  CameraClockIconRegular,
  CameraClockIconSolid,
  CameraClockIconThin,
  CameraHomeIconLight,
  CameraHomeIconRegular,
  CameraHomeIconSolid,
  CameraHomeIconThin,
  CameraMovieIconLight,
  CameraMovieIconRegular,
  CameraMovieIconSolid,
  CameraMovieIconThin,
  CameraPolaroidIconLight,
  CameraPolaroidIconRegular,
  CameraPolaroidIconSolid,
  CameraPolaroidIconThin,
  CameraRetroIconLight,
  CameraRetroIconRegular,
  CameraRetroIconSolid,
  CameraRetroIconThin,
  CameraRotateIconLight,
  CameraRotateIconRegular,
  CameraRotateIconSolid,
  CameraRotateIconThin,
  CameraShutterIconLight,
  CameraShutterIconRegular,
  CameraShutterIconSolid,
  CameraShutterIconThin,
  CameraSlashIconLight,
  CameraSlashIconRegular,
  CameraSlashIconSolid,
  CameraSlashIconThin,
  CameraViewfinderIconLight,
  CameraViewfinderIconRegular,
  CameraViewfinderIconSolid,
  CameraViewfinderIconThin,
  CameraWebIconLight,
  CameraWebIconRegular,
  CameraWebIconSolid,
  CameraWebIconThin,
  CameraWebSlashIconLight,
  CameraWebSlashIconRegular,
  CameraWebSlashIconSolid,
  CameraWebSlashIconThin,
  CampfireIconLight,
  CampfireIconRegular,
  CampfireIconSolid,
  CampfireIconThin,
  CampgroundIconLight,
  CampgroundIconRegular,
  CampgroundIconSolid,
  CampgroundIconThin,
  CanFoodIconLight,
  CanFoodIconRegular,
  CanFoodIconSolid,
  CanFoodIconThin,
  CancerIconLight,
  CancerIconRegular,
  CancerIconSolid,
  CancerIconThin,
  CandleHolderIconLight,
  CandleHolderIconRegular,
  CandleHolderIconSolid,
  CandleHolderIconThin,
  CandyIconLight,
  CandyIconRegular,
  CandyIconSolid,
  CandyIconThin,
  CandyBarIconLight,
  CandyBarIconRegular,
  CandyBarIconSolid,
  CandyBarIconThin,
  CandyCaneIconLight,
  CandyCaneIconRegular,
  CandyCaneIconSolid,
  CandyCaneIconThin,
  CandyCornIconLight,
  CandyCornIconRegular,
  CandyCornIconSolid,
  CandyCornIconThin,
  CannabisIconLight,
  CannabisIconRegular,
  CannabisIconSolid,
  CannabisIconThin,
  CannonIconLight,
  CannonIconRegular,
  CannonIconSolid,
  CannonIconThin,
  CanoePersonIconLight,
  CanoePersonIconRegular,
  CanoePersonIconSolid,
  CanoePersonIconThin,
  CapricornIconLight,
  CapricornIconRegular,
  CapricornIconSolid,
  CapricornIconThin,
  CapsuleIconLight,
  CapsuleIconRegular,
  CapsuleIconSolid,
  CapsuleIconThin,
  CapsulesIconLight,
  CapsulesIconRegular,
  CapsulesIconSolid,
  CapsulesIconThin,
  CarAltIconLight,
  CarAltIconRegular,
  CarAltIconSolid,
  CarAltIconThin,
  CarBoltIconLight,
  CarBoltIconRegular,
  CarBoltIconSolid,
  CarBoltIconThin,
  CarBuildingIconLight,
  CarBuildingIconRegular,
  CarBuildingIconSolid,
  CarBuildingIconThin,
  CarBumpIconLight,
  CarBumpIconRegular,
  CarBumpIconSolid,
  CarBumpIconThin,
  CarBurstIconLight,
  CarBurstIconRegular,
  CarBurstIconSolid,
  CarBurstIconThin,
  CarBusIconLight,
  CarBusIconRegular,
  CarBusIconSolid,
  CarBusIconThin,
  CarCircleBoltIconLight,
  CarCircleBoltIconRegular,
  CarCircleBoltIconSolid,
  CarCircleBoltIconThin,
  CarGarageIconLight,
  CarGarageIconRegular,
  CarGarageIconSolid,
  CarGarageIconThin,
  CarKeyIconLight,
  CarKeyIconRegular,
  CarKeyIconSolid,
  CarKeyIconThin,
  CarMechanicIconLight,
  CarMechanicIconRegular,
  CarMechanicIconSolid,
  CarMechanicIconThin,
  CarMirrorsIconLight,
  CarMirrorsIconRegular,
  CarMirrorsIconSolid,
  CarMirrorsIconThin,
  CarOnIconLight,
  CarOnIconRegular,
  CarOnIconSolid,
  CarOnIconThin,
  CarPeopleIconLight,
  CarPeopleIconRegular,
  CarPeopleIconSolid,
  CarPeopleIconThin,
  CarSideIconLight,
  CarSideIconRegular,
  CarSideIconSolid,
  CarSideIconThin,
  CarSideBoltIconLight,
  CarSideBoltIconRegular,
  CarSideBoltIconSolid,
  CarSideBoltIconThin,
  CarSirenIconLight,
  CarSirenIconRegular,
  CarSirenIconSolid,
  CarSirenIconThin,
  CarSirenOnIconLight,
  CarSirenOnIconRegular,
  CarSirenOnIconSolid,
  CarSirenOnIconThin,
  CarTiltIconLight,
  CarTiltIconRegular,
  CarTiltIconSolid,
  CarTiltIconThin,
  CarTunnelIconLight,
  CarTunnelIconRegular,
  CarTunnelIconSolid,
  CarTunnelIconThin,
  CarWashIconLight,
  CarWashIconRegular,
  CarWashIconSolid,
  CarWashIconThin,
  CaravanIconLight,
  CaravanIconRegular,
  CaravanIconSolid,
  CaravanIconThin,
  CaravanAltIconLight,
  CaravanAltIconRegular,
  CaravanAltIconSolid,
  CaravanAltIconThin,
  CardClubIconLight,
  CardClubIconRegular,
  CardClubIconSolid,
  CardClubIconThin,
  CardDiamondIconLight,
  CardDiamondIconRegular,
  CardDiamondIconSolid,
  CardDiamondIconThin,
  CardHeartIconLight,
  CardHeartIconRegular,
  CardHeartIconSolid,
  CardHeartIconThin,
  CardSpadeIconLight,
  CardSpadeIconRegular,
  CardSpadeIconSolid,
  CardSpadeIconThin,
  CardsIconLight,
  CardsIconRegular,
  CardsIconSolid,
  CardsIconThin,
  CardsBlankIconLight,
  CardsBlankIconRegular,
  CardsBlankIconSolid,
  CardsBlankIconThin,
  CaretCircleDownIconLight,
  CaretCircleDownIconRegular,
  CaretCircleDownIconSolid,
  CaretCircleDownIconThin,
  CaretCircleLeftIconLight,
  CaretCircleLeftIconRegular,
  CaretCircleLeftIconSolid,
  CaretCircleLeftIconThin,
  CaretCircleRightIconLight,
  CaretCircleRightIconRegular,
  CaretCircleRightIconSolid,
  CaretCircleRightIconThin,
  CaretCircleUpIconLight,
  CaretCircleUpIconRegular,
  CaretCircleUpIconSolid,
  CaretCircleUpIconThin,
  CaretDownIconLight,
  CaretDownIconRegular,
  CaretDownIconSolid,
  CaretDownIconThin,
  CaretLargeDownIconLight,
  CaretLargeDownIconRegular,
  CaretLargeDownIconSolid,
  CaretLargeDownIconThin,
  CaretLargeLeftIconLight,
  CaretLargeLeftIconRegular,
  CaretLargeLeftIconSolid,
  CaretLargeLeftIconThin,
  CaretLargeRightIconLight,
  CaretLargeRightIconRegular,
  CaretLargeRightIconSolid,
  CaretLargeRightIconThin,
  CaretLargeUpIconLight,
  CaretLargeUpIconRegular,
  CaretLargeUpIconSolid,
  CaretLargeUpIconThin,
  CaretLeftIconLight,
  CaretLeftIconRegular,
  CaretLeftIconSolid,
  CaretLeftIconThin,
  CaretRightIconLight,
  CaretRightIconRegular,
  CaretRightIconSolid,
  CaretRightIconThin,
  CaretSquareDownIconLight,
  CaretSquareDownIconRegular,
  CaretSquareDownIconSolid,
  CaretSquareDownIconThin,
  CaretSquareLeftIconLight,
  CaretSquareLeftIconRegular,
  CaretSquareLeftIconSolid,
  CaretSquareLeftIconThin,
  CaretSquareRightIconLight,
  CaretSquareRightIconRegular,
  CaretSquareRightIconSolid,
  CaretSquareRightIconThin,
  CaretSquareUpIconLight,
  CaretSquareUpIconRegular,
  CaretSquareUpIconSolid,
  CaretSquareUpIconThin,
  CaretUpIconLight,
  CaretUpIconRegular,
  CaretUpIconSolid,
  CaretUpIconThin,
  CarrotIconLight,
  CarrotIconRegular,
  CarrotIconSolid,
  CarrotIconThin,
  CarsIconLight,
  CarsIconRegular,
  CarsIconSolid,
  CarsIconThin,
  CartArrowDownIconLight,
  CartArrowDownIconRegular,
  CartArrowDownIconSolid,
  CartArrowDownIconThin,
  CartArrowUpIconLight,
  CartArrowUpIconRegular,
  CartArrowUpIconSolid,
  CartArrowUpIconThin,
  CartCircleArrowDownIconLight,
  CartCircleArrowDownIconRegular,
  CartCircleArrowDownIconSolid,
  CartCircleArrowDownIconThin,
  CartCircleArrowUpIconLight,
  CartCircleArrowUpIconRegular,
  CartCircleArrowUpIconSolid,
  CartCircleArrowUpIconThin,
  CartCircleCheckIconLight,
  CartCircleCheckIconRegular,
  CartCircleCheckIconSolid,
  CartCircleCheckIconThin,
  CartCircleExclamationIconLight,
  CartCircleExclamationIconRegular,
  CartCircleExclamationIconSolid,
  CartCircleExclamationIconThin,
  CartCirclePlusIconLight,
  CartCirclePlusIconRegular,
  CartCirclePlusIconSolid,
  CartCirclePlusIconThin,
  CartCircleXmarkIconLight,
  CartCircleXmarkIconRegular,
  CartCircleXmarkIconSolid,
  CartCircleXmarkIconThin,
  CartFlatbedIconLight,
  CartFlatbedIconRegular,
  CartFlatbedIconSolid,
  CartFlatbedIconThin,
  CartFlatbedBoxesIconLight,
  CartFlatbedBoxesIconRegular,
  CartFlatbedBoxesIconSolid,
  CartFlatbedBoxesIconThin,
  CartFlatbedEmptyIconLight,
  CartFlatbedEmptyIconRegular,
  CartFlatbedEmptyIconSolid,
  CartFlatbedEmptyIconThin,
  CartFlatbedSuitcaseIconLight,
  CartFlatbedSuitcaseIconRegular,
  CartFlatbedSuitcaseIconSolid,
  CartFlatbedSuitcaseIconThin,
  CartMinusIconLight,
  CartMinusIconRegular,
  CartMinusIconSolid,
  CartMinusIconThin,
  CartPlusIconLight,
  CartPlusIconRegular,
  CartPlusIconSolid,
  CartPlusIconThin,
  CartShoppingIconLight,
  CartShoppingIconRegular,
  CartShoppingIconSolid,
  CartShoppingIconThin,
  CartShoppingFastIconLight,
  CartShoppingFastIconRegular,
  CartShoppingFastIconSolid,
  CartShoppingFastIconThin,
  CartXmarkIconLight,
  CartXmarkIconRegular,
  CartXmarkIconSolid,
  CartXmarkIconThin,
  CashRegisterIconLight,
  CashRegisterIconRegular,
  CashRegisterIconSolid,
  CashRegisterIconThin,
  CassetteTapeIconLight,
  CassetteTapeIconRegular,
  CassetteTapeIconSolid,
  CassetteTapeIconThin,
  CassetteVhsIconLight,
  CassetteVhsIconRegular,
  CassetteVhsIconSolid,
  CassetteVhsIconThin,
  CastleIconLight,
  CastleIconRegular,
  CastleIconSolid,
  CastleIconThin,
  CatIconLight,
  CatIconRegular,
  CatIconSolid,
  CatIconThin,
  CatSpaceIconLight,
  CatSpaceIconRegular,
  CatSpaceIconSolid,
  CatSpaceIconThin,
  CauldronIconLight,
  CauldronIconRegular,
  CauldronIconSolid,
  CauldronIconThin,
  CediSignIconLight,
  CediSignIconRegular,
  CediSignIconSolid,
  CediSignIconThin,
  CentSignIconLight,
  CentSignIconRegular,
  CentSignIconSolid,
  CentSignIconThin,
  CertificateIconLight,
  CertificateIconRegular,
  CertificateIconSolid,
  CertificateIconThin,
  ChainIconLight,
  ChainIconRegular,
  ChainIconSolid,
  ChainIconThin,
  ChainBrokenIconLight,
  ChainBrokenIconRegular,
  ChainBrokenIconSolid,
  ChainBrokenIconThin,
  ChainHorizontalIconLight,
  ChainHorizontalIconRegular,
  ChainHorizontalIconSolid,
  ChainHorizontalIconThin,
  ChainHorizontalSlashIconLight,
  ChainHorizontalSlashIconRegular,
  ChainHorizontalSlashIconSolid,
  ChainHorizontalSlashIconThin,
  ChairIconLight,
  ChairIconRegular,
  ChairIconSolid,
  ChairIconThin,
  ChairOfficeIconLight,
  ChairOfficeIconRegular,
  ChairOfficeIconSolid,
  ChairOfficeIconThin,
  ChalkboardTeacherIconLight,
  ChalkboardTeacherIconRegular,
  ChalkboardTeacherIconSolid,
  ChalkboardTeacherIconThin,
  ChampagneGlassIconLight,
  ChampagneGlassIconRegular,
  ChampagneGlassIconSolid,
  ChampagneGlassIconThin,
  ChampagneGlassesIconLight,
  ChampagneGlassesIconRegular,
  ChampagneGlassesIconSolid,
  ChampagneGlassesIconThin,
  ChargingStationIconLight,
  ChargingStationIconRegular,
  ChargingStationIconSolid,
  ChargingStationIconThin,
  ChartBulletIconLight,
  ChartBulletIconRegular,
  ChartBulletIconSolid,
  ChartBulletIconThin,
  ChartCandlestickIconLight,
  ChartCandlestickIconRegular,
  ChartCandlestickIconSolid,
  ChartCandlestickIconThin,
  ChartColumnIconLight,
  ChartColumnIconRegular,
  ChartColumnIconSolid,
  ChartColumnIconThin,
  ChartDiagramIconLight,
  ChartDiagramIconRegular,
  ChartDiagramIconSolid,
  ChartDiagramIconThin,
  ChartFftIconLight,
  ChartFftIconRegular,
  ChartFftIconSolid,
  ChartFftIconThin,
  ChartGanttIconLight,
  ChartGanttIconRegular,
  ChartGanttIconSolid,
  ChartGanttIconThin,
  ChartKanbanIconLight,
  ChartKanbanIconRegular,
  ChartKanbanIconSolid,
  ChartKanbanIconThin,
  ChartLineIconLight,
  ChartLineIconRegular,
  ChartLineIconSolid,
  ChartLineIconThin,
  ChartLineDownIconLight,
  ChartLineDownIconRegular,
  ChartLineDownIconSolid,
  ChartLineDownIconThin,
  ChartLineUpIconLight,
  ChartLineUpIconRegular,
  ChartLineUpIconSolid,
  ChartLineUpIconThin,
  ChartLineUpDownIconLight,
  ChartLineUpDownIconRegular,
  ChartLineUpDownIconSolid,
  ChartLineUpDownIconThin,
  ChartMixedUpCircleCurrencyIconLight,
  ChartMixedUpCircleCurrencyIconRegular,
  ChartMixedUpCircleCurrencyIconSolid,
  ChartMixedUpCircleCurrencyIconThin,
  ChartMixedUpCircleDollarIconLight,
  ChartMixedUpCircleDollarIconRegular,
  ChartMixedUpCircleDollarIconSolid,
  ChartMixedUpCircleDollarIconThin,
  ChartNetworkIconLight,
  ChartNetworkIconRegular,
  ChartNetworkIconSolid,
  ChartNetworkIconThin,
  ChartPieIconLight,
  ChartPieIconRegular,
  ChartPieIconSolid,
  ChartPieIconThin,
  ChartPieAltIconLight,
  ChartPieAltIconRegular,
  ChartPieAltIconSolid,
  ChartPieAltIconThin,
  ChartPieSimpleCircleCurrencyIconLight,
  ChartPieSimpleCircleCurrencyIconRegular,
  ChartPieSimpleCircleCurrencyIconSolid,
  ChartPieSimpleCircleCurrencyIconThin,
  ChartPieSimpleCircleDollarIconLight,
  ChartPieSimpleCircleDollarIconRegular,
  ChartPieSimpleCircleDollarIconSolid,
  ChartPieSimpleCircleDollarIconThin,
  ChartPyramidIconLight,
  ChartPyramidIconRegular,
  ChartPyramidIconSolid,
  ChartPyramidIconThin,
  ChartRadarIconLight,
  ChartRadarIconRegular,
  ChartRadarIconSolid,
  ChartRadarIconThin,
  ChartScatterIconLight,
  ChartScatterIconRegular,
  ChartScatterIconSolid,
  ChartScatterIconThin,
  ChartScatter3dIconLight,
  ChartScatter3dIconRegular,
  ChartScatter3dIconSolid,
  ChartScatter3dIconThin,
  ChartScatterBubbleIconLight,
  ChartScatterBubbleIconRegular,
  ChartScatterBubbleIconSolid,
  ChartScatterBubbleIconThin,
  ChartSimpleIconLight,
  ChartSimpleIconRegular,
  ChartSimpleIconSolid,
  ChartSimpleIconThin,
  ChartSimpleHorizontalIconLight,
  ChartSimpleHorizontalIconRegular,
  ChartSimpleHorizontalIconSolid,
  ChartSimpleHorizontalIconThin,
  ChartSineIconLight,
  ChartSineIconRegular,
  ChartSineIconSolid,
  ChartSineIconThin,
  ChartTreeMapIconLight,
  ChartTreeMapIconRegular,
  ChartTreeMapIconSolid,
  ChartTreeMapIconThin,
  ChartUserIconLight,
  ChartUserIconRegular,
  ChartUserIconSolid,
  ChartUserIconThin,
  ChartWaterfallIconLight,
  ChartWaterfallIconRegular,
  ChartWaterfallIconSolid,
  ChartWaterfallIconThin,
  CheckIconLight,
  CheckIconRegular,
  CheckIconSolid,
  CheckIconThin,
  CheckCircleIconLight,
  CheckCircleIconRegular,
  CheckCircleIconSolid,
  CheckCircleIconThin,
  CheckDoubleIconLight,
  CheckDoubleIconRegular,
  CheckDoubleIconSolid,
  CheckDoubleIconThin,
  CheckSquareIconLight,
  CheckSquareIconRegular,
  CheckSquareIconSolid,
  CheckSquareIconThin,
  CheckToSlotIconLight,
  CheckToSlotIconRegular,
  CheckToSlotIconSolid,
  CheckToSlotIconThin,
  CheeseIconLight,
  CheeseIconRegular,
  CheeseIconSolid,
  CheeseIconThin,
  CheeseSwissIconLight,
  CheeseSwissIconRegular,
  CheeseSwissIconSolid,
  CheeseSwissIconThin,
  ChemexIconLight,
  ChemexIconRegular,
  ChemexIconSolid,
  ChemexIconThin,
  CherriesIconLight,
  CherriesIconRegular,
  CherriesIconSolid,
  CherriesIconThin,
  ChessIconLight,
  ChessIconRegular,
  ChessIconSolid,
  ChessIconThin,
  ChessBishopIconLight,
  ChessBishopIconRegular,
  ChessBishopIconSolid,
  ChessBishopIconThin,
  ChessBishopAltIconLight,
  ChessBishopAltIconRegular,
  ChessBishopAltIconSolid,
  ChessBishopAltIconThin,
  ChessBoardIconLight,
  ChessBoardIconRegular,
  ChessBoardIconSolid,
  ChessBoardIconThin,
  ChessClockIconLight,
  ChessClockIconRegular,
  ChessClockIconSolid,
  ChessClockIconThin,
  ChessClockAltIconLight,
  ChessClockAltIconRegular,
  ChessClockAltIconSolid,
  ChessClockAltIconThin,
  ChessKingIconLight,
  ChessKingIconRegular,
  ChessKingIconSolid,
  ChessKingIconThin,
  ChessKingAltIconLight,
  ChessKingAltIconRegular,
  ChessKingAltIconSolid,
  ChessKingAltIconThin,
  ChessKnightIconLight,
  ChessKnightIconRegular,
  ChessKnightIconSolid,
  ChessKnightIconThin,
  ChessKnightAltIconLight,
  ChessKnightAltIconRegular,
  ChessKnightAltIconSolid,
  ChessKnightAltIconThin,
  ChessPawnIconLight,
  ChessPawnIconRegular,
  ChessPawnIconSolid,
  ChessPawnIconThin,
  ChessPawnAltIconLight,
  ChessPawnAltIconRegular,
  ChessPawnAltIconSolid,
  ChessPawnAltIconThin,
  ChessQueenIconLight,
  ChessQueenIconRegular,
  ChessQueenIconSolid,
  ChessQueenIconThin,
  ChessQueenAltIconLight,
  ChessQueenAltIconRegular,
  ChessQueenAltIconSolid,
  ChessQueenAltIconThin,
  ChessRookIconLight,
  ChessRookIconRegular,
  ChessRookIconSolid,
  ChessRookIconThin,
  ChessRookAltIconLight,
  ChessRookAltIconRegular,
  ChessRookAltIconSolid,
  ChessRookAltIconThin,
  ChestDrawersIconLight,
  ChestDrawersIconRegular,
  ChestDrawersIconSolid,
  ChestDrawersIconThin,
  ChestnutIconLight,
  ChestnutIconRegular,
  ChestnutIconSolid,
  ChestnutIconThin,
  ChevronCircleDownIconLight,
  ChevronCircleDownIconRegular,
  ChevronCircleDownIconSolid,
  ChevronCircleDownIconThin,
  ChevronCircleLeftIconLight,
  ChevronCircleLeftIconRegular,
  ChevronCircleLeftIconSolid,
  ChevronCircleLeftIconThin,
  ChevronCircleRightIconLight,
  ChevronCircleRightIconRegular,
  ChevronCircleRightIconSolid,
  ChevronCircleRightIconThin,
  ChevronCircleUpIconLight,
  ChevronCircleUpIconRegular,
  ChevronCircleUpIconSolid,
  ChevronCircleUpIconThin,
  ChevronDoubleDownIconLight,
  ChevronDoubleDownIconRegular,
  ChevronDoubleDownIconSolid,
  ChevronDoubleDownIconThin,
  ChevronDoubleLeftIconLight,
  ChevronDoubleLeftIconRegular,
  ChevronDoubleLeftIconSolid,
  ChevronDoubleLeftIconThin,
  ChevronDoubleRightIconLight,
  ChevronDoubleRightIconRegular,
  ChevronDoubleRightIconSolid,
  ChevronDoubleRightIconThin,
  ChevronDoubleUpIconLight,
  ChevronDoubleUpIconRegular,
  ChevronDoubleUpIconSolid,
  ChevronDoubleUpIconThin,
  ChevronDownIconLight,
  ChevronDownIconRegular,
  ChevronDownIconSolid,
  ChevronDownIconThin,
  ChevronLeftIconLight,
  ChevronLeftIconRegular,
  ChevronLeftIconSolid,
  ChevronLeftIconThin,
  ChevronRightIconLight,
  ChevronRightIconRegular,
  ChevronRightIconSolid,
  ChevronRightIconThin,
  ChevronSquareDownIconLight,
  ChevronSquareDownIconRegular,
  ChevronSquareDownIconSolid,
  ChevronSquareDownIconThin,
  ChevronSquareLeftIconLight,
  ChevronSquareLeftIconRegular,
  ChevronSquareLeftIconSolid,
  ChevronSquareLeftIconThin,
  ChevronSquareRightIconLight,
  ChevronSquareRightIconRegular,
  ChevronSquareRightIconSolid,
  ChevronSquareRightIconThin,
  ChevronSquareUpIconLight,
  ChevronSquareUpIconRegular,
  ChevronSquareUpIconSolid,
  ChevronSquareUpIconThin,
  ChevronUpIconLight,
  ChevronUpIconRegular,
  ChevronUpIconSolid,
  ChevronUpIconThin,
  ChfSignIconLight,
  ChfSignIconRegular,
  ChfSignIconSolid,
  ChfSignIconThin,
  ChildIconLight,
  ChildIconRegular,
  ChildIconSolid,
  ChildIconThin,
  ChildCombatantIconLight,
  ChildCombatantIconRegular,
  ChildCombatantIconSolid,
  ChildCombatantIconThin,
  ChildDressIconLight,
  ChildDressIconRegular,
  ChildDressIconSolid,
  ChildDressIconThin,
  ChildReachingIconLight,
  ChildReachingIconRegular,
  ChildReachingIconSolid,
  ChildReachingIconThin,
  ChildrenIconLight,
  ChildrenIconRegular,
  ChildrenIconSolid,
  ChildrenIconThin,
  ChimneyIconLight,
  ChimneyIconRegular,
  ChimneyIconSolid,
  ChimneyIconThin,
  ChopsticksIconLight,
  ChopsticksIconRegular,
  ChopsticksIconSolid,
  ChopsticksIconThin,
  ChurchIconLight,
  ChurchIconRegular,
  ChurchIconSolid,
  ChurchIconThin,
  CircleIconLight,
  CircleIconRegular,
  CircleIconSolid,
  CircleIconThin,
  Circle0IconLight,
  Circle0IconRegular,
  Circle0IconSolid,
  Circle0IconThin,
  Circle1IconLight,
  Circle1IconRegular,
  Circle1IconSolid,
  Circle1IconThin,
  Circle2IconLight,
  Circle2IconRegular,
  Circle2IconSolid,
  Circle2IconThin,
  Circle3IconLight,
  Circle3IconRegular,
  Circle3IconSolid,
  Circle3IconThin,
  Circle4IconLight,
  Circle4IconRegular,
  Circle4IconSolid,
  Circle4IconThin,
  Circle5IconLight,
  Circle5IconRegular,
  Circle5IconSolid,
  Circle5IconThin,
  Circle6IconLight,
  Circle6IconRegular,
  Circle6IconSolid,
  Circle6IconThin,
  Circle7IconLight,
  Circle7IconRegular,
  Circle7IconSolid,
  Circle7IconThin,
  Circle8IconLight,
  Circle8IconRegular,
  Circle8IconSolid,
  Circle8IconThin,
  Circle9IconLight,
  Circle9IconRegular,
  Circle9IconSolid,
  Circle9IconThin,
  CircleAIconLight,
  CircleAIconRegular,
  CircleAIconSolid,
  CircleAIconThin,
  CircleAmpersandIconLight,
  CircleAmpersandIconRegular,
  CircleAmpersandIconSolid,
  CircleAmpersandIconThin,
  CircleArrowDownLeftIconLight,
  CircleArrowDownLeftIconRegular,
  CircleArrowDownLeftIconSolid,
  CircleArrowDownLeftIconThin,
  CircleArrowDownRightIconLight,
  CircleArrowDownRightIconRegular,
  CircleArrowDownRightIconSolid,
  CircleArrowDownRightIconThin,
  CircleArrowUpLeftIconLight,
  CircleArrowUpLeftIconRegular,
  CircleArrowUpLeftIconSolid,
  CircleArrowUpLeftIconThin,
  CircleArrowUpRightIconLight,
  CircleArrowUpRightIconRegular,
  CircleArrowUpRightIconSolid,
  CircleArrowUpRightIconThin,
  CircleAustralIconLight,
  CircleAustralIconRegular,
  CircleAustralIconSolid,
  CircleAustralIconThin,
  CircleAustralianDollarIconLight,
  CircleAustralianDollarIconRegular,
  CircleAustralianDollarIconSolid,
  CircleAustralianDollarIconThin,
  CircleBIconLight,
  CircleBIconRegular,
  CircleBIconSolid,
  CircleBIconThin,
  CircleBahtIconLight,
  CircleBahtIconRegular,
  CircleBahtIconSolid,
  CircleBahtIconThin,
  CircleBangladeshiTakaIconLight,
  CircleBangladeshiTakaIconRegular,
  CircleBangladeshiTakaIconSolid,
  CircleBangladeshiTakaIconThin,
  CircleBitcoinIconLight,
  CircleBitcoinIconRegular,
  CircleBitcoinIconSolid,
  CircleBitcoinIconThin,
  CircleBoltIconLight,
  CircleBoltIconRegular,
  CircleBoltIconSolid,
  CircleBoltIconThin,
  CircleBrazilianRealIconLight,
  CircleBrazilianRealIconRegular,
  CircleBrazilianRealIconSolid,
  CircleBrazilianRealIconThin,
  CircleCIconLight,
  CircleCIconRegular,
  CircleCIconSolid,
  CircleCIconThin,
  CircleCediIconLight,
  CircleCediIconRegular,
  CircleCediIconSolid,
  CircleCediIconThin,
  CircleCentIconLight,
  CircleCentIconRegular,
  CircleCentIconSolid,
  CircleCentIconThin,
  CircleChfIconLight,
  CircleChfIconRegular,
  CircleChfIconSolid,
  CircleChfIconThin,
  CircleColonIconLight,
  CircleColonIconRegular,
  CircleColonIconSolid,
  CircleColonIconThin,
  CircleCruzeiroIconLight,
  CircleCruzeiroIconRegular,
  CircleCruzeiroIconSolid,
  CircleCruzeiroIconThin,
  CircleCurrencyIconLight,
  CircleCurrencyIconRegular,
  CircleCurrencyIconSolid,
  CircleCurrencyIconThin,
  CircleDIconLight,
  CircleDIconRegular,
  CircleDIconSolid,
  CircleDIconThin,
  CircleDanishKroneIconLight,
  CircleDanishKroneIconRegular,
  CircleDanishKroneIconSolid,
  CircleDanishKroneIconThin,
  CircleDashedIconLight,
  CircleDashedIconRegular,
  CircleDashedIconSolid,
  CircleDashedIconThin,
  CircleDivideIconLight,
  CircleDivideIconRegular,
  CircleDivideIconSolid,
  CircleDivideIconThin,
  CircleDollarIconLight,
  CircleDollarIconRegular,
  CircleDollarIconSolid,
  CircleDollarIconThin,
  CircleDollarToSlotIconLight,
  CircleDollarToSlotIconRegular,
  CircleDollarToSlotIconSolid,
  CircleDollarToSlotIconThin,
  CircleDongIconLight,
  CircleDongIconRegular,
  CircleDongIconSolid,
  CircleDongIconThin,
  CircleDotIconLight,
  CircleDotIconRegular,
  CircleDotIconSolid,
  CircleDotIconThin,
  CircleDownLeftIconLight,
  CircleDownLeftIconRegular,
  CircleDownLeftIconSolid,
  CircleDownLeftIconThin,
  CircleDownRightIconLight,
  CircleDownRightIconRegular,
  CircleDownRightIconSolid,
  CircleDownRightIconThin,
  CircleEIconLight,
  CircleEIconRegular,
  CircleEIconSolid,
  CircleEIconThin,
  CircleEllipsisIconLight,
  CircleEllipsisIconRegular,
  CircleEllipsisIconSolid,
  CircleEllipsisIconThin,
  CircleEllipsisVerticalIconLight,
  CircleEllipsisVerticalIconRegular,
  CircleEllipsisVerticalIconSolid,
  CircleEllipsisVerticalIconThin,
  CircleEnvelopeIconLight,
  CircleEnvelopeIconRegular,
  CircleEnvelopeIconSolid,
  CircleEnvelopeIconThin,
  CircleEqualsIconLight,
  CircleEqualsIconRegular,
  CircleEqualsIconSolid,
  CircleEqualsIconThin,
  CircleEuroIconLight,
  CircleEuroIconRegular,
  CircleEuroIconSolid,
  CircleEuroIconThin,
  CircleEurozoneIconLight,
  CircleEurozoneIconRegular,
  CircleEurozoneIconSolid,
  CircleEurozoneIconThin,
  CircleExclamationIconLight,
  CircleExclamationIconRegular,
  CircleExclamationIconSolid,
  CircleExclamationIconThin,
  CircleExclamationCheckIconLight,
  CircleExclamationCheckIconRegular,
  CircleExclamationCheckIconSolid,
  CircleExclamationCheckIconThin,
  CircleFIconLight,
  CircleFIconRegular,
  CircleFIconSolid,
  CircleFIconThin,
  CircleFlorinIconLight,
  CircleFlorinIconRegular,
  CircleFlorinIconSolid,
  CircleFlorinIconThin,
  CircleFrancIconLight,
  CircleFrancIconRegular,
  CircleFrancIconSolid,
  CircleFrancIconThin,
  CircleGIconLight,
  CircleGIconRegular,
  CircleGIconSolid,
  CircleGIconThin,
  CircleGfIconLight,
  CircleGfIconRegular,
  CircleGfIconSolid,
  CircleGfIconThin,
  CircleGuaraniIconLight,
  CircleGuaraniIconRegular,
  CircleGuaraniIconSolid,
  CircleGuaraniIconThin,
  CircleHIconLight,
  CircleHIconRegular,
  CircleHIconSolid,
  CircleHIconThin,
  CircleHalfIconLight,
  CircleHalfIconRegular,
  CircleHalfIconSolid,
  CircleHalfIconThin,
  CircleHalfHorizontalIconLight,
  CircleHalfHorizontalIconRegular,
  CircleHalfHorizontalIconSolid,
  CircleHalfHorizontalIconThin,
  CircleHalfStrokeHorizontalIconLight,
  CircleHalfStrokeHorizontalIconRegular,
  CircleHalfStrokeHorizontalIconSolid,
  CircleHalfStrokeHorizontalIconThin,
  CircleHeartIconLight,
  CircleHeartIconRegular,
  CircleHeartIconSolid,
  CircleHeartIconThin,
  CircleHouseIconLight,
  CircleHouseIconRegular,
  CircleHouseIconSolid,
  CircleHouseIconThin,
  CircleHryvniaIconLight,
  CircleHryvniaIconRegular,
  CircleHryvniaIconSolid,
  CircleHryvniaIconThin,
  CircleIIconLight,
  CircleIIconRegular,
  CircleIIconSolid,
  CircleIIconThin,
  CircleIndianRupeeIconLight,
  CircleIndianRupeeIconRegular,
  CircleIndianRupeeIconSolid,
  CircleIndianRupeeIconThin,
  CircleInfoIconLight,
  CircleInfoIconRegular,
  CircleInfoIconSolid,
  CircleInfoIconThin,
  CircleJIconLight,
  CircleJIconRegular,
  CircleJIconSolid,
  CircleJIconThin,
  CircleKIconLight,
  CircleKIconRegular,
  CircleKIconSolid,
  CircleKIconThin,
  CircleKipIconLight,
  CircleKipIconRegular,
  CircleKipIconSolid,
  CircleKipIconThin,
  CircleLIconLight,
  CircleLIconRegular,
  CircleLIconSolid,
  CircleLIconThin,
  CircleLariIconLight,
  CircleLariIconRegular,
  CircleLariIconSolid,
  CircleLariIconThin,
  CircleLiraIconLight,
  CircleLiraIconRegular,
  CircleLiraIconSolid,
  CircleLiraIconThin,
  CircleLitecoinIconLight,
  CircleLitecoinIconRegular,
  CircleLitecoinIconSolid,
  CircleLitecoinIconThin,
  CircleLocationArrowIconLight,
  CircleLocationArrowIconRegular,
  CircleLocationArrowIconSolid,
  CircleLocationArrowIconThin,
  CircleMIconLight,
  CircleMIconRegular,
  CircleMIconSolid,
  CircleMIconThin,
  CircleMalaysianRinggitIconLight,
  CircleMalaysianRinggitIconRegular,
  CircleMalaysianRinggitIconSolid,
  CircleMalaysianRinggitIconThin,
  CircleManatIconLight,
  CircleManatIconRegular,
  CircleManatIconSolid,
  CircleManatIconThin,
  CircleMicrophoneIconLight,
  CircleMicrophoneIconRegular,
  CircleMicrophoneIconSolid,
  CircleMicrophoneIconThin,
  CircleMicrophoneLinesIconLight,
  CircleMicrophoneLinesIconRegular,
  CircleMicrophoneLinesIconSolid,
  CircleMicrophoneLinesIconThin,
  CircleMillIconLight,
  CircleMillIconRegular,
  CircleMillIconSolid,
  CircleMillIconThin,
  CircleMinusIconLight,
  CircleMinusIconRegular,
  CircleMinusIconSolid,
  CircleMinusIconThin,
  CircleMoonIconLight,
  CircleMoonIconRegular,
  CircleMoonIconSolid,
  CircleMoonIconThin,
  CircleNIconLight,
  CircleNIconRegular,
  CircleNIconSolid,
  CircleNIconThin,
  CircleNairaIconLight,
  CircleNairaIconRegular,
  CircleNairaIconSolid,
  CircleNairaIconThin,
  CircleNodesIconLight,
  CircleNodesIconRegular,
  CircleNodesIconSolid,
  CircleNodesIconThin,
  CircleNorwegianKroneIconLight,
  CircleNorwegianKroneIconRegular,
  CircleNorwegianKroneIconSolid,
  CircleNorwegianKroneIconThin,
  CircleNotchIconLight,
  CircleNotchIconRegular,
  CircleNotchIconSolid,
  CircleNotchIconThin,
  CircleOIconLight,
  CircleOIconRegular,
  CircleOIconSolid,
  CircleOIconThin,
  CirclePIconLight,
  CirclePIconRegular,
  CirclePIconSolid,
  CirclePIconThin,
  CircleParkingIconLight,
  CircleParkingIconRegular,
  CircleParkingIconSolid,
  CircleParkingIconThin,
  CirclePauseIconLight,
  CirclePauseIconRegular,
  CirclePauseIconSolid,
  CirclePauseIconThin,
  CirclePeruvianSolesIconLight,
  CirclePeruvianSolesIconRegular,
  CirclePeruvianSolesIconSolid,
  CirclePeruvianSolesIconThin,
  CirclePesetaIconLight,
  CirclePesetaIconRegular,
  CirclePesetaIconSolid,
  CirclePesetaIconThin,
  CirclePesoIconLight,
  CirclePesoIconRegular,
  CirclePesoIconSolid,
  CirclePesoIconThin,
  CirclePhoneIconLight,
  CirclePhoneIconRegular,
  CirclePhoneIconSolid,
  CirclePhoneIconThin,
  CirclePhoneFlipIconLight,
  CirclePhoneFlipIconRegular,
  CirclePhoneFlipIconSolid,
  CirclePhoneFlipIconThin,
  CirclePhoneHangupIconLight,
  CirclePhoneHangupIconRegular,
  CirclePhoneHangupIconSolid,
  CirclePhoneHangupIconThin,
  CirclePlayIconLight,
  CirclePlayIconRegular,
  CirclePlayIconSolid,
  CirclePlayIconThin,
  CirclePlusIconLight,
  CirclePlusIconRegular,
  CirclePlusIconSolid,
  CirclePlusIconThin,
  CirclePolishZlotyIconLight,
  CirclePolishZlotyIconRegular,
  CirclePolishZlotyIconSolid,
  CirclePolishZlotyIconThin,
  CircleQIconLight,
  CircleQIconRegular,
  CircleQIconSolid,
  CircleQIconThin,
  CircleQuarterIconLight,
  CircleQuarterIconRegular,
  CircleQuarterIconSolid,
  CircleQuarterIconThin,
  CircleQuarterStrokeIconLight,
  CircleQuarterStrokeIconRegular,
  CircleQuarterStrokeIconSolid,
  CircleQuarterStrokeIconThin,
  CircleQuartersIconLight,
  CircleQuartersIconRegular,
  CircleQuartersIconSolid,
  CircleQuartersIconThin,
  CircleQuestionIconLight,
  CircleQuestionIconRegular,
  CircleQuestionIconSolid,
  CircleQuestionIconThin,
  CircleRIconLight,
  CircleRIconRegular,
  CircleRIconSolid,
  CircleRIconThin,
  CircleRadiationIconLight,
  CircleRadiationIconRegular,
  CircleRadiationIconSolid,
  CircleRadiationIconThin,
  CircleRenminbiIconLight,
  CircleRenminbiIconRegular,
  CircleRenminbiIconSolid,
  CircleRenminbiIconThin,
  CircleRubleIconLight,
  CircleRubleIconRegular,
  CircleRubleIconSolid,
  CircleRubleIconThin,
  CircleRupeeIconLight,
  CircleRupeeIconRegular,
  CircleRupeeIconSolid,
  CircleRupeeIconThin,
  CircleRupiahIconLight,
  CircleRupiahIconRegular,
  CircleRupiahIconSolid,
  CircleRupiahIconThin,
  CircleSIconLight,
  CircleSIconRegular,
  CircleSIconSolid,
  CircleSIconThin,
  CircleShareNodesIconLight,
  CircleShareNodesIconRegular,
  CircleShareNodesIconSolid,
  CircleShareNodesIconThin,
  CircleShekelIconLight,
  CircleShekelIconRegular,
  CircleShekelIconSolid,
  CircleShekelIconThin,
  CircleSmallIconLight,
  CircleSmallIconRegular,
  CircleSmallIconSolid,
  CircleSmallIconThin,
  CircleSortIconLight,
  CircleSortIconRegular,
  CircleSortIconSolid,
  CircleSortIconThin,
  CircleSortDownIconLight,
  CircleSortDownIconRegular,
  CircleSortDownIconSolid,
  CircleSortDownIconThin,
  CircleSortUpIconLight,
  CircleSortUpIconRegular,
  CircleSortUpIconSolid,
  CircleSortUpIconThin,
  CircleStarIconLight,
  CircleStarIconRegular,
  CircleStarIconSolid,
  CircleStarIconThin,
  CircleSterlingIconLight,
  CircleSterlingIconRegular,
  CircleSterlingIconSolid,
  CircleSterlingIconThin,
  CircleStopIconLight,
  CircleStopIconRegular,
  CircleStopIconSolid,
  CircleStopIconThin,
  CircleSwedishKronaIconLight,
  CircleSwedishKronaIconRegular,
  CircleSwedishKronaIconSolid,
  CircleSwedishKronaIconThin,
  CircleTIconLight,
  CircleTIconRegular,
  CircleTIconSolid,
  CircleTIconThin,
  CircleTengeIconLight,
  CircleTengeIconRegular,
  CircleTengeIconSolid,
  CircleTengeIconThin,
  CircleThreeQuartersIconLight,
  CircleThreeQuartersIconRegular,
  CircleThreeQuartersIconSolid,
  CircleThreeQuartersIconThin,
  CircleThreeQuartersStrokeIconLight,
  CircleThreeQuartersStrokeIconRegular,
  CircleThreeQuartersStrokeIconSolid,
  CircleThreeQuartersStrokeIconThin,
  CircleTrashIconLight,
  CircleTrashIconRegular,
  CircleTrashIconSolid,
  CircleTrashIconThin,
  CircleTugrikIconLight,
  CircleTugrikIconRegular,
  CircleTugrikIconSolid,
  CircleTugrikIconThin,
  CircleTurkishLiraIconLight,
  CircleTurkishLiraIconRegular,
  CircleTurkishLiraIconSolid,
  CircleTurkishLiraIconThin,
  CircleUIconLight,
  CircleUIconRegular,
  CircleUIconSolid,
  CircleUIconThin,
  CircleUpLeftIconLight,
  CircleUpLeftIconRegular,
  CircleUpLeftIconSolid,
  CircleUpLeftIconThin,
  CircleUpRightIconLight,
  CircleUpRightIconRegular,
  CircleUpRightIconSolid,
  CircleUpRightIconThin,
  CircleUserIconLight,
  CircleUserIconRegular,
  CircleUserIconSolid,
  CircleUserIconThin,
  CircleUserCircleCheckIconLight,
  CircleUserCircleCheckIconRegular,
  CircleUserCircleCheckIconSolid,
  CircleUserCircleCheckIconThin,
  CircleUserCircleExclamationIconLight,
  CircleUserCircleExclamationIconRegular,
  CircleUserCircleExclamationIconSolid,
  CircleUserCircleExclamationIconThin,
  CircleUserCircleMinusIconLight,
  CircleUserCircleMinusIconRegular,
  CircleUserCircleMinusIconSolid,
  CircleUserCircleMinusIconThin,
  CircleUserCircleMoonIconLight,
  CircleUserCircleMoonIconRegular,
  CircleUserCircleMoonIconSolid,
  CircleUserCircleMoonIconThin,
  CircleUserCirclePlusIconLight,
  CircleUserCirclePlusIconRegular,
  CircleUserCirclePlusIconSolid,
  CircleUserCirclePlusIconThin,
  CircleUserCircleQuestionIconLight,
  CircleUserCircleQuestionIconRegular,
  CircleUserCircleQuestionIconSolid,
  CircleUserCircleQuestionIconThin,
  CircleUserCircleUserIconLight,
  CircleUserCircleUserIconRegular,
  CircleUserCircleUserIconSolid,
  CircleUserCircleUserIconThin,
  CircleUserCircleXmarkIconLight,
  CircleUserCircleXmarkIconRegular,
  CircleUserCircleXmarkIconSolid,
  CircleUserCircleXmarkIconThin,
  CircleUserClockIconLight,
  CircleUserClockIconRegular,
  CircleUserClockIconSolid,
  CircleUserClockIconThin,
  CircleVIconLight,
  CircleVIconRegular,
  CircleVIconSolid,
  CircleVIconThin,
  CircleVideoIconLight,
  CircleVideoIconRegular,
  CircleVideoIconSolid,
  CircleVideoIconThin,
  CircleWIconLight,
  CircleWIconRegular,
  CircleWIconSolid,
  CircleWIconThin,
  CircleWaveformLinesIconLight,
  CircleWaveformLinesIconRegular,
  CircleWaveformLinesIconSolid,
  CircleWaveformLinesIconThin,
  CircleWifiIconLight,
  CircleWifiIconRegular,
  CircleWifiIconSolid,
  CircleWifiIconThin,
  CircleWifiCircleWifiIconLight,
  CircleWifiCircleWifiIconRegular,
  CircleWifiCircleWifiIconSolid,
  CircleWifiCircleWifiIconThin,
  CircleWonIconLight,
  CircleWonIconRegular,
  CircleWonIconSolid,
  CircleWonIconThin,
  CircleXIconLight,
  CircleXIconRegular,
  CircleXIconSolid,
  CircleXIconThin,
  CircleXmarkIconLight,
  CircleXmarkIconRegular,
  CircleXmarkIconSolid,
  CircleXmarkIconThin,
  CircleYIconLight,
  CircleYIconRegular,
  CircleYIconSolid,
  CircleYIconThin,
  CircleYenIconLight,
  CircleYenIconRegular,
  CircleYenIconSolid,
  CircleYenIconThin,
  CircleZIconLight,
  CircleZIconRegular,
  CircleZIconSolid,
  CircleZIconThin,
  CircleaporeDollarIconLight,
  CircleaporeDollarIconRegular,
  CircleaporeDollarIconSolid,
  CircleaporeDollarIconThin,
  CirclesOverlapIconLight,
  CirclesOverlapIconRegular,
  CirclesOverlapIconSolid,
  CirclesOverlapIconThin,
  CirclesOverlap3IconLight,
  CirclesOverlap3IconRegular,
  CirclesOverlap3IconSolid,
  CirclesOverlap3IconThin,
  CitrusIconLight,
  CitrusIconRegular,
  CitrusIconSolid,
  CitrusIconThin,
  CitrusSliceIconLight,
  CitrusSliceIconRegular,
  CitrusSliceIconSolid,
  CitrusSliceIconThin,
  CityIconLight,
  CityIconRegular,
  CityIconSolid,
  CityIconThin,
  ClapperboardIconLight,
  ClapperboardIconRegular,
  ClapperboardIconSolid,
  ClapperboardIconThin,
  ClapperboardPlayIconLight,
  ClapperboardPlayIconRegular,
  ClapperboardPlayIconSolid,
  ClapperboardPlayIconThin,
  ClarinetIconLight,
  ClarinetIconRegular,
  ClarinetIconSolid,
  ClarinetIconThin,
  ClawMarksIconLight,
  ClawMarksIconRegular,
  ClawMarksIconSolid,
  ClawMarksIconThin,
  ClinicMedicalIconLight,
  ClinicMedicalIconRegular,
  ClinicMedicalIconSolid,
  ClinicMedicalIconThin,
  ClipboardIconLight,
  ClipboardIconRegular,
  ClipboardIconSolid,
  ClipboardIconThin,
  ClipboardCheckIconLight,
  ClipboardCheckIconRegular,
  ClipboardCheckIconSolid,
  ClipboardCheckIconThin,
  ClipboardClockIconLight,
  ClipboardClockIconRegular,
  ClipboardClockIconSolid,
  ClipboardClockIconThin,
  ClipboardExclamationIconLight,
  ClipboardExclamationIconRegular,
  ClipboardExclamationIconSolid,
  ClipboardExclamationIconThin,
  ClipboardListIconLight,
  ClipboardListIconRegular,
  ClipboardListIconSolid,
  ClipboardListIconThin,
  ClipboardListCheckIconLight,
  ClipboardListCheckIconRegular,
  ClipboardListCheckIconSolid,
  ClipboardListCheckIconThin,
  ClipboardMedicalIconLight,
  ClipboardMedicalIconRegular,
  ClipboardMedicalIconSolid,
  ClipboardMedicalIconThin,
  ClipboardPrescriptionIconLight,
  ClipboardPrescriptionIconRegular,
  ClipboardPrescriptionIconSolid,
  ClipboardPrescriptionIconThin,
  ClipboardQuestionIconLight,
  ClipboardQuestionIconRegular,
  ClipboardQuestionIconSolid,
  ClipboardQuestionIconThin,
  ClipboardUserIconLight,
  ClipboardUserIconRegular,
  ClipboardUserIconSolid,
  ClipboardUserIconThin,
  ClockIconLight,
  ClockIconRegular,
  ClockIconSolid,
  ClockIconThin,
  ClockDeskIconLight,
  ClockDeskIconRegular,
  ClockDeskIconSolid,
  ClockDeskIconThin,
  ClockEightIconLight,
  ClockEightIconRegular,
  ClockEightIconSolid,
  ClockEightIconThin,
  ClockEightThirtyIconLight,
  ClockEightThirtyIconRegular,
  ClockEightThirtyIconSolid,
  ClockEightThirtyIconThin,
  ClockElevenIconLight,
  ClockElevenIconRegular,
  ClockElevenIconSolid,
  ClockElevenIconThin,
  ClockElevenThirtyIconLight,
  ClockElevenThirtyIconRegular,
  ClockElevenThirtyIconSolid,
  ClockElevenThirtyIconThin,
  ClockFiveIconLight,
  ClockFiveIconRegular,
  ClockFiveIconSolid,
  ClockFiveIconThin,
  ClockFiveThirtyIconLight,
  ClockFiveThirtyIconRegular,
  ClockFiveThirtyIconSolid,
  ClockFiveThirtyIconThin,
  ClockFourThirtyIconLight,
  ClockFourThirtyIconRegular,
  ClockFourThirtyIconSolid,
  ClockFourThirtyIconThin,
  ClockNineIconLight,
  ClockNineIconRegular,
  ClockNineIconSolid,
  ClockNineIconThin,
  ClockNineThirtyIconLight,
  ClockNineThirtyIconRegular,
  ClockNineThirtyIconSolid,
  ClockNineThirtyIconThin,
  ClockOneIconLight,
  ClockOneIconRegular,
  ClockOneIconSolid,
  ClockOneIconThin,
  ClockOneThirtyIconLight,
  ClockOneThirtyIconRegular,
  ClockOneThirtyIconSolid,
  ClockOneThirtyIconThin,
  ClockRotateLeftIconLight,
  ClockRotateLeftIconRegular,
  ClockRotateLeftIconSolid,
  ClockRotateLeftIconThin,
  ClockSevenIconLight,
  ClockSevenIconRegular,
  ClockSevenIconSolid,
  ClockSevenIconThin,
  ClockSevenThirtyIconLight,
  ClockSevenThirtyIconRegular,
  ClockSevenThirtyIconSolid,
  ClockSevenThirtyIconThin,
  ClockSixIconLight,
  ClockSixIconRegular,
  ClockSixIconSolid,
  ClockSixIconThin,
  ClockSixThirtyIconLight,
  ClockSixThirtyIconRegular,
  ClockSixThirtyIconSolid,
  ClockSixThirtyIconThin,
  ClockTenIconLight,
  ClockTenIconRegular,
  ClockTenIconSolid,
  ClockTenIconThin,
  ClockTenThirtyIconLight,
  ClockTenThirtyIconRegular,
  ClockTenThirtyIconSolid,
  ClockTenThirtyIconThin,
  ClockThreeIconLight,
  ClockThreeIconRegular,
  ClockThreeIconSolid,
  ClockThreeIconThin,
  ClockThreeThirtyIconLight,
  ClockThreeThirtyIconRegular,
  ClockThreeThirtyIconSolid,
  ClockThreeThirtyIconThin,
  ClockTwelveIconLight,
  ClockTwelveIconRegular,
  ClockTwelveIconSolid,
  ClockTwelveIconThin,
  ClockTwelveThirtyIconLight,
  ClockTwelveThirtyIconRegular,
  ClockTwelveThirtyIconSolid,
  ClockTwelveThirtyIconThin,
  ClockTwoIconLight,
  ClockTwoIconRegular,
  ClockTwoIconSolid,
  ClockTwoIconThin,
  ClockTwoThirtyIconLight,
  ClockTwoThirtyIconRegular,
  ClockTwoThirtyIconSolid,
  ClockTwoThirtyIconThin,
  CloneIconLight,
  CloneIconRegular,
  CloneIconSolid,
  CloneIconThin,
  ClonePlusIconLight,
  ClonePlusIconRegular,
  ClonePlusIconSolid,
  ClonePlusIconThin,
  CloseIconLight,
  CloseIconRegular,
  CloseIconSolid,
  CloseIconThin,
  ClosedCaptioningIconLight,
  ClosedCaptioningIconRegular,
  ClosedCaptioningIconSolid,
  ClosedCaptioningIconThin,
  ClosedCaptioningSlashIconLight,
  ClosedCaptioningSlashIconRegular,
  ClosedCaptioningSlashIconSolid,
  ClosedCaptioningSlashIconThin,
  ClothesHangerIconLight,
  ClothesHangerIconRegular,
  ClothesHangerIconSolid,
  ClothesHangerIconThin,
  CloudIconLight,
  CloudIconRegular,
  CloudIconSolid,
  CloudIconThin,
  CloudArrowDownIconLight,
  CloudArrowDownIconRegular,
  CloudArrowDownIconSolid,
  CloudArrowDownIconThin,
  CloudArrowUpIconLight,
  CloudArrowUpIconRegular,
  CloudArrowUpIconSolid,
  CloudArrowUpIconThin,
  CloudBinaryIconLight,
  CloudBinaryIconRegular,
  CloudBinaryIconSolid,
  CloudBinaryIconThin,
  CloudBoltIconLight,
  CloudBoltIconRegular,
  CloudBoltIconSolid,
  CloudBoltIconThin,
  CloudBoltMoonIconLight,
  CloudBoltMoonIconRegular,
  CloudBoltMoonIconSolid,
  CloudBoltMoonIconThin,
  CloudBoltSunIconLight,
  CloudBoltSunIconRegular,
  CloudBoltSunIconSolid,
  CloudBoltSunIconThin,
  CloudCheckIconLight,
  CloudCheckIconRegular,
  CloudCheckIconSolid,
  CloudCheckIconThin,
  CloudDrizzleIconLight,
  CloudDrizzleIconRegular,
  CloudDrizzleIconSolid,
  CloudDrizzleIconThin,
  CloudExclamationIconLight,
  CloudExclamationIconRegular,
  CloudExclamationIconSolid,
  CloudExclamationIconThin,
  CloudFogIconLight,
  CloudFogIconRegular,
  CloudFogIconSolid,
  CloudFogIconThin,
  CloudHailIconLight,
  CloudHailIconRegular,
  CloudHailIconSolid,
  CloudHailIconThin,
  CloudHailMixedIconLight,
  CloudHailMixedIconRegular,
  CloudHailMixedIconSolid,
  CloudHailMixedIconThin,
  CloudMeatballIconLight,
  CloudMeatballIconRegular,
  CloudMeatballIconSolid,
  CloudMeatballIconThin,
  CloudMinusIconLight,
  CloudMinusIconRegular,
  CloudMinusIconSolid,
  CloudMinusIconThin,
  CloudMoonIconLight,
  CloudMoonIconRegular,
  CloudMoonIconSolid,
  CloudMoonIconThin,
  CloudMoonRainIconLight,
  CloudMoonRainIconRegular,
  CloudMoonRainIconSolid,
  CloudMoonRainIconThin,
  CloudMusicIconLight,
  CloudMusicIconRegular,
  CloudMusicIconSolid,
  CloudMusicIconThin,
  CloudPlusIconLight,
  CloudPlusIconRegular,
  CloudPlusIconSolid,
  CloudPlusIconThin,
  CloudQuestionIconLight,
  CloudQuestionIconRegular,
  CloudQuestionIconSolid,
  CloudQuestionIconThin,
  CloudRainIconLight,
  CloudRainIconRegular,
  CloudRainIconSolid,
  CloudRainIconThin,
  CloudRainbowIconLight,
  CloudRainbowIconRegular,
  CloudRainbowIconSolid,
  CloudRainbowIconThin,
  CloudShowersIconLight,
  CloudShowersIconRegular,
  CloudShowersIconSolid,
  CloudShowersIconThin,
  CloudShowersHeavyIconLight,
  CloudShowersHeavyIconRegular,
  CloudShowersHeavyIconSolid,
  CloudShowersHeavyIconThin,
  CloudShowersWaterIconLight,
  CloudShowersWaterIconRegular,
  CloudShowersWaterIconSolid,
  CloudShowersWaterIconThin,
  CloudSlashIconLight,
  CloudSlashIconRegular,
  CloudSlashIconSolid,
  CloudSlashIconThin,
  CloudSleetIconLight,
  CloudSleetIconRegular,
  CloudSleetIconSolid,
  CloudSleetIconThin,
  CloudSnowIconLight,
  CloudSnowIconRegular,
  CloudSnowIconSolid,
  CloudSnowIconThin,
  CloudSunIconLight,
  CloudSunIconRegular,
  CloudSunIconSolid,
  CloudSunIconThin,
  CloudSunRainIconLight,
  CloudSunRainIconRegular,
  CloudSunRainIconSolid,
  CloudSunRainIconThin,
  CloudWordIconLight,
  CloudWordIconRegular,
  CloudWordIconSolid,
  CloudWordIconThin,
  CloudXmarkIconLight,
  CloudXmarkIconRegular,
  CloudXmarkIconSolid,
  CloudXmarkIconThin,
  CloudsIconLight,
  CloudsIconRegular,
  CloudsIconSolid,
  CloudsIconThin,
  CloudsMoonIconLight,
  CloudsMoonIconRegular,
  CloudsMoonIconSolid,
  CloudsMoonIconThin,
  CloudsSunIconLight,
  CloudsSunIconRegular,
  CloudsSunIconSolid,
  CloudsSunIconThin,
  CloverIconLight,
  CloverIconRegular,
  CloverIconSolid,
  CloverIconThin,
  ClubIconLight,
  ClubIconRegular,
  ClubIconSolid,
  ClubIconThin,
  CnyIconLight,
  CnyIconRegular,
  CnyIconSolid,
  CnyIconThin,
  CocktailIconLight,
  CocktailIconRegular,
  CocktailIconSolid,
  CocktailIconThin,
  CoconutIconLight,
  CoconutIconRegular,
  CoconutIconSolid,
  CoconutIconThin,
  CodeIconLight,
  CodeIconRegular,
  CodeIconSolid,
  CodeIconThin,
  CodeBranchIconLight,
  CodeBranchIconRegular,
  CodeBranchIconSolid,
  CodeBranchIconThin,
  CodeCommitIconLight,
  CodeCommitIconRegular,
  CodeCommitIconSolid,
  CodeCommitIconThin,
  CodeCompareIconLight,
  CodeCompareIconRegular,
  CodeCompareIconSolid,
  CodeCompareIconThin,
  CodeForkIconLight,
  CodeForkIconRegular,
  CodeForkIconSolid,
  CodeForkIconThin,
  CodeMergeIconLight,
  CodeMergeIconRegular,
  CodeMergeIconSolid,
  CodeMergeIconThin,
  CodePullRequestIconLight,
  CodePullRequestIconRegular,
  CodePullRequestIconSolid,
  CodePullRequestIconThin,
  CodePullRequestClosedIconLight,
  CodePullRequestClosedIconRegular,
  CodePullRequestClosedIconSolid,
  CodePullRequestClosedIconThin,
  CodePullRequestDraftIconLight,
  CodePullRequestDraftIconRegular,
  CodePullRequestDraftIconSolid,
  CodePullRequestDraftIconThin,
  CodeSimpleIconLight,
  CodeSimpleIconRegular,
  CodeSimpleIconSolid,
  CodeSimpleIconThin,
  CoffeeIconLight,
  CoffeeIconRegular,
  CoffeeIconSolid,
  CoffeeIconThin,
  CoffeeBeanIconLight,
  CoffeeBeanIconRegular,
  CoffeeBeanIconSolid,
  CoffeeBeanIconThin,
  CoffeeBeansIconLight,
  CoffeeBeansIconRegular,
  CoffeeBeansIconSolid,
  CoffeeBeansIconThin,
  CoffeePotIconLight,
  CoffeePotIconRegular,
  CoffeePotIconSolid,
  CoffeePotIconThin,
  CoffeeTogoIconLight,
  CoffeeTogoIconRegular,
  CoffeeTogoIconSolid,
  CoffeeTogoIconThin,
  CoffinIconLight,
  CoffinIconRegular,
  CoffinIconSolid,
  CoffinIconThin,
  CoffinCrossIconLight,
  CoffinCrossIconRegular,
  CoffinCrossIconSolid,
  CoffinCrossIconThin,
  CogIconLight,
  CogIconRegular,
  CogIconSolid,
  CogIconThin,
  CogsIconLight,
  CogsIconRegular,
  CogsIconSolid,
  CogsIconThin,
  CoinIconLight,
  CoinIconRegular,
  CoinIconSolid,
  CoinIconThin,
  CoinBlankIconLight,
  CoinBlankIconRegular,
  CoinBlankIconSolid,
  CoinBlankIconThin,
  CoinFrontIconLight,
  CoinFrontIconRegular,
  CoinFrontIconSolid,
  CoinFrontIconThin,
  CoinVerticalIconLight,
  CoinVerticalIconRegular,
  CoinVerticalIconSolid,
  CoinVerticalIconThin,
  CoinsIconLight,
  CoinsIconRegular,
  CoinsIconSolid,
  CoinsIconThin,
  ColonIconLight,
  ColonIconRegular,
  ColonIconSolid,
  ColonIconThin,
  ColonSignIconLight,
  ColonSignIconRegular,
  ColonSignIconSolid,
  ColonSignIconThin,
  ColumnsIconLight,
  ColumnsIconRegular,
  ColumnsIconSolid,
  ColumnsIconThin,
  Columns3IconLight,
  Columns3IconRegular,
  Columns3IconSolid,
  Columns3IconThin,
  CometIconLight,
  CometIconRegular,
  CometIconSolid,
  CometIconThin,
  CommaIconLight,
  CommaIconRegular,
  CommaIconSolid,
  CommaIconThin,
  CommandIconLight,
  CommandIconRegular,
  CommandIconSolid,
  CommandIconThin,
  CommentIconLight,
  CommentIconRegular,
  CommentIconSolid,
  CommentIconThin,
  CommentAltIconLight,
  CommentAltIconRegular,
  CommentAltIconSolid,
  CommentAltIconThin,
  CommentAltArrowDownIconLight,
  CommentAltArrowDownIconRegular,
  CommentAltArrowDownIconSolid,
  CommentAltArrowDownIconThin,
  CommentAltArrowUpIconLight,
  CommentAltArrowUpIconRegular,
  CommentAltArrowUpIconSolid,
  CommentAltArrowUpIconThin,
  CommentAltCaptionsIconLight,
  CommentAltCaptionsIconRegular,
  CommentAltCaptionsIconSolid,
  CommentAltCaptionsIconThin,
  CommentAltCheckIconLight,
  CommentAltCheckIconRegular,
  CommentAltCheckIconSolid,
  CommentAltCheckIconThin,
  CommentAltDollarIconLight,
  CommentAltDollarIconRegular,
  CommentAltDollarIconSolid,
  CommentAltDollarIconThin,
  CommentAltDotsIconLight,
  CommentAltDotsIconRegular,
  CommentAltDotsIconSolid,
  CommentAltDotsIconThin,
  CommentAltEditIconLight,
  CommentAltEditIconRegular,
  CommentAltEditIconSolid,
  CommentAltEditIconThin,
  CommentAltExclamationIconLight,
  CommentAltExclamationIconRegular,
  CommentAltExclamationIconSolid,
  CommentAltExclamationIconThin,
  CommentAltImageIconLight,
  CommentAltImageIconRegular,
  CommentAltImageIconSolid,
  CommentAltImageIconThin,
  CommentAltLinesIconLight,
  CommentAltLinesIconRegular,
  CommentAltLinesIconSolid,
  CommentAltLinesIconThin,
  CommentAltMedicalIconLight,
  CommentAltMedicalIconRegular,
  CommentAltMedicalIconSolid,
  CommentAltMedicalIconThin,
  CommentAltMinusIconLight,
  CommentAltMinusIconRegular,
  CommentAltMinusIconSolid,
  CommentAltMinusIconThin,
  CommentAltMusicIconLight,
  CommentAltMusicIconRegular,
  CommentAltMusicIconSolid,
  CommentAltMusicIconThin,
  CommentAltPlusIconLight,
  CommentAltPlusIconRegular,
  CommentAltPlusIconSolid,
  CommentAltPlusIconThin,
  CommentAltQuoteIconLight,
  CommentAltQuoteIconRegular,
  CommentAltQuoteIconSolid,
  CommentAltQuoteIconThin,
  CommentAltSlashIconLight,
  CommentAltSlashIconRegular,
  CommentAltSlashIconSolid,
  CommentAltSlashIconThin,
  CommentAltSmileIconLight,
  CommentAltSmileIconRegular,
  CommentAltSmileIconSolid,
  CommentAltSmileIconThin,
  CommentAltTextIconLight,
  CommentAltTextIconRegular,
  CommentAltTextIconSolid,
  CommentAltTextIconThin,
  CommentAltTimesIconLight,
  CommentAltTimesIconRegular,
  CommentAltTimesIconSolid,
  CommentAltTimesIconThin,
  CommentArrowDownIconLight,
  CommentArrowDownIconRegular,
  CommentArrowDownIconSolid,
  CommentArrowDownIconThin,
  CommentArrowUpIconLight,
  CommentArrowUpIconRegular,
  CommentArrowUpIconSolid,
  CommentArrowUpIconThin,
  CommentArrowUpRightIconLight,
  CommentArrowUpRightIconRegular,
  CommentArrowUpRightIconSolid,
  CommentArrowUpRightIconThin,
  CommentCaptionsIconLight,
  CommentCaptionsIconRegular,
  CommentCaptionsIconSolid,
  CommentCaptionsIconThin,
  CommentCheckIconLight,
  CommentCheckIconRegular,
  CommentCheckIconSolid,
  CommentCheckIconThin,
  CommentCodeIconLight,
  CommentCodeIconRegular,
  CommentCodeIconSolid,
  CommentCodeIconThin,
  CommentDollarIconLight,
  CommentDollarIconRegular,
  CommentDollarIconSolid,
  CommentDollarIconThin,
  CommentDotIconLight,
  CommentDotIconRegular,
  CommentDotIconSolid,
  CommentDotIconThin,
  CommentDotsIconLight,
  CommentDotsIconRegular,
  CommentDotsIconSolid,
  CommentDotsIconThin,
  CommentEditIconLight,
  CommentEditIconRegular,
  CommentEditIconSolid,
  CommentEditIconThin,
  CommentExclamationIconLight,
  CommentExclamationIconRegular,
  CommentExclamationIconSolid,
  CommentExclamationIconThin,
  CommentHeartIconLight,
  CommentHeartIconRegular,
  CommentHeartIconSolid,
  CommentHeartIconThin,
  CommentImageIconLight,
  CommentImageIconRegular,
  CommentImageIconSolid,
  CommentImageIconThin,
  CommentLinesIconLight,
  CommentLinesIconRegular,
  CommentLinesIconSolid,
  CommentLinesIconThin,
  CommentMedicalIconLight,
  CommentMedicalIconRegular,
  CommentMedicalIconSolid,
  CommentMedicalIconThin,
  CommentMiddleIconLight,
  CommentMiddleIconRegular,
  CommentMiddleIconSolid,
  CommentMiddleIconThin,
  CommentMiddleAltIconLight,
  CommentMiddleAltIconRegular,
  CommentMiddleAltIconSolid,
  CommentMiddleAltIconThin,
  CommentMiddleTopIconLight,
  CommentMiddleTopIconRegular,
  CommentMiddleTopIconSolid,
  CommentMiddleTopIconThin,
  CommentMiddleTopAltIconLight,
  CommentMiddleTopAltIconRegular,
  CommentMiddleTopAltIconSolid,
  CommentMiddleTopAltIconThin,
  CommentMinusIconLight,
  CommentMinusIconRegular,
  CommentMinusIconSolid,
  CommentMinusIconThin,
  CommentMusicIconLight,
  CommentMusicIconRegular,
  CommentMusicIconSolid,
  CommentMusicIconThin,
  CommentNodesIconLight,
  CommentNodesIconRegular,
  CommentNodesIconSolid,
  CommentNodesIconThin,
  CommentPlusIconLight,
  CommentPlusIconRegular,
  CommentPlusIconSolid,
  CommentPlusIconThin,
  CommentQuestionIconLight,
  CommentQuestionIconRegular,
  CommentQuestionIconSolid,
  CommentQuestionIconThin,
  CommentQuoteIconLight,
  CommentQuoteIconRegular,
  CommentQuoteIconSolid,
  CommentQuoteIconThin,
  CommentSlashIconLight,
  CommentSlashIconRegular,
  CommentSlashIconSolid,
  CommentSlashIconThin,
  CommentSmileIconLight,
  CommentSmileIconRegular,
  CommentSmileIconSolid,
  CommentSmileIconThin,
  CommentSmsIconLight,
  CommentSmsIconRegular,
  CommentSmsIconSolid,
  CommentSmsIconThin,
  CommentTextIconLight,
  CommentTextIconRegular,
  CommentTextIconSolid,
  CommentTextIconThin,
  CommentTimesIconLight,
  CommentTimesIconRegular,
  CommentTimesIconSolid,
  CommentTimesIconThin,
  CommentWaveformIconLight,
  CommentWaveformIconRegular,
  CommentWaveformIconSolid,
  CommentWaveformIconThin,
  CommentsIconLight,
  CommentsIconRegular,
  CommentsIconSolid,
  CommentsIconThin,
  CommentsAltIconLight,
  CommentsAltIconRegular,
  CommentsAltIconSolid,
  CommentsAltIconThin,
  CommentsAltDollarIconLight,
  CommentsAltDollarIconRegular,
  CommentsAltDollarIconSolid,
  CommentsAltDollarIconThin,
  CommentsDollarIconLight,
  CommentsDollarIconRegular,
  CommentsDollarIconSolid,
  CommentsDollarIconThin,
  CommentsQuestionIconLight,
  CommentsQuestionIconRegular,
  CommentsQuestionIconSolid,
  CommentsQuestionIconThin,
  CommentsQuestionCheckIconLight,
  CommentsQuestionCheckIconRegular,
  CommentsQuestionCheckIconSolid,
  CommentsQuestionCheckIconThin,
  CompactDiscIconLight,
  CompactDiscIconRegular,
  CompactDiscIconSolid,
  CompactDiscIconThin,
  CompassIconLight,
  CompassIconRegular,
  CompassIconSolid,
  CompassIconThin,
  CompassDraftingIconLight,
  CompassDraftingIconRegular,
  CompassDraftingIconSolid,
  CompassDraftingIconThin,
  CompassSlashIconLight,
  CompassSlashIconRegular,
  CompassSlashIconSolid,
  CompassSlashIconThin,
  CompressIconLight,
  CompressIconRegular,
  CompressIconSolid,
  CompressIconThin,
  CompressAltIconLight,
  CompressAltIconRegular,
  CompressAltIconSolid,
  CompressAltIconThin,
  CompressArrowsAltIconLight,
  CompressArrowsAltIconRegular,
  CompressArrowsAltIconSolid,
  CompressArrowsAltIconThin,
  CompressWideIconLight,
  CompressWideIconRegular,
  CompressWideIconSolid,
  CompressWideIconThin,
  ComputerIconLight,
  ComputerIconRegular,
  ComputerIconSolid,
  ComputerIconThin,
  ComputerClassicIconLight,
  ComputerClassicIconRegular,
  ComputerClassicIconSolid,
  ComputerClassicIconThin,
  ComputerMouseIconLight,
  ComputerMouseIconRegular,
  ComputerMouseIconSolid,
  ComputerMouseIconThin,
  ComputerMouseButtonLeftIconLight,
  ComputerMouseButtonLeftIconRegular,
  ComputerMouseButtonLeftIconSolid,
  ComputerMouseButtonLeftIconThin,
  ComputerMouseButtonRightIconLight,
  ComputerMouseButtonRightIconRegular,
  ComputerMouseButtonRightIconSolid,
  ComputerMouseButtonRightIconThin,
  ComputerMouseScrollwheelIconLight,
  ComputerMouseScrollwheelIconRegular,
  ComputerMouseScrollwheelIconSolid,
  ComputerMouseScrollwheelIconThin,
  ComputerSpeakerIconLight,
  ComputerSpeakerIconRegular,
  ComputerSpeakerIconSolid,
  ComputerSpeakerIconThin,
  ConstructionIconLight,
  ConstructionIconRegular,
  ConstructionIconSolid,
  ConstructionIconThin,
  ContainerStorageIconLight,
  ContainerStorageIconRegular,
  ContainerStorageIconSolid,
  ContainerStorageIconThin,
  ConveyorBeltIconLight,
  ConveyorBeltIconRegular,
  ConveyorBeltIconSolid,
  ConveyorBeltIconThin,
  ConveyorBeltAltIconLight,
  ConveyorBeltAltIconRegular,
  ConveyorBeltAltIconSolid,
  ConveyorBeltAltIconThin,
  ConveyorBeltArmIconLight,
  ConveyorBeltArmIconRegular,
  ConveyorBeltArmIconSolid,
  ConveyorBeltArmIconThin,
  ConveyorBeltEmptyIconLight,
  ConveyorBeltEmptyIconRegular,
  ConveyorBeltEmptyIconSolid,
  ConveyorBeltEmptyIconThin,
  CookieIconLight,
  CookieIconRegular,
  CookieIconSolid,
  CookieIconThin,
  CookieBiteIconLight,
  CookieBiteIconRegular,
  CookieBiteIconSolid,
  CookieBiteIconThin,
  CopyIconLight,
  CopyIconRegular,
  CopyIconSolid,
  CopyIconThin,
  CopyrightIconLight,
  CopyrightIconRegular,
  CopyrightIconSolid,
  CopyrightIconThin,
  CornIconLight,
  CornIconRegular,
  CornIconSolid,
  CornIconThin,
  CornerIconLight,
  CornerIconRegular,
  CornerIconSolid,
  CornerIconThin,
  CouchIconLight,
  CouchIconRegular,
  CouchIconSolid,
  CouchIconThin,
  CouchSmallIconLight,
  CouchSmallIconRegular,
  CouchSmallIconSolid,
  CouchSmallIconThin,
  CourtSportIconLight,
  CourtSportIconRegular,
  CourtSportIconSolid,
  CourtSportIconThin,
  CowIconLight,
  CowIconRegular,
  CowIconSolid,
  CowIconThin,
  CowbellIconLight,
  CowbellIconRegular,
  CowbellIconSolid,
  CowbellIconThin,
  CowbellCirclePlusIconLight,
  CowbellCirclePlusIconRegular,
  CowbellCirclePlusIconSolid,
  CowbellCirclePlusIconThin,
  CrabIconLight,
  CrabIconRegular,
  CrabIconSolid,
  CrabIconThin,
  CrateAppleIconLight,
  CrateAppleIconRegular,
  CrateAppleIconSolid,
  CrateAppleIconThin,
  CrateEmptyIconLight,
  CrateEmptyIconRegular,
  CrateEmptyIconSolid,
  CrateEmptyIconThin,
  CreditCardIconLight,
  CreditCardIconRegular,
  CreditCardIconSolid,
  CreditCardIconThin,
  CreditCardBlankIconLight,
  CreditCardBlankIconRegular,
  CreditCardBlankIconSolid,
  CreditCardBlankIconThin,
  CreditCardFrontIconLight,
  CreditCardFrontIconRegular,
  CreditCardFrontIconSolid,
  CreditCardFrontIconThin,
  CreemeeIconLight,
  CreemeeIconRegular,
  CreemeeIconSolid,
  CreemeeIconThin,
  CricketIconLight,
  CricketIconRegular,
  CricketIconSolid,
  CricketIconThin,
  CricketBatIconLight,
  CricketBatIconRegular,
  CricketBatIconSolid,
  CricketBatIconThin,
  CroissantIconLight,
  CroissantIconRegular,
  CroissantIconSolid,
  CroissantIconThin,
  CropIconLight,
  CropIconRegular,
  CropIconSolid,
  CropIconThin,
  CropAltIconLight,
  CropAltIconRegular,
  CropAltIconSolid,
  CropAltIconThin,
  CrossIconLight,
  CrossIconRegular,
  CrossIconSolid,
  CrossIconThin,
  CrosshairsIconLight,
  CrosshairsIconRegular,
  CrosshairsIconSolid,
  CrosshairsIconThin,
  CrosshairsSimpleIconLight,
  CrosshairsSimpleIconRegular,
  CrosshairsSimpleIconSolid,
  CrosshairsSimpleIconThin,
  CrowIconLight,
  CrowIconRegular,
  CrowIconSolid,
  CrowIconThin,
  CrownIconLight,
  CrownIconRegular,
  CrownIconSolid,
  CrownIconThin,
  CrutchIconLight,
  CrutchIconRegular,
  CrutchIconSolid,
  CrutchIconThin,
  CrutchesIconLight,
  CrutchesIconRegular,
  CrutchesIconSolid,
  CrutchesIconThin,
  CruzeiroSignIconLight,
  CruzeiroSignIconRegular,
  CruzeiroSignIconSolid,
  CruzeiroSignIconThin,
  CrystalBallIconLight,
  CrystalBallIconRegular,
  CrystalBallIconSolid,
  CrystalBallIconThin,
  CubeIconLight,
  CubeIconRegular,
  CubeIconSolid,
  CubeIconThin,
  CubesIconLight,
  CubesIconRegular,
  CubesIconSolid,
  CubesIconThin,
  CubesStackedIconLight,
  CubesStackedIconRegular,
  CubesStackedIconSolid,
  CubesStackedIconThin,
  CucumberIconLight,
  CucumberIconRegular,
  CucumberIconSolid,
  CucumberIconThin,
  CupStrawIconLight,
  CupStrawIconRegular,
  CupStrawIconSolid,
  CupStrawIconThin,
  CupStrawSwooshIconLight,
  CupStrawSwooshIconRegular,
  CupStrawSwooshIconSolid,
  CupStrawSwooshIconThin,
  CupcakeIconLight,
  CupcakeIconRegular,
  CupcakeIconSolid,
  CupcakeIconThin,
  CurlingIconLight,
  CurlingIconRegular,
  CurlingIconSolid,
  CurlingIconThin,
  CurrencySignIconLight,
  CurrencySignIconRegular,
  CurrencySignIconSolid,
  CurrencySignIconThin,
  CustardIconLight,
  CustardIconRegular,
  CustardIconSolid,
  CustardIconThin,
  CutIconLight,
  CutIconRegular,
  CutIconSolid,
  CutIconThin,
  CutleryIconLight,
  CutleryIconRegular,
  CutleryIconSolid,
  CutleryIconThin,
} from "../../../icons/static/classic/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CVariants = {
  "light": CIconLight,
  "regular": CIconRegular,
  "solid": CIconSolid,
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
  "light": CabIconLight,
  "regular": CabIconRegular,
  "solid": CabIconSolid,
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
  "light": CabinIconLight,
  "regular": CabinIconRegular,
  "solid": CabinIconSolid,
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
  "light": CabinetFilingIconLight,
  "regular": CabinetFilingIconRegular,
  "solid": CabinetFilingIconSolid,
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
  "light": CableCarIconLight,
  "regular": CableCarIconRegular,
  "solid": CableCarIconSolid,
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
  "light": CactusIconLight,
  "regular": CactusIconRegular,
  "solid": CactusIconSolid,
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
  "light": CaduceusIconLight,
  "regular": CaduceusIconRegular,
  "solid": CaduceusIconSolid,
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
  "light": CakeSliceIconLight,
  "regular": CakeSliceIconRegular,
  "solid": CakeSliceIconSolid,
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
  "light": CalculatorIconLight,
  "regular": CalculatorIconRegular,
  "solid": CalculatorIconSolid,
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
  "light": CalculatorAltIconLight,
  "regular": CalculatorAltIconRegular,
  "solid": CalculatorAltIconSolid,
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
  "light": CalendarIconLight,
  "regular": CalendarIconRegular,
  "solid": CalendarIconSolid,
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
  "light": CalendarAltIconLight,
  "regular": CalendarAltIconRegular,
  "solid": CalendarAltIconSolid,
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
  "light": CalendarArrowDownIconLight,
  "regular": CalendarArrowDownIconRegular,
  "solid": CalendarArrowDownIconSolid,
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
  "light": CalendarArrowUpIconLight,
  "regular": CalendarArrowUpIconRegular,
  "solid": CalendarArrowUpIconSolid,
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
  "light": CalendarCheckIconLight,
  "regular": CalendarCheckIconRegular,
  "solid": CalendarCheckIconSolid,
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
  "light": CalendarCircleIconLight,
  "regular": CalendarCircleIconRegular,
  "solid": CalendarCircleIconSolid,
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
  "light": CalendarCircleExclamationIconLight,
  "regular": CalendarCircleExclamationIconRegular,
  "solid": CalendarCircleExclamationIconSolid,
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
  "light": CalendarCircleMinusIconLight,
  "regular": CalendarCircleMinusIconRegular,
  "solid": CalendarCircleMinusIconSolid,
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
  "light": CalendarCirclePlusIconLight,
  "regular": CalendarCirclePlusIconRegular,
  "solid": CalendarCirclePlusIconSolid,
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
  "light": CalendarCircleUserIconLight,
  "regular": CalendarCircleUserIconRegular,
  "solid": CalendarCircleUserIconSolid,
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
  "light": CalendarClockIconLight,
  "regular": CalendarClockIconRegular,
  "solid": CalendarClockIconSolid,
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
  "light": CalendarDayIconLight,
  "regular": CalendarDayIconRegular,
  "solid": CalendarDayIconSolid,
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
  "light": CalendarEditIconLight,
  "regular": CalendarEditIconRegular,
  "solid": CalendarEditIconSolid,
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
  "light": CalendarExclamationIconLight,
  "regular": CalendarExclamationIconRegular,
  "solid": CalendarExclamationIconSolid,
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
  "light": CalendarHeartIconLight,
  "regular": CalendarHeartIconRegular,
  "solid": CalendarHeartIconSolid,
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
  "light": CalendarImageIconLight,
  "regular": CalendarImageIconRegular,
  "solid": CalendarImageIconSolid,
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
  "light": CalendarLinesIconLight,
  "regular": CalendarLinesIconRegular,
  "solid": CalendarLinesIconSolid,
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
  "light": CalendarLinesPenIconLight,
  "regular": CalendarLinesPenIconRegular,
  "solid": CalendarLinesPenIconSolid,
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
  "light": CalendarMinusIconLight,
  "regular": CalendarMinusIconRegular,
  "solid": CalendarMinusIconSolid,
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
  "light": CalendarPlusIconLight,
  "regular": CalendarPlusIconRegular,
  "solid": CalendarPlusIconSolid,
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
  "light": CalendarRangeIconLight,
  "regular": CalendarRangeIconRegular,
  "solid": CalendarRangeIconSolid,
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
  "light": CalendarStarIconLight,
  "regular": CalendarStarIconRegular,
  "solid": CalendarStarIconSolid,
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
  "light": CalendarTimesIconLight,
  "regular": CalendarTimesIconRegular,
  "solid": CalendarTimesIconSolid,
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
  "light": CalendarUsersIconLight,
  "regular": CalendarUsersIconRegular,
  "solid": CalendarUsersIconSolid,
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
  "light": CalendarWeekIconLight,
  "regular": CalendarWeekIconRegular,
  "solid": CalendarWeekIconSolid,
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
  "light": CalendarsIconLight,
  "regular": CalendarsIconRegular,
  "solid": CalendarsIconSolid,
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
  "light": CamcorderIconLight,
  "regular": CamcorderIconRegular,
  "solid": CamcorderIconSolid,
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
  "light": CameraIconLight,
  "regular": CameraIconRegular,
  "solid": CameraIconSolid,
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
  "light": CameraCctvIconLight,
  "regular": CameraCctvIconRegular,
  "solid": CameraCctvIconSolid,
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
  "light": CameraCircleIconLight,
  "regular": CameraCircleIconRegular,
  "solid": CameraCircleIconSolid,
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
  "light": CameraCircleEllipsisIconLight,
  "regular": CameraCircleEllipsisIconRegular,
  "solid": CameraCircleEllipsisIconSolid,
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
  "light": CameraClockIconLight,
  "regular": CameraClockIconRegular,
  "solid": CameraClockIconSolid,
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
  "light": CameraHomeIconLight,
  "regular": CameraHomeIconRegular,
  "solid": CameraHomeIconSolid,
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
  "light": CameraMovieIconLight,
  "regular": CameraMovieIconRegular,
  "solid": CameraMovieIconSolid,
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
  "light": CameraPolaroidIconLight,
  "regular": CameraPolaroidIconRegular,
  "solid": CameraPolaroidIconSolid,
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
  "light": CameraRetroIconLight,
  "regular": CameraRetroIconRegular,
  "solid": CameraRetroIconSolid,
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
  "light": CameraRotateIconLight,
  "regular": CameraRotateIconRegular,
  "solid": CameraRotateIconSolid,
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
  "light": CameraShutterIconLight,
  "regular": CameraShutterIconRegular,
  "solid": CameraShutterIconSolid,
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
  "light": CameraSlashIconLight,
  "regular": CameraSlashIconRegular,
  "solid": CameraSlashIconSolid,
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
  "light": CameraViewfinderIconLight,
  "regular": CameraViewfinderIconRegular,
  "solid": CameraViewfinderIconSolid,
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
  "light": CameraWebIconLight,
  "regular": CameraWebIconRegular,
  "solid": CameraWebIconSolid,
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
  "light": CameraWebSlashIconLight,
  "regular": CameraWebSlashIconRegular,
  "solid": CameraWebSlashIconSolid,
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
  "light": CampfireIconLight,
  "regular": CampfireIconRegular,
  "solid": CampfireIconSolid,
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
  "light": CampgroundIconLight,
  "regular": CampgroundIconRegular,
  "solid": CampgroundIconSolid,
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
  "light": CanFoodIconLight,
  "regular": CanFoodIconRegular,
  "solid": CanFoodIconSolid,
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
  "solid": CancerIconSolid,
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
  "light": CandleHolderIconLight,
  "regular": CandleHolderIconRegular,
  "solid": CandleHolderIconSolid,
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
  "light": CandyIconLight,
  "regular": CandyIconRegular,
  "solid": CandyIconSolid,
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
  "light": CandyBarIconLight,
  "regular": CandyBarIconRegular,
  "solid": CandyBarIconSolid,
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
  "light": CandyCaneIconLight,
  "regular": CandyCaneIconRegular,
  "solid": CandyCaneIconSolid,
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
  "light": CandyCornIconLight,
  "regular": CandyCornIconRegular,
  "solid": CandyCornIconSolid,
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
  "light": CannabisIconLight,
  "regular": CannabisIconRegular,
  "solid": CannabisIconSolid,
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
  "light": CannonIconLight,
  "regular": CannonIconRegular,
  "solid": CannonIconSolid,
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
  "light": CanoePersonIconLight,
  "regular": CanoePersonIconRegular,
  "solid": CanoePersonIconSolid,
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
  "solid": CapricornIconSolid,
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
  "light": CapsuleIconLight,
  "regular": CapsuleIconRegular,
  "solid": CapsuleIconSolid,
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
  "light": CapsulesIconLight,
  "regular": CapsulesIconRegular,
  "solid": CapsulesIconSolid,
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
  "light": CarAltIconLight,
  "regular": CarAltIconRegular,
  "solid": CarAltIconSolid,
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
  "light": CarBoltIconLight,
  "regular": CarBoltIconRegular,
  "solid": CarBoltIconSolid,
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
  "light": CarBuildingIconLight,
  "regular": CarBuildingIconRegular,
  "solid": CarBuildingIconSolid,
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
  "light": CarBumpIconLight,
  "regular": CarBumpIconRegular,
  "solid": CarBumpIconSolid,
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
  "light": CarBurstIconLight,
  "regular": CarBurstIconRegular,
  "solid": CarBurstIconSolid,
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
  "light": CarBusIconLight,
  "regular": CarBusIconRegular,
  "solid": CarBusIconSolid,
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
  "light": CarCircleBoltIconLight,
  "regular": CarCircleBoltIconRegular,
  "solid": CarCircleBoltIconSolid,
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
  "light": CarGarageIconLight,
  "regular": CarGarageIconRegular,
  "solid": CarGarageIconSolid,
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
  "light": CarKeyIconLight,
  "regular": CarKeyIconRegular,
  "solid": CarKeyIconSolid,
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
  "light": CarMechanicIconLight,
  "regular": CarMechanicIconRegular,
  "solid": CarMechanicIconSolid,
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
  "light": CarMirrorsIconLight,
  "regular": CarMirrorsIconRegular,
  "solid": CarMirrorsIconSolid,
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
  "light": CarOnIconLight,
  "regular": CarOnIconRegular,
  "solid": CarOnIconSolid,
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
  "light": CarPeopleIconLight,
  "regular": CarPeopleIconRegular,
  "solid": CarPeopleIconSolid,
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
  "light": CarSideIconLight,
  "regular": CarSideIconRegular,
  "solid": CarSideIconSolid,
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
  "light": CarSideBoltIconLight,
  "regular": CarSideBoltIconRegular,
  "solid": CarSideBoltIconSolid,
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
  "light": CarSirenIconLight,
  "regular": CarSirenIconRegular,
  "solid": CarSirenIconSolid,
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
  "light": CarSirenOnIconLight,
  "regular": CarSirenOnIconRegular,
  "solid": CarSirenOnIconSolid,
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
  "light": CarTiltIconLight,
  "regular": CarTiltIconRegular,
  "solid": CarTiltIconSolid,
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
  "light": CarTunnelIconLight,
  "regular": CarTunnelIconRegular,
  "solid": CarTunnelIconSolid,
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
  "light": CarWashIconLight,
  "regular": CarWashIconRegular,
  "solid": CarWashIconSolid,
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
  "light": CaravanIconLight,
  "regular": CaravanIconRegular,
  "solid": CaravanIconSolid,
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
  "light": CaravanAltIconLight,
  "regular": CaravanAltIconRegular,
  "solid": CaravanAltIconSolid,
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
  "light": CardClubIconLight,
  "regular": CardClubIconRegular,
  "solid": CardClubIconSolid,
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
  "light": CardDiamondIconLight,
  "regular": CardDiamondIconRegular,
  "solid": CardDiamondIconSolid,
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
  "light": CardHeartIconLight,
  "regular": CardHeartIconRegular,
  "solid": CardHeartIconSolid,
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
  "light": CardSpadeIconLight,
  "regular": CardSpadeIconRegular,
  "solid": CardSpadeIconSolid,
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
  "light": CardsIconLight,
  "regular": CardsIconRegular,
  "solid": CardsIconSolid,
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
  "light": CardsBlankIconLight,
  "regular": CardsBlankIconRegular,
  "solid": CardsBlankIconSolid,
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
  "light": CaretCircleDownIconLight,
  "regular": CaretCircleDownIconRegular,
  "solid": CaretCircleDownIconSolid,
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
  "light": CaretCircleLeftIconLight,
  "regular": CaretCircleLeftIconRegular,
  "solid": CaretCircleLeftIconSolid,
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
  "light": CaretCircleRightIconLight,
  "regular": CaretCircleRightIconRegular,
  "solid": CaretCircleRightIconSolid,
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
  "light": CaretCircleUpIconLight,
  "regular": CaretCircleUpIconRegular,
  "solid": CaretCircleUpIconSolid,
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
  "solid": CaretDownIconSolid,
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
  "solid": CaretLargeDownIconSolid,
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
  "solid": CaretLargeLeftIconSolid,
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
  "solid": CaretLargeRightIconSolid,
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
  "solid": CaretLargeUpIconSolid,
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
  "solid": CaretLeftIconSolid,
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
  "solid": CaretRightIconSolid,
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
  "light": CaretSquareDownIconLight,
  "regular": CaretSquareDownIconRegular,
  "solid": CaretSquareDownIconSolid,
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
  "light": CaretSquareLeftIconLight,
  "regular": CaretSquareLeftIconRegular,
  "solid": CaretSquareLeftIconSolid,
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
  "light": CaretSquareRightIconLight,
  "regular": CaretSquareRightIconRegular,
  "solid": CaretSquareRightIconSolid,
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
  "light": CaretSquareUpIconLight,
  "regular": CaretSquareUpIconRegular,
  "solid": CaretSquareUpIconSolid,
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
  "solid": CaretUpIconSolid,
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
  "light": CarrotIconLight,
  "regular": CarrotIconRegular,
  "solid": CarrotIconSolid,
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
  "light": CarsIconLight,
  "regular": CarsIconRegular,
  "solid": CarsIconSolid,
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
  "light": CartArrowDownIconLight,
  "regular": CartArrowDownIconRegular,
  "solid": CartArrowDownIconSolid,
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
  "light": CartArrowUpIconLight,
  "regular": CartArrowUpIconRegular,
  "solid": CartArrowUpIconSolid,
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
  "light": CartCircleArrowDownIconLight,
  "regular": CartCircleArrowDownIconRegular,
  "solid": CartCircleArrowDownIconSolid,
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
  "light": CartCircleArrowUpIconLight,
  "regular": CartCircleArrowUpIconRegular,
  "solid": CartCircleArrowUpIconSolid,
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
  "light": CartCircleCheckIconLight,
  "regular": CartCircleCheckIconRegular,
  "solid": CartCircleCheckIconSolid,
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
  "light": CartCircleExclamationIconLight,
  "regular": CartCircleExclamationIconRegular,
  "solid": CartCircleExclamationIconSolid,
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
  "light": CartCirclePlusIconLight,
  "regular": CartCirclePlusIconRegular,
  "solid": CartCirclePlusIconSolid,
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
  "light": CartCircleXmarkIconLight,
  "regular": CartCircleXmarkIconRegular,
  "solid": CartCircleXmarkIconSolid,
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
  "light": CartFlatbedIconLight,
  "regular": CartFlatbedIconRegular,
  "solid": CartFlatbedIconSolid,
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
  "light": CartFlatbedBoxesIconLight,
  "regular": CartFlatbedBoxesIconRegular,
  "solid": CartFlatbedBoxesIconSolid,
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
  "light": CartFlatbedEmptyIconLight,
  "regular": CartFlatbedEmptyIconRegular,
  "solid": CartFlatbedEmptyIconSolid,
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
  "light": CartFlatbedSuitcaseIconLight,
  "regular": CartFlatbedSuitcaseIconRegular,
  "solid": CartFlatbedSuitcaseIconSolid,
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
  "light": CartMinusIconLight,
  "regular": CartMinusIconRegular,
  "solid": CartMinusIconSolid,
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
  "light": CartPlusIconLight,
  "regular": CartPlusIconRegular,
  "solid": CartPlusIconSolid,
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
  "light": CartShoppingIconLight,
  "regular": CartShoppingIconRegular,
  "solid": CartShoppingIconSolid,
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
  "light": CartShoppingFastIconLight,
  "regular": CartShoppingFastIconRegular,
  "solid": CartShoppingFastIconSolid,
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
  "light": CartXmarkIconLight,
  "regular": CartXmarkIconRegular,
  "solid": CartXmarkIconSolid,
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
  "light": CashRegisterIconLight,
  "regular": CashRegisterIconRegular,
  "solid": CashRegisterIconSolid,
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
  "light": CassetteTapeIconLight,
  "regular": CassetteTapeIconRegular,
  "solid": CassetteTapeIconSolid,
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
  "light": CassetteVhsIconLight,
  "regular": CassetteVhsIconRegular,
  "solid": CassetteVhsIconSolid,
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
  "light": CastleIconLight,
  "regular": CastleIconRegular,
  "solid": CastleIconSolid,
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
  "light": CatIconLight,
  "regular": CatIconRegular,
  "solid": CatIconSolid,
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
  "light": CatSpaceIconLight,
  "regular": CatSpaceIconRegular,
  "solid": CatSpaceIconSolid,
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
  "light": CauldronIconLight,
  "regular": CauldronIconRegular,
  "solid": CauldronIconSolid,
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
  "light": CediSignIconLight,
  "regular": CediSignIconRegular,
  "solid": CediSignIconSolid,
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
  "light": CentSignIconLight,
  "regular": CentSignIconRegular,
  "solid": CentSignIconSolid,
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
  "solid": CertificateIconSolid,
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
  "light": ChainIconLight,
  "regular": ChainIconRegular,
  "solid": ChainIconSolid,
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
  "light": ChainBrokenIconLight,
  "regular": ChainBrokenIconRegular,
  "solid": ChainBrokenIconSolid,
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
  "light": ChainHorizontalIconLight,
  "regular": ChainHorizontalIconRegular,
  "solid": ChainHorizontalIconSolid,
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
  "light": ChainHorizontalSlashIconLight,
  "regular": ChainHorizontalSlashIconRegular,
  "solid": ChainHorizontalSlashIconSolid,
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
  "light": ChairIconLight,
  "regular": ChairIconRegular,
  "solid": ChairIconSolid,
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
  "light": ChairOfficeIconLight,
  "regular": ChairOfficeIconRegular,
  "solid": ChairOfficeIconSolid,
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
  "light": ChalkboardTeacherIconLight,
  "regular": ChalkboardTeacherIconRegular,
  "solid": ChalkboardTeacherIconSolid,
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
  "light": ChampagneGlassIconLight,
  "regular": ChampagneGlassIconRegular,
  "solid": ChampagneGlassIconSolid,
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
  "light": ChampagneGlassesIconLight,
  "regular": ChampagneGlassesIconRegular,
  "solid": ChampagneGlassesIconSolid,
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
  "light": ChargingStationIconLight,
  "regular": ChargingStationIconRegular,
  "solid": ChargingStationIconSolid,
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
  "light": ChartBulletIconLight,
  "regular": ChartBulletIconRegular,
  "solid": ChartBulletIconSolid,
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
  "light": ChartCandlestickIconLight,
  "regular": ChartCandlestickIconRegular,
  "solid": ChartCandlestickIconSolid,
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
  "light": ChartColumnIconLight,
  "regular": ChartColumnIconRegular,
  "solid": ChartColumnIconSolid,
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
  "light": ChartDiagramIconLight,
  "regular": ChartDiagramIconRegular,
  "solid": ChartDiagramIconSolid,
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
  "light": ChartFftIconLight,
  "regular": ChartFftIconRegular,
  "solid": ChartFftIconSolid,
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
  "light": ChartGanttIconLight,
  "regular": ChartGanttIconRegular,
  "solid": ChartGanttIconSolid,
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
  "light": ChartKanbanIconLight,
  "regular": ChartKanbanIconRegular,
  "solid": ChartKanbanIconSolid,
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
  "light": ChartLineIconLight,
  "regular": ChartLineIconRegular,
  "solid": ChartLineIconSolid,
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
  "light": ChartLineDownIconLight,
  "regular": ChartLineDownIconRegular,
  "solid": ChartLineDownIconSolid,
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
  "light": ChartLineUpIconLight,
  "regular": ChartLineUpIconRegular,
  "solid": ChartLineUpIconSolid,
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
  "light": ChartLineUpDownIconLight,
  "regular": ChartLineUpDownIconRegular,
  "solid": ChartLineUpDownIconSolid,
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
  "light": ChartMixedUpCircleCurrencyIconLight,
  "regular": ChartMixedUpCircleCurrencyIconRegular,
  "solid": ChartMixedUpCircleCurrencyIconSolid,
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
  "light": ChartMixedUpCircleDollarIconLight,
  "regular": ChartMixedUpCircleDollarIconRegular,
  "solid": ChartMixedUpCircleDollarIconSolid,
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
  "light": ChartNetworkIconLight,
  "regular": ChartNetworkIconRegular,
  "solid": ChartNetworkIconSolid,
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
  "light": ChartPieIconLight,
  "regular": ChartPieIconRegular,
  "solid": ChartPieIconSolid,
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
  "light": ChartPieAltIconLight,
  "regular": ChartPieAltIconRegular,
  "solid": ChartPieAltIconSolid,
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
  "light": ChartPieSimpleCircleCurrencyIconLight,
  "regular": ChartPieSimpleCircleCurrencyIconRegular,
  "solid": ChartPieSimpleCircleCurrencyIconSolid,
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
  "light": ChartPieSimpleCircleDollarIconLight,
  "regular": ChartPieSimpleCircleDollarIconRegular,
  "solid": ChartPieSimpleCircleDollarIconSolid,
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
  "light": ChartPyramidIconLight,
  "regular": ChartPyramidIconRegular,
  "solid": ChartPyramidIconSolid,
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
  "light": ChartRadarIconLight,
  "regular": ChartRadarIconRegular,
  "solid": ChartRadarIconSolid,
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
  "light": ChartScatterIconLight,
  "regular": ChartScatterIconRegular,
  "solid": ChartScatterIconSolid,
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
  "light": ChartScatter3dIconLight,
  "regular": ChartScatter3dIconRegular,
  "solid": ChartScatter3dIconSolid,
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
  "light": ChartScatterBubbleIconLight,
  "regular": ChartScatterBubbleIconRegular,
  "solid": ChartScatterBubbleIconSolid,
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
  "light": ChartSimpleIconLight,
  "regular": ChartSimpleIconRegular,
  "solid": ChartSimpleIconSolid,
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
  "light": ChartSimpleHorizontalIconLight,
  "regular": ChartSimpleHorizontalIconRegular,
  "solid": ChartSimpleHorizontalIconSolid,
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
  "light": ChartSineIconLight,
  "regular": ChartSineIconRegular,
  "solid": ChartSineIconSolid,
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
  "light": ChartTreeMapIconLight,
  "regular": ChartTreeMapIconRegular,
  "solid": ChartTreeMapIconSolid,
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
  "light": ChartUserIconLight,
  "regular": ChartUserIconRegular,
  "solid": ChartUserIconSolid,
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
  "light": ChartWaterfallIconLight,
  "regular": ChartWaterfallIconRegular,
  "solid": ChartWaterfallIconSolid,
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
  "solid": CheckIconSolid,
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
  "light": CheckCircleIconLight,
  "regular": CheckCircleIconRegular,
  "solid": CheckCircleIconSolid,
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
  "light": CheckDoubleIconLight,
  "regular": CheckDoubleIconRegular,
  "solid": CheckDoubleIconSolid,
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
  "light": CheckSquareIconLight,
  "regular": CheckSquareIconRegular,
  "solid": CheckSquareIconSolid,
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
  "light": CheckToSlotIconLight,
  "regular": CheckToSlotIconRegular,
  "solid": CheckToSlotIconSolid,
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
  "light": CheeseIconLight,
  "regular": CheeseIconRegular,
  "solid": CheeseIconSolid,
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
  "light": CheeseSwissIconLight,
  "regular": CheeseSwissIconRegular,
  "solid": CheeseSwissIconSolid,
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
  "light": ChemexIconLight,
  "regular": ChemexIconRegular,
  "solid": ChemexIconSolid,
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
  "light": CherriesIconLight,
  "regular": CherriesIconRegular,
  "solid": CherriesIconSolid,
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
  "light": ChessIconLight,
  "regular": ChessIconRegular,
  "solid": ChessIconSolid,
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
  "light": ChessBishopIconLight,
  "regular": ChessBishopIconRegular,
  "solid": ChessBishopIconSolid,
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
  "light": ChessBishopAltIconLight,
  "regular": ChessBishopAltIconRegular,
  "solid": ChessBishopAltIconSolid,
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
  "light": ChessBoardIconLight,
  "regular": ChessBoardIconRegular,
  "solid": ChessBoardIconSolid,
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
  "light": ChessClockIconLight,
  "regular": ChessClockIconRegular,
  "solid": ChessClockIconSolid,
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
  "light": ChessClockAltIconLight,
  "regular": ChessClockAltIconRegular,
  "solid": ChessClockAltIconSolid,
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
  "light": ChessKingIconLight,
  "regular": ChessKingIconRegular,
  "solid": ChessKingIconSolid,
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
  "light": ChessKingAltIconLight,
  "regular": ChessKingAltIconRegular,
  "solid": ChessKingAltIconSolid,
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
  "light": ChessKnightIconLight,
  "regular": ChessKnightIconRegular,
  "solid": ChessKnightIconSolid,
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
  "light": ChessKnightAltIconLight,
  "regular": ChessKnightAltIconRegular,
  "solid": ChessKnightAltIconSolid,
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
  "light": ChessPawnIconLight,
  "regular": ChessPawnIconRegular,
  "solid": ChessPawnIconSolid,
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
  "light": ChessPawnAltIconLight,
  "regular": ChessPawnAltIconRegular,
  "solid": ChessPawnAltIconSolid,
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
  "light": ChessQueenIconLight,
  "regular": ChessQueenIconRegular,
  "solid": ChessQueenIconSolid,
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
  "light": ChessQueenAltIconLight,
  "regular": ChessQueenAltIconRegular,
  "solid": ChessQueenAltIconSolid,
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
  "light": ChessRookIconLight,
  "regular": ChessRookIconRegular,
  "solid": ChessRookIconSolid,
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
  "light": ChessRookAltIconLight,
  "regular": ChessRookAltIconRegular,
  "solid": ChessRookAltIconSolid,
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
  "light": ChestDrawersIconLight,
  "regular": ChestDrawersIconRegular,
  "solid": ChestDrawersIconSolid,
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
  "light": ChestnutIconLight,
  "regular": ChestnutIconRegular,
  "solid": ChestnutIconSolid,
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
  "light": ChevronCircleDownIconLight,
  "regular": ChevronCircleDownIconRegular,
  "solid": ChevronCircleDownIconSolid,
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
  "light": ChevronCircleLeftIconLight,
  "regular": ChevronCircleLeftIconRegular,
  "solid": ChevronCircleLeftIconSolid,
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
  "light": ChevronCircleRightIconLight,
  "regular": ChevronCircleRightIconRegular,
  "solid": ChevronCircleRightIconSolid,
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
  "light": ChevronCircleUpIconLight,
  "regular": ChevronCircleUpIconRegular,
  "solid": ChevronCircleUpIconSolid,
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
  "light": ChevronDoubleDownIconLight,
  "regular": ChevronDoubleDownIconRegular,
  "solid": ChevronDoubleDownIconSolid,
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
  "light": ChevronDoubleLeftIconLight,
  "regular": ChevronDoubleLeftIconRegular,
  "solid": ChevronDoubleLeftIconSolid,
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
  "light": ChevronDoubleRightIconLight,
  "regular": ChevronDoubleRightIconRegular,
  "solid": ChevronDoubleRightIconSolid,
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
  "light": ChevronDoubleUpIconLight,
  "regular": ChevronDoubleUpIconRegular,
  "solid": ChevronDoubleUpIconSolid,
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
  "solid": ChevronDownIconSolid,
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
  "solid": ChevronLeftIconSolid,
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
  "solid": ChevronRightIconSolid,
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
  "light": ChevronSquareDownIconLight,
  "regular": ChevronSquareDownIconRegular,
  "solid": ChevronSquareDownIconSolid,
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
  "light": ChevronSquareLeftIconLight,
  "regular": ChevronSquareLeftIconRegular,
  "solid": ChevronSquareLeftIconSolid,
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
  "light": ChevronSquareRightIconLight,
  "regular": ChevronSquareRightIconRegular,
  "solid": ChevronSquareRightIconSolid,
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
  "light": ChevronSquareUpIconLight,
  "regular": ChevronSquareUpIconRegular,
  "solid": ChevronSquareUpIconSolid,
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
  "solid": ChevronUpIconSolid,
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
  "light": ChfSignIconLight,
  "regular": ChfSignIconRegular,
  "solid": ChfSignIconSolid,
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
  "light": ChildIconLight,
  "regular": ChildIconRegular,
  "solid": ChildIconSolid,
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
  "light": ChildCombatantIconLight,
  "regular": ChildCombatantIconRegular,
  "solid": ChildCombatantIconSolid,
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
  "light": ChildDressIconLight,
  "regular": ChildDressIconRegular,
  "solid": ChildDressIconSolid,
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
  "light": ChildReachingIconLight,
  "regular": ChildReachingIconRegular,
  "solid": ChildReachingIconSolid,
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
  "light": ChildrenIconLight,
  "regular": ChildrenIconRegular,
  "solid": ChildrenIconSolid,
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
  "light": ChimneyIconLight,
  "regular": ChimneyIconRegular,
  "solid": ChimneyIconSolid,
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
  "light": ChopsticksIconLight,
  "regular": ChopsticksIconRegular,
  "solid": ChopsticksIconSolid,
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
  "light": ChurchIconLight,
  "regular": ChurchIconRegular,
  "solid": ChurchIconSolid,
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
  "solid": CircleIconSolid,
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
  "light": Circle0IconLight,
  "regular": Circle0IconRegular,
  "solid": Circle0IconSolid,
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
  "light": Circle1IconLight,
  "regular": Circle1IconRegular,
  "solid": Circle1IconSolid,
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
  "light": Circle2IconLight,
  "regular": Circle2IconRegular,
  "solid": Circle2IconSolid,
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
  "light": Circle3IconLight,
  "regular": Circle3IconRegular,
  "solid": Circle3IconSolid,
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
  "light": Circle4IconLight,
  "regular": Circle4IconRegular,
  "solid": Circle4IconSolid,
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
  "light": Circle5IconLight,
  "regular": Circle5IconRegular,
  "solid": Circle5IconSolid,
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
  "light": Circle6IconLight,
  "regular": Circle6IconRegular,
  "solid": Circle6IconSolid,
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
  "light": Circle7IconLight,
  "regular": Circle7IconRegular,
  "solid": Circle7IconSolid,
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
  "light": Circle8IconLight,
  "regular": Circle8IconRegular,
  "solid": Circle8IconSolid,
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
  "light": Circle9IconLight,
  "regular": Circle9IconRegular,
  "solid": Circle9IconSolid,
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
  "light": CircleAIconLight,
  "regular": CircleAIconRegular,
  "solid": CircleAIconSolid,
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
  "light": CircleAmpersandIconLight,
  "regular": CircleAmpersandIconRegular,
  "solid": CircleAmpersandIconSolid,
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
  "light": CircleArrowDownLeftIconLight,
  "regular": CircleArrowDownLeftIconRegular,
  "solid": CircleArrowDownLeftIconSolid,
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
  "light": CircleArrowDownRightIconLight,
  "regular": CircleArrowDownRightIconRegular,
  "solid": CircleArrowDownRightIconSolid,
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
  "light": CircleArrowUpLeftIconLight,
  "regular": CircleArrowUpLeftIconRegular,
  "solid": CircleArrowUpLeftIconSolid,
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
  "light": CircleArrowUpRightIconLight,
  "regular": CircleArrowUpRightIconRegular,
  "solid": CircleArrowUpRightIconSolid,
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
  "light": CircleAustralIconLight,
  "regular": CircleAustralIconRegular,
  "solid": CircleAustralIconSolid,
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
  "light": CircleAustralianDollarIconLight,
  "regular": CircleAustralianDollarIconRegular,
  "solid": CircleAustralianDollarIconSolid,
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
  "light": CircleBIconLight,
  "regular": CircleBIconRegular,
  "solid": CircleBIconSolid,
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
  "light": CircleBahtIconLight,
  "regular": CircleBahtIconRegular,
  "solid": CircleBahtIconSolid,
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
  "light": CircleBangladeshiTakaIconLight,
  "regular": CircleBangladeshiTakaIconRegular,
  "solid": CircleBangladeshiTakaIconSolid,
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
  "light": CircleBitcoinIconLight,
  "regular": CircleBitcoinIconRegular,
  "solid": CircleBitcoinIconSolid,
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
  "light": CircleBoltIconLight,
  "regular": CircleBoltIconRegular,
  "solid": CircleBoltIconSolid,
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
  "light": CircleBrazilianRealIconLight,
  "regular": CircleBrazilianRealIconRegular,
  "solid": CircleBrazilianRealIconSolid,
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
  "light": CircleCIconLight,
  "regular": CircleCIconRegular,
  "solid": CircleCIconSolid,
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
  "light": CircleCediIconLight,
  "regular": CircleCediIconRegular,
  "solid": CircleCediIconSolid,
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
  "light": CircleCentIconLight,
  "regular": CircleCentIconRegular,
  "solid": CircleCentIconSolid,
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
  "light": CircleChfIconLight,
  "regular": CircleChfIconRegular,
  "solid": CircleChfIconSolid,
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
  "light": CircleColonIconLight,
  "regular": CircleColonIconRegular,
  "solid": CircleColonIconSolid,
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
  "light": CircleCruzeiroIconLight,
  "regular": CircleCruzeiroIconRegular,
  "solid": CircleCruzeiroIconSolid,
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
  "light": CircleCurrencyIconLight,
  "regular": CircleCurrencyIconRegular,
  "solid": CircleCurrencyIconSolid,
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
  "light": CircleDIconLight,
  "regular": CircleDIconRegular,
  "solid": CircleDIconSolid,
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
  "light": CircleDanishKroneIconLight,
  "regular": CircleDanishKroneIconRegular,
  "solid": CircleDanishKroneIconSolid,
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
  "light": CircleDashedIconLight,
  "regular": CircleDashedIconRegular,
  "solid": CircleDashedIconSolid,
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
  "light": CircleDivideIconLight,
  "regular": CircleDivideIconRegular,
  "solid": CircleDivideIconSolid,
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
  "light": CircleDollarIconLight,
  "regular": CircleDollarIconRegular,
  "solid": CircleDollarIconSolid,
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
  "light": CircleDollarToSlotIconLight,
  "regular": CircleDollarToSlotIconRegular,
  "solid": CircleDollarToSlotIconSolid,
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
  "light": CircleDongIconLight,
  "regular": CircleDongIconRegular,
  "solid": CircleDongIconSolid,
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
  "light": CircleDotIconLight,
  "regular": CircleDotIconRegular,
  "solid": CircleDotIconSolid,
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
  "light": CircleDownLeftIconLight,
  "regular": CircleDownLeftIconRegular,
  "solid": CircleDownLeftIconSolid,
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
  "light": CircleDownRightIconLight,
  "regular": CircleDownRightIconRegular,
  "solid": CircleDownRightIconSolid,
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
  "light": CircleEIconLight,
  "regular": CircleEIconRegular,
  "solid": CircleEIconSolid,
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
  "light": CircleEllipsisIconLight,
  "regular": CircleEllipsisIconRegular,
  "solid": CircleEllipsisIconSolid,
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
  "light": CircleEllipsisVerticalIconLight,
  "regular": CircleEllipsisVerticalIconRegular,
  "solid": CircleEllipsisVerticalIconSolid,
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
  "light": CircleEnvelopeIconLight,
  "regular": CircleEnvelopeIconRegular,
  "solid": CircleEnvelopeIconSolid,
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
  "light": CircleEqualsIconLight,
  "regular": CircleEqualsIconRegular,
  "solid": CircleEqualsIconSolid,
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
  "light": CircleEuroIconLight,
  "regular": CircleEuroIconRegular,
  "solid": CircleEuroIconSolid,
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
  "light": CircleEurozoneIconLight,
  "regular": CircleEurozoneIconRegular,
  "solid": CircleEurozoneIconSolid,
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
  "light": CircleExclamationIconLight,
  "regular": CircleExclamationIconRegular,
  "solid": CircleExclamationIconSolid,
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
  "light": CircleExclamationCheckIconLight,
  "regular": CircleExclamationCheckIconRegular,
  "solid": CircleExclamationCheckIconSolid,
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
  "light": CircleFIconLight,
  "regular": CircleFIconRegular,
  "solid": CircleFIconSolid,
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
  "light": CircleFlorinIconLight,
  "regular": CircleFlorinIconRegular,
  "solid": CircleFlorinIconSolid,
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
  "light": CircleFrancIconLight,
  "regular": CircleFrancIconRegular,
  "solid": CircleFrancIconSolid,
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
  "light": CircleGIconLight,
  "regular": CircleGIconRegular,
  "solid": CircleGIconSolid,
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
  "light": CircleGfIconLight,
  "regular": CircleGfIconRegular,
  "solid": CircleGfIconSolid,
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
  "light": CircleGuaraniIconLight,
  "regular": CircleGuaraniIconRegular,
  "solid": CircleGuaraniIconSolid,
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
  "light": CircleHIconLight,
  "regular": CircleHIconRegular,
  "solid": CircleHIconSolid,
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
  "light": CircleHalfIconLight,
  "regular": CircleHalfIconRegular,
  "solid": CircleHalfIconSolid,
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
  "light": CircleHalfHorizontalIconLight,
  "regular": CircleHalfHorizontalIconRegular,
  "solid": CircleHalfHorizontalIconSolid,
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
  "light": CircleHalfStrokeHorizontalIconLight,
  "regular": CircleHalfStrokeHorizontalIconRegular,
  "solid": CircleHalfStrokeHorizontalIconSolid,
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
  "light": CircleHeartIconLight,
  "regular": CircleHeartIconRegular,
  "solid": CircleHeartIconSolid,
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
  "light": CircleHouseIconLight,
  "regular": CircleHouseIconRegular,
  "solid": CircleHouseIconSolid,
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
  "light": CircleHryvniaIconLight,
  "regular": CircleHryvniaIconRegular,
  "solid": CircleHryvniaIconSolid,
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
  "light": CircleIIconLight,
  "regular": CircleIIconRegular,
  "solid": CircleIIconSolid,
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
  "light": CircleIndianRupeeIconLight,
  "regular": CircleIndianRupeeIconRegular,
  "solid": CircleIndianRupeeIconSolid,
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
  "light": CircleInfoIconLight,
  "regular": CircleInfoIconRegular,
  "solid": CircleInfoIconSolid,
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
  "light": CircleJIconLight,
  "regular": CircleJIconRegular,
  "solid": CircleJIconSolid,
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
  "light": CircleKIconLight,
  "regular": CircleKIconRegular,
  "solid": CircleKIconSolid,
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
  "light": CircleKipIconLight,
  "regular": CircleKipIconRegular,
  "solid": CircleKipIconSolid,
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
  "light": CircleLIconLight,
  "regular": CircleLIconRegular,
  "solid": CircleLIconSolid,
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
  "light": CircleLariIconLight,
  "regular": CircleLariIconRegular,
  "solid": CircleLariIconSolid,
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
  "light": CircleLiraIconLight,
  "regular": CircleLiraIconRegular,
  "solid": CircleLiraIconSolid,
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
  "light": CircleLitecoinIconLight,
  "regular": CircleLitecoinIconRegular,
  "solid": CircleLitecoinIconSolid,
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
  "light": CircleLocationArrowIconLight,
  "regular": CircleLocationArrowIconRegular,
  "solid": CircleLocationArrowIconSolid,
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
  "light": CircleMIconLight,
  "regular": CircleMIconRegular,
  "solid": CircleMIconSolid,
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
  "light": CircleMalaysianRinggitIconLight,
  "regular": CircleMalaysianRinggitIconRegular,
  "solid": CircleMalaysianRinggitIconSolid,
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
  "light": CircleManatIconLight,
  "regular": CircleManatIconRegular,
  "solid": CircleManatIconSolid,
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
  "light": CircleMicrophoneIconLight,
  "regular": CircleMicrophoneIconRegular,
  "solid": CircleMicrophoneIconSolid,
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
  "light": CircleMicrophoneLinesIconLight,
  "regular": CircleMicrophoneLinesIconRegular,
  "solid": CircleMicrophoneLinesIconSolid,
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
  "light": CircleMillIconLight,
  "regular": CircleMillIconRegular,
  "solid": CircleMillIconSolid,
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
  "light": CircleMinusIconLight,
  "regular": CircleMinusIconRegular,
  "solid": CircleMinusIconSolid,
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
  "light": CircleMoonIconLight,
  "regular": CircleMoonIconRegular,
  "solid": CircleMoonIconSolid,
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
  "light": CircleNIconLight,
  "regular": CircleNIconRegular,
  "solid": CircleNIconSolid,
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
  "light": CircleNairaIconLight,
  "regular": CircleNairaIconRegular,
  "solid": CircleNairaIconSolid,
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
  "light": CircleNodesIconLight,
  "regular": CircleNodesIconRegular,
  "solid": CircleNodesIconSolid,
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
  "light": CircleNorwegianKroneIconLight,
  "regular": CircleNorwegianKroneIconRegular,
  "solid": CircleNorwegianKroneIconSolid,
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
  "solid": CircleNotchIconSolid,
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
  "light": CircleOIconLight,
  "regular": CircleOIconRegular,
  "solid": CircleOIconSolid,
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
  "light": CirclePIconLight,
  "regular": CirclePIconRegular,
  "solid": CirclePIconSolid,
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
  "light": CircleParkingIconLight,
  "regular": CircleParkingIconRegular,
  "solid": CircleParkingIconSolid,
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
  "light": CirclePauseIconLight,
  "regular": CirclePauseIconRegular,
  "solid": CirclePauseIconSolid,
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
  "light": CirclePeruvianSolesIconLight,
  "regular": CirclePeruvianSolesIconRegular,
  "solid": CirclePeruvianSolesIconSolid,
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
  "light": CirclePesetaIconLight,
  "regular": CirclePesetaIconRegular,
  "solid": CirclePesetaIconSolid,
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
  "light": CirclePesoIconLight,
  "regular": CirclePesoIconRegular,
  "solid": CirclePesoIconSolid,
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
  "light": CirclePhoneIconLight,
  "regular": CirclePhoneIconRegular,
  "solid": CirclePhoneIconSolid,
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
  "light": CirclePhoneFlipIconLight,
  "regular": CirclePhoneFlipIconRegular,
  "solid": CirclePhoneFlipIconSolid,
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
  "light": CirclePhoneHangupIconLight,
  "regular": CirclePhoneHangupIconRegular,
  "solid": CirclePhoneHangupIconSolid,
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
  "light": CirclePlayIconLight,
  "regular": CirclePlayIconRegular,
  "solid": CirclePlayIconSolid,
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
  "light": CirclePlusIconLight,
  "regular": CirclePlusIconRegular,
  "solid": CirclePlusIconSolid,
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
  "light": CirclePolishZlotyIconLight,
  "regular": CirclePolishZlotyIconRegular,
  "solid": CirclePolishZlotyIconSolid,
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
  "light": CircleQIconLight,
  "regular": CircleQIconRegular,
  "solid": CircleQIconSolid,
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
  "light": CircleQuarterIconLight,
  "regular": CircleQuarterIconRegular,
  "solid": CircleQuarterIconSolid,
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
  "light": CircleQuarterStrokeIconLight,
  "regular": CircleQuarterStrokeIconRegular,
  "solid": CircleQuarterStrokeIconSolid,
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
  "light": CircleQuartersIconLight,
  "regular": CircleQuartersIconRegular,
  "solid": CircleQuartersIconSolid,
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
  "light": CircleQuestionIconLight,
  "regular": CircleQuestionIconRegular,
  "solid": CircleQuestionIconSolid,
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
  "light": CircleRIconLight,
  "regular": CircleRIconRegular,
  "solid": CircleRIconSolid,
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
  "light": CircleRadiationIconLight,
  "regular": CircleRadiationIconRegular,
  "solid": CircleRadiationIconSolid,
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
  "light": CircleRenminbiIconLight,
  "regular": CircleRenminbiIconRegular,
  "solid": CircleRenminbiIconSolid,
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
  "light": CircleRubleIconLight,
  "regular": CircleRubleIconRegular,
  "solid": CircleRubleIconSolid,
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
  "light": CircleRupeeIconLight,
  "regular": CircleRupeeIconRegular,
  "solid": CircleRupeeIconSolid,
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
  "light": CircleRupiahIconLight,
  "regular": CircleRupiahIconRegular,
  "solid": CircleRupiahIconSolid,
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
  "light": CircleSIconLight,
  "regular": CircleSIconRegular,
  "solid": CircleSIconSolid,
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
  "light": CircleShareNodesIconLight,
  "regular": CircleShareNodesIconRegular,
  "solid": CircleShareNodesIconSolid,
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
  "light": CircleShekelIconLight,
  "regular": CircleShekelIconRegular,
  "solid": CircleShekelIconSolid,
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
  "solid": CircleSmallIconSolid,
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
  "light": CircleSortIconLight,
  "regular": CircleSortIconRegular,
  "solid": CircleSortIconSolid,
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
  "light": CircleSortDownIconLight,
  "regular": CircleSortDownIconRegular,
  "solid": CircleSortDownIconSolid,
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
  "light": CircleSortUpIconLight,
  "regular": CircleSortUpIconRegular,
  "solid": CircleSortUpIconSolid,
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
  "light": CircleStarIconLight,
  "regular": CircleStarIconRegular,
  "solid": CircleStarIconSolid,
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
  "light": CircleSterlingIconLight,
  "regular": CircleSterlingIconRegular,
  "solid": CircleSterlingIconSolid,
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
  "light": CircleStopIconLight,
  "regular": CircleStopIconRegular,
  "solid": CircleStopIconSolid,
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
  "light": CircleSwedishKronaIconLight,
  "regular": CircleSwedishKronaIconRegular,
  "solid": CircleSwedishKronaIconSolid,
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
  "light": CircleTIconLight,
  "regular": CircleTIconRegular,
  "solid": CircleTIconSolid,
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
  "light": CircleTengeIconLight,
  "regular": CircleTengeIconRegular,
  "solid": CircleTengeIconSolid,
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
  "light": CircleThreeQuartersIconLight,
  "regular": CircleThreeQuartersIconRegular,
  "solid": CircleThreeQuartersIconSolid,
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
  "light": CircleThreeQuartersStrokeIconLight,
  "regular": CircleThreeQuartersStrokeIconRegular,
  "solid": CircleThreeQuartersStrokeIconSolid,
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
  "light": CircleTrashIconLight,
  "regular": CircleTrashIconRegular,
  "solid": CircleTrashIconSolid,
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
  "light": CircleTugrikIconLight,
  "regular": CircleTugrikIconRegular,
  "solid": CircleTugrikIconSolid,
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
  "light": CircleTurkishLiraIconLight,
  "regular": CircleTurkishLiraIconRegular,
  "solid": CircleTurkishLiraIconSolid,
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
  "light": CircleUIconLight,
  "regular": CircleUIconRegular,
  "solid": CircleUIconSolid,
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
  "light": CircleUpLeftIconLight,
  "regular": CircleUpLeftIconRegular,
  "solid": CircleUpLeftIconSolid,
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
  "light": CircleUpRightIconLight,
  "regular": CircleUpRightIconRegular,
  "solid": CircleUpRightIconSolid,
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
  "light": CircleUserIconLight,
  "regular": CircleUserIconRegular,
  "solid": CircleUserIconSolid,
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
  "light": CircleUserCircleCheckIconLight,
  "regular": CircleUserCircleCheckIconRegular,
  "solid": CircleUserCircleCheckIconSolid,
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
  "light": CircleUserCircleExclamationIconLight,
  "regular": CircleUserCircleExclamationIconRegular,
  "solid": CircleUserCircleExclamationIconSolid,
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
  "light": CircleUserCircleMinusIconLight,
  "regular": CircleUserCircleMinusIconRegular,
  "solid": CircleUserCircleMinusIconSolid,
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
  "light": CircleUserCircleMoonIconLight,
  "regular": CircleUserCircleMoonIconRegular,
  "solid": CircleUserCircleMoonIconSolid,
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
  "light": CircleUserCirclePlusIconLight,
  "regular": CircleUserCirclePlusIconRegular,
  "solid": CircleUserCirclePlusIconSolid,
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
  "light": CircleUserCircleQuestionIconLight,
  "regular": CircleUserCircleQuestionIconRegular,
  "solid": CircleUserCircleQuestionIconSolid,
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
  "light": CircleUserCircleUserIconLight,
  "regular": CircleUserCircleUserIconRegular,
  "solid": CircleUserCircleUserIconSolid,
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
  "light": CircleUserCircleXmarkIconLight,
  "regular": CircleUserCircleXmarkIconRegular,
  "solid": CircleUserCircleXmarkIconSolid,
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
  "light": CircleUserClockIconLight,
  "regular": CircleUserClockIconRegular,
  "solid": CircleUserClockIconSolid,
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
  "light": CircleVIconLight,
  "regular": CircleVIconRegular,
  "solid": CircleVIconSolid,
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
  "light": CircleVideoIconLight,
  "regular": CircleVideoIconRegular,
  "solid": CircleVideoIconSolid,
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
  "light": CircleWIconLight,
  "regular": CircleWIconRegular,
  "solid": CircleWIconSolid,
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
  "light": CircleWaveformLinesIconLight,
  "regular": CircleWaveformLinesIconRegular,
  "solid": CircleWaveformLinesIconSolid,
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
  "light": CircleWifiIconLight,
  "regular": CircleWifiIconRegular,
  "solid": CircleWifiIconSolid,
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
  "light": CircleWifiCircleWifiIconLight,
  "regular": CircleWifiCircleWifiIconRegular,
  "solid": CircleWifiCircleWifiIconSolid,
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
  "light": CircleWonIconLight,
  "regular": CircleWonIconRegular,
  "solid": CircleWonIconSolid,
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
  "light": CircleXIconLight,
  "regular": CircleXIconRegular,
  "solid": CircleXIconSolid,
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
  "light": CircleXmarkIconLight,
  "regular": CircleXmarkIconRegular,
  "solid": CircleXmarkIconSolid,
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
  "light": CircleYIconLight,
  "regular": CircleYIconRegular,
  "solid": CircleYIconSolid,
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
  "light": CircleYenIconLight,
  "regular": CircleYenIconRegular,
  "solid": CircleYenIconSolid,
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
  "light": CircleZIconLight,
  "regular": CircleZIconRegular,
  "solid": CircleZIconSolid,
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
  "light": CircleaporeDollarIconLight,
  "regular": CircleaporeDollarIconRegular,
  "solid": CircleaporeDollarIconSolid,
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
  "light": CirclesOverlapIconLight,
  "regular": CirclesOverlapIconRegular,
  "solid": CirclesOverlapIconSolid,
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
  "light": CirclesOverlap3IconLight,
  "regular": CirclesOverlap3IconRegular,
  "solid": CirclesOverlap3IconSolid,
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
  "light": CitrusIconLight,
  "regular": CitrusIconRegular,
  "solid": CitrusIconSolid,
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
  "light": CitrusSliceIconLight,
  "regular": CitrusSliceIconRegular,
  "solid": CitrusSliceIconSolid,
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
  "light": CityIconLight,
  "regular": CityIconRegular,
  "solid": CityIconSolid,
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
  "light": ClapperboardIconLight,
  "regular": ClapperboardIconRegular,
  "solid": ClapperboardIconSolid,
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
  "light": ClapperboardPlayIconLight,
  "regular": ClapperboardPlayIconRegular,
  "solid": ClapperboardPlayIconSolid,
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
  "light": ClarinetIconLight,
  "regular": ClarinetIconRegular,
  "solid": ClarinetIconSolid,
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
  "light": ClawMarksIconLight,
  "regular": ClawMarksIconRegular,
  "solid": ClawMarksIconSolid,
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
  "light": ClinicMedicalIconLight,
  "regular": ClinicMedicalIconRegular,
  "solid": ClinicMedicalIconSolid,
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
  "light": ClipboardIconLight,
  "regular": ClipboardIconRegular,
  "solid": ClipboardIconSolid,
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
  "light": ClipboardCheckIconLight,
  "regular": ClipboardCheckIconRegular,
  "solid": ClipboardCheckIconSolid,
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
  "light": ClipboardClockIconLight,
  "regular": ClipboardClockIconRegular,
  "solid": ClipboardClockIconSolid,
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
  "light": ClipboardExclamationIconLight,
  "regular": ClipboardExclamationIconRegular,
  "solid": ClipboardExclamationIconSolid,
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
  "light": ClipboardListIconLight,
  "regular": ClipboardListIconRegular,
  "solid": ClipboardListIconSolid,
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
  "light": ClipboardListCheckIconLight,
  "regular": ClipboardListCheckIconRegular,
  "solid": ClipboardListCheckIconSolid,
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
  "light": ClipboardMedicalIconLight,
  "regular": ClipboardMedicalIconRegular,
  "solid": ClipboardMedicalIconSolid,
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
  "light": ClipboardPrescriptionIconLight,
  "regular": ClipboardPrescriptionIconRegular,
  "solid": ClipboardPrescriptionIconSolid,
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
  "light": ClipboardQuestionIconLight,
  "regular": ClipboardQuestionIconRegular,
  "solid": ClipboardQuestionIconSolid,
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
  "light": ClipboardUserIconLight,
  "regular": ClipboardUserIconRegular,
  "solid": ClipboardUserIconSolid,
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
  "light": ClockIconLight,
  "regular": ClockIconRegular,
  "solid": ClockIconSolid,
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
  "light": ClockDeskIconLight,
  "regular": ClockDeskIconRegular,
  "solid": ClockDeskIconSolid,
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
  "light": ClockEightIconLight,
  "regular": ClockEightIconRegular,
  "solid": ClockEightIconSolid,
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
  "light": ClockEightThirtyIconLight,
  "regular": ClockEightThirtyIconRegular,
  "solid": ClockEightThirtyIconSolid,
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
  "light": ClockElevenIconLight,
  "regular": ClockElevenIconRegular,
  "solid": ClockElevenIconSolid,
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
  "light": ClockElevenThirtyIconLight,
  "regular": ClockElevenThirtyIconRegular,
  "solid": ClockElevenThirtyIconSolid,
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
  "light": ClockFiveIconLight,
  "regular": ClockFiveIconRegular,
  "solid": ClockFiveIconSolid,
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
  "light": ClockFiveThirtyIconLight,
  "regular": ClockFiveThirtyIconRegular,
  "solid": ClockFiveThirtyIconSolid,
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
  "light": ClockFourThirtyIconLight,
  "regular": ClockFourThirtyIconRegular,
  "solid": ClockFourThirtyIconSolid,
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
  "light": ClockNineIconLight,
  "regular": ClockNineIconRegular,
  "solid": ClockNineIconSolid,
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
  "light": ClockNineThirtyIconLight,
  "regular": ClockNineThirtyIconRegular,
  "solid": ClockNineThirtyIconSolid,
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
  "light": ClockOneIconLight,
  "regular": ClockOneIconRegular,
  "solid": ClockOneIconSolid,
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
  "light": ClockOneThirtyIconLight,
  "regular": ClockOneThirtyIconRegular,
  "solid": ClockOneThirtyIconSolid,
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
  "light": ClockRotateLeftIconLight,
  "regular": ClockRotateLeftIconRegular,
  "solid": ClockRotateLeftIconSolid,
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
  "light": ClockSevenIconLight,
  "regular": ClockSevenIconRegular,
  "solid": ClockSevenIconSolid,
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
  "light": ClockSevenThirtyIconLight,
  "regular": ClockSevenThirtyIconRegular,
  "solid": ClockSevenThirtyIconSolid,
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
  "light": ClockSixIconLight,
  "regular": ClockSixIconRegular,
  "solid": ClockSixIconSolid,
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
  "light": ClockSixThirtyIconLight,
  "regular": ClockSixThirtyIconRegular,
  "solid": ClockSixThirtyIconSolid,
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
  "light": ClockTenIconLight,
  "regular": ClockTenIconRegular,
  "solid": ClockTenIconSolid,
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
  "light": ClockTenThirtyIconLight,
  "regular": ClockTenThirtyIconRegular,
  "solid": ClockTenThirtyIconSolid,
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
  "light": ClockThreeIconLight,
  "regular": ClockThreeIconRegular,
  "solid": ClockThreeIconSolid,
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
  "light": ClockThreeThirtyIconLight,
  "regular": ClockThreeThirtyIconRegular,
  "solid": ClockThreeThirtyIconSolid,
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
  "light": ClockTwelveIconLight,
  "regular": ClockTwelveIconRegular,
  "solid": ClockTwelveIconSolid,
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
  "light": ClockTwelveThirtyIconLight,
  "regular": ClockTwelveThirtyIconRegular,
  "solid": ClockTwelveThirtyIconSolid,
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
  "light": ClockTwoIconLight,
  "regular": ClockTwoIconRegular,
  "solid": ClockTwoIconSolid,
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
  "light": ClockTwoThirtyIconLight,
  "regular": ClockTwoThirtyIconRegular,
  "solid": ClockTwoThirtyIconSolid,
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
  "light": CloneIconLight,
  "regular": CloneIconRegular,
  "solid": CloneIconSolid,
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
  "light": ClonePlusIconLight,
  "regular": ClonePlusIconRegular,
  "solid": ClonePlusIconSolid,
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
  "solid": CloseIconSolid,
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
  "light": ClosedCaptioningIconLight,
  "regular": ClosedCaptioningIconRegular,
  "solid": ClosedCaptioningIconSolid,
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
  "light": ClosedCaptioningSlashIconLight,
  "regular": ClosedCaptioningSlashIconRegular,
  "solid": ClosedCaptioningSlashIconSolid,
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
  "light": ClothesHangerIconLight,
  "regular": ClothesHangerIconRegular,
  "solid": ClothesHangerIconSolid,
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
  "solid": CloudIconSolid,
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
  "light": CloudArrowDownIconLight,
  "regular": CloudArrowDownIconRegular,
  "solid": CloudArrowDownIconSolid,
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
  "light": CloudArrowUpIconLight,
  "regular": CloudArrowUpIconRegular,
  "solid": CloudArrowUpIconSolid,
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
  "light": CloudBinaryIconLight,
  "regular": CloudBinaryIconRegular,
  "solid": CloudBinaryIconSolid,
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
  "light": CloudBoltIconLight,
  "regular": CloudBoltIconRegular,
  "solid": CloudBoltIconSolid,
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
  "light": CloudBoltMoonIconLight,
  "regular": CloudBoltMoonIconRegular,
  "solid": CloudBoltMoonIconSolid,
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
  "light": CloudBoltSunIconLight,
  "regular": CloudBoltSunIconRegular,
  "solid": CloudBoltSunIconSolid,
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
  "light": CloudCheckIconLight,
  "regular": CloudCheckIconRegular,
  "solid": CloudCheckIconSolid,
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
  "light": CloudDrizzleIconLight,
  "regular": CloudDrizzleIconRegular,
  "solid": CloudDrizzleIconSolid,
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
  "light": CloudExclamationIconLight,
  "regular": CloudExclamationIconRegular,
  "solid": CloudExclamationIconSolid,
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
  "light": CloudFogIconLight,
  "regular": CloudFogIconRegular,
  "solid": CloudFogIconSolid,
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
  "light": CloudHailIconLight,
  "regular": CloudHailIconRegular,
  "solid": CloudHailIconSolid,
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
  "light": CloudHailMixedIconLight,
  "regular": CloudHailMixedIconRegular,
  "solid": CloudHailMixedIconSolid,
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
  "light": CloudMeatballIconLight,
  "regular": CloudMeatballIconRegular,
  "solid": CloudMeatballIconSolid,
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
  "light": CloudMinusIconLight,
  "regular": CloudMinusIconRegular,
  "solid": CloudMinusIconSolid,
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
  "light": CloudMoonIconLight,
  "regular": CloudMoonIconRegular,
  "solid": CloudMoonIconSolid,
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
  "light": CloudMoonRainIconLight,
  "regular": CloudMoonRainIconRegular,
  "solid": CloudMoonRainIconSolid,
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
  "light": CloudMusicIconLight,
  "regular": CloudMusicIconRegular,
  "solid": CloudMusicIconSolid,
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
  "light": CloudPlusIconLight,
  "regular": CloudPlusIconRegular,
  "solid": CloudPlusIconSolid,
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
  "light": CloudQuestionIconLight,
  "regular": CloudQuestionIconRegular,
  "solid": CloudQuestionIconSolid,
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
  "light": CloudRainIconLight,
  "regular": CloudRainIconRegular,
  "solid": CloudRainIconSolid,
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
  "light": CloudRainbowIconLight,
  "regular": CloudRainbowIconRegular,
  "solid": CloudRainbowIconSolid,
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
  "light": CloudShowersIconLight,
  "regular": CloudShowersIconRegular,
  "solid": CloudShowersIconSolid,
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
  "light": CloudShowersHeavyIconLight,
  "regular": CloudShowersHeavyIconRegular,
  "solid": CloudShowersHeavyIconSolid,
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
  "light": CloudShowersWaterIconLight,
  "regular": CloudShowersWaterIconRegular,
  "solid": CloudShowersWaterIconSolid,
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
  "light": CloudSlashIconLight,
  "regular": CloudSlashIconRegular,
  "solid": CloudSlashIconSolid,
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
  "light": CloudSleetIconLight,
  "regular": CloudSleetIconRegular,
  "solid": CloudSleetIconSolid,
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
  "light": CloudSnowIconLight,
  "regular": CloudSnowIconRegular,
  "solid": CloudSnowIconSolid,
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
  "light": CloudSunIconLight,
  "regular": CloudSunIconRegular,
  "solid": CloudSunIconSolid,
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
  "light": CloudSunRainIconLight,
  "regular": CloudSunRainIconRegular,
  "solid": CloudSunRainIconSolid,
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
  "light": CloudWordIconLight,
  "regular": CloudWordIconRegular,
  "solid": CloudWordIconSolid,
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
  "light": CloudXmarkIconLight,
  "regular": CloudXmarkIconRegular,
  "solid": CloudXmarkIconSolid,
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
  "light": CloudsIconLight,
  "regular": CloudsIconRegular,
  "solid": CloudsIconSolid,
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
  "light": CloudsMoonIconLight,
  "regular": CloudsMoonIconRegular,
  "solid": CloudsMoonIconSolid,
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
  "light": CloudsSunIconLight,
  "regular": CloudsSunIconRegular,
  "solid": CloudsSunIconSolid,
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
  "solid": CloverIconSolid,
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
  "light": ClubIconLight,
  "regular": ClubIconRegular,
  "solid": ClubIconSolid,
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
  "light": CnyIconLight,
  "regular": CnyIconRegular,
  "solid": CnyIconSolid,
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
  "light": CocktailIconLight,
  "regular": CocktailIconRegular,
  "solid": CocktailIconSolid,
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
  "light": CoconutIconLight,
  "regular": CoconutIconRegular,
  "solid": CoconutIconSolid,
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
  "light": CodeIconLight,
  "regular": CodeIconRegular,
  "solid": CodeIconSolid,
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
  "light": CodeBranchIconLight,
  "regular": CodeBranchIconRegular,
  "solid": CodeBranchIconSolid,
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
  "light": CodeCommitIconLight,
  "regular": CodeCommitIconRegular,
  "solid": CodeCommitIconSolid,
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
  "light": CodeCompareIconLight,
  "regular": CodeCompareIconRegular,
  "solid": CodeCompareIconSolid,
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
  "light": CodeForkIconLight,
  "regular": CodeForkIconRegular,
  "solid": CodeForkIconSolid,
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
  "light": CodeMergeIconLight,
  "regular": CodeMergeIconRegular,
  "solid": CodeMergeIconSolid,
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
  "light": CodePullRequestIconLight,
  "regular": CodePullRequestIconRegular,
  "solid": CodePullRequestIconSolid,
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
  "light": CodePullRequestClosedIconLight,
  "regular": CodePullRequestClosedIconRegular,
  "solid": CodePullRequestClosedIconSolid,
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
  "light": CodePullRequestDraftIconLight,
  "regular": CodePullRequestDraftIconRegular,
  "solid": CodePullRequestDraftIconSolid,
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
  "light": CodeSimpleIconLight,
  "regular": CodeSimpleIconRegular,
  "solid": CodeSimpleIconSolid,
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
  "light": CoffeeIconLight,
  "regular": CoffeeIconRegular,
  "solid": CoffeeIconSolid,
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
  "light": CoffeeBeanIconLight,
  "regular": CoffeeBeanIconRegular,
  "solid": CoffeeBeanIconSolid,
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
  "light": CoffeeBeansIconLight,
  "regular": CoffeeBeansIconRegular,
  "solid": CoffeeBeansIconSolid,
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
  "light": CoffeePotIconLight,
  "regular": CoffeePotIconRegular,
  "solid": CoffeePotIconSolid,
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
  "light": CoffeeTogoIconLight,
  "regular": CoffeeTogoIconRegular,
  "solid": CoffeeTogoIconSolid,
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
  "solid": CoffinIconSolid,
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
  "light": CoffinCrossIconLight,
  "regular": CoffinCrossIconRegular,
  "solid": CoffinCrossIconSolid,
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
  "light": CogIconLight,
  "regular": CogIconRegular,
  "solid": CogIconSolid,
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
  "light": CogsIconLight,
  "regular": CogsIconRegular,
  "solid": CogsIconSolid,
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
  "light": CoinIconLight,
  "regular": CoinIconRegular,
  "solid": CoinIconSolid,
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
  "light": CoinBlankIconLight,
  "regular": CoinBlankIconRegular,
  "solid": CoinBlankIconSolid,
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
  "light": CoinFrontIconLight,
  "regular": CoinFrontIconRegular,
  "solid": CoinFrontIconSolid,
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
  "light": CoinVerticalIconLight,
  "regular": CoinVerticalIconRegular,
  "solid": CoinVerticalIconSolid,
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
  "light": CoinsIconLight,
  "regular": CoinsIconRegular,
  "solid": CoinsIconSolid,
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
  "light": ColonIconLight,
  "regular": ColonIconRegular,
  "solid": ColonIconSolid,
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
  "light": ColonSignIconLight,
  "regular": ColonSignIconRegular,
  "solid": ColonSignIconSolid,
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
  "light": ColumnsIconLight,
  "regular": ColumnsIconRegular,
  "solid": ColumnsIconSolid,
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
  "light": Columns3IconLight,
  "regular": Columns3IconRegular,
  "solid": Columns3IconSolid,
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
  "light": CometIconLight,
  "regular": CometIconRegular,
  "solid": CometIconSolid,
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
  "solid": CommaIconSolid,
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
  "light": CommandIconLight,
  "regular": CommandIconRegular,
  "solid": CommandIconSolid,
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
  "solid": CommentIconSolid,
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
  "solid": CommentAltIconSolid,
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
  "light": CommentAltArrowDownIconLight,
  "regular": CommentAltArrowDownIconRegular,
  "solid": CommentAltArrowDownIconSolid,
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
  "light": CommentAltArrowUpIconLight,
  "regular": CommentAltArrowUpIconRegular,
  "solid": CommentAltArrowUpIconSolid,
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
  "light": CommentAltCaptionsIconLight,
  "regular": CommentAltCaptionsIconRegular,
  "solid": CommentAltCaptionsIconSolid,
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
  "light": CommentAltCheckIconLight,
  "regular": CommentAltCheckIconRegular,
  "solid": CommentAltCheckIconSolid,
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
  "light": CommentAltDollarIconLight,
  "regular": CommentAltDollarIconRegular,
  "solid": CommentAltDollarIconSolid,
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
  "light": CommentAltDotsIconLight,
  "regular": CommentAltDotsIconRegular,
  "solid": CommentAltDotsIconSolid,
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
  "light": CommentAltEditIconLight,
  "regular": CommentAltEditIconRegular,
  "solid": CommentAltEditIconSolid,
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
  "light": CommentAltExclamationIconLight,
  "regular": CommentAltExclamationIconRegular,
  "solid": CommentAltExclamationIconSolid,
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
  "light": CommentAltImageIconLight,
  "regular": CommentAltImageIconRegular,
  "solid": CommentAltImageIconSolid,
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
  "light": CommentAltLinesIconLight,
  "regular": CommentAltLinesIconRegular,
  "solid": CommentAltLinesIconSolid,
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
  "light": CommentAltMedicalIconLight,
  "regular": CommentAltMedicalIconRegular,
  "solid": CommentAltMedicalIconSolid,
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
  "light": CommentAltMinusIconLight,
  "regular": CommentAltMinusIconRegular,
  "solid": CommentAltMinusIconSolid,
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
  "light": CommentAltMusicIconLight,
  "regular": CommentAltMusicIconRegular,
  "solid": CommentAltMusicIconSolid,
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
  "light": CommentAltPlusIconLight,
  "regular": CommentAltPlusIconRegular,
  "solid": CommentAltPlusIconSolid,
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
  "light": CommentAltQuoteIconLight,
  "regular": CommentAltQuoteIconRegular,
  "solid": CommentAltQuoteIconSolid,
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
  "light": CommentAltSlashIconLight,
  "regular": CommentAltSlashIconRegular,
  "solid": CommentAltSlashIconSolid,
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
  "light": CommentAltSmileIconLight,
  "regular": CommentAltSmileIconRegular,
  "solid": CommentAltSmileIconSolid,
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
  "light": CommentAltTextIconLight,
  "regular": CommentAltTextIconRegular,
  "solid": CommentAltTextIconSolid,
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
  "light": CommentAltTimesIconLight,
  "regular": CommentAltTimesIconRegular,
  "solid": CommentAltTimesIconSolid,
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
  "light": CommentArrowDownIconLight,
  "regular": CommentArrowDownIconRegular,
  "solid": CommentArrowDownIconSolid,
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
  "light": CommentArrowUpIconLight,
  "regular": CommentArrowUpIconRegular,
  "solid": CommentArrowUpIconSolid,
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
  "light": CommentArrowUpRightIconLight,
  "regular": CommentArrowUpRightIconRegular,
  "solid": CommentArrowUpRightIconSolid,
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
  "light": CommentCaptionsIconLight,
  "regular": CommentCaptionsIconRegular,
  "solid": CommentCaptionsIconSolid,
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
  "light": CommentCheckIconLight,
  "regular": CommentCheckIconRegular,
  "solid": CommentCheckIconSolid,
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
  "light": CommentCodeIconLight,
  "regular": CommentCodeIconRegular,
  "solid": CommentCodeIconSolid,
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
  "light": CommentDollarIconLight,
  "regular": CommentDollarIconRegular,
  "solid": CommentDollarIconSolid,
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
  "light": CommentDotIconLight,
  "regular": CommentDotIconRegular,
  "solid": CommentDotIconSolid,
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
  "light": CommentDotsIconLight,
  "regular": CommentDotsIconRegular,
  "solid": CommentDotsIconSolid,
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
  "light": CommentEditIconLight,
  "regular": CommentEditIconRegular,
  "solid": CommentEditIconSolid,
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
  "light": CommentExclamationIconLight,
  "regular": CommentExclamationIconRegular,
  "solid": CommentExclamationIconSolid,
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
  "light": CommentHeartIconLight,
  "regular": CommentHeartIconRegular,
  "solid": CommentHeartIconSolid,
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
  "light": CommentImageIconLight,
  "regular": CommentImageIconRegular,
  "solid": CommentImageIconSolid,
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
  "light": CommentLinesIconLight,
  "regular": CommentLinesIconRegular,
  "solid": CommentLinesIconSolid,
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
  "light": CommentMedicalIconLight,
  "regular": CommentMedicalIconRegular,
  "solid": CommentMedicalIconSolid,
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
  "solid": CommentMiddleIconSolid,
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
  "solid": CommentMiddleAltIconSolid,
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
  "solid": CommentMiddleTopIconSolid,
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
  "solid": CommentMiddleTopAltIconSolid,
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
  "light": CommentMinusIconLight,
  "regular": CommentMinusIconRegular,
  "solid": CommentMinusIconSolid,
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
  "light": CommentMusicIconLight,
  "regular": CommentMusicIconRegular,
  "solid": CommentMusicIconSolid,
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
  "light": CommentNodesIconLight,
  "regular": CommentNodesIconRegular,
  "solid": CommentNodesIconSolid,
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
  "light": CommentPlusIconLight,
  "regular": CommentPlusIconRegular,
  "solid": CommentPlusIconSolid,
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
  "light": CommentQuestionIconLight,
  "regular": CommentQuestionIconRegular,
  "solid": CommentQuestionIconSolid,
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
  "light": CommentQuoteIconLight,
  "regular": CommentQuoteIconRegular,
  "solid": CommentQuoteIconSolid,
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
  "light": CommentSlashIconLight,
  "regular": CommentSlashIconRegular,
  "solid": CommentSlashIconSolid,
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
  "light": CommentSmileIconLight,
  "regular": CommentSmileIconRegular,
  "solid": CommentSmileIconSolid,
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
  "light": CommentSmsIconLight,
  "regular": CommentSmsIconRegular,
  "solid": CommentSmsIconSolid,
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
  "light": CommentTextIconLight,
  "regular": CommentTextIconRegular,
  "solid": CommentTextIconSolid,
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
  "light": CommentTimesIconLight,
  "regular": CommentTimesIconRegular,
  "solid": CommentTimesIconSolid,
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
  "light": CommentWaveformIconLight,
  "regular": CommentWaveformIconRegular,
  "solid": CommentWaveformIconSolid,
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
  "light": CommentsIconLight,
  "regular": CommentsIconRegular,
  "solid": CommentsIconSolid,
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
  "light": CommentsAltIconLight,
  "regular": CommentsAltIconRegular,
  "solid": CommentsAltIconSolid,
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
  "light": CommentsAltDollarIconLight,
  "regular": CommentsAltDollarIconRegular,
  "solid": CommentsAltDollarIconSolid,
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
  "light": CommentsDollarIconLight,
  "regular": CommentsDollarIconRegular,
  "solid": CommentsDollarIconSolid,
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
  "light": CommentsQuestionIconLight,
  "regular": CommentsQuestionIconRegular,
  "solid": CommentsQuestionIconSolid,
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
  "light": CommentsQuestionCheckIconLight,
  "regular": CommentsQuestionCheckIconRegular,
  "solid": CommentsQuestionCheckIconSolid,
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
  "light": CompactDiscIconLight,
  "regular": CompactDiscIconRegular,
  "solid": CompactDiscIconSolid,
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
  "light": CompassIconLight,
  "regular": CompassIconRegular,
  "solid": CompassIconSolid,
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
  "light": CompassDraftingIconLight,
  "regular": CompassDraftingIconRegular,
  "solid": CompassDraftingIconSolid,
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
  "light": CompassSlashIconLight,
  "regular": CompassSlashIconRegular,
  "solid": CompassSlashIconSolid,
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
  "light": CompressIconLight,
  "regular": CompressIconRegular,
  "solid": CompressIconSolid,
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
  "light": CompressAltIconLight,
  "regular": CompressAltIconRegular,
  "solid": CompressAltIconSolid,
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
  "light": CompressArrowsAltIconLight,
  "regular": CompressArrowsAltIconRegular,
  "solid": CompressArrowsAltIconSolid,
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
  "light": CompressWideIconLight,
  "regular": CompressWideIconRegular,
  "solid": CompressWideIconSolid,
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
  "light": ComputerIconLight,
  "regular": ComputerIconRegular,
  "solid": ComputerIconSolid,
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
  "light": ComputerClassicIconLight,
  "regular": ComputerClassicIconRegular,
  "solid": ComputerClassicIconSolid,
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
  "light": ComputerMouseIconLight,
  "regular": ComputerMouseIconRegular,
  "solid": ComputerMouseIconSolid,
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
  "light": ComputerMouseButtonLeftIconLight,
  "regular": ComputerMouseButtonLeftIconRegular,
  "solid": ComputerMouseButtonLeftIconSolid,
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
  "light": ComputerMouseButtonRightIconLight,
  "regular": ComputerMouseButtonRightIconRegular,
  "solid": ComputerMouseButtonRightIconSolid,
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
  "light": ComputerMouseScrollwheelIconLight,
  "regular": ComputerMouseScrollwheelIconRegular,
  "solid": ComputerMouseScrollwheelIconSolid,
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
  "light": ComputerSpeakerIconLight,
  "regular": ComputerSpeakerIconRegular,
  "solid": ComputerSpeakerIconSolid,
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
  "light": ConstructionIconLight,
  "regular": ConstructionIconRegular,
  "solid": ConstructionIconSolid,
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
  "light": ContainerStorageIconLight,
  "regular": ContainerStorageIconRegular,
  "solid": ContainerStorageIconSolid,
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
  "light": ConveyorBeltIconLight,
  "regular": ConveyorBeltIconRegular,
  "solid": ConveyorBeltIconSolid,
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
  "light": ConveyorBeltAltIconLight,
  "regular": ConveyorBeltAltIconRegular,
  "solid": ConveyorBeltAltIconSolid,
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
  "light": ConveyorBeltArmIconLight,
  "regular": ConveyorBeltArmIconRegular,
  "solid": ConveyorBeltArmIconSolid,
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
  "light": ConveyorBeltEmptyIconLight,
  "regular": ConveyorBeltEmptyIconRegular,
  "solid": ConveyorBeltEmptyIconSolid,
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
  "light": CookieIconLight,
  "regular": CookieIconRegular,
  "solid": CookieIconSolid,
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
  "light": CookieBiteIconLight,
  "regular": CookieBiteIconRegular,
  "solid": CookieBiteIconSolid,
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
  "light": CopyIconLight,
  "regular": CopyIconRegular,
  "solid": CopyIconSolid,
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
  "light": CopyrightIconLight,
  "regular": CopyrightIconRegular,
  "solid": CopyrightIconSolid,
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
  "light": CornIconLight,
  "regular": CornIconRegular,
  "solid": CornIconSolid,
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
  "solid": CornerIconSolid,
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
  "light": CouchIconLight,
  "regular": CouchIconRegular,
  "solid": CouchIconSolid,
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
  "light": CouchSmallIconLight,
  "regular": CouchSmallIconRegular,
  "solid": CouchSmallIconSolid,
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
  "light": CourtSportIconLight,
  "regular": CourtSportIconRegular,
  "solid": CourtSportIconSolid,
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
  "light": CowIconLight,
  "regular": CowIconRegular,
  "solid": CowIconSolid,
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
  "light": CowbellIconLight,
  "regular": CowbellIconRegular,
  "solid": CowbellIconSolid,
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
  "light": CowbellCirclePlusIconLight,
  "regular": CowbellCirclePlusIconRegular,
  "solid": CowbellCirclePlusIconSolid,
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
  "light": CrabIconLight,
  "regular": CrabIconRegular,
  "solid": CrabIconSolid,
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
  "light": CrateAppleIconLight,
  "regular": CrateAppleIconRegular,
  "solid": CrateAppleIconSolid,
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
  "light": CrateEmptyIconLight,
  "regular": CrateEmptyIconRegular,
  "solid": CrateEmptyIconSolid,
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
  "light": CreditCardIconLight,
  "regular": CreditCardIconRegular,
  "solid": CreditCardIconSolid,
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
  "light": CreditCardBlankIconLight,
  "regular": CreditCardBlankIconRegular,
  "solid": CreditCardBlankIconSolid,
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
  "light": CreditCardFrontIconLight,
  "regular": CreditCardFrontIconRegular,
  "solid": CreditCardFrontIconSolid,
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
  "light": CreemeeIconLight,
  "regular": CreemeeIconRegular,
  "solid": CreemeeIconSolid,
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
  "light": CricketIconLight,
  "regular": CricketIconRegular,
  "solid": CricketIconSolid,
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
  "light": CricketBatIconLight,
  "regular": CricketBatIconRegular,
  "solid": CricketBatIconSolid,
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
  "light": CroissantIconLight,
  "regular": CroissantIconRegular,
  "solid": CroissantIconSolid,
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
  "light": CropIconLight,
  "regular": CropIconRegular,
  "solid": CropIconSolid,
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
  "light": CropAltIconLight,
  "regular": CropAltIconRegular,
  "solid": CropAltIconSolid,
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
  "light": CrossIconLight,
  "regular": CrossIconRegular,
  "solid": CrossIconSolid,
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
  "light": CrosshairsIconLight,
  "regular": CrosshairsIconRegular,
  "solid": CrosshairsIconSolid,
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
  "light": CrosshairsSimpleIconLight,
  "regular": CrosshairsSimpleIconRegular,
  "solid": CrosshairsSimpleIconSolid,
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
  "light": CrowIconLight,
  "regular": CrowIconRegular,
  "solid": CrowIconSolid,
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
  "light": CrownIconLight,
  "regular": CrownIconRegular,
  "solid": CrownIconSolid,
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
  "light": CrutchIconLight,
  "regular": CrutchIconRegular,
  "solid": CrutchIconSolid,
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
  "light": CrutchesIconLight,
  "regular": CrutchesIconRegular,
  "solid": CrutchesIconSolid,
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
  "light": CruzeiroSignIconLight,
  "regular": CruzeiroSignIconRegular,
  "solid": CruzeiroSignIconSolid,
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
  "light": CrystalBallIconLight,
  "regular": CrystalBallIconRegular,
  "solid": CrystalBallIconSolid,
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
  "light": CubeIconLight,
  "regular": CubeIconRegular,
  "solid": CubeIconSolid,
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
  "light": CubesIconLight,
  "regular": CubesIconRegular,
  "solid": CubesIconSolid,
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
  "light": CubesStackedIconLight,
  "regular": CubesStackedIconRegular,
  "solid": CubesStackedIconSolid,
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
  "light": CucumberIconLight,
  "regular": CucumberIconRegular,
  "solid": CucumberIconSolid,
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
  "light": CupStrawIconLight,
  "regular": CupStrawIconRegular,
  "solid": CupStrawIconSolid,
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
  "light": CupStrawSwooshIconLight,
  "regular": CupStrawSwooshIconRegular,
  "solid": CupStrawSwooshIconSolid,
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
  "light": CupcakeIconLight,
  "regular": CupcakeIconRegular,
  "solid": CupcakeIconSolid,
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
  "light": CurlingIconLight,
  "regular": CurlingIconRegular,
  "solid": CurlingIconSolid,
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
  "light": CurrencySignIconLight,
  "regular": CurrencySignIconRegular,
  "solid": CurrencySignIconSolid,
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
  "light": CustardIconLight,
  "regular": CustardIconRegular,
  "solid": CustardIconSolid,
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
  "light": CutIconLight,
  "regular": CutIconRegular,
  "solid": CutIconSolid,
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
  "light": CutleryIconLight,
  "regular": CutleryIconRegular,
  "solid": CutleryIconSolid,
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

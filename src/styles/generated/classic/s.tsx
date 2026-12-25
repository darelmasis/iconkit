import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  SIconLight,
  SIconRegular,
  SIconSolid,
  SIconThin,
  SackIconLight,
  SackIconRegular,
  SackIconSolid,
  SackIconThin,
  SackDollarIconLight,
  SackDollarIconRegular,
  SackDollarIconSolid,
  SackDollarIconThin,
  SackXmarkIconLight,
  SackXmarkIconRegular,
  SackXmarkIconSolid,
  SackXmarkIconThin,
  SagittariusIconLight,
  SagittariusIconRegular,
  SagittariusIconSolid,
  SagittariusIconThin,
  SailboatIconLight,
  SailboatIconRegular,
  SailboatIconSolid,
  SailboatIconThin,
  SaltShakerIconLight,
  SaltShakerIconRegular,
  SaltShakerIconSolid,
  SaltShakerIconThin,
  SandwichIconLight,
  SandwichIconRegular,
  SandwichIconSolid,
  SandwichIconThin,
  SatelliteIconLight,
  SatelliteIconRegular,
  SatelliteIconSolid,
  SatelliteIconThin,
  SatelliteDishIconLight,
  SatelliteDishIconRegular,
  SatelliteDishIconSolid,
  SatelliteDishIconThin,
  SausageIconLight,
  SausageIconRegular,
  SausageIconSolid,
  SausageIconThin,
  SaxHotIconLight,
  SaxHotIconRegular,
  SaxHotIconSolid,
  SaxHotIconThin,
  SaxophoneIconLight,
  SaxophoneIconRegular,
  SaxophoneIconSolid,
  SaxophoneIconThin,
  ScalpelIconLight,
  ScalpelIconRegular,
  ScalpelIconSolid,
  ScalpelIconThin,
  ScalpelLineDashedIconLight,
  ScalpelLineDashedIconRegular,
  ScalpelLineDashedIconSolid,
  ScalpelLineDashedIconThin,
  ScannerIconLight,
  ScannerIconRegular,
  ScannerIconSolid,
  ScannerIconThin,
  ScannerImageIconLight,
  ScannerImageIconRegular,
  ScannerImageIconSolid,
  ScannerImageIconThin,
  ScannerKeyboardIconLight,
  ScannerKeyboardIconRegular,
  ScannerKeyboardIconSolid,
  ScannerKeyboardIconThin,
  ScannerTouchscreenIconLight,
  ScannerTouchscreenIconRegular,
  ScannerTouchscreenIconSolid,
  ScannerTouchscreenIconThin,
  ScarecrowIconLight,
  ScarecrowIconRegular,
  ScarecrowIconSolid,
  ScarecrowIconThin,
  ScarfIconLight,
  ScarfIconRegular,
  ScarfIconSolid,
  ScarfIconThin,
  SchoolIconLight,
  SchoolIconRegular,
  SchoolIconSolid,
  SchoolIconThin,
  SchoolCircleCheckIconLight,
  SchoolCircleCheckIconRegular,
  SchoolCircleCheckIconSolid,
  SchoolCircleCheckIconThin,
  SchoolCircleExclamationIconLight,
  SchoolCircleExclamationIconRegular,
  SchoolCircleExclamationIconSolid,
  SchoolCircleExclamationIconThin,
  SchoolCircleXmarkIconLight,
  SchoolCircleXmarkIconRegular,
  SchoolCircleXmarkIconSolid,
  SchoolCircleXmarkIconThin,
  SchoolFlagIconLight,
  SchoolFlagIconRegular,
  SchoolFlagIconSolid,
  SchoolFlagIconThin,
  SchoolLockIconLight,
  SchoolLockIconRegular,
  SchoolLockIconSolid,
  SchoolLockIconThin,
  SchoolUnlockIconLight,
  SchoolUnlockIconRegular,
  SchoolUnlockIconSolid,
  SchoolUnlockIconThin,
  ScooterIconLight,
  ScooterIconRegular,
  ScooterIconSolid,
  ScooterIconThin,
  ScorpioIconLight,
  ScorpioIconRegular,
  ScorpioIconSolid,
  ScorpioIconThin,
  ScreenUsersIconLight,
  ScreenUsersIconRegular,
  ScreenUsersIconSolid,
  ScreenUsersIconThin,
  ScreencastIconLight,
  ScreencastIconRegular,
  ScreencastIconSolid,
  ScreencastIconThin,
  ScrewdriverIconLight,
  ScrewdriverIconRegular,
  ScrewdriverIconSolid,
  ScrewdriverIconThin,
  ScrewdriverWrenchIconLight,
  ScrewdriverWrenchIconRegular,
  ScrewdriverWrenchIconSolid,
  ScrewdriverWrenchIconThin,
  ScribbleIconLight,
  ScribbleIconRegular,
  ScribbleIconSolid,
  ScribbleIconThin,
  ScrollIconLight,
  ScrollIconRegular,
  ScrollIconSolid,
  ScrollIconThin,
  ScrollOldIconLight,
  ScrollOldIconRegular,
  ScrollOldIconSolid,
  ScrollOldIconThin,
  ScrollTorahIconLight,
  ScrollTorahIconRegular,
  ScrollTorahIconSolid,
  ScrollTorahIconThin,
  ScrubberIconLight,
  ScrubberIconRegular,
  ScrubberIconSolid,
  ScrubberIconThin,
  ScytheIconLight,
  ScytheIconRegular,
  ScytheIconSolid,
  ScytheIconThin,
  SdCardIconLight,
  SdCardIconRegular,
  SdCardIconSolid,
  SdCardIconThin,
  SdCardsIconLight,
  SdCardsIconRegular,
  SdCardsIconSolid,
  SdCardsIconThin,
  SealIconLight,
  SealIconRegular,
  SealIconSolid,
  SealIconThin,
  SealExclamationIconLight,
  SealExclamationIconRegular,
  SealExclamationIconSolid,
  SealExclamationIconThin,
  SealQuestionIconLight,
  SealQuestionIconRegular,
  SealQuestionIconSolid,
  SealQuestionIconThin,
  SeatIconLight,
  SeatIconRegular,
  SeatIconSolid,
  SeatIconThin,
  SeatAirlineIconLight,
  SeatAirlineIconRegular,
  SeatAirlineIconSolid,
  SeatAirlineIconThin,
  SeatAirlineWindowIconLight,
  SeatAirlineWindowIconRegular,
  SeatAirlineWindowIconSolid,
  SeatAirlineWindowIconThin,
  SeatsIconLight,
  SeatsIconRegular,
  SeatsIconSolid,
  SeatsIconThin,
  SectionIconLight,
  SectionIconRegular,
  SectionIconSolid,
  SectionIconThin,
  SeedlingIconLight,
  SeedlingIconRegular,
  SeedlingIconSolid,
  SeedlingIconThin,
  SemicolonIconLight,
  SemicolonIconRegular,
  SemicolonIconSolid,
  SemicolonIconThin,
  SendBackIconLight,
  SendBackIconRegular,
  SendBackIconSolid,
  SendBackIconThin,
  SendBackwardIconLight,
  SendBackwardIconRegular,
  SendBackwardIconSolid,
  SendBackwardIconThin,
  SensorIconLight,
  SensorIconRegular,
  SensorIconSolid,
  SensorIconThin,
  SensorAlertIconLight,
  SensorAlertIconRegular,
  SensorAlertIconSolid,
  SensorAlertIconThin,
  SensorCloudIconLight,
  SensorCloudIconRegular,
  SensorCloudIconSolid,
  SensorCloudIconThin,
  SensorFireIconLight,
  SensorFireIconRegular,
  SensorFireIconSolid,
  SensorFireIconThin,
  SensorOnIconLight,
  SensorOnIconRegular,
  SensorOnIconSolid,
  SensorOnIconThin,
  ServerIconLight,
  ServerIconRegular,
  ServerIconSolid,
  ServerIconThin,
  ShapesIconLight,
  ShapesIconRegular,
  ShapesIconSolid,
  ShapesIconThin,
  ShareAllIconLight,
  ShareAllIconRegular,
  ShareAllIconSolid,
  ShareAllIconThin,
  ShareAltIconLight,
  ShareAltIconRegular,
  ShareAltIconSolid,
  ShareAltIconThin,
  ShareAltSquareIconLight,
  ShareAltSquareIconRegular,
  ShareAltSquareIconSolid,
  ShareAltSquareIconThin,
  ShareFromSquareIconLight,
  ShareFromSquareIconRegular,
  ShareFromSquareIconSolid,
  ShareFromSquareIconThin,
  SheepIconLight,
  SheepIconRegular,
  SheepIconSolid,
  SheepIconThin,
  SheetPlasticIconLight,
  SheetPlasticIconRegular,
  SheetPlasticIconSolid,
  SheetPlasticIconThin,
  ShelvesEmptyIconLight,
  ShelvesEmptyIconRegular,
  ShelvesEmptyIconSolid,
  ShelvesEmptyIconThin,
  ShieldIconLight,
  ShieldIconRegular,
  ShieldIconSolid,
  ShieldIconThin,
  ShieldAltIconLight,
  ShieldAltIconRegular,
  ShieldAltIconSolid,
  ShieldAltIconThin,
  ShieldCatIconLight,
  ShieldCatIconRegular,
  ShieldCatIconSolid,
  ShieldCatIconThin,
  ShieldCheckIconLight,
  ShieldCheckIconRegular,
  ShieldCheckIconSolid,
  ShieldCheckIconThin,
  ShieldCrossIconLight,
  ShieldCrossIconRegular,
  ShieldCrossIconSolid,
  ShieldCrossIconThin,
  ShieldDogIconLight,
  ShieldDogIconRegular,
  ShieldDogIconSolid,
  ShieldDogIconThin,
  ShieldExclamationIconLight,
  ShieldExclamationIconRegular,
  ShieldExclamationIconSolid,
  ShieldExclamationIconThin,
  ShieldHeartIconLight,
  ShieldHeartIconRegular,
  ShieldHeartIconSolid,
  ShieldHeartIconThin,
  ShieldKeyholeIconLight,
  ShieldKeyholeIconRegular,
  ShieldKeyholeIconSolid,
  ShieldKeyholeIconThin,
  ShieldMinusIconLight,
  ShieldMinusIconRegular,
  ShieldMinusIconSolid,
  ShieldMinusIconThin,
  ShieldPlusIconLight,
  ShieldPlusIconRegular,
  ShieldPlusIconSolid,
  ShieldPlusIconThin,
  ShieldQuarteredIconLight,
  ShieldQuarteredIconRegular,
  ShieldQuarteredIconSolid,
  ShieldQuarteredIconThin,
  ShieldSlashIconLight,
  ShieldSlashIconRegular,
  ShieldSlashIconSolid,
  ShieldSlashIconThin,
  ShieldTimesIconLight,
  ShieldTimesIconRegular,
  ShieldTimesIconSolid,
  ShieldTimesIconThin,
  ShieldUserIconLight,
  ShieldUserIconRegular,
  ShieldUserIconSolid,
  ShieldUserIconThin,
  ShieldVirusIconLight,
  ShieldVirusIconRegular,
  ShieldVirusIconSolid,
  ShieldVirusIconThin,
  ShipIconLight,
  ShipIconRegular,
  ShipIconSolid,
  ShipIconThin,
  ShipLargeIconLight,
  ShipLargeIconRegular,
  ShipLargeIconSolid,
  ShipLargeIconThin,
  ShippingFastIconLight,
  ShippingFastIconRegular,
  ShippingFastIconSolid,
  ShippingFastIconThin,
  ShippingTimedIconLight,
  ShippingTimedIconRegular,
  ShippingTimedIconSolid,
  ShippingTimedIconThin,
  ShirtIconLight,
  ShirtIconRegular,
  ShirtIconSolid,
  ShirtIconThin,
  ShirtJerseyIconLight,
  ShirtJerseyIconRegular,
  ShirtJerseyIconSolid,
  ShirtJerseyIconThin,
  ShirtLongSleeveIconLight,
  ShirtLongSleeveIconRegular,
  ShirtLongSleeveIconSolid,
  ShirtLongSleeveIconThin,
  ShirtRunningIconLight,
  ShirtRunningIconRegular,
  ShirtRunningIconSolid,
  ShirtRunningIconThin,
  ShirtTankTopIconLight,
  ShirtTankTopIconRegular,
  ShirtTankTopIconSolid,
  ShirtTankTopIconThin,
  ShishKebabIconLight,
  ShishKebabIconRegular,
  ShishKebabIconSolid,
  ShishKebabIconThin,
  ShoeIconLight,
  ShoeIconRegular,
  ShoeIconSolid,
  ShoeIconThin,
  ShoePrintsIconLight,
  ShoePrintsIconRegular,
  ShoePrintsIconSolid,
  ShoePrintsIconThin,
  ShopIconLight,
  ShopIconRegular,
  ShopIconSolid,
  ShopIconThin,
  Shop24IconLight,
  Shop24IconRegular,
  Shop24IconSolid,
  Shop24IconThin,
  ShopLockIconLight,
  ShopLockIconRegular,
  ShopLockIconSolid,
  ShopLockIconThin,
  ShopSlashIconLight,
  ShopSlashIconRegular,
  ShopSlashIconSolid,
  ShopSlashIconThin,
  ShortsIconLight,
  ShortsIconRegular,
  ShortsIconSolid,
  ShortsIconThin,
  ShovelIconLight,
  ShovelIconRegular,
  ShovelIconSolid,
  ShovelIconThin,
  ShovelSnowIconLight,
  ShovelSnowIconRegular,
  ShovelSnowIconSolid,
  ShovelSnowIconThin,
  ShowerIconLight,
  ShowerIconRegular,
  ShowerIconSolid,
  ShowerIconThin,
  ShowerAltIconLight,
  ShowerAltIconRegular,
  ShowerAltIconSolid,
  ShowerAltIconThin,
  ShredderIconLight,
  ShredderIconRegular,
  ShredderIconSolid,
  ShredderIconThin,
  ShrimpIconLight,
  ShrimpIconRegular,
  ShrimpIconSolid,
  ShrimpIconThin,
  ShuttersIconLight,
  ShuttersIconRegular,
  ShuttersIconSolid,
  ShuttersIconThin,
  ShuttleSpaceIconLight,
  ShuttleSpaceIconRegular,
  ShuttleSpaceIconSolid,
  ShuttleSpaceIconThin,
  ShuttleSpaceVerticalIconLight,
  ShuttleSpaceVerticalIconRegular,
  ShuttleSpaceVerticalIconSolid,
  ShuttleSpaceVerticalIconThin,
  ShuttleVanIconLight,
  ShuttleVanIconRegular,
  ShuttleVanIconSolid,
  ShuttleVanIconThin,
  ShuttlecockIconLight,
  ShuttlecockIconRegular,
  ShuttlecockIconSolid,
  ShuttlecockIconThin,
  SickleIconLight,
  SickleIconRegular,
  SickleIconSolid,
  SickleIconThin,
  SidebarIconLight,
  SidebarIconRegular,
  SidebarIconSolid,
  SidebarIconThin,
  SidebarFlipIconLight,
  SidebarFlipIconRegular,
  SidebarFlipIconSolid,
  SidebarFlipIconThin,
  SigmaIconLight,
  SigmaIconRegular,
  SigmaIconSolid,
  SigmaIconThin,
  SignIconLight,
  SignIconRegular,
  SignIconSolid,
  SignIconThin,
  SignPostIconLight,
  SignPostIconRegular,
  SignPostIconSolid,
  SignPostIconThin,
  SignPostsIconLight,
  SignPostsIconRegular,
  SignPostsIconSolid,
  SignPostsIconThin,
  SignPostsWrenchIconLight,
  SignPostsWrenchIconRegular,
  SignPostsWrenchIconSolid,
  SignPostsWrenchIconThin,
  SignalIconLight,
  SignalIconRegular,
  SignalIconSolid,
  SignalIconThin,
  Signal1IconLight,
  Signal1IconRegular,
  Signal1IconSolid,
  Signal1IconThin,
  Signal2IconLight,
  Signal2IconRegular,
  Signal2IconSolid,
  Signal2IconThin,
  Signal3IconLight,
  Signal3IconRegular,
  Signal3IconSolid,
  Signal3IconThin,
  Signal4IconLight,
  Signal4IconRegular,
  Signal4IconSolid,
  Signal4IconThin,
  SignalAltIconLight,
  SignalAltIconRegular,
  SignalAltIconSolid,
  SignalAltIconThin,
  SignalAlt1IconLight,
  SignalAlt1IconRegular,
  SignalAlt1IconSolid,
  SignalAlt1IconThin,
  SignalAlt2IconLight,
  SignalAlt2IconRegular,
  SignalAlt2IconSolid,
  SignalAlt2IconThin,
  SignalAlt3IconLight,
  SignalAlt3IconRegular,
  SignalAlt3IconSolid,
  SignalAlt3IconThin,
  SignalAltSlashIconLight,
  SignalAltSlashIconRegular,
  SignalAltSlashIconSolid,
  SignalAltSlashIconThin,
  SignalSlashIconLight,
  SignalSlashIconRegular,
  SignalSlashIconSolid,
  SignalSlashIconThin,
  SignalStreamIconLight,
  SignalStreamIconRegular,
  SignalStreamIconSolid,
  SignalStreamIconThin,
  SignalStreamSlashIconLight,
  SignalStreamSlashIconRegular,
  SignalStreamSlashIconSolid,
  SignalStreamSlashIconThin,
  SignaporeDollarSignIconLight,
  SignaporeDollarSignIconRegular,
  SignaporeDollarSignIconSolid,
  SignaporeDollarSignIconThin,
  SignatureIconLight,
  SignatureIconRegular,
  SignatureIconSolid,
  SignatureIconThin,
  SignatureLockIconLight,
  SignatureLockIconRegular,
  SignatureLockIconSolid,
  SignatureLockIconThin,
  SignatureSlashIconLight,
  SignatureSlashIconRegular,
  SignatureSlashIconSolid,
  SignatureSlashIconThin,
  SimCardIconLight,
  SimCardIconRegular,
  SimCardIconSolid,
  SimCardIconThin,
  SimCardsIconLight,
  SimCardsIconRegular,
  SimCardsIconSolid,
  SimCardsIconThin,
  SingleQuoteLeftIconLight,
  SingleQuoteLeftIconRegular,
  SingleQuoteLeftIconSolid,
  SingleQuoteLeftIconThin,
  SingleQuoteRightIconLight,
  SingleQuoteRightIconRegular,
  SingleQuoteRightIconSolid,
  SingleQuoteRightIconThin,
  SinkIconLight,
  SinkIconRegular,
  SinkIconSolid,
  SinkIconThin,
  SirenIconLight,
  SirenIconRegular,
  SirenIconSolid,
  SirenIconThin,
  SirenOnIconLight,
  SirenOnIconRegular,
  SirenOnIconSolid,
  SirenOnIconThin,
  SitemapIconLight,
  SitemapIconRegular,
  SitemapIconSolid,
  SitemapIconThin,
  SkeletonIconLight,
  SkeletonIconRegular,
  SkeletonIconSolid,
  SkeletonIconThin,
  SkeletonRibsIconLight,
  SkeletonRibsIconRegular,
  SkeletonRibsIconSolid,
  SkeletonRibsIconThin,
  SkiBootIconLight,
  SkiBootIconRegular,
  SkiBootIconSolid,
  SkiBootIconThin,
  SkiBootSkiIconLight,
  SkiBootSkiIconRegular,
  SkiBootSkiIconSolid,
  SkiBootSkiIconThin,
  SkullIconLight,
  SkullIconRegular,
  SkullIconSolid,
  SkullIconThin,
  SkullCowIconLight,
  SkullCowIconRegular,
  SkullCowIconSolid,
  SkullCowIconThin,
  SkullCrossbonesIconLight,
  SkullCrossbonesIconRegular,
  SkullCrossbonesIconSolid,
  SkullCrossbonesIconThin,
  SlashIconLight,
  SlashIconRegular,
  SlashIconSolid,
  SlashIconThin,
  SlashBackIconLight,
  SlashBackIconRegular,
  SlashBackIconSolid,
  SlashBackIconThin,
  SlashForwardIconLight,
  SlashForwardIconRegular,
  SlashForwardIconSolid,
  SlashForwardIconThin,
  SleighIconLight,
  SleighIconRegular,
  SleighIconSolid,
  SleighIconThin,
  SliderIconLight,
  SliderIconRegular,
  SliderIconSolid,
  SliderIconThin,
  SliderCircleIconLight,
  SliderCircleIconRegular,
  SliderCircleIconSolid,
  SliderCircleIconThin,
  SlidersIconLight,
  SlidersIconRegular,
  SlidersIconSolid,
  SlidersIconThin,
  SlidersHSquareIconLight,
  SlidersHSquareIconRegular,
  SlidersHSquareIconSolid,
  SlidersHSquareIconThin,
  SlidersSimpleIconLight,
  SlidersSimpleIconRegular,
  SlidersSimpleIconSolid,
  SlidersSimpleIconThin,
  SlidersUpIconLight,
  SlidersUpIconRegular,
  SlidersUpIconSolid,
  SlidersUpIconThin,
  SlidersVSquareIconLight,
  SlidersVSquareIconRegular,
  SlidersVSquareIconSolid,
  SlidersVSquareIconThin,
  SlotMachineIconLight,
  SlotMachineIconRegular,
  SlotMachineIconSolid,
  SlotMachineIconThin,
  SmogIconLight,
  SmogIconRegular,
  SmogIconSolid,
  SmogIconThin,
  SmokeIconLight,
  SmokeIconRegular,
  SmokeIconSolid,
  SmokeIconThin,
  SmokingIconLight,
  SmokingIconRegular,
  SmokingIconSolid,
  SmokingIconThin,
  SnakeIconLight,
  SnakeIconRegular,
  SnakeIconSolid,
  SnakeIconThin,
  SneakerIconLight,
  SneakerIconRegular,
  SneakerIconSolid,
  SneakerIconThin,
  SneakerRunningIconLight,
  SneakerRunningIconRegular,
  SneakerRunningIconSolid,
  SneakerRunningIconThin,
  SnoozeIconLight,
  SnoozeIconRegular,
  SnoozeIconSolid,
  SnoozeIconThin,
  SnowBlowingIconLight,
  SnowBlowingIconRegular,
  SnowBlowingIconSolid,
  SnowBlowingIconThin,
  SnowflakeIconLight,
  SnowflakeIconRegular,
  SnowflakeIconSolid,
  SnowflakeIconThin,
  SnowflakeDropletsIconLight,
  SnowflakeDropletsIconRegular,
  SnowflakeDropletsIconSolid,
  SnowflakeDropletsIconThin,
  SnowflakesIconLight,
  SnowflakesIconRegular,
  SnowflakesIconSolid,
  SnowflakesIconThin,
  SnowmanIconLight,
  SnowmanIconRegular,
  SnowmanIconSolid,
  SnowmanIconThin,
  SnowmobileBlankIconLight,
  SnowmobileBlankIconRegular,
  SnowmobileBlankIconSolid,
  SnowmobileBlankIconThin,
  SnowplowIconLight,
  SnowplowIconRegular,
  SnowplowIconSolid,
  SnowplowIconThin,
  SoapIconLight,
  SoapIconRegular,
  SoapIconSolid,
  SoapIconThin,
  SocksIconLight,
  SocksIconRegular,
  SocksIconSolid,
  SocksIconThin,
  SolarPanelIconLight,
  SolarPanelIconRegular,
  SolarPanelIconSolid,
  SolarPanelIconThin,
  SolarSystemIconLight,
  SolarSystemIconRegular,
  SolarSystemIconSolid,
  SolarSystemIconThin,
  SortIconLight,
  SortIconRegular,
  SortIconSolid,
  SortIconThin,
  SortAscIconLight,
  SortAscIconRegular,
  SortAscIconSolid,
  SortAscIconThin,
  SortDescIconLight,
  SortDescIconRegular,
  SortDescIconSolid,
  SortDescIconThin,
  SpaceStationMoonIconLight,
  SpaceStationMoonIconRegular,
  SpaceStationMoonIconSolid,
  SpaceStationMoonIconThin,
  SpaceStationMoonAltIconLight,
  SpaceStationMoonAltIconRegular,
  SpaceStationMoonAltIconSolid,
  SpaceStationMoonAltIconThin,
  SpadeIconLight,
  SpadeIconRegular,
  SpadeIconSolid,
  SpadeIconThin,
  SparkleIconLight,
  SparkleIconRegular,
  SparkleIconSolid,
  SparkleIconThin,
  SparklesIconLight,
  SparklesIconRegular,
  SparklesIconSolid,
  SparklesIconThin,
  SpeakerIconLight,
  SpeakerIconRegular,
  SpeakerIconSolid,
  SpeakerIconThin,
  SpeakersIconLight,
  SpeakersIconRegular,
  SpeakersIconSolid,
  SpeakersIconThin,
  SpellCheckIconLight,
  SpellCheckIconRegular,
  SpellCheckIconSolid,
  SpellCheckIconThin,
  SpiderIconLight,
  SpiderIconRegular,
  SpiderIconSolid,
  SpiderIconThin,
  SpiderBlackWidowIconLight,
  SpiderBlackWidowIconRegular,
  SpiderBlackWidowIconSolid,
  SpiderBlackWidowIconThin,
  SpiderWebIconLight,
  SpiderWebIconRegular,
  SpiderWebIconSolid,
  SpiderWebIconThin,
  SpineIconLight,
  SpineIconRegular,
  SpineIconSolid,
  SpineIconThin,
  SpinnerIconLight,
  SpinnerIconRegular,
  SpinnerIconSolid,
  SpinnerIconThin,
  SpinnerScaleIconLight,
  SpinnerScaleIconRegular,
  SpinnerScaleIconSolid,
  SpinnerScaleIconThin,
  SpinnerThirdIconLight,
  SpinnerThirdIconRegular,
  SpinnerThirdIconSolid,
  SpinnerThirdIconThin,
  SpiralIconLight,
  SpiralIconRegular,
  SpiralIconSolid,
  SpiralIconThin,
  SplitIconLight,
  SplitIconRegular,
  SplitIconSolid,
  SplitIconThin,
  SplotchIconLight,
  SplotchIconRegular,
  SplotchIconSolid,
  SplotchIconThin,
  SpoonIconLight,
  SpoonIconRegular,
  SpoonIconSolid,
  SpoonIconThin,
  SportsballIconLight,
  SportsballIconRegular,
  SportsballIconSolid,
  SportsballIconThin,
  SprayCanIconLight,
  SprayCanIconRegular,
  SprayCanIconSolid,
  SprayCanIconThin,
  SprinklerIconLight,
  SprinklerIconRegular,
  SprinklerIconSolid,
  SprinklerIconThin,
  SprinklerCeilingIconLight,
  SprinklerCeilingIconRegular,
  SprinklerCeilingIconSolid,
  SprinklerCeilingIconThin,
  SquareIconLight,
  SquareIconRegular,
  SquareIconSolid,
  SquareIconThin,
  Square0IconLight,
  Square0IconRegular,
  Square0IconSolid,
  Square0IconThin,
  Square1IconLight,
  Square1IconRegular,
  Square1IconSolid,
  Square1IconThin,
  Square2IconLight,
  Square2IconRegular,
  Square2IconSolid,
  Square2IconThin,
  Square3IconLight,
  Square3IconRegular,
  Square3IconSolid,
  Square3IconThin,
  Square4IconLight,
  Square4IconRegular,
  Square4IconSolid,
  Square4IconThin,
  Square5IconLight,
  Square5IconRegular,
  Square5IconSolid,
  Square5IconThin,
  Square6IconLight,
  Square6IconRegular,
  Square6IconSolid,
  Square6IconThin,
  Square7IconLight,
  Square7IconRegular,
  Square7IconSolid,
  Square7IconThin,
  Square8IconLight,
  Square8IconRegular,
  Square8IconSolid,
  Square8IconThin,
  Square9IconLight,
  Square9IconRegular,
  Square9IconSolid,
  Square9IconThin,
  SquareAIconLight,
  SquareAIconRegular,
  SquareAIconSolid,
  SquareAIconThin,
  SquareALockIconLight,
  SquareALockIconRegular,
  SquareALockIconSolid,
  SquareALockIconThin,
  SquareAmpersandIconLight,
  SquareAmpersandIconRegular,
  SquareAmpersandIconSolid,
  SquareAmpersandIconThin,
  SquareArrowDownLeftIconLight,
  SquareArrowDownLeftIconRegular,
  SquareArrowDownLeftIconSolid,
  SquareArrowDownLeftIconThin,
  SquareArrowDownRightIconLight,
  SquareArrowDownRightIconRegular,
  SquareArrowDownRightIconSolid,
  SquareArrowDownRightIconThin,
  SquareArrowUpLeftIconLight,
  SquareArrowUpLeftIconRegular,
  SquareArrowUpLeftIconSolid,
  SquareArrowUpLeftIconThin,
  SquareAustralIconLight,
  SquareAustralIconRegular,
  SquareAustralIconSolid,
  SquareAustralIconThin,
  SquareAustralianDollarIconLight,
  SquareAustralianDollarIconRegular,
  SquareAustralianDollarIconSolid,
  SquareAustralianDollarIconThin,
  SquareBIconLight,
  SquareBIconRegular,
  SquareBIconSolid,
  SquareBIconThin,
  SquareBahtIconLight,
  SquareBahtIconRegular,
  SquareBahtIconSolid,
  SquareBahtIconThin,
  SquareBangladeshiTakaIconLight,
  SquareBangladeshiTakaIconRegular,
  SquareBangladeshiTakaIconSolid,
  SquareBangladeshiTakaIconThin,
  SquareBinaryIconLight,
  SquareBinaryIconRegular,
  SquareBinaryIconSolid,
  SquareBinaryIconThin,
  SquareBitcoinIconLight,
  SquareBitcoinIconRegular,
  SquareBitcoinIconSolid,
  SquareBitcoinIconThin,
  SquareBoltIconLight,
  SquareBoltIconRegular,
  SquareBoltIconSolid,
  SquareBoltIconThin,
  SquareBrazilianRealIconLight,
  SquareBrazilianRealIconRegular,
  SquareBrazilianRealIconSolid,
  SquareBrazilianRealIconThin,
  SquareCIconLight,
  SquareCIconRegular,
  SquareCIconSolid,
  SquareCIconThin,
  SquareCediIconLight,
  SquareCediIconRegular,
  SquareCediIconSolid,
  SquareCediIconThin,
  SquareCentIconLight,
  SquareCentIconRegular,
  SquareCentIconSolid,
  SquareCentIconThin,
  SquareChfIconLight,
  SquareChfIconRegular,
  SquareChfIconSolid,
  SquareChfIconThin,
  SquareCodeIconLight,
  SquareCodeIconRegular,
  SquareCodeIconSolid,
  SquareCodeIconThin,
  SquareColonIconLight,
  SquareColonIconRegular,
  SquareColonIconSolid,
  SquareColonIconThin,
  SquareCruzeiroIconLight,
  SquareCruzeiroIconRegular,
  SquareCruzeiroIconSolid,
  SquareCruzeiroIconThin,
  SquareCurrencyIconLight,
  SquareCurrencyIconRegular,
  SquareCurrencyIconSolid,
  SquareCurrencyIconThin,
  SquareDIconLight,
  SquareDIconRegular,
  SquareDIconSolid,
  SquareDIconThin,
  SquareDanishKroneIconLight,
  SquareDanishKroneIconRegular,
  SquareDanishKroneIconSolid,
  SquareDanishKroneIconThin,
  SquareDashedIconLight,
  SquareDashedIconRegular,
  SquareDashedIconSolid,
  SquareDashedIconThin,
  SquareDashedCirclePlusIconLight,
  SquareDashedCirclePlusIconRegular,
  SquareDashedCirclePlusIconSolid,
  SquareDashedCirclePlusIconThin,
  SquareDivideIconLight,
  SquareDivideIconRegular,
  SquareDivideIconSolid,
  SquareDivideIconThin,
  SquareDongIconLight,
  SquareDongIconRegular,
  SquareDongIconSolid,
  SquareDongIconThin,
  SquareDownLeftIconLight,
  SquareDownLeftIconRegular,
  SquareDownLeftIconSolid,
  SquareDownLeftIconThin,
  SquareDownRightIconLight,
  SquareDownRightIconRegular,
  SquareDownRightIconSolid,
  SquareDownRightIconThin,
  SquareEIconLight,
  SquareEIconRegular,
  SquareEIconSolid,
  SquareEIconThin,
  SquareEllipsisIconLight,
  SquareEllipsisIconRegular,
  SquareEllipsisIconSolid,
  SquareEllipsisIconThin,
  SquareEllipsisVerticalIconLight,
  SquareEllipsisVerticalIconRegular,
  SquareEllipsisVerticalIconSolid,
  SquareEllipsisVerticalIconThin,
  SquareEqualsIconLight,
  SquareEqualsIconRegular,
  SquareEqualsIconSolid,
  SquareEqualsIconThin,
  SquareEuroIconLight,
  SquareEuroIconRegular,
  SquareEuroIconSolid,
  SquareEuroIconThin,
  SquareEurozoneIconLight,
  SquareEurozoneIconRegular,
  SquareEurozoneIconSolid,
  SquareEurozoneIconThin,
  SquareFIconLight,
  SquareFIconRegular,
  SquareFIconSolid,
  SquareFIconThin,
  SquareFlorinIconLight,
  SquareFlorinIconRegular,
  SquareFlorinIconSolid,
  SquareFlorinIconThin,
  SquareFrancIconLight,
  SquareFrancIconRegular,
  SquareFrancIconSolid,
  SquareFrancIconThin,
  SquareFullIconLight,
  SquareFullIconRegular,
  SquareFullIconSolid,
  SquareFullIconThin,
  SquareGIconLight,
  SquareGIconRegular,
  SquareGIconSolid,
  SquareGIconThin,
  SquareGuaraniIconLight,
  SquareGuaraniIconRegular,
  SquareGuaraniIconSolid,
  SquareGuaraniIconThin,
  SquareHalfIconLight,
  SquareHalfIconRegular,
  SquareHalfIconSolid,
  SquareHalfIconThin,
  SquareHalfHorizontalIconLight,
  SquareHalfHorizontalIconRegular,
  SquareHalfHorizontalIconSolid,
  SquareHalfHorizontalIconThin,
  SquareHalfStrokeIconLight,
  SquareHalfStrokeIconRegular,
  SquareHalfStrokeIconSolid,
  SquareHalfStrokeIconThin,
  SquareHalfStrokeHorizontalIconLight,
  SquareHalfStrokeHorizontalIconRegular,
  SquareHalfStrokeHorizontalIconSolid,
  SquareHalfStrokeHorizontalIconThin,
  SquareHryvniaIconLight,
  SquareHryvniaIconRegular,
  SquareHryvniaIconSolid,
  SquareHryvniaIconThin,
  SquareIIconLight,
  SquareIIconRegular,
  SquareIIconSolid,
  SquareIIconThin,
  SquareIndianRupeeIconLight,
  SquareIndianRupeeIconRegular,
  SquareIndianRupeeIconSolid,
  SquareIndianRupeeIconThin,
  SquareJIconLight,
  SquareJIconRegular,
  SquareJIconSolid,
  SquareJIconThin,
  SquareKIconLight,
  SquareKIconRegular,
  SquareKIconSolid,
  SquareKIconThin,
  SquareKanbanIconLight,
  SquareKanbanIconRegular,
  SquareKanbanIconSolid,
  SquareKanbanIconThin,
  SquareKipIconLight,
  SquareKipIconRegular,
  SquareKipIconSolid,
  SquareKipIconThin,
  SquareLIconLight,
  SquareLIconRegular,
  SquareLIconSolid,
  SquareLIconThin,
  SquareLariIconLight,
  SquareLariIconRegular,
  SquareLariIconSolid,
  SquareLariIconThin,
  SquareLiraIconLight,
  SquareLiraIconRegular,
  SquareLiraIconSolid,
  SquareLiraIconThin,
  SquareListIconLight,
  SquareListIconRegular,
  SquareListIconSolid,
  SquareListIconThin,
  SquareLitecoinIconLight,
  SquareLitecoinIconRegular,
  SquareLitecoinIconSolid,
  SquareLitecoinIconThin,
  SquareMIconLight,
  SquareMIconRegular,
  SquareMIconSolid,
  SquareMIconThin,
  SquareMalaysianRinggitIconLight,
  SquareMalaysianRinggitIconRegular,
  SquareMalaysianRinggitIconSolid,
  SquareMalaysianRinggitIconThin,
  SquareManatIconLight,
  SquareManatIconRegular,
  SquareManatIconSolid,
  SquareManatIconThin,
  SquareMicrophoneIconLight,
  SquareMicrophoneIconRegular,
  SquareMicrophoneIconSolid,
  SquareMicrophoneIconThin,
  SquareMillIconLight,
  SquareMillIconRegular,
  SquareMillIconSolid,
  SquareMillIconThin,
  SquareNIconLight,
  SquareNIconRegular,
  SquareNIconSolid,
  SquareNIconThin,
  SquareNairaIconLight,
  SquareNairaIconRegular,
  SquareNairaIconSolid,
  SquareNairaIconThin,
  SquareNfiIconLight,
  SquareNfiIconRegular,
  SquareNfiIconSolid,
  SquareNfiIconThin,
  SquareNorwegianKroneIconLight,
  SquareNorwegianKroneIconRegular,
  SquareNorwegianKroneIconSolid,
  SquareNorwegianKroneIconThin,
  SquareOIconLight,
  SquareOIconRegular,
  SquareOIconSolid,
  SquareOIconThin,
  SquarePIconLight,
  SquarePIconRegular,
  SquarePIconSolid,
  SquarePIconThin,
  SquarePersonConfinedIconLight,
  SquarePersonConfinedIconRegular,
  SquarePersonConfinedIconSolid,
  SquarePersonConfinedIconThin,
  SquarePeruvianSolesIconLight,
  SquarePeruvianSolesIconRegular,
  SquarePeruvianSolesIconSolid,
  SquarePeruvianSolesIconThin,
  SquarePesetaIconLight,
  SquarePesetaIconRegular,
  SquarePesetaIconSolid,
  SquarePesetaIconThin,
  SquarePesoIconLight,
  SquarePesoIconRegular,
  SquarePesoIconSolid,
  SquarePesoIconThin,
  SquarePolishZlotyIconLight,
  SquarePolishZlotyIconRegular,
  SquarePolishZlotyIconSolid,
  SquarePolishZlotyIconThin,
  SquareQIconLight,
  SquareQIconRegular,
  SquareQIconSolid,
  SquareQIconThin,
  SquareQuartersIconLight,
  SquareQuartersIconRegular,
  SquareQuartersIconSolid,
  SquareQuartersIconThin,
  SquareQuoteIconLight,
  SquareQuoteIconRegular,
  SquareQuoteIconSolid,
  SquareQuoteIconThin,
  SquareRIconLight,
  SquareRIconRegular,
  SquareRIconSolid,
  SquareRIconThin,
  SquareRenminbiIconLight,
  SquareRenminbiIconRegular,
  SquareRenminbiIconSolid,
  SquareRenminbiIconThin,
  SquareRingIconLight,
  SquareRingIconRegular,
  SquareRingIconSolid,
  SquareRingIconThin,
  SquareRootIconLight,
  SquareRootIconRegular,
  SquareRootIconSolid,
  SquareRootIconThin,
  SquareRootAltIconLight,
  SquareRootAltIconRegular,
  SquareRootAltIconSolid,
  SquareRootAltIconThin,
  SquareRubleIconLight,
  SquareRubleIconRegular,
  SquareRubleIconSolid,
  SquareRubleIconThin,
  SquareRupeeIconLight,
  SquareRupeeIconRegular,
  SquareRupeeIconSolid,
  SquareRupeeIconThin,
  SquareRupiahIconLight,
  SquareRupiahIconRegular,
  SquareRupiahIconSolid,
  SquareRupiahIconThin,
  SquareSIconLight,
  SquareSIconRegular,
  SquareSIconSolid,
  SquareSIconThin,
  SquareShekelIconLight,
  SquareShekelIconRegular,
  SquareShekelIconSolid,
  SquareShekelIconThin,
  SquareSmallIconLight,
  SquareSmallIconRegular,
  SquareSmallIconSolid,
  SquareSmallIconThin,
  SquareStarIconLight,
  SquareStarIconRegular,
  SquareStarIconSolid,
  SquareStarIconThin,
  SquareSterlingIconLight,
  SquareSterlingIconRegular,
  SquareSterlingIconSolid,
  SquareSterlingIconThin,
  SquareSwedishKronaIconLight,
  SquareSwedishKronaIconRegular,
  SquareSwedishKronaIconSolid,
  SquareSwedishKronaIconThin,
  SquareTIconLight,
  SquareTIconRegular,
  SquareTIconSolid,
  SquareTIconThin,
  SquareTengeIconLight,
  SquareTengeIconRegular,
  SquareTengeIconSolid,
  SquareTengeIconThin,
  SquareTerminalIconLight,
  SquareTerminalIconRegular,
  SquareTerminalIconSolid,
  SquareTerminalIconThin,
  SquareTugrikIconLight,
  SquareTugrikIconRegular,
  SquareTugrikIconSolid,
  SquareTugrikIconThin,
  SquareTurkishLiraIconLight,
  SquareTurkishLiraIconRegular,
  SquareTurkishLiraIconSolid,
  SquareTurkishLiraIconThin,
  SquareUIconLight,
  SquareUIconRegular,
  SquareUIconSolid,
  SquareUIconThin,
  SquareUpLeftIconLight,
  SquareUpLeftIconRegular,
  SquareUpLeftIconSolid,
  SquareUpLeftIconThin,
  SquareUserIconLight,
  SquareUserIconRegular,
  SquareUserIconSolid,
  SquareUserIconThin,
  SquareVIconLight,
  SquareVIconRegular,
  SquareVIconSolid,
  SquareVIconThin,
  SquareVirusIconLight,
  SquareVirusIconRegular,
  SquareVirusIconSolid,
  SquareVirusIconThin,
  SquareWIconLight,
  SquareWIconRegular,
  SquareWIconSolid,
  SquareWIconThin,
  SquareWonIconLight,
  SquareWonIconRegular,
  SquareWonIconSolid,
  SquareWonIconThin,
  SquareXIconLight,
  SquareXIconRegular,
  SquareXIconSolid,
  SquareXIconThin,
  SquareXmarkIconLight,
  SquareXmarkIconRegular,
  SquareXmarkIconSolid,
  SquareXmarkIconThin,
  SquareYIconLight,
  SquareYIconRegular,
  SquareYIconSolid,
  SquareYIconThin,
  SquareYenIconLight,
  SquareYenIconRegular,
  SquareYenIconSolid,
  SquareYenIconThin,
  SquareZIconLight,
  SquareZIconRegular,
  SquareZIconSolid,
  SquareZIconThin,
  SquareaporeDollarIconLight,
  SquareaporeDollarIconRegular,
  SquareaporeDollarIconSolid,
  SquareaporeDollarIconThin,
  SquidIconLight,
  SquidIconRegular,
  SquidIconSolid,
  SquidIconThin,
  SquirrelIconLight,
  SquirrelIconRegular,
  SquirrelIconSolid,
  SquirrelIconThin,
  StadiumIconLight,
  StadiumIconRegular,
  StadiumIconSolid,
  StadiumIconThin,
  StaffIconLight,
  StaffIconRegular,
  StaffIconSolid,
  StaffIconThin,
  StairCarIconLight,
  StairCarIconRegular,
  StairCarIconSolid,
  StairCarIconThin,
  StairsIconLight,
  StairsIconRegular,
  StairsIconSolid,
  StairsIconThin,
  StampIconLight,
  StampIconRegular,
  StampIconSolid,
  StampIconThin,
  StaplerIconLight,
  StaplerIconRegular,
  StaplerIconSolid,
  StaplerIconThin,
  StarIconLight,
  StarIconRegular,
  StarIconSolid,
  StarIconThin,
  StarAndCrescentIconLight,
  StarAndCrescentIconRegular,
  StarAndCrescentIconSolid,
  StarAndCrescentIconThin,
  StarChristmasIconLight,
  StarChristmasIconRegular,
  StarChristmasIconSolid,
  StarChristmasIconThin,
  StarExclamationIconLight,
  StarExclamationIconRegular,
  StarExclamationIconSolid,
  StarExclamationIconThin,
  StarHalfIconLight,
  StarHalfIconRegular,
  StarHalfIconSolid,
  StarHalfIconThin,
  StarHalfAltIconLight,
  StarHalfAltIconRegular,
  StarHalfAltIconSolid,
  StarHalfAltIconThin,
  StarOfDavidIconLight,
  StarOfDavidIconRegular,
  StarOfDavidIconSolid,
  StarOfDavidIconThin,
  StarOfLifeIconLight,
  StarOfLifeIconRegular,
  StarOfLifeIconSolid,
  StarOfLifeIconThin,
  StarSharpIconLight,
  StarSharpIconRegular,
  StarSharpIconSolid,
  StarSharpIconThin,
  StarSharpHalfIconLight,
  StarSharpHalfIconRegular,
  StarSharpHalfIconSolid,
  StarSharpHalfIconThin,
  StarSharpHalfAltIconLight,
  StarSharpHalfAltIconRegular,
  StarSharpHalfAltIconSolid,
  StarSharpHalfAltIconThin,
  StarShootingIconLight,
  StarShootingIconRegular,
  StarShootingIconSolid,
  StarShootingIconThin,
  StarfighterIconLight,
  StarfighterIconRegular,
  StarfighterIconSolid,
  StarfighterIconThin,
  StarfighterAltIconLight,
  StarfighterAltIconRegular,
  StarfighterAltIconSolid,
  StarfighterAltIconThin,
  StarfighterAltAdvancedIconLight,
  StarfighterAltAdvancedIconRegular,
  StarfighterAltAdvancedIconSolid,
  StarfighterAltAdvancedIconThin,
  StarsIconLight,
  StarsIconRegular,
  StarsIconSolid,
  StarsIconThin,
  StarshipIconLight,
  StarshipIconRegular,
  StarshipIconSolid,
  StarshipIconThin,
  StarshipFreighterIconLight,
  StarshipFreighterIconRegular,
  StarshipFreighterIconSolid,
  StarshipFreighterIconThin,
  SteakIconLight,
  SteakIconRegular,
  SteakIconSolid,
  SteakIconThin,
  SteeringWheelIconLight,
  SteeringWheelIconRegular,
  SteeringWheelIconSolid,
  SteeringWheelIconThin,
  StethoscopeIconLight,
  StethoscopeIconRegular,
  StethoscopeIconSolid,
  StethoscopeIconThin,
  StockingIconLight,
  StockingIconRegular,
  StockingIconSolid,
  StockingIconThin,
  StomachIconLight,
  StomachIconRegular,
  StomachIconSolid,
  StomachIconThin,
  StoolIconLight,
  StoolIconRegular,
  StoolIconSolid,
  StoolIconThin,
  StopIconLight,
  StopIconRegular,
  StopIconSolid,
  StopIconThin,
  StopwatchIconLight,
  StopwatchIconRegular,
  StopwatchIconSolid,
  StopwatchIconThin,
  Stopwatch20IconLight,
  Stopwatch20IconRegular,
  Stopwatch20IconSolid,
  Stopwatch20IconThin,
  StoreIconLight,
  StoreIconRegular,
  StoreIconSolid,
  StoreIconThin,
  Store24IconLight,
  Store24IconRegular,
  Store24IconSolid,
  Store24IconThin,
  StoreLockIconLight,
  StoreLockIconRegular,
  StoreLockIconSolid,
  StoreLockIconThin,
  StoreSlashIconLight,
  StoreSlashIconRegular,
  StoreSlashIconSolid,
  StoreSlashIconThin,
  StrawberryIconLight,
  StrawberryIconRegular,
  StrawberryIconSolid,
  StrawberryIconThin,
  StreetViewIconLight,
  StreetViewIconRegular,
  StreetViewIconSolid,
  StreetViewIconThin,
  StretcherIconLight,
  StretcherIconRegular,
  StretcherIconSolid,
  StretcherIconThin,
  StrikethroughIconLight,
  StrikethroughIconRegular,
  StrikethroughIconSolid,
  StrikethroughIconThin,
  StroopwafelIconLight,
  StroopwafelIconRegular,
  StroopwafelIconSolid,
  StroopwafelIconThin,
  SubscriptIconLight,
  SubscriptIconRegular,
  SubscriptIconSolid,
  SubscriptIconThin,
  SubtitlesIconLight,
  SubtitlesIconRegular,
  SubtitlesIconSolid,
  SubtitlesIconThin,
  SubtitlesSlashIconLight,
  SubtitlesSlashIconRegular,
  SubtitlesSlashIconSolid,
  SubtitlesSlashIconThin,
  SubwayIconLight,
  SubwayIconRegular,
  SubwayIconSolid,
  SubwayIconThin,
  SubwayTunnelIconLight,
  SubwayTunnelIconRegular,
  SubwayTunnelIconSolid,
  SubwayTunnelIconThin,
  SuitcaseIconLight,
  SuitcaseIconRegular,
  SuitcaseIconSolid,
  SuitcaseIconThin,
  SuitcaseRollingIconLight,
  SuitcaseRollingIconRegular,
  SuitcaseRollingIconSolid,
  SuitcaseRollingIconThin,
  SunIconLight,
  SunIconRegular,
  SunIconSolid,
  SunIconThin,
  SunAltIconLight,
  SunAltIconRegular,
  SunAltIconSolid,
  SunAltIconThin,
  SunCloudIconLight,
  SunCloudIconRegular,
  SunCloudIconSolid,
  SunCloudIconThin,
  SunDustIconLight,
  SunDustIconRegular,
  SunDustIconSolid,
  SunDustIconThin,
  SunHazeIconLight,
  SunHazeIconRegular,
  SunHazeIconSolid,
  SunHazeIconThin,
  SunPlantWiltIconLight,
  SunPlantWiltIconRegular,
  SunPlantWiltIconSolid,
  SunPlantWiltIconThin,
  SunglassesIconLight,
  SunglassesIconRegular,
  SunglassesIconSolid,
  SunglassesIconThin,
  SunriseIconLight,
  SunriseIconRegular,
  SunriseIconSolid,
  SunriseIconThin,
  SunsetIconLight,
  SunsetIconRegular,
  SunsetIconSolid,
  SunsetIconThin,
  SuperscriptIconLight,
  SuperscriptIconRegular,
  SuperscriptIconSolid,
  SuperscriptIconThin,
  SwapIconLight,
  SwapIconRegular,
  SwapIconSolid,
  SwapIconThin,
  SwapArrowsIconLight,
  SwapArrowsIconRegular,
  SwapArrowsIconSolid,
  SwapArrowsIconThin,
  SwatchbookIconLight,
  SwatchbookIconRegular,
  SwatchbookIconSolid,
  SwatchbookIconThin,
  SwedishKronaSignIconLight,
  SwedishKronaSignIconRegular,
  SwedishKronaSignIconSolid,
  SwedishKronaSignIconThin,
  SwordIconLight,
  SwordIconRegular,
  SwordIconSolid,
  SwordIconThin,
  SwordLaserIconLight,
  SwordLaserIconRegular,
  SwordLaserIconSolid,
  SwordLaserIconThin,
  SwordLaserAltIconLight,
  SwordLaserAltIconRegular,
  SwordLaserAltIconSolid,
  SwordLaserAltIconThin,
  SwordsIconLight,
  SwordsIconRegular,
  SwordsIconSolid,
  SwordsIconThin,
  SwordsLaserIconLight,
  SwordsLaserIconRegular,
  SwordsLaserIconSolid,
  SwordsLaserIconThin,
  SynagogueIconLight,
  SynagogueIconRegular,
  SynagogueIconSolid,
  SynagogueIconThin,
  SyringeIconLight,
  SyringeIconRegular,
  SyringeIconSolid,
  SyringeIconThin,
} from "../../../icons/static/classic/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const SVariants = {
  "light": SIconLight,
  "regular": SIconRegular,
  "solid": SIconSolid,
  "thin": SIconThin,
};

export const SIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SVariants[variant as keyof typeof SVariants]
      ?? SVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SIcon instead. */
export { SIcon as S };

const SackVariants = {
  "light": SackIconLight,
  "regular": SackIconRegular,
  "solid": SackIconSolid,
  "thin": SackIconThin,
};

export const SackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SackVariants[variant as keyof typeof SackVariants]
      ?? SackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SackIcon instead. */
export { SackIcon as Sack };

const SackDollarVariants = {
  "light": SackDollarIconLight,
  "regular": SackDollarIconRegular,
  "solid": SackDollarIconSolid,
  "thin": SackDollarIconThin,
};

export const SackDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SackDollarVariants[variant as keyof typeof SackDollarVariants]
      ?? SackDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SackDollarIcon instead. */
export { SackDollarIcon as SackDollar };

const SackXmarkVariants = {
  "light": SackXmarkIconLight,
  "regular": SackXmarkIconRegular,
  "solid": SackXmarkIconSolid,
  "thin": SackXmarkIconThin,
};

export const SackXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SackXmarkVariants[variant as keyof typeof SackXmarkVariants]
      ?? SackXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SackXmarkIcon instead. */
export { SackXmarkIcon as SackXmark };

const SagittariusVariants = {
  "light": SagittariusIconLight,
  "regular": SagittariusIconRegular,
  "solid": SagittariusIconSolid,
  "thin": SagittariusIconThin,
};

export const SagittariusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SagittariusVariants[variant as keyof typeof SagittariusVariants]
      ?? SagittariusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SagittariusIcon instead. */
export { SagittariusIcon as Sagittarius };

const SailboatVariants = {
  "light": SailboatIconLight,
  "regular": SailboatIconRegular,
  "solid": SailboatIconSolid,
  "thin": SailboatIconThin,
};

export const SailboatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SailboatVariants[variant as keyof typeof SailboatVariants]
      ?? SailboatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SailboatIcon instead. */
export { SailboatIcon as Sailboat };

const SaltShakerVariants = {
  "light": SaltShakerIconLight,
  "regular": SaltShakerIconRegular,
  "solid": SaltShakerIconSolid,
  "thin": SaltShakerIconThin,
};

export const SaltShakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SaltShakerVariants[variant as keyof typeof SaltShakerVariants]
      ?? SaltShakerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SaltShakerIcon instead. */
export { SaltShakerIcon as SaltShaker };

const SandwichVariants = {
  "light": SandwichIconLight,
  "regular": SandwichIconRegular,
  "solid": SandwichIconSolid,
  "thin": SandwichIconThin,
};

export const SandwichIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SandwichVariants[variant as keyof typeof SandwichVariants]
      ?? SandwichVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SandwichIcon instead. */
export { SandwichIcon as Sandwich };

const SatelliteVariants = {
  "light": SatelliteIconLight,
  "regular": SatelliteIconRegular,
  "solid": SatelliteIconSolid,
  "thin": SatelliteIconThin,
};

export const SatelliteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SatelliteVariants[variant as keyof typeof SatelliteVariants]
      ?? SatelliteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SatelliteIcon instead. */
export { SatelliteIcon as Satellite };

const SatelliteDishVariants = {
  "light": SatelliteDishIconLight,
  "regular": SatelliteDishIconRegular,
  "solid": SatelliteDishIconSolid,
  "thin": SatelliteDishIconThin,
};

export const SatelliteDishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SatelliteDishVariants[variant as keyof typeof SatelliteDishVariants]
      ?? SatelliteDishVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SatelliteDishIcon instead. */
export { SatelliteDishIcon as SatelliteDish };

const SausageVariants = {
  "light": SausageIconLight,
  "regular": SausageIconRegular,
  "solid": SausageIconSolid,
  "thin": SausageIconThin,
};

export const SausageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SausageVariants[variant as keyof typeof SausageVariants]
      ?? SausageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SausageIcon instead. */
export { SausageIcon as Sausage };

const SaxHotVariants = {
  "light": SaxHotIconLight,
  "regular": SaxHotIconRegular,
  "solid": SaxHotIconSolid,
  "thin": SaxHotIconThin,
};

export const SaxHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SaxHotVariants[variant as keyof typeof SaxHotVariants]
      ?? SaxHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SaxHotIcon instead. */
export { SaxHotIcon as SaxHot };

const SaxophoneVariants = {
  "light": SaxophoneIconLight,
  "regular": SaxophoneIconRegular,
  "solid": SaxophoneIconSolid,
  "thin": SaxophoneIconThin,
};

export const SaxophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SaxophoneVariants[variant as keyof typeof SaxophoneVariants]
      ?? SaxophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SaxophoneIcon instead. */
export { SaxophoneIcon as Saxophone };

const ScalpelVariants = {
  "light": ScalpelIconLight,
  "regular": ScalpelIconRegular,
  "solid": ScalpelIconSolid,
  "thin": ScalpelIconThin,
};

export const ScalpelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScalpelVariants[variant as keyof typeof ScalpelVariants]
      ?? ScalpelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScalpelIcon instead. */
export { ScalpelIcon as Scalpel };

const ScalpelLineDashedVariants = {
  "light": ScalpelLineDashedIconLight,
  "regular": ScalpelLineDashedIconRegular,
  "solid": ScalpelLineDashedIconSolid,
  "thin": ScalpelLineDashedIconThin,
};

export const ScalpelLineDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScalpelLineDashedVariants[variant as keyof typeof ScalpelLineDashedVariants]
      ?? ScalpelLineDashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScalpelLineDashedIcon instead. */
export { ScalpelLineDashedIcon as ScalpelLineDashed };

const ScannerVariants = {
  "light": ScannerIconLight,
  "regular": ScannerIconRegular,
  "solid": ScannerIconSolid,
  "thin": ScannerIconThin,
};

export const ScannerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScannerVariants[variant as keyof typeof ScannerVariants]
      ?? ScannerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScannerIcon instead. */
export { ScannerIcon as Scanner };

const ScannerImageVariants = {
  "light": ScannerImageIconLight,
  "regular": ScannerImageIconRegular,
  "solid": ScannerImageIconSolid,
  "thin": ScannerImageIconThin,
};

export const ScannerImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScannerImageVariants[variant as keyof typeof ScannerImageVariants]
      ?? ScannerImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScannerImageIcon instead. */
export { ScannerImageIcon as ScannerImage };

const ScannerKeyboardVariants = {
  "light": ScannerKeyboardIconLight,
  "regular": ScannerKeyboardIconRegular,
  "solid": ScannerKeyboardIconSolid,
  "thin": ScannerKeyboardIconThin,
};

export const ScannerKeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScannerKeyboardVariants[variant as keyof typeof ScannerKeyboardVariants]
      ?? ScannerKeyboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScannerKeyboardIcon instead. */
export { ScannerKeyboardIcon as ScannerKeyboard };

const ScannerTouchscreenVariants = {
  "light": ScannerTouchscreenIconLight,
  "regular": ScannerTouchscreenIconRegular,
  "solid": ScannerTouchscreenIconSolid,
  "thin": ScannerTouchscreenIconThin,
};

export const ScannerTouchscreenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScannerTouchscreenVariants[variant as keyof typeof ScannerTouchscreenVariants]
      ?? ScannerTouchscreenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScannerTouchscreenIcon instead. */
export { ScannerTouchscreenIcon as ScannerTouchscreen };

const ScarecrowVariants = {
  "light": ScarecrowIconLight,
  "regular": ScarecrowIconRegular,
  "solid": ScarecrowIconSolid,
  "thin": ScarecrowIconThin,
};

export const ScarecrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScarecrowVariants[variant as keyof typeof ScarecrowVariants]
      ?? ScarecrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScarecrowIcon instead. */
export { ScarecrowIcon as Scarecrow };

const ScarfVariants = {
  "light": ScarfIconLight,
  "regular": ScarfIconRegular,
  "solid": ScarfIconSolid,
  "thin": ScarfIconThin,
};

export const ScarfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScarfVariants[variant as keyof typeof ScarfVariants]
      ?? ScarfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScarfIcon instead. */
export { ScarfIcon as Scarf };

const SchoolVariants = {
  "light": SchoolIconLight,
  "regular": SchoolIconRegular,
  "solid": SchoolIconSolid,
  "thin": SchoolIconThin,
};

export const SchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolVariants[variant as keyof typeof SchoolVariants]
      ?? SchoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolIcon instead. */
export { SchoolIcon as School };

const SchoolCircleCheckVariants = {
  "light": SchoolCircleCheckIconLight,
  "regular": SchoolCircleCheckIconRegular,
  "solid": SchoolCircleCheckIconSolid,
  "thin": SchoolCircleCheckIconThin,
};

export const SchoolCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolCircleCheckVariants[variant as keyof typeof SchoolCircleCheckVariants]
      ?? SchoolCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolCircleCheckIcon instead. */
export { SchoolCircleCheckIcon as SchoolCircleCheck };

const SchoolCircleExclamationVariants = {
  "light": SchoolCircleExclamationIconLight,
  "regular": SchoolCircleExclamationIconRegular,
  "solid": SchoolCircleExclamationIconSolid,
  "thin": SchoolCircleExclamationIconThin,
};

export const SchoolCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolCircleExclamationVariants[variant as keyof typeof SchoolCircleExclamationVariants]
      ?? SchoolCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolCircleExclamationIcon instead. */
export { SchoolCircleExclamationIcon as SchoolCircleExclamation };

const SchoolCircleXmarkVariants = {
  "light": SchoolCircleXmarkIconLight,
  "regular": SchoolCircleXmarkIconRegular,
  "solid": SchoolCircleXmarkIconSolid,
  "thin": SchoolCircleXmarkIconThin,
};

export const SchoolCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolCircleXmarkVariants[variant as keyof typeof SchoolCircleXmarkVariants]
      ?? SchoolCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolCircleXmarkIcon instead. */
export { SchoolCircleXmarkIcon as SchoolCircleXmark };

const SchoolFlagVariants = {
  "light": SchoolFlagIconLight,
  "regular": SchoolFlagIconRegular,
  "solid": SchoolFlagIconSolid,
  "thin": SchoolFlagIconThin,
};

export const SchoolFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolFlagVariants[variant as keyof typeof SchoolFlagVariants]
      ?? SchoolFlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolFlagIcon instead. */
export { SchoolFlagIcon as SchoolFlag };

const SchoolLockVariants = {
  "light": SchoolLockIconLight,
  "regular": SchoolLockIconRegular,
  "solid": SchoolLockIconSolid,
  "thin": SchoolLockIconThin,
};

export const SchoolLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolLockVariants[variant as keyof typeof SchoolLockVariants]
      ?? SchoolLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolLockIcon instead. */
export { SchoolLockIcon as SchoolLock };

const SchoolUnlockVariants = {
  "light": SchoolUnlockIconLight,
  "regular": SchoolUnlockIconRegular,
  "solid": SchoolUnlockIconSolid,
  "thin": SchoolUnlockIconThin,
};

export const SchoolUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SchoolUnlockVariants[variant as keyof typeof SchoolUnlockVariants]
      ?? SchoolUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SchoolUnlockIcon instead. */
export { SchoolUnlockIcon as SchoolUnlock };

const ScooterVariants = {
  "light": ScooterIconLight,
  "regular": ScooterIconRegular,
  "solid": ScooterIconSolid,
  "thin": ScooterIconThin,
};

export const ScooterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScooterVariants[variant as keyof typeof ScooterVariants]
      ?? ScooterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScooterIcon instead. */
export { ScooterIcon as Scooter };

const ScorpioVariants = {
  "light": ScorpioIconLight,
  "regular": ScorpioIconRegular,
  "solid": ScorpioIconSolid,
  "thin": ScorpioIconThin,
};

export const ScorpioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScorpioVariants[variant as keyof typeof ScorpioVariants]
      ?? ScorpioVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScorpioIcon instead. */
export { ScorpioIcon as Scorpio };

const ScreenUsersVariants = {
  "light": ScreenUsersIconLight,
  "regular": ScreenUsersIconRegular,
  "solid": ScreenUsersIconSolid,
  "thin": ScreenUsersIconThin,
};

export const ScreenUsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScreenUsersVariants[variant as keyof typeof ScreenUsersVariants]
      ?? ScreenUsersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScreenUsersIcon instead. */
export { ScreenUsersIcon as ScreenUsers };

const ScreencastVariants = {
  "light": ScreencastIconLight,
  "regular": ScreencastIconRegular,
  "solid": ScreencastIconSolid,
  "thin": ScreencastIconThin,
};

export const ScreencastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScreencastVariants[variant as keyof typeof ScreencastVariants]
      ?? ScreencastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScreencastIcon instead. */
export { ScreencastIcon as Screencast };

const ScrewdriverVariants = {
  "light": ScrewdriverIconLight,
  "regular": ScrewdriverIconRegular,
  "solid": ScrewdriverIconSolid,
  "thin": ScrewdriverIconThin,
};

export const ScrewdriverIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrewdriverVariants[variant as keyof typeof ScrewdriverVariants]
      ?? ScrewdriverVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrewdriverIcon instead. */
export { ScrewdriverIcon as Screwdriver };

const ScrewdriverWrenchVariants = {
  "light": ScrewdriverWrenchIconLight,
  "regular": ScrewdriverWrenchIconRegular,
  "solid": ScrewdriverWrenchIconSolid,
  "thin": ScrewdriverWrenchIconThin,
};

export const ScrewdriverWrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrewdriverWrenchVariants[variant as keyof typeof ScrewdriverWrenchVariants]
      ?? ScrewdriverWrenchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrewdriverWrenchIcon instead. */
export { ScrewdriverWrenchIcon as ScrewdriverWrench };

const ScribbleVariants = {
  "light": ScribbleIconLight,
  "regular": ScribbleIconRegular,
  "solid": ScribbleIconSolid,
  "thin": ScribbleIconThin,
};

export const ScribbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScribbleVariants[variant as keyof typeof ScribbleVariants]
      ?? ScribbleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScribbleIcon instead. */
export { ScribbleIcon as Scribble };

const ScrollVariants = {
  "light": ScrollIconLight,
  "regular": ScrollIconRegular,
  "solid": ScrollIconSolid,
  "thin": ScrollIconThin,
};

export const ScrollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrollVariants[variant as keyof typeof ScrollVariants]
      ?? ScrollVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrollIcon instead. */
export { ScrollIcon as Scroll };

const ScrollOldVariants = {
  "light": ScrollOldIconLight,
  "regular": ScrollOldIconRegular,
  "solid": ScrollOldIconSolid,
  "thin": ScrollOldIconThin,
};

export const ScrollOldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrollOldVariants[variant as keyof typeof ScrollOldVariants]
      ?? ScrollOldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrollOldIcon instead. */
export { ScrollOldIcon as ScrollOld };

const ScrollTorahVariants = {
  "light": ScrollTorahIconLight,
  "regular": ScrollTorahIconRegular,
  "solid": ScrollTorahIconSolid,
  "thin": ScrollTorahIconThin,
};

export const ScrollTorahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrollTorahVariants[variant as keyof typeof ScrollTorahVariants]
      ?? ScrollTorahVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrollTorahIcon instead. */
export { ScrollTorahIcon as ScrollTorah };

const ScrubberVariants = {
  "light": ScrubberIconLight,
  "regular": ScrubberIconRegular,
  "solid": ScrubberIconSolid,
  "thin": ScrubberIconThin,
};

export const ScrubberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScrubberVariants[variant as keyof typeof ScrubberVariants]
      ?? ScrubberVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScrubberIcon instead. */
export { ScrubberIcon as Scrubber };

const ScytheVariants = {
  "light": ScytheIconLight,
  "regular": ScytheIconRegular,
  "solid": ScytheIconSolid,
  "thin": ScytheIconThin,
};

export const ScytheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScytheVariants[variant as keyof typeof ScytheVariants]
      ?? ScytheVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScytheIcon instead. */
export { ScytheIcon as Scythe };

const SdCardVariants = {
  "light": SdCardIconLight,
  "regular": SdCardIconRegular,
  "solid": SdCardIconSolid,
  "thin": SdCardIconThin,
};

export const SdCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SdCardVariants[variant as keyof typeof SdCardVariants]
      ?? SdCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SdCardIcon instead. */
export { SdCardIcon as SdCard };

const SdCardsVariants = {
  "light": SdCardsIconLight,
  "regular": SdCardsIconRegular,
  "solid": SdCardsIconSolid,
  "thin": SdCardsIconThin,
};

export const SdCardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SdCardsVariants[variant as keyof typeof SdCardsVariants]
      ?? SdCardsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SdCardsIcon instead. */
export { SdCardsIcon as SdCards };

const SealVariants = {
  "light": SealIconLight,
  "regular": SealIconRegular,
  "solid": SealIconSolid,
  "thin": SealIconThin,
};

export const SealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SealVariants[variant as keyof typeof SealVariants]
      ?? SealVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SealIcon instead. */
export { SealIcon as Seal };

const SealExclamationVariants = {
  "light": SealExclamationIconLight,
  "regular": SealExclamationIconRegular,
  "solid": SealExclamationIconSolid,
  "thin": SealExclamationIconThin,
};

export const SealExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SealExclamationVariants[variant as keyof typeof SealExclamationVariants]
      ?? SealExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SealExclamationIcon instead. */
export { SealExclamationIcon as SealExclamation };

const SealQuestionVariants = {
  "light": SealQuestionIconLight,
  "regular": SealQuestionIconRegular,
  "solid": SealQuestionIconSolid,
  "thin": SealQuestionIconThin,
};

export const SealQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SealQuestionVariants[variant as keyof typeof SealQuestionVariants]
      ?? SealQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SealQuestionIcon instead. */
export { SealQuestionIcon as SealQuestion };

const SeatVariants = {
  "light": SeatIconLight,
  "regular": SeatIconRegular,
  "solid": SeatIconSolid,
  "thin": SeatIconThin,
};

export const SeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SeatVariants[variant as keyof typeof SeatVariants]
      ?? SeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SeatIcon instead. */
export { SeatIcon as Seat };

const SeatAirlineVariants = {
  "light": SeatAirlineIconLight,
  "regular": SeatAirlineIconRegular,
  "solid": SeatAirlineIconSolid,
  "thin": SeatAirlineIconThin,
};

export const SeatAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SeatAirlineVariants[variant as keyof typeof SeatAirlineVariants]
      ?? SeatAirlineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SeatAirlineIcon instead. */
export { SeatAirlineIcon as SeatAirline };

const SeatAirlineWindowVariants = {
  "light": SeatAirlineWindowIconLight,
  "regular": SeatAirlineWindowIconRegular,
  "solid": SeatAirlineWindowIconSolid,
  "thin": SeatAirlineWindowIconThin,
};

export const SeatAirlineWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SeatAirlineWindowVariants[variant as keyof typeof SeatAirlineWindowVariants]
      ?? SeatAirlineWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SeatAirlineWindowIcon instead. */
export { SeatAirlineWindowIcon as SeatAirlineWindow };

const SeatsVariants = {
  "light": SeatsIconLight,
  "regular": SeatsIconRegular,
  "solid": SeatsIconSolid,
  "thin": SeatsIconThin,
};

export const SeatsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SeatsVariants[variant as keyof typeof SeatsVariants]
      ?? SeatsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SeatsIcon instead. */
export { SeatsIcon as Seats };

const SectionVariants = {
  "light": SectionIconLight,
  "regular": SectionIconRegular,
  "solid": SectionIconSolid,
  "thin": SectionIconThin,
};

export const SectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SectionVariants[variant as keyof typeof SectionVariants]
      ?? SectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SectionIcon instead. */
export { SectionIcon as Section };

const SeedlingVariants = {
  "light": SeedlingIconLight,
  "regular": SeedlingIconRegular,
  "solid": SeedlingIconSolid,
  "thin": SeedlingIconThin,
};

export const SeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SeedlingVariants[variant as keyof typeof SeedlingVariants]
      ?? SeedlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SeedlingIcon instead. */
export { SeedlingIcon as Seedling };

const SemicolonVariants = {
  "light": SemicolonIconLight,
  "regular": SemicolonIconRegular,
  "solid": SemicolonIconSolid,
  "thin": SemicolonIconThin,
};

export const SemicolonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SemicolonVariants[variant as keyof typeof SemicolonVariants]
      ?? SemicolonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SemicolonIcon instead. */
export { SemicolonIcon as Semicolon };

const SendBackVariants = {
  "light": SendBackIconLight,
  "regular": SendBackIconRegular,
  "solid": SendBackIconSolid,
  "thin": SendBackIconThin,
};

export const SendBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SendBackVariants[variant as keyof typeof SendBackVariants]
      ?? SendBackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SendBackIcon instead. */
export { SendBackIcon as SendBack };

const SendBackwardVariants = {
  "light": SendBackwardIconLight,
  "regular": SendBackwardIconRegular,
  "solid": SendBackwardIconSolid,
  "thin": SendBackwardIconThin,
};

export const SendBackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SendBackwardVariants[variant as keyof typeof SendBackwardVariants]
      ?? SendBackwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SendBackwardIcon instead. */
export { SendBackwardIcon as SendBackward };

const SensorVariants = {
  "light": SensorIconLight,
  "regular": SensorIconRegular,
  "solid": SensorIconSolid,
  "thin": SensorIconThin,
};

export const SensorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SensorVariants[variant as keyof typeof SensorVariants]
      ?? SensorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SensorIcon instead. */
export { SensorIcon as Sensor };

const SensorAlertVariants = {
  "light": SensorAlertIconLight,
  "regular": SensorAlertIconRegular,
  "solid": SensorAlertIconSolid,
  "thin": SensorAlertIconThin,
};

export const SensorAlertIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SensorAlertVariants[variant as keyof typeof SensorAlertVariants]
      ?? SensorAlertVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SensorAlertIcon instead. */
export { SensorAlertIcon as SensorAlert };

const SensorCloudVariants = {
  "light": SensorCloudIconLight,
  "regular": SensorCloudIconRegular,
  "solid": SensorCloudIconSolid,
  "thin": SensorCloudIconThin,
};

export const SensorCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SensorCloudVariants[variant as keyof typeof SensorCloudVariants]
      ?? SensorCloudVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SensorCloudIcon instead. */
export { SensorCloudIcon as SensorCloud };

const SensorFireVariants = {
  "light": SensorFireIconLight,
  "regular": SensorFireIconRegular,
  "solid": SensorFireIconSolid,
  "thin": SensorFireIconThin,
};

export const SensorFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SensorFireVariants[variant as keyof typeof SensorFireVariants]
      ?? SensorFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SensorFireIcon instead. */
export { SensorFireIcon as SensorFire };

const SensorOnVariants = {
  "light": SensorOnIconLight,
  "regular": SensorOnIconRegular,
  "solid": SensorOnIconSolid,
  "thin": SensorOnIconThin,
};

export const SensorOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SensorOnVariants[variant as keyof typeof SensorOnVariants]
      ?? SensorOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SensorOnIcon instead. */
export { SensorOnIcon as SensorOn };

const ServerVariants = {
  "light": ServerIconLight,
  "regular": ServerIconRegular,
  "solid": ServerIconSolid,
  "thin": ServerIconThin,
};

export const ServerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ServerVariants[variant as keyof typeof ServerVariants]
      ?? ServerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ServerIcon instead. */
export { ServerIcon as Server };

const ShapesVariants = {
  "light": ShapesIconLight,
  "regular": ShapesIconRegular,
  "solid": ShapesIconSolid,
  "thin": ShapesIconThin,
};

export const ShapesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShapesVariants[variant as keyof typeof ShapesVariants]
      ?? ShapesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShapesIcon instead. */
export { ShapesIcon as Shapes };

const ShareAllVariants = {
  "light": ShareAllIconLight,
  "regular": ShareAllIconRegular,
  "solid": ShareAllIconSolid,
  "thin": ShareAllIconThin,
};

export const ShareAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAllVariants[variant as keyof typeof ShareAllVariants]
      ?? ShareAllVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAllIcon instead. */
export { ShareAllIcon as ShareAll };

const ShareAltVariants = {
  "light": ShareAltIconLight,
  "regular": ShareAltIconRegular,
  "solid": ShareAltIconSolid,
  "thin": ShareAltIconThin,
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltVariants[variant as keyof typeof ShareAltVariants]
      ?? ShareAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltIcon instead. */
export { ShareAltIcon as ShareAlt };

const ShareAltSquareVariants = {
  "light": ShareAltSquareIconLight,
  "regular": ShareAltSquareIconRegular,
  "solid": ShareAltSquareIconSolid,
  "thin": ShareAltSquareIconThin,
};

export const ShareAltSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltSquareVariants[variant as keyof typeof ShareAltSquareVariants]
      ?? ShareAltSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltSquareIcon instead. */
export { ShareAltSquareIcon as ShareAltSquare };

const ShareFromSquareVariants = {
  "light": ShareFromSquareIconLight,
  "regular": ShareFromSquareIconRegular,
  "solid": ShareFromSquareIconSolid,
  "thin": ShareFromSquareIconThin,
};

export const ShareFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareFromSquareVariants[variant as keyof typeof ShareFromSquareVariants]
      ?? ShareFromSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareFromSquareIcon instead. */
export { ShareFromSquareIcon as ShareFromSquare };

const SheepVariants = {
  "light": SheepIconLight,
  "regular": SheepIconRegular,
  "solid": SheepIconSolid,
  "thin": SheepIconThin,
};

export const SheepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SheepVariants[variant as keyof typeof SheepVariants]
      ?? SheepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SheepIcon instead. */
export { SheepIcon as Sheep };

const SheetPlasticVariants = {
  "light": SheetPlasticIconLight,
  "regular": SheetPlasticIconRegular,
  "solid": SheetPlasticIconSolid,
  "thin": SheetPlasticIconThin,
};

export const SheetPlasticIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SheetPlasticVariants[variant as keyof typeof SheetPlasticVariants]
      ?? SheetPlasticVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SheetPlasticIcon instead. */
export { SheetPlasticIcon as SheetPlastic };

const ShelvesEmptyVariants = {
  "light": ShelvesEmptyIconLight,
  "regular": ShelvesEmptyIconRegular,
  "solid": ShelvesEmptyIconSolid,
  "thin": ShelvesEmptyIconThin,
};

export const ShelvesEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShelvesEmptyVariants[variant as keyof typeof ShelvesEmptyVariants]
      ?? ShelvesEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShelvesEmptyIcon instead. */
export { ShelvesEmptyIcon as ShelvesEmpty };

const ShieldVariants = {
  "light": ShieldIconLight,
  "regular": ShieldIconRegular,
  "solid": ShieldIconSolid,
  "thin": ShieldIconThin,
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVariants[variant as keyof typeof ShieldVariants]
      ?? ShieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldIcon instead. */
export { ShieldIcon as Shield };

const ShieldAltVariants = {
  "light": ShieldAltIconLight,
  "regular": ShieldAltIconRegular,
  "solid": ShieldAltIconSolid,
  "thin": ShieldAltIconThin,
};

export const ShieldAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldAltVariants[variant as keyof typeof ShieldAltVariants]
      ?? ShieldAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldAltIcon instead. */
export { ShieldAltIcon as ShieldAlt };

const ShieldCatVariants = {
  "light": ShieldCatIconLight,
  "regular": ShieldCatIconRegular,
  "solid": ShieldCatIconSolid,
  "thin": ShieldCatIconThin,
};

export const ShieldCatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldCatVariants[variant as keyof typeof ShieldCatVariants]
      ?? ShieldCatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldCatIcon instead. */
export { ShieldCatIcon as ShieldCat };

const ShieldCheckVariants = {
  "light": ShieldCheckIconLight,
  "regular": ShieldCheckIconRegular,
  "solid": ShieldCheckIconSolid,
  "thin": ShieldCheckIconThin,
};

export const ShieldCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldCheckVariants[variant as keyof typeof ShieldCheckVariants]
      ?? ShieldCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldCheckIcon instead. */
export { ShieldCheckIcon as ShieldCheck };

const ShieldCrossVariants = {
  "light": ShieldCrossIconLight,
  "regular": ShieldCrossIconRegular,
  "solid": ShieldCrossIconSolid,
  "thin": ShieldCrossIconThin,
};

export const ShieldCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldCrossVariants[variant as keyof typeof ShieldCrossVariants]
      ?? ShieldCrossVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldCrossIcon instead. */
export { ShieldCrossIcon as ShieldCross };

const ShieldDogVariants = {
  "light": ShieldDogIconLight,
  "regular": ShieldDogIconRegular,
  "solid": ShieldDogIconSolid,
  "thin": ShieldDogIconThin,
};

export const ShieldDogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldDogVariants[variant as keyof typeof ShieldDogVariants]
      ?? ShieldDogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldDogIcon instead. */
export { ShieldDogIcon as ShieldDog };

const ShieldExclamationVariants = {
  "light": ShieldExclamationIconLight,
  "regular": ShieldExclamationIconRegular,
  "solid": ShieldExclamationIconSolid,
  "thin": ShieldExclamationIconThin,
};

export const ShieldExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldExclamationVariants[variant as keyof typeof ShieldExclamationVariants]
      ?? ShieldExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldExclamationIcon instead. */
export { ShieldExclamationIcon as ShieldExclamation };

const ShieldHeartVariants = {
  "light": ShieldHeartIconLight,
  "regular": ShieldHeartIconRegular,
  "solid": ShieldHeartIconSolid,
  "thin": ShieldHeartIconThin,
};

export const ShieldHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldHeartVariants[variant as keyof typeof ShieldHeartVariants]
      ?? ShieldHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldHeartIcon instead. */
export { ShieldHeartIcon as ShieldHeart };

const ShieldKeyholeVariants = {
  "light": ShieldKeyholeIconLight,
  "regular": ShieldKeyholeIconRegular,
  "solid": ShieldKeyholeIconSolid,
  "thin": ShieldKeyholeIconThin,
};

export const ShieldKeyholeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldKeyholeVariants[variant as keyof typeof ShieldKeyholeVariants]
      ?? ShieldKeyholeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldKeyholeIcon instead. */
export { ShieldKeyholeIcon as ShieldKeyhole };

const ShieldMinusVariants = {
  "light": ShieldMinusIconLight,
  "regular": ShieldMinusIconRegular,
  "solid": ShieldMinusIconSolid,
  "thin": ShieldMinusIconThin,
};

export const ShieldMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldMinusVariants[variant as keyof typeof ShieldMinusVariants]
      ?? ShieldMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldMinusIcon instead. */
export { ShieldMinusIcon as ShieldMinus };

const ShieldPlusVariants = {
  "light": ShieldPlusIconLight,
  "regular": ShieldPlusIconRegular,
  "solid": ShieldPlusIconSolid,
  "thin": ShieldPlusIconThin,
};

export const ShieldPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldPlusVariants[variant as keyof typeof ShieldPlusVariants]
      ?? ShieldPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldPlusIcon instead. */
export { ShieldPlusIcon as ShieldPlus };

const ShieldQuarteredVariants = {
  "light": ShieldQuarteredIconLight,
  "regular": ShieldQuarteredIconRegular,
  "solid": ShieldQuarteredIconSolid,
  "thin": ShieldQuarteredIconThin,
};

export const ShieldQuarteredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldQuarteredVariants[variant as keyof typeof ShieldQuarteredVariants]
      ?? ShieldQuarteredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldQuarteredIcon instead. */
export { ShieldQuarteredIcon as ShieldQuartered };

const ShieldSlashVariants = {
  "light": ShieldSlashIconLight,
  "regular": ShieldSlashIconRegular,
  "solid": ShieldSlashIconSolid,
  "thin": ShieldSlashIconThin,
};

export const ShieldSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldSlashVariants[variant as keyof typeof ShieldSlashVariants]
      ?? ShieldSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldSlashIcon instead. */
export { ShieldSlashIcon as ShieldSlash };

const ShieldTimesVariants = {
  "light": ShieldTimesIconLight,
  "regular": ShieldTimesIconRegular,
  "solid": ShieldTimesIconSolid,
  "thin": ShieldTimesIconThin,
};

export const ShieldTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldTimesVariants[variant as keyof typeof ShieldTimesVariants]
      ?? ShieldTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldTimesIcon instead. */
export { ShieldTimesIcon as ShieldTimes };

const ShieldUserVariants = {
  "light": ShieldUserIconLight,
  "regular": ShieldUserIconRegular,
  "solid": ShieldUserIconSolid,
  "thin": ShieldUserIconThin,
};

export const ShieldUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldUserVariants[variant as keyof typeof ShieldUserVariants]
      ?? ShieldUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldUserIcon instead. */
export { ShieldUserIcon as ShieldUser };

const ShieldVirusVariants = {
  "light": ShieldVirusIconLight,
  "regular": ShieldVirusIconRegular,
  "solid": ShieldVirusIconSolid,
  "thin": ShieldVirusIconThin,
};

export const ShieldVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVirusVariants[variant as keyof typeof ShieldVirusVariants]
      ?? ShieldVirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldVirusIcon instead. */
export { ShieldVirusIcon as ShieldVirus };

const ShipVariants = {
  "light": ShipIconLight,
  "regular": ShipIconRegular,
  "solid": ShipIconSolid,
  "thin": ShipIconThin,
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipVariants[variant as keyof typeof ShipVariants]
      ?? ShipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipIcon instead. */
export { ShipIcon as Ship };

const ShipLargeVariants = {
  "light": ShipLargeIconLight,
  "regular": ShipLargeIconRegular,
  "solid": ShipLargeIconSolid,
  "thin": ShipLargeIconThin,
};

export const ShipLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipLargeVariants[variant as keyof typeof ShipLargeVariants]
      ?? ShipLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipLargeIcon instead. */
export { ShipLargeIcon as ShipLarge };

const ShippingFastVariants = {
  "light": ShippingFastIconLight,
  "regular": ShippingFastIconRegular,
  "solid": ShippingFastIconSolid,
  "thin": ShippingFastIconThin,
};

export const ShippingFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShippingFastVariants[variant as keyof typeof ShippingFastVariants]
      ?? ShippingFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShippingFastIcon instead. */
export { ShippingFastIcon as ShippingFast };

const ShippingTimedVariants = {
  "light": ShippingTimedIconLight,
  "regular": ShippingTimedIconRegular,
  "solid": ShippingTimedIconSolid,
  "thin": ShippingTimedIconThin,
};

export const ShippingTimedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShippingTimedVariants[variant as keyof typeof ShippingTimedVariants]
      ?? ShippingTimedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShippingTimedIcon instead. */
export { ShippingTimedIcon as ShippingTimed };

const ShirtVariants = {
  "light": ShirtIconLight,
  "regular": ShirtIconRegular,
  "solid": ShirtIconSolid,
  "thin": ShirtIconThin,
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtVariants[variant as keyof typeof ShirtVariants]
      ?? ShirtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtIcon instead. */
export { ShirtIcon as Shirt };

const ShirtJerseyVariants = {
  "light": ShirtJerseyIconLight,
  "regular": ShirtJerseyIconRegular,
  "solid": ShirtJerseyIconSolid,
  "thin": ShirtJerseyIconThin,
};

export const ShirtJerseyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtJerseyVariants[variant as keyof typeof ShirtJerseyVariants]
      ?? ShirtJerseyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtJerseyIcon instead. */
export { ShirtJerseyIcon as ShirtJersey };

const ShirtLongSleeveVariants = {
  "light": ShirtLongSleeveIconLight,
  "regular": ShirtLongSleeveIconRegular,
  "solid": ShirtLongSleeveIconSolid,
  "thin": ShirtLongSleeveIconThin,
};

export const ShirtLongSleeveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtLongSleeveVariants[variant as keyof typeof ShirtLongSleeveVariants]
      ?? ShirtLongSleeveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtLongSleeveIcon instead. */
export { ShirtLongSleeveIcon as ShirtLongSleeve };

const ShirtRunningVariants = {
  "light": ShirtRunningIconLight,
  "regular": ShirtRunningIconRegular,
  "solid": ShirtRunningIconSolid,
  "thin": ShirtRunningIconThin,
};

export const ShirtRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtRunningVariants[variant as keyof typeof ShirtRunningVariants]
      ?? ShirtRunningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtRunningIcon instead. */
export { ShirtRunningIcon as ShirtRunning };

const ShirtTankTopVariants = {
  "light": ShirtTankTopIconLight,
  "regular": ShirtTankTopIconRegular,
  "solid": ShirtTankTopIconSolid,
  "thin": ShirtTankTopIconThin,
};

export const ShirtTankTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtTankTopVariants[variant as keyof typeof ShirtTankTopVariants]
      ?? ShirtTankTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtTankTopIcon instead. */
export { ShirtTankTopIcon as ShirtTankTop };

const ShishKebabVariants = {
  "light": ShishKebabIconLight,
  "regular": ShishKebabIconRegular,
  "solid": ShishKebabIconSolid,
  "thin": ShishKebabIconThin,
};

export const ShishKebabIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShishKebabVariants[variant as keyof typeof ShishKebabVariants]
      ?? ShishKebabVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShishKebabIcon instead. */
export { ShishKebabIcon as ShishKebab };

const ShoeVariants = {
  "light": ShoeIconLight,
  "regular": ShoeIconRegular,
  "solid": ShoeIconSolid,
  "thin": ShoeIconThin,
};

export const ShoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShoeVariants[variant as keyof typeof ShoeVariants]
      ?? ShoeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShoeIcon instead. */
export { ShoeIcon as Shoe };

const ShoePrintsVariants = {
  "light": ShoePrintsIconLight,
  "regular": ShoePrintsIconRegular,
  "solid": ShoePrintsIconSolid,
  "thin": ShoePrintsIconThin,
};

export const ShoePrintsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShoePrintsVariants[variant as keyof typeof ShoePrintsVariants]
      ?? ShoePrintsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShoePrintsIcon instead. */
export { ShoePrintsIcon as ShoePrints };

const ShopVariants = {
  "light": ShopIconLight,
  "regular": ShopIconRegular,
  "solid": ShopIconSolid,
  "thin": ShopIconThin,
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopVariants[variant as keyof typeof ShopVariants]
      ?? ShopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopIcon instead. */
export { ShopIcon as Shop };

const Shop24Variants = {
  "light": Shop24IconLight,
  "regular": Shop24IconRegular,
  "solid": Shop24IconSolid,
  "thin": Shop24IconThin,
};

export const Shop24Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Shop24Variants[variant as keyof typeof Shop24Variants]
      ?? Shop24Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Shop24Icon instead. */
export { Shop24Icon as Shop24 };

const ShopLockVariants = {
  "light": ShopLockIconLight,
  "regular": ShopLockIconRegular,
  "solid": ShopLockIconSolid,
  "thin": ShopLockIconThin,
};

export const ShopLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopLockVariants[variant as keyof typeof ShopLockVariants]
      ?? ShopLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopLockIcon instead. */
export { ShopLockIcon as ShopLock };

const ShopSlashVariants = {
  "light": ShopSlashIconLight,
  "regular": ShopSlashIconRegular,
  "solid": ShopSlashIconSolid,
  "thin": ShopSlashIconThin,
};

export const ShopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopSlashVariants[variant as keyof typeof ShopSlashVariants]
      ?? ShopSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopSlashIcon instead. */
export { ShopSlashIcon as ShopSlash };

const ShortsVariants = {
  "light": ShortsIconLight,
  "regular": ShortsIconRegular,
  "solid": ShortsIconSolid,
  "thin": ShortsIconThin,
};

export const ShortsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShortsVariants[variant as keyof typeof ShortsVariants]
      ?? ShortsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShortsIcon instead. */
export { ShortsIcon as Shorts };

const ShovelVariants = {
  "light": ShovelIconLight,
  "regular": ShovelIconRegular,
  "solid": ShovelIconSolid,
  "thin": ShovelIconThin,
};

export const ShovelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShovelVariants[variant as keyof typeof ShovelVariants]
      ?? ShovelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShovelIcon instead. */
export { ShovelIcon as Shovel };

const ShovelSnowVariants = {
  "light": ShovelSnowIconLight,
  "regular": ShovelSnowIconRegular,
  "solid": ShovelSnowIconSolid,
  "thin": ShovelSnowIconThin,
};

export const ShovelSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShovelSnowVariants[variant as keyof typeof ShovelSnowVariants]
      ?? ShovelSnowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShovelSnowIcon instead. */
export { ShovelSnowIcon as ShovelSnow };

const ShowerVariants = {
  "light": ShowerIconLight,
  "regular": ShowerIconRegular,
  "solid": ShowerIconSolid,
  "thin": ShowerIconThin,
};

export const ShowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShowerVariants[variant as keyof typeof ShowerVariants]
      ?? ShowerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShowerIcon instead. */
export { ShowerIcon as Shower };

const ShowerAltVariants = {
  "light": ShowerAltIconLight,
  "regular": ShowerAltIconRegular,
  "solid": ShowerAltIconSolid,
  "thin": ShowerAltIconThin,
};

export const ShowerAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShowerAltVariants[variant as keyof typeof ShowerAltVariants]
      ?? ShowerAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShowerAltIcon instead. */
export { ShowerAltIcon as ShowerAlt };

const ShredderVariants = {
  "light": ShredderIconLight,
  "regular": ShredderIconRegular,
  "solid": ShredderIconSolid,
  "thin": ShredderIconThin,
};

export const ShredderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShredderVariants[variant as keyof typeof ShredderVariants]
      ?? ShredderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShredderIcon instead. */
export { ShredderIcon as Shredder };

const ShrimpVariants = {
  "light": ShrimpIconLight,
  "regular": ShrimpIconRegular,
  "solid": ShrimpIconSolid,
  "thin": ShrimpIconThin,
};

export const ShrimpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShrimpVariants[variant as keyof typeof ShrimpVariants]
      ?? ShrimpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShrimpIcon instead. */
export { ShrimpIcon as Shrimp };

const ShuttersVariants = {
  "light": ShuttersIconLight,
  "regular": ShuttersIconRegular,
  "solid": ShuttersIconSolid,
  "thin": ShuttersIconThin,
};

export const ShuttersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShuttersVariants[variant as keyof typeof ShuttersVariants]
      ?? ShuttersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShuttersIcon instead. */
export { ShuttersIcon as Shutters };

const ShuttleSpaceVariants = {
  "light": ShuttleSpaceIconLight,
  "regular": ShuttleSpaceIconRegular,
  "solid": ShuttleSpaceIconSolid,
  "thin": ShuttleSpaceIconThin,
};

export const ShuttleSpaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShuttleSpaceVariants[variant as keyof typeof ShuttleSpaceVariants]
      ?? ShuttleSpaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShuttleSpaceIcon instead. */
export { ShuttleSpaceIcon as ShuttleSpace };

const ShuttleSpaceVerticalVariants = {
  "light": ShuttleSpaceVerticalIconLight,
  "regular": ShuttleSpaceVerticalIconRegular,
  "solid": ShuttleSpaceVerticalIconSolid,
  "thin": ShuttleSpaceVerticalIconThin,
};

export const ShuttleSpaceVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShuttleSpaceVerticalVariants[variant as keyof typeof ShuttleSpaceVerticalVariants]
      ?? ShuttleSpaceVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShuttleSpaceVerticalIcon instead. */
export { ShuttleSpaceVerticalIcon as ShuttleSpaceVertical };

const ShuttleVanVariants = {
  "light": ShuttleVanIconLight,
  "regular": ShuttleVanIconRegular,
  "solid": ShuttleVanIconSolid,
  "thin": ShuttleVanIconThin,
};

export const ShuttleVanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShuttleVanVariants[variant as keyof typeof ShuttleVanVariants]
      ?? ShuttleVanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShuttleVanIcon instead. */
export { ShuttleVanIcon as ShuttleVan };

const ShuttlecockVariants = {
  "light": ShuttlecockIconLight,
  "regular": ShuttlecockIconRegular,
  "solid": ShuttlecockIconSolid,
  "thin": ShuttlecockIconThin,
};

export const ShuttlecockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShuttlecockVariants[variant as keyof typeof ShuttlecockVariants]
      ?? ShuttlecockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShuttlecockIcon instead. */
export { ShuttlecockIcon as Shuttlecock };

const SickleVariants = {
  "light": SickleIconLight,
  "regular": SickleIconRegular,
  "solid": SickleIconSolid,
  "thin": SickleIconThin,
};

export const SickleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SickleVariants[variant as keyof typeof SickleVariants]
      ?? SickleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SickleIcon instead. */
export { SickleIcon as Sickle };

const SidebarVariants = {
  "light": SidebarIconLight,
  "regular": SidebarIconRegular,
  "solid": SidebarIconSolid,
  "thin": SidebarIconThin,
};

export const SidebarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SidebarVariants[variant as keyof typeof SidebarVariants]
      ?? SidebarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SidebarIcon instead. */
export { SidebarIcon as Sidebar };

const SidebarFlipVariants = {
  "light": SidebarFlipIconLight,
  "regular": SidebarFlipIconRegular,
  "solid": SidebarFlipIconSolid,
  "thin": SidebarFlipIconThin,
};

export const SidebarFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SidebarFlipVariants[variant as keyof typeof SidebarFlipVariants]
      ?? SidebarFlipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SidebarFlipIcon instead. */
export { SidebarFlipIcon as SidebarFlip };

const SigmaVariants = {
  "light": SigmaIconLight,
  "regular": SigmaIconRegular,
  "solid": SigmaIconSolid,
  "thin": SigmaIconThin,
};

export const SigmaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SigmaVariants[variant as keyof typeof SigmaVariants]
      ?? SigmaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SigmaIcon instead. */
export { SigmaIcon as Sigma };

const SignVariants = {
  "light": SignIconLight,
  "regular": SignIconRegular,
  "solid": SignIconSolid,
  "thin": SignIconThin,
};

export const SignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignVariants[variant as keyof typeof SignVariants]
      ?? SignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignIcon instead. */
export { SignIcon as Sign };

const SignPostVariants = {
  "light": SignPostIconLight,
  "regular": SignPostIconRegular,
  "solid": SignPostIconSolid,
  "thin": SignPostIconThin,
};

export const SignPostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignPostVariants[variant as keyof typeof SignPostVariants]
      ?? SignPostVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignPostIcon instead. */
export { SignPostIcon as SignPost };

const SignPostsVariants = {
  "light": SignPostsIconLight,
  "regular": SignPostsIconRegular,
  "solid": SignPostsIconSolid,
  "thin": SignPostsIconThin,
};

export const SignPostsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignPostsVariants[variant as keyof typeof SignPostsVariants]
      ?? SignPostsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignPostsIcon instead. */
export { SignPostsIcon as SignPosts };

const SignPostsWrenchVariants = {
  "light": SignPostsWrenchIconLight,
  "regular": SignPostsWrenchIconRegular,
  "solid": SignPostsWrenchIconSolid,
  "thin": SignPostsWrenchIconThin,
};

export const SignPostsWrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignPostsWrenchVariants[variant as keyof typeof SignPostsWrenchVariants]
      ?? SignPostsWrenchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignPostsWrenchIcon instead. */
export { SignPostsWrenchIcon as SignPostsWrench };

const SignalVariants = {
  "light": SignalIconLight,
  "regular": SignalIconRegular,
  "solid": SignalIconSolid,
  "thin": SignalIconThin,
};

export const SignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalVariants[variant as keyof typeof SignalVariants]
      ?? SignalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalIcon instead. */
export { SignalIcon as Signal };

const Signal1Variants = {
  "light": Signal1IconLight,
  "regular": Signal1IconRegular,
  "solid": Signal1IconSolid,
  "thin": Signal1IconThin,
};

export const Signal1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal1Variants[variant as keyof typeof Signal1Variants]
      ?? Signal1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal1Icon instead. */
export { Signal1Icon as Signal1 };

const Signal2Variants = {
  "light": Signal2IconLight,
  "regular": Signal2IconRegular,
  "solid": Signal2IconSolid,
  "thin": Signal2IconThin,
};

export const Signal2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal2Variants[variant as keyof typeof Signal2Variants]
      ?? Signal2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal2Icon instead. */
export { Signal2Icon as Signal2 };

const Signal3Variants = {
  "light": Signal3IconLight,
  "regular": Signal3IconRegular,
  "solid": Signal3IconSolid,
  "thin": Signal3IconThin,
};

export const Signal3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal3Variants[variant as keyof typeof Signal3Variants]
      ?? Signal3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal3Icon instead. */
export { Signal3Icon as Signal3 };

const Signal4Variants = {
  "light": Signal4IconLight,
  "regular": Signal4IconRegular,
  "solid": Signal4IconSolid,
  "thin": Signal4IconThin,
};

export const Signal4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal4Variants[variant as keyof typeof Signal4Variants]
      ?? Signal4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal4Icon instead. */
export { Signal4Icon as Signal4 };

const SignalAltVariants = {
  "light": SignalAltIconLight,
  "regular": SignalAltIconRegular,
  "solid": SignalAltIconSolid,
  "thin": SignalAltIconThin,
};

export const SignalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltVariants[variant as keyof typeof SignalAltVariants]
      ?? SignalAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltIcon instead. */
export { SignalAltIcon as SignalAlt };

const SignalAlt1Variants = {
  "light": SignalAlt1IconLight,
  "regular": SignalAlt1IconRegular,
  "solid": SignalAlt1IconSolid,
  "thin": SignalAlt1IconThin,
};

export const SignalAlt1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt1Variants[variant as keyof typeof SignalAlt1Variants]
      ?? SignalAlt1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt1Icon instead. */
export { SignalAlt1Icon as SignalAlt1 };

const SignalAlt2Variants = {
  "light": SignalAlt2IconLight,
  "regular": SignalAlt2IconRegular,
  "solid": SignalAlt2IconSolid,
  "thin": SignalAlt2IconThin,
};

export const SignalAlt2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt2Variants[variant as keyof typeof SignalAlt2Variants]
      ?? SignalAlt2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt2Icon instead. */
export { SignalAlt2Icon as SignalAlt2 };

const SignalAlt3Variants = {
  "light": SignalAlt3IconLight,
  "regular": SignalAlt3IconRegular,
  "solid": SignalAlt3IconSolid,
  "thin": SignalAlt3IconThin,
};

export const SignalAlt3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt3Variants[variant as keyof typeof SignalAlt3Variants]
      ?? SignalAlt3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt3Icon instead. */
export { SignalAlt3Icon as SignalAlt3 };

const SignalAltSlashVariants = {
  "light": SignalAltSlashIconLight,
  "regular": SignalAltSlashIconRegular,
  "solid": SignalAltSlashIconSolid,
  "thin": SignalAltSlashIconThin,
};

export const SignalAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltSlashVariants[variant as keyof typeof SignalAltSlashVariants]
      ?? SignalAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltSlashIcon instead. */
export { SignalAltSlashIcon as SignalAltSlash };

const SignalSlashVariants = {
  "light": SignalSlashIconLight,
  "regular": SignalSlashIconRegular,
  "solid": SignalSlashIconSolid,
  "thin": SignalSlashIconThin,
};

export const SignalSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalSlashVariants[variant as keyof typeof SignalSlashVariants]
      ?? SignalSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalSlashIcon instead. */
export { SignalSlashIcon as SignalSlash };

const SignalStreamVariants = {
  "light": SignalStreamIconLight,
  "regular": SignalStreamIconRegular,
  "solid": SignalStreamIconSolid,
  "thin": SignalStreamIconThin,
};

export const SignalStreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalStreamVariants[variant as keyof typeof SignalStreamVariants]
      ?? SignalStreamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalStreamIcon instead. */
export { SignalStreamIcon as SignalStream };

const SignalStreamSlashVariants = {
  "light": SignalStreamSlashIconLight,
  "regular": SignalStreamSlashIconRegular,
  "solid": SignalStreamSlashIconSolid,
  "thin": SignalStreamSlashIconThin,
};

export const SignalStreamSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalStreamSlashVariants[variant as keyof typeof SignalStreamSlashVariants]
      ?? SignalStreamSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalStreamSlashIcon instead. */
export { SignalStreamSlashIcon as SignalStreamSlash };

const SignaporeDollarSignVariants = {
  "light": SignaporeDollarSignIconLight,
  "regular": SignaporeDollarSignIconRegular,
  "solid": SignaporeDollarSignIconSolid,
  "thin": SignaporeDollarSignIconThin,
};

export const SignaporeDollarSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignaporeDollarSignVariants[variant as keyof typeof SignaporeDollarSignVariants]
      ?? SignaporeDollarSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignaporeDollarSignIcon instead. */
export { SignaporeDollarSignIcon as SignaporeDollarSign };

const SignatureVariants = {
  "light": SignatureIconLight,
  "regular": SignatureIconRegular,
  "solid": SignatureIconSolid,
  "thin": SignatureIconThin,
};

export const SignatureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignatureVariants[variant as keyof typeof SignatureVariants]
      ?? SignatureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignatureIcon instead. */
export { SignatureIcon as Signature };

const SignatureLockVariants = {
  "light": SignatureLockIconLight,
  "regular": SignatureLockIconRegular,
  "solid": SignatureLockIconSolid,
  "thin": SignatureLockIconThin,
};

export const SignatureLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignatureLockVariants[variant as keyof typeof SignatureLockVariants]
      ?? SignatureLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignatureLockIcon instead. */
export { SignatureLockIcon as SignatureLock };

const SignatureSlashVariants = {
  "light": SignatureSlashIconLight,
  "regular": SignatureSlashIconRegular,
  "solid": SignatureSlashIconSolid,
  "thin": SignatureSlashIconThin,
};

export const SignatureSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignatureSlashVariants[variant as keyof typeof SignatureSlashVariants]
      ?? SignatureSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignatureSlashIcon instead. */
export { SignatureSlashIcon as SignatureSlash };

const SimCardVariants = {
  "light": SimCardIconLight,
  "regular": SimCardIconRegular,
  "solid": SimCardIconSolid,
  "thin": SimCardIconThin,
};

export const SimCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SimCardVariants[variant as keyof typeof SimCardVariants]
      ?? SimCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SimCardIcon instead. */
export { SimCardIcon as SimCard };

const SimCardsVariants = {
  "light": SimCardsIconLight,
  "regular": SimCardsIconRegular,
  "solid": SimCardsIconSolid,
  "thin": SimCardsIconThin,
};

export const SimCardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SimCardsVariants[variant as keyof typeof SimCardsVariants]
      ?? SimCardsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SimCardsIcon instead. */
export { SimCardsIcon as SimCards };

const SingleQuoteLeftVariants = {
  "light": SingleQuoteLeftIconLight,
  "regular": SingleQuoteLeftIconRegular,
  "solid": SingleQuoteLeftIconSolid,
  "thin": SingleQuoteLeftIconThin,
};

export const SingleQuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SingleQuoteLeftVariants[variant as keyof typeof SingleQuoteLeftVariants]
      ?? SingleQuoteLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SingleQuoteLeftIcon instead. */
export { SingleQuoteLeftIcon as SingleQuoteLeft };

const SingleQuoteRightVariants = {
  "light": SingleQuoteRightIconLight,
  "regular": SingleQuoteRightIconRegular,
  "solid": SingleQuoteRightIconSolid,
  "thin": SingleQuoteRightIconThin,
};

export const SingleQuoteRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SingleQuoteRightVariants[variant as keyof typeof SingleQuoteRightVariants]
      ?? SingleQuoteRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SingleQuoteRightIcon instead. */
export { SingleQuoteRightIcon as SingleQuoteRight };

const SinkVariants = {
  "light": SinkIconLight,
  "regular": SinkIconRegular,
  "solid": SinkIconSolid,
  "thin": SinkIconThin,
};

export const SinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SinkVariants[variant as keyof typeof SinkVariants]
      ?? SinkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SinkIcon instead. */
export { SinkIcon as Sink };

const SirenVariants = {
  "light": SirenIconLight,
  "regular": SirenIconRegular,
  "solid": SirenIconSolid,
  "thin": SirenIconThin,
};

export const SirenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SirenVariants[variant as keyof typeof SirenVariants]
      ?? SirenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SirenIcon instead. */
export { SirenIcon as Siren };

const SirenOnVariants = {
  "light": SirenOnIconLight,
  "regular": SirenOnIconRegular,
  "solid": SirenOnIconSolid,
  "thin": SirenOnIconThin,
};

export const SirenOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SirenOnVariants[variant as keyof typeof SirenOnVariants]
      ?? SirenOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SirenOnIcon instead. */
export { SirenOnIcon as SirenOn };

const SitemapVariants = {
  "light": SitemapIconLight,
  "regular": SitemapIconRegular,
  "solid": SitemapIconSolid,
  "thin": SitemapIconThin,
};

export const SitemapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SitemapVariants[variant as keyof typeof SitemapVariants]
      ?? SitemapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SitemapIcon instead. */
export { SitemapIcon as Sitemap };

const SkeletonVariants = {
  "light": SkeletonIconLight,
  "regular": SkeletonIconRegular,
  "solid": SkeletonIconSolid,
  "thin": SkeletonIconThin,
};

export const SkeletonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkeletonVariants[variant as keyof typeof SkeletonVariants]
      ?? SkeletonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkeletonIcon instead. */
export { SkeletonIcon as Skeleton };

const SkeletonRibsVariants = {
  "light": SkeletonRibsIconLight,
  "regular": SkeletonRibsIconRegular,
  "solid": SkeletonRibsIconSolid,
  "thin": SkeletonRibsIconThin,
};

export const SkeletonRibsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkeletonRibsVariants[variant as keyof typeof SkeletonRibsVariants]
      ?? SkeletonRibsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkeletonRibsIcon instead. */
export { SkeletonRibsIcon as SkeletonRibs };

const SkiBootVariants = {
  "light": SkiBootIconLight,
  "regular": SkiBootIconRegular,
  "solid": SkiBootIconSolid,
  "thin": SkiBootIconThin,
};

export const SkiBootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkiBootVariants[variant as keyof typeof SkiBootVariants]
      ?? SkiBootVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkiBootIcon instead. */
export { SkiBootIcon as SkiBoot };

const SkiBootSkiVariants = {
  "light": SkiBootSkiIconLight,
  "regular": SkiBootSkiIconRegular,
  "solid": SkiBootSkiIconSolid,
  "thin": SkiBootSkiIconThin,
};

export const SkiBootSkiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkiBootSkiVariants[variant as keyof typeof SkiBootSkiVariants]
      ?? SkiBootSkiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkiBootSkiIcon instead. */
export { SkiBootSkiIcon as SkiBootSki };

const SkullVariants = {
  "light": SkullIconLight,
  "regular": SkullIconRegular,
  "solid": SkullIconSolid,
  "thin": SkullIconThin,
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullVariants[variant as keyof typeof SkullVariants]
      ?? SkullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullIcon instead. */
export { SkullIcon as Skull };

const SkullCowVariants = {
  "light": SkullCowIconLight,
  "regular": SkullCowIconRegular,
  "solid": SkullCowIconSolid,
  "thin": SkullCowIconThin,
};

export const SkullCowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullCowVariants[variant as keyof typeof SkullCowVariants]
      ?? SkullCowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullCowIcon instead. */
export { SkullCowIcon as SkullCow };

const SkullCrossbonesVariants = {
  "light": SkullCrossbonesIconLight,
  "regular": SkullCrossbonesIconRegular,
  "solid": SkullCrossbonesIconSolid,
  "thin": SkullCrossbonesIconThin,
};

export const SkullCrossbonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullCrossbonesVariants[variant as keyof typeof SkullCrossbonesVariants]
      ?? SkullCrossbonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullCrossbonesIcon instead. */
export { SkullCrossbonesIcon as SkullCrossbones };

const SlashVariants = {
  "light": SlashIconLight,
  "regular": SlashIconRegular,
  "solid": SlashIconSolid,
  "thin": SlashIconThin,
};

export const SlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlashVariants[variant as keyof typeof SlashVariants]
      ?? SlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlashIcon instead. */
export { SlashIcon as Slash };

const SlashBackVariants = {
  "light": SlashBackIconLight,
  "regular": SlashBackIconRegular,
  "solid": SlashBackIconSolid,
  "thin": SlashBackIconThin,
};

export const SlashBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlashBackVariants[variant as keyof typeof SlashBackVariants]
      ?? SlashBackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlashBackIcon instead. */
export { SlashBackIcon as SlashBack };

const SlashForwardVariants = {
  "light": SlashForwardIconLight,
  "regular": SlashForwardIconRegular,
  "solid": SlashForwardIconSolid,
  "thin": SlashForwardIconThin,
};

export const SlashForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlashForwardVariants[variant as keyof typeof SlashForwardVariants]
      ?? SlashForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlashForwardIcon instead. */
export { SlashForwardIcon as SlashForward };

const SleighVariants = {
  "light": SleighIconLight,
  "regular": SleighIconRegular,
  "solid": SleighIconSolid,
  "thin": SleighIconThin,
};

export const SleighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SleighVariants[variant as keyof typeof SleighVariants]
      ?? SleighVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SleighIcon instead. */
export { SleighIcon as Sleigh };

const SliderVariants = {
  "light": SliderIconLight,
  "regular": SliderIconRegular,
  "solid": SliderIconSolid,
  "thin": SliderIconThin,
};

export const SliderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SliderVariants[variant as keyof typeof SliderVariants]
      ?? SliderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SliderIcon instead. */
export { SliderIcon as Slider };

const SliderCircleVariants = {
  "light": SliderCircleIconLight,
  "regular": SliderCircleIconRegular,
  "solid": SliderCircleIconSolid,
  "thin": SliderCircleIconThin,
};

export const SliderCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SliderCircleVariants[variant as keyof typeof SliderCircleVariants]
      ?? SliderCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SliderCircleIcon instead. */
export { SliderCircleIcon as SliderCircle };

const SlidersVariants = {
  "light": SlidersIconLight,
  "regular": SlidersIconRegular,
  "solid": SlidersIconSolid,
  "thin": SlidersIconThin,
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVariants[variant as keyof typeof SlidersVariants]
      ?? SlidersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersIcon instead. */
export { SlidersIcon as Sliders };

const SlidersHSquareVariants = {
  "light": SlidersHSquareIconLight,
  "regular": SlidersHSquareIconRegular,
  "solid": SlidersHSquareIconSolid,
  "thin": SlidersHSquareIconThin,
};

export const SlidersHSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersHSquareVariants[variant as keyof typeof SlidersHSquareVariants]
      ?? SlidersHSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersHSquareIcon instead. */
export { SlidersHSquareIcon as SlidersHSquare };

const SlidersSimpleVariants = {
  "light": SlidersSimpleIconLight,
  "regular": SlidersSimpleIconRegular,
  "solid": SlidersSimpleIconSolid,
  "thin": SlidersSimpleIconThin,
};

export const SlidersSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersSimpleVariants[variant as keyof typeof SlidersSimpleVariants]
      ?? SlidersSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersSimpleIcon instead. */
export { SlidersSimpleIcon as SlidersSimple };

const SlidersUpVariants = {
  "light": SlidersUpIconLight,
  "regular": SlidersUpIconRegular,
  "solid": SlidersUpIconSolid,
  "thin": SlidersUpIconThin,
};

export const SlidersUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersUpVariants[variant as keyof typeof SlidersUpVariants]
      ?? SlidersUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersUpIcon instead. */
export { SlidersUpIcon as SlidersUp };

const SlidersVSquareVariants = {
  "light": SlidersVSquareIconLight,
  "regular": SlidersVSquareIconRegular,
  "solid": SlidersVSquareIconSolid,
  "thin": SlidersVSquareIconThin,
};

export const SlidersVSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVSquareVariants[variant as keyof typeof SlidersVSquareVariants]
      ?? SlidersVSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersVSquareIcon instead. */
export { SlidersVSquareIcon as SlidersVSquare };

const SlotMachineVariants = {
  "light": SlotMachineIconLight,
  "regular": SlotMachineIconRegular,
  "solid": SlotMachineIconSolid,
  "thin": SlotMachineIconThin,
};

export const SlotMachineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlotMachineVariants[variant as keyof typeof SlotMachineVariants]
      ?? SlotMachineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlotMachineIcon instead. */
export { SlotMachineIcon as SlotMachine };

const SmogVariants = {
  "light": SmogIconLight,
  "regular": SmogIconRegular,
  "solid": SmogIconSolid,
  "thin": SmogIconThin,
};

export const SmogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SmogVariants[variant as keyof typeof SmogVariants]
      ?? SmogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SmogIcon instead. */
export { SmogIcon as Smog };

const SmokeVariants = {
  "light": SmokeIconLight,
  "regular": SmokeIconRegular,
  "solid": SmokeIconSolid,
  "thin": SmokeIconThin,
};

export const SmokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SmokeVariants[variant as keyof typeof SmokeVariants]
      ?? SmokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SmokeIcon instead. */
export { SmokeIcon as Smoke };

const SmokingVariants = {
  "light": SmokingIconLight,
  "regular": SmokingIconRegular,
  "solid": SmokingIconSolid,
  "thin": SmokingIconThin,
};

export const SmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SmokingVariants[variant as keyof typeof SmokingVariants]
      ?? SmokingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SmokingIcon instead. */
export { SmokingIcon as Smoking };

const SnakeVariants = {
  "light": SnakeIconLight,
  "regular": SnakeIconRegular,
  "solid": SnakeIconSolid,
  "thin": SnakeIconThin,
};

export const SnakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnakeVariants[variant as keyof typeof SnakeVariants]
      ?? SnakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnakeIcon instead. */
export { SnakeIcon as Snake };

const SneakerVariants = {
  "light": SneakerIconLight,
  "regular": SneakerIconRegular,
  "solid": SneakerIconSolid,
  "thin": SneakerIconThin,
};

export const SneakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SneakerVariants[variant as keyof typeof SneakerVariants]
      ?? SneakerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SneakerIcon instead. */
export { SneakerIcon as Sneaker };

const SneakerRunningVariants = {
  "light": SneakerRunningIconLight,
  "regular": SneakerRunningIconRegular,
  "solid": SneakerRunningIconSolid,
  "thin": SneakerRunningIconThin,
};

export const SneakerRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SneakerRunningVariants[variant as keyof typeof SneakerRunningVariants]
      ?? SneakerRunningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SneakerRunningIcon instead. */
export { SneakerRunningIcon as SneakerRunning };

const SnoozeVariants = {
  "light": SnoozeIconLight,
  "regular": SnoozeIconRegular,
  "solid": SnoozeIconSolid,
  "thin": SnoozeIconThin,
};

export const SnoozeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnoozeVariants[variant as keyof typeof SnoozeVariants]
      ?? SnoozeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnoozeIcon instead. */
export { SnoozeIcon as Snooze };

const SnowBlowingVariants = {
  "light": SnowBlowingIconLight,
  "regular": SnowBlowingIconRegular,
  "solid": SnowBlowingIconSolid,
  "thin": SnowBlowingIconThin,
};

export const SnowBlowingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowBlowingVariants[variant as keyof typeof SnowBlowingVariants]
      ?? SnowBlowingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowBlowingIcon instead. */
export { SnowBlowingIcon as SnowBlowing };

const SnowflakeVariants = {
  "light": SnowflakeIconLight,
  "regular": SnowflakeIconRegular,
  "solid": SnowflakeIconSolid,
  "thin": SnowflakeIconThin,
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeVariants[variant as keyof typeof SnowflakeVariants]
      ?? SnowflakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeIcon instead. */
export { SnowflakeIcon as Snowflake };

const SnowflakeDropletsVariants = {
  "light": SnowflakeDropletsIconLight,
  "regular": SnowflakeDropletsIconRegular,
  "solid": SnowflakeDropletsIconSolid,
  "thin": SnowflakeDropletsIconThin,
};

export const SnowflakeDropletsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeDropletsVariants[variant as keyof typeof SnowflakeDropletsVariants]
      ?? SnowflakeDropletsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeDropletsIcon instead. */
export { SnowflakeDropletsIcon as SnowflakeDroplets };

const SnowflakesVariants = {
  "light": SnowflakesIconLight,
  "regular": SnowflakesIconRegular,
  "solid": SnowflakesIconSolid,
  "thin": SnowflakesIconThin,
};

export const SnowflakesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakesVariants[variant as keyof typeof SnowflakesVariants]
      ?? SnowflakesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakesIcon instead. */
export { SnowflakesIcon as Snowflakes };

const SnowmanVariants = {
  "light": SnowmanIconLight,
  "regular": SnowmanIconRegular,
  "solid": SnowmanIconSolid,
  "thin": SnowmanIconThin,
};

export const SnowmanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowmanVariants[variant as keyof typeof SnowmanVariants]
      ?? SnowmanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowmanIcon instead. */
export { SnowmanIcon as Snowman };

const SnowmobileBlankVariants = {
  "light": SnowmobileBlankIconLight,
  "regular": SnowmobileBlankIconRegular,
  "solid": SnowmobileBlankIconSolid,
  "thin": SnowmobileBlankIconThin,
};

export const SnowmobileBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowmobileBlankVariants[variant as keyof typeof SnowmobileBlankVariants]
      ?? SnowmobileBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowmobileBlankIcon instead. */
export { SnowmobileBlankIcon as SnowmobileBlank };

const SnowplowVariants = {
  "light": SnowplowIconLight,
  "regular": SnowplowIconRegular,
  "solid": SnowplowIconSolid,
  "thin": SnowplowIconThin,
};

export const SnowplowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowplowVariants[variant as keyof typeof SnowplowVariants]
      ?? SnowplowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowplowIcon instead. */
export { SnowplowIcon as Snowplow };

const SoapVariants = {
  "light": SoapIconLight,
  "regular": SoapIconRegular,
  "solid": SoapIconSolid,
  "thin": SoapIconThin,
};

export const SoapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SoapVariants[variant as keyof typeof SoapVariants]
      ?? SoapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SoapIcon instead. */
export { SoapIcon as Soap };

const SocksVariants = {
  "light": SocksIconLight,
  "regular": SocksIconRegular,
  "solid": SocksIconSolid,
  "thin": SocksIconThin,
};

export const SocksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SocksVariants[variant as keyof typeof SocksVariants]
      ?? SocksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SocksIcon instead. */
export { SocksIcon as Socks };

const SolarPanelVariants = {
  "light": SolarPanelIconLight,
  "regular": SolarPanelIconRegular,
  "solid": SolarPanelIconSolid,
  "thin": SolarPanelIconThin,
};

export const SolarPanelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SolarPanelVariants[variant as keyof typeof SolarPanelVariants]
      ?? SolarPanelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SolarPanelIcon instead. */
export { SolarPanelIcon as SolarPanel };

const SolarSystemVariants = {
  "light": SolarSystemIconLight,
  "regular": SolarSystemIconRegular,
  "solid": SolarSystemIconSolid,
  "thin": SolarSystemIconThin,
};

export const SolarSystemIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SolarSystemVariants[variant as keyof typeof SolarSystemVariants]
      ?? SolarSystemVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SolarSystemIcon instead. */
export { SolarSystemIcon as SolarSystem };

const SortVariants = {
  "light": SortIconLight,
  "regular": SortIconRegular,
  "solid": SortIconSolid,
  "thin": SortIconThin,
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortVariants[variant as keyof typeof SortVariants]
      ?? SortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortIcon instead. */
export { SortIcon as Sort };

const SortAscVariants = {
  "light": SortAscIconLight,
  "regular": SortAscIconRegular,
  "solid": SortAscIconSolid,
  "thin": SortAscIconThin,
};

export const SortAscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortAscVariants[variant as keyof typeof SortAscVariants]
      ?? SortAscVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortAscIcon instead. */
export { SortAscIcon as SortAsc };

const SortDescVariants = {
  "light": SortDescIconLight,
  "regular": SortDescIconRegular,
  "solid": SortDescIconSolid,
  "thin": SortDescIconThin,
};

export const SortDescIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortDescVariants[variant as keyof typeof SortDescVariants]
      ?? SortDescVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortDescIcon instead. */
export { SortDescIcon as SortDesc };

const SpaceStationMoonVariants = {
  "light": SpaceStationMoonIconLight,
  "regular": SpaceStationMoonIconRegular,
  "solid": SpaceStationMoonIconSolid,
  "thin": SpaceStationMoonIconThin,
};

export const SpaceStationMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpaceStationMoonVariants[variant as keyof typeof SpaceStationMoonVariants]
      ?? SpaceStationMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpaceStationMoonIcon instead. */
export { SpaceStationMoonIcon as SpaceStationMoon };

const SpaceStationMoonAltVariants = {
  "light": SpaceStationMoonAltIconLight,
  "regular": SpaceStationMoonAltIconRegular,
  "solid": SpaceStationMoonAltIconSolid,
  "thin": SpaceStationMoonAltIconThin,
};

export const SpaceStationMoonAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpaceStationMoonAltVariants[variant as keyof typeof SpaceStationMoonAltVariants]
      ?? SpaceStationMoonAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpaceStationMoonAltIcon instead. */
export { SpaceStationMoonAltIcon as SpaceStationMoonAlt };

const SpadeVariants = {
  "light": SpadeIconLight,
  "regular": SpadeIconRegular,
  "solid": SpadeIconSolid,
  "thin": SpadeIconThin,
};

export const SpadeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpadeVariants[variant as keyof typeof SpadeVariants]
      ?? SpadeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpadeIcon instead. */
export { SpadeIcon as Spade };

const SparkleVariants = {
  "light": SparkleIconLight,
  "regular": SparkleIconRegular,
  "solid": SparkleIconSolid,
  "thin": SparkleIconThin,
};

export const SparkleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SparkleVariants[variant as keyof typeof SparkleVariants]
      ?? SparkleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SparkleIcon instead. */
export { SparkleIcon as Sparkle };

const SparklesVariants = {
  "light": SparklesIconLight,
  "regular": SparklesIconRegular,
  "solid": SparklesIconSolid,
  "thin": SparklesIconThin,
};

export const SparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SparklesVariants[variant as keyof typeof SparklesVariants]
      ?? SparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SparklesIcon instead. */
export { SparklesIcon as Sparkles };

const SpeakerVariants = {
  "light": SpeakerIconLight,
  "regular": SpeakerIconRegular,
  "solid": SpeakerIconSolid,
  "thin": SpeakerIconThin,
};

export const SpeakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpeakerVariants[variant as keyof typeof SpeakerVariants]
      ?? SpeakerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpeakerIcon instead. */
export { SpeakerIcon as Speaker };

const SpeakersVariants = {
  "light": SpeakersIconLight,
  "regular": SpeakersIconRegular,
  "solid": SpeakersIconSolid,
  "thin": SpeakersIconThin,
};

export const SpeakersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpeakersVariants[variant as keyof typeof SpeakersVariants]
      ?? SpeakersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpeakersIcon instead. */
export { SpeakersIcon as Speakers };

const SpellCheckVariants = {
  "light": SpellCheckIconLight,
  "regular": SpellCheckIconRegular,
  "solid": SpellCheckIconSolid,
  "thin": SpellCheckIconThin,
};

export const SpellCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpellCheckVariants[variant as keyof typeof SpellCheckVariants]
      ?? SpellCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpellCheckIcon instead. */
export { SpellCheckIcon as SpellCheck };

const SpiderVariants = {
  "light": SpiderIconLight,
  "regular": SpiderIconRegular,
  "solid": SpiderIconSolid,
  "thin": SpiderIconThin,
};

export const SpiderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpiderVariants[variant as keyof typeof SpiderVariants]
      ?? SpiderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpiderIcon instead. */
export { SpiderIcon as Spider };

const SpiderBlackWidowVariants = {
  "light": SpiderBlackWidowIconLight,
  "regular": SpiderBlackWidowIconRegular,
  "solid": SpiderBlackWidowIconSolid,
  "thin": SpiderBlackWidowIconThin,
};

export const SpiderBlackWidowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpiderBlackWidowVariants[variant as keyof typeof SpiderBlackWidowVariants]
      ?? SpiderBlackWidowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpiderBlackWidowIcon instead. */
export { SpiderBlackWidowIcon as SpiderBlackWidow };

const SpiderWebVariants = {
  "light": SpiderWebIconLight,
  "regular": SpiderWebIconRegular,
  "solid": SpiderWebIconSolid,
  "thin": SpiderWebIconThin,
};

export const SpiderWebIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpiderWebVariants[variant as keyof typeof SpiderWebVariants]
      ?? SpiderWebVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpiderWebIcon instead. */
export { SpiderWebIcon as SpiderWeb };

const SpineVariants = {
  "light": SpineIconLight,
  "regular": SpineIconRegular,
  "solid": SpineIconSolid,
  "thin": SpineIconThin,
};

export const SpineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpineVariants[variant as keyof typeof SpineVariants]
      ?? SpineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpineIcon instead. */
export { SpineIcon as Spine };

const SpinnerVariants = {
  "light": SpinnerIconLight,
  "regular": SpinnerIconRegular,
  "solid": SpinnerIconSolid,
  "thin": SpinnerIconThin,
};

export const SpinnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpinnerVariants[variant as keyof typeof SpinnerVariants]
      ?? SpinnerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpinnerIcon instead. */
export { SpinnerIcon as Spinner };

const SpinnerScaleVariants = {
  "light": SpinnerScaleIconLight,
  "regular": SpinnerScaleIconRegular,
  "solid": SpinnerScaleIconSolid,
  "thin": SpinnerScaleIconThin,
};

export const SpinnerScaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpinnerScaleVariants[variant as keyof typeof SpinnerScaleVariants]
      ?? SpinnerScaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpinnerScaleIcon instead. */
export { SpinnerScaleIcon as SpinnerScale };

const SpinnerThirdVariants = {
  "light": SpinnerThirdIconLight,
  "regular": SpinnerThirdIconRegular,
  "solid": SpinnerThirdIconSolid,
  "thin": SpinnerThirdIconThin,
};

export const SpinnerThirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpinnerThirdVariants[variant as keyof typeof SpinnerThirdVariants]
      ?? SpinnerThirdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpinnerThirdIcon instead. */
export { SpinnerThirdIcon as SpinnerThird };

const SpiralVariants = {
  "light": SpiralIconLight,
  "regular": SpiralIconRegular,
  "solid": SpiralIconSolid,
  "thin": SpiralIconThin,
};

export const SpiralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpiralVariants[variant as keyof typeof SpiralVariants]
      ?? SpiralVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpiralIcon instead. */
export { SpiralIcon as Spiral };

const SplitVariants = {
  "light": SplitIconLight,
  "regular": SplitIconRegular,
  "solid": SplitIconSolid,
  "thin": SplitIconThin,
};

export const SplitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SplitVariants[variant as keyof typeof SplitVariants]
      ?? SplitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SplitIcon instead. */
export { SplitIcon as Split };

const SplotchVariants = {
  "light": SplotchIconLight,
  "regular": SplotchIconRegular,
  "solid": SplotchIconSolid,
  "thin": SplotchIconThin,
};

export const SplotchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SplotchVariants[variant as keyof typeof SplotchVariants]
      ?? SplotchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SplotchIcon instead. */
export { SplotchIcon as Splotch };

const SpoonVariants = {
  "light": SpoonIconLight,
  "regular": SpoonIconRegular,
  "solid": SpoonIconSolid,
  "thin": SpoonIconThin,
};

export const SpoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpoonVariants[variant as keyof typeof SpoonVariants]
      ?? SpoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpoonIcon instead. */
export { SpoonIcon as Spoon };

const SportsballVariants = {
  "light": SportsballIconLight,
  "regular": SportsballIconRegular,
  "solid": SportsballIconSolid,
  "thin": SportsballIconThin,
};

export const SportsballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SportsballVariants[variant as keyof typeof SportsballVariants]
      ?? SportsballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SportsballIcon instead. */
export { SportsballIcon as Sportsball };

const SprayCanVariants = {
  "light": SprayCanIconLight,
  "regular": SprayCanIconRegular,
  "solid": SprayCanIconSolid,
  "thin": SprayCanIconThin,
};

export const SprayCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SprayCanVariants[variant as keyof typeof SprayCanVariants]
      ?? SprayCanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SprayCanIcon instead. */
export { SprayCanIcon as SprayCan };

const SprinklerVariants = {
  "light": SprinklerIconLight,
  "regular": SprinklerIconRegular,
  "solid": SprinklerIconSolid,
  "thin": SprinklerIconThin,
};

export const SprinklerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SprinklerVariants[variant as keyof typeof SprinklerVariants]
      ?? SprinklerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SprinklerIcon instead. */
export { SprinklerIcon as Sprinkler };

const SprinklerCeilingVariants = {
  "light": SprinklerCeilingIconLight,
  "regular": SprinklerCeilingIconRegular,
  "solid": SprinklerCeilingIconSolid,
  "thin": SprinklerCeilingIconThin,
};

export const SprinklerCeilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SprinklerCeilingVariants[variant as keyof typeof SprinklerCeilingVariants]
      ?? SprinklerCeilingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SprinklerCeilingIcon instead. */
export { SprinklerCeilingIcon as SprinklerCeiling };

const SquareVariants = {
  "light": SquareIconLight,
  "regular": SquareIconRegular,
  "solid": SquareIconSolid,
  "thin": SquareIconThin,
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVariants[variant as keyof typeof SquareVariants]
      ?? SquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIcon instead. */
export { SquareIcon as Square };

const Square0Variants = {
  "light": Square0IconLight,
  "regular": Square0IconRegular,
  "solid": Square0IconSolid,
  "thin": Square0IconThin,
};

export const Square0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square0Variants[variant as keyof typeof Square0Variants]
      ?? Square0Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square0Icon instead. */
export { Square0Icon as Square0 };

const Square1Variants = {
  "light": Square1IconLight,
  "regular": Square1IconRegular,
  "solid": Square1IconSolid,
  "thin": Square1IconThin,
};

export const Square1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square1Variants[variant as keyof typeof Square1Variants]
      ?? Square1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square1Icon instead. */
export { Square1Icon as Square1 };

const Square2Variants = {
  "light": Square2IconLight,
  "regular": Square2IconRegular,
  "solid": Square2IconSolid,
  "thin": Square2IconThin,
};

export const Square2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square2Variants[variant as keyof typeof Square2Variants]
      ?? Square2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square2Icon instead. */
export { Square2Icon as Square2 };

const Square3Variants = {
  "light": Square3IconLight,
  "regular": Square3IconRegular,
  "solid": Square3IconSolid,
  "thin": Square3IconThin,
};

export const Square3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square3Variants[variant as keyof typeof Square3Variants]
      ?? Square3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square3Icon instead. */
export { Square3Icon as Square3 };

const Square4Variants = {
  "light": Square4IconLight,
  "regular": Square4IconRegular,
  "solid": Square4IconSolid,
  "thin": Square4IconThin,
};

export const Square4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square4Variants[variant as keyof typeof Square4Variants]
      ?? Square4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square4Icon instead. */
export { Square4Icon as Square4 };

const Square5Variants = {
  "light": Square5IconLight,
  "regular": Square5IconRegular,
  "solid": Square5IconSolid,
  "thin": Square5IconThin,
};

export const Square5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square5Variants[variant as keyof typeof Square5Variants]
      ?? Square5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square5Icon instead. */
export { Square5Icon as Square5 };

const Square6Variants = {
  "light": Square6IconLight,
  "regular": Square6IconRegular,
  "solid": Square6IconSolid,
  "thin": Square6IconThin,
};

export const Square6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square6Variants[variant as keyof typeof Square6Variants]
      ?? Square6Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square6Icon instead. */
export { Square6Icon as Square6 };

const Square7Variants = {
  "light": Square7IconLight,
  "regular": Square7IconRegular,
  "solid": Square7IconSolid,
  "thin": Square7IconThin,
};

export const Square7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square7Variants[variant as keyof typeof Square7Variants]
      ?? Square7Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square7Icon instead. */
export { Square7Icon as Square7 };

const Square8Variants = {
  "light": Square8IconLight,
  "regular": Square8IconRegular,
  "solid": Square8IconSolid,
  "thin": Square8IconThin,
};

export const Square8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square8Variants[variant as keyof typeof Square8Variants]
      ?? Square8Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square8Icon instead. */
export { Square8Icon as Square8 };

const Square9Variants = {
  "light": Square9IconLight,
  "regular": Square9IconRegular,
  "solid": Square9IconSolid,
  "thin": Square9IconThin,
};

export const Square9Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Square9Variants[variant as keyof typeof Square9Variants]
      ?? Square9Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Square9Icon instead. */
export { Square9Icon as Square9 };

const SquareAVariants = {
  "light": SquareAIconLight,
  "regular": SquareAIconRegular,
  "solid": SquareAIconSolid,
  "thin": SquareAIconThin,
};

export const SquareAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareAVariants[variant as keyof typeof SquareAVariants]
      ?? SquareAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareAIcon instead. */
export { SquareAIcon as SquareA };

const SquareALockVariants = {
  "light": SquareALockIconLight,
  "regular": SquareALockIconRegular,
  "solid": SquareALockIconSolid,
  "thin": SquareALockIconThin,
};

export const SquareALockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareALockVariants[variant as keyof typeof SquareALockVariants]
      ?? SquareALockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareALockIcon instead. */
export { SquareALockIcon as SquareALock };

const SquareAmpersandVariants = {
  "light": SquareAmpersandIconLight,
  "regular": SquareAmpersandIconRegular,
  "solid": SquareAmpersandIconSolid,
  "thin": SquareAmpersandIconThin,
};

export const SquareAmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareAmpersandVariants[variant as keyof typeof SquareAmpersandVariants]
      ?? SquareAmpersandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareAmpersandIcon instead. */
export { SquareAmpersandIcon as SquareAmpersand };

const SquareArrowDownLeftVariants = {
  "light": SquareArrowDownLeftIconLight,
  "regular": SquareArrowDownLeftIconRegular,
  "solid": SquareArrowDownLeftIconSolid,
  "thin": SquareArrowDownLeftIconThin,
};

export const SquareArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareArrowDownLeftVariants[variant as keyof typeof SquareArrowDownLeftVariants]
      ?? SquareArrowDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareArrowDownLeftIcon instead. */
export { SquareArrowDownLeftIcon as SquareArrowDownLeft };

const SquareArrowDownRightVariants = {
  "light": SquareArrowDownRightIconLight,
  "regular": SquareArrowDownRightIconRegular,
  "solid": SquareArrowDownRightIconSolid,
  "thin": SquareArrowDownRightIconThin,
};

export const SquareArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareArrowDownRightVariants[variant as keyof typeof SquareArrowDownRightVariants]
      ?? SquareArrowDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareArrowDownRightIcon instead. */
export { SquareArrowDownRightIcon as SquareArrowDownRight };

const SquareArrowUpLeftVariants = {
  "light": SquareArrowUpLeftIconLight,
  "regular": SquareArrowUpLeftIconRegular,
  "solid": SquareArrowUpLeftIconSolid,
  "thin": SquareArrowUpLeftIconThin,
};

export const SquareArrowUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareArrowUpLeftVariants[variant as keyof typeof SquareArrowUpLeftVariants]
      ?? SquareArrowUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareArrowUpLeftIcon instead. */
export { SquareArrowUpLeftIcon as SquareArrowUpLeft };

const SquareAustralVariants = {
  "light": SquareAustralIconLight,
  "regular": SquareAustralIconRegular,
  "solid": SquareAustralIconSolid,
  "thin": SquareAustralIconThin,
};

export const SquareAustralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareAustralVariants[variant as keyof typeof SquareAustralVariants]
      ?? SquareAustralVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareAustralIcon instead. */
export { SquareAustralIcon as SquareAustral };

const SquareAustralianDollarVariants = {
  "light": SquareAustralianDollarIconLight,
  "regular": SquareAustralianDollarIconRegular,
  "solid": SquareAustralianDollarIconSolid,
  "thin": SquareAustralianDollarIconThin,
};

export const SquareAustralianDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareAustralianDollarVariants[variant as keyof typeof SquareAustralianDollarVariants]
      ?? SquareAustralianDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareAustralianDollarIcon instead. */
export { SquareAustralianDollarIcon as SquareAustralianDollar };

const SquareBVariants = {
  "light": SquareBIconLight,
  "regular": SquareBIconRegular,
  "solid": SquareBIconSolid,
  "thin": SquareBIconThin,
};

export const SquareBIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBVariants[variant as keyof typeof SquareBVariants]
      ?? SquareBVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBIcon instead. */
export { SquareBIcon as SquareB };

const SquareBahtVariants = {
  "light": SquareBahtIconLight,
  "regular": SquareBahtIconRegular,
  "solid": SquareBahtIconSolid,
  "thin": SquareBahtIconThin,
};

export const SquareBahtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBahtVariants[variant as keyof typeof SquareBahtVariants]
      ?? SquareBahtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBahtIcon instead. */
export { SquareBahtIcon as SquareBaht };

const SquareBangladeshiTakaVariants = {
  "light": SquareBangladeshiTakaIconLight,
  "regular": SquareBangladeshiTakaIconRegular,
  "solid": SquareBangladeshiTakaIconSolid,
  "thin": SquareBangladeshiTakaIconThin,
};

export const SquareBangladeshiTakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBangladeshiTakaVariants[variant as keyof typeof SquareBangladeshiTakaVariants]
      ?? SquareBangladeshiTakaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBangladeshiTakaIcon instead. */
export { SquareBangladeshiTakaIcon as SquareBangladeshiTaka };

const SquareBinaryVariants = {
  "light": SquareBinaryIconLight,
  "regular": SquareBinaryIconRegular,
  "solid": SquareBinaryIconSolid,
  "thin": SquareBinaryIconThin,
};

export const SquareBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBinaryVariants[variant as keyof typeof SquareBinaryVariants]
      ?? SquareBinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBinaryIcon instead. */
export { SquareBinaryIcon as SquareBinary };

const SquareBitcoinVariants = {
  "light": SquareBitcoinIconLight,
  "regular": SquareBitcoinIconRegular,
  "solid": SquareBitcoinIconSolid,
  "thin": SquareBitcoinIconThin,
};

export const SquareBitcoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBitcoinVariants[variant as keyof typeof SquareBitcoinVariants]
      ?? SquareBitcoinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBitcoinIcon instead. */
export { SquareBitcoinIcon as SquareBitcoin };

const SquareBoltVariants = {
  "light": SquareBoltIconLight,
  "regular": SquareBoltIconRegular,
  "solid": SquareBoltIconSolid,
  "thin": SquareBoltIconThin,
};

export const SquareBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBoltVariants[variant as keyof typeof SquareBoltVariants]
      ?? SquareBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBoltIcon instead. */
export { SquareBoltIcon as SquareBolt };

const SquareBrazilianRealVariants = {
  "light": SquareBrazilianRealIconLight,
  "regular": SquareBrazilianRealIconRegular,
  "solid": SquareBrazilianRealIconSolid,
  "thin": SquareBrazilianRealIconThin,
};

export const SquareBrazilianRealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareBrazilianRealVariants[variant as keyof typeof SquareBrazilianRealVariants]
      ?? SquareBrazilianRealVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareBrazilianRealIcon instead. */
export { SquareBrazilianRealIcon as SquareBrazilianReal };

const SquareCVariants = {
  "light": SquareCIconLight,
  "regular": SquareCIconRegular,
  "solid": SquareCIconSolid,
  "thin": SquareCIconThin,
};

export const SquareCIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCVariants[variant as keyof typeof SquareCVariants]
      ?? SquareCVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCIcon instead. */
export { SquareCIcon as SquareC };

const SquareCediVariants = {
  "light": SquareCediIconLight,
  "regular": SquareCediIconRegular,
  "solid": SquareCediIconSolid,
  "thin": SquareCediIconThin,
};

export const SquareCediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCediVariants[variant as keyof typeof SquareCediVariants]
      ?? SquareCediVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCediIcon instead. */
export { SquareCediIcon as SquareCedi };

const SquareCentVariants = {
  "light": SquareCentIconLight,
  "regular": SquareCentIconRegular,
  "solid": SquareCentIconSolid,
  "thin": SquareCentIconThin,
};

export const SquareCentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCentVariants[variant as keyof typeof SquareCentVariants]
      ?? SquareCentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCentIcon instead. */
export { SquareCentIcon as SquareCent };

const SquareChfVariants = {
  "light": SquareChfIconLight,
  "regular": SquareChfIconRegular,
  "solid": SquareChfIconSolid,
  "thin": SquareChfIconThin,
};

export const SquareChfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareChfVariants[variant as keyof typeof SquareChfVariants]
      ?? SquareChfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareChfIcon instead. */
export { SquareChfIcon as SquareChf };

const SquareCodeVariants = {
  "light": SquareCodeIconLight,
  "regular": SquareCodeIconRegular,
  "solid": SquareCodeIconSolid,
  "thin": SquareCodeIconThin,
};

export const SquareCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCodeVariants[variant as keyof typeof SquareCodeVariants]
      ?? SquareCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCodeIcon instead. */
export { SquareCodeIcon as SquareCode };

const SquareColonVariants = {
  "light": SquareColonIconLight,
  "regular": SquareColonIconRegular,
  "solid": SquareColonIconSolid,
  "thin": SquareColonIconThin,
};

export const SquareColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareColonVariants[variant as keyof typeof SquareColonVariants]
      ?? SquareColonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareColonIcon instead. */
export { SquareColonIcon as SquareColon };

const SquareCruzeiroVariants = {
  "light": SquareCruzeiroIconLight,
  "regular": SquareCruzeiroIconRegular,
  "solid": SquareCruzeiroIconSolid,
  "thin": SquareCruzeiroIconThin,
};

export const SquareCruzeiroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCruzeiroVariants[variant as keyof typeof SquareCruzeiroVariants]
      ?? SquareCruzeiroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCruzeiroIcon instead. */
export { SquareCruzeiroIcon as SquareCruzeiro };

const SquareCurrencyVariants = {
  "light": SquareCurrencyIconLight,
  "regular": SquareCurrencyIconRegular,
  "solid": SquareCurrencyIconSolid,
  "thin": SquareCurrencyIconThin,
};

export const SquareCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCurrencyVariants[variant as keyof typeof SquareCurrencyVariants]
      ?? SquareCurrencyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCurrencyIcon instead. */
export { SquareCurrencyIcon as SquareCurrency };

const SquareDVariants = {
  "light": SquareDIconLight,
  "regular": SquareDIconRegular,
  "solid": SquareDIconSolid,
  "thin": SquareDIconThin,
};

export const SquareDIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDVariants[variant as keyof typeof SquareDVariants]
      ?? SquareDVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDIcon instead. */
export { SquareDIcon as SquareD };

const SquareDanishKroneVariants = {
  "light": SquareDanishKroneIconLight,
  "regular": SquareDanishKroneIconRegular,
  "solid": SquareDanishKroneIconSolid,
  "thin": SquareDanishKroneIconThin,
};

export const SquareDanishKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDanishKroneVariants[variant as keyof typeof SquareDanishKroneVariants]
      ?? SquareDanishKroneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDanishKroneIcon instead. */
export { SquareDanishKroneIcon as SquareDanishKrone };

const SquareDashedVariants = {
  "light": SquareDashedIconLight,
  "regular": SquareDashedIconRegular,
  "solid": SquareDashedIconSolid,
  "thin": SquareDashedIconThin,
};

export const SquareDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDashedVariants[variant as keyof typeof SquareDashedVariants]
      ?? SquareDashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDashedIcon instead. */
export { SquareDashedIcon as SquareDashed };

const SquareDashedCirclePlusVariants = {
  "light": SquareDashedCirclePlusIconLight,
  "regular": SquareDashedCirclePlusIconRegular,
  "solid": SquareDashedCirclePlusIconSolid,
  "thin": SquareDashedCirclePlusIconThin,
};

export const SquareDashedCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDashedCirclePlusVariants[variant as keyof typeof SquareDashedCirclePlusVariants]
      ?? SquareDashedCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDashedCirclePlusIcon instead. */
export { SquareDashedCirclePlusIcon as SquareDashedCirclePlus };

const SquareDivideVariants = {
  "light": SquareDivideIconLight,
  "regular": SquareDivideIconRegular,
  "solid": SquareDivideIconSolid,
  "thin": SquareDivideIconThin,
};

export const SquareDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDivideVariants[variant as keyof typeof SquareDivideVariants]
      ?? SquareDivideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDivideIcon instead. */
export { SquareDivideIcon as SquareDivide };

const SquareDongVariants = {
  "light": SquareDongIconLight,
  "regular": SquareDongIconRegular,
  "solid": SquareDongIconSolid,
  "thin": SquareDongIconThin,
};

export const SquareDongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDongVariants[variant as keyof typeof SquareDongVariants]
      ?? SquareDongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDongIcon instead. */
export { SquareDongIcon as SquareDong };

const SquareDownLeftVariants = {
  "light": SquareDownLeftIconLight,
  "regular": SquareDownLeftIconRegular,
  "solid": SquareDownLeftIconSolid,
  "thin": SquareDownLeftIconThin,
};

export const SquareDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDownLeftVariants[variant as keyof typeof SquareDownLeftVariants]
      ?? SquareDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDownLeftIcon instead. */
export { SquareDownLeftIcon as SquareDownLeft };

const SquareDownRightVariants = {
  "light": SquareDownRightIconLight,
  "regular": SquareDownRightIconRegular,
  "solid": SquareDownRightIconSolid,
  "thin": SquareDownRightIconThin,
};

export const SquareDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareDownRightVariants[variant as keyof typeof SquareDownRightVariants]
      ?? SquareDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareDownRightIcon instead. */
export { SquareDownRightIcon as SquareDownRight };

const SquareEVariants = {
  "light": SquareEIconLight,
  "regular": SquareEIconRegular,
  "solid": SquareEIconSolid,
  "thin": SquareEIconThin,
};

export const SquareEIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEVariants[variant as keyof typeof SquareEVariants]
      ?? SquareEVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEIcon instead. */
export { SquareEIcon as SquareE };

const SquareEllipsisVariants = {
  "light": SquareEllipsisIconLight,
  "regular": SquareEllipsisIconRegular,
  "solid": SquareEllipsisIconSolid,
  "thin": SquareEllipsisIconThin,
};

export const SquareEllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEllipsisVariants[variant as keyof typeof SquareEllipsisVariants]
      ?? SquareEllipsisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEllipsisIcon instead. */
export { SquareEllipsisIcon as SquareEllipsis };

const SquareEllipsisVerticalVariants = {
  "light": SquareEllipsisVerticalIconLight,
  "regular": SquareEllipsisVerticalIconRegular,
  "solid": SquareEllipsisVerticalIconSolid,
  "thin": SquareEllipsisVerticalIconThin,
};

export const SquareEllipsisVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEllipsisVerticalVariants[variant as keyof typeof SquareEllipsisVerticalVariants]
      ?? SquareEllipsisVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEllipsisVerticalIcon instead. */
export { SquareEllipsisVerticalIcon as SquareEllipsisVertical };

const SquareEqualsVariants = {
  "light": SquareEqualsIconLight,
  "regular": SquareEqualsIconRegular,
  "solid": SquareEqualsIconSolid,
  "thin": SquareEqualsIconThin,
};

export const SquareEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEqualsVariants[variant as keyof typeof SquareEqualsVariants]
      ?? SquareEqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEqualsIcon instead. */
export { SquareEqualsIcon as SquareEquals };

const SquareEuroVariants = {
  "light": SquareEuroIconLight,
  "regular": SquareEuroIconRegular,
  "solid": SquareEuroIconSolid,
  "thin": SquareEuroIconThin,
};

export const SquareEuroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEuroVariants[variant as keyof typeof SquareEuroVariants]
      ?? SquareEuroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEuroIcon instead. */
export { SquareEuroIcon as SquareEuro };

const SquareEurozoneVariants = {
  "light": SquareEurozoneIconLight,
  "regular": SquareEurozoneIconRegular,
  "solid": SquareEurozoneIconSolid,
  "thin": SquareEurozoneIconThin,
};

export const SquareEurozoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareEurozoneVariants[variant as keyof typeof SquareEurozoneVariants]
      ?? SquareEurozoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareEurozoneIcon instead. */
export { SquareEurozoneIcon as SquareEurozone };

const SquareFVariants = {
  "light": SquareFIconLight,
  "regular": SquareFIconRegular,
  "solid": SquareFIconSolid,
  "thin": SquareFIconThin,
};

export const SquareFIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareFVariants[variant as keyof typeof SquareFVariants]
      ?? SquareFVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareFIcon instead. */
export { SquareFIcon as SquareF };

const SquareFlorinVariants = {
  "light": SquareFlorinIconLight,
  "regular": SquareFlorinIconRegular,
  "solid": SquareFlorinIconSolid,
  "thin": SquareFlorinIconThin,
};

export const SquareFlorinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareFlorinVariants[variant as keyof typeof SquareFlorinVariants]
      ?? SquareFlorinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareFlorinIcon instead. */
export { SquareFlorinIcon as SquareFlorin };

const SquareFrancVariants = {
  "light": SquareFrancIconLight,
  "regular": SquareFrancIconRegular,
  "solid": SquareFrancIconSolid,
  "thin": SquareFrancIconThin,
};

export const SquareFrancIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareFrancVariants[variant as keyof typeof SquareFrancVariants]
      ?? SquareFrancVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareFrancIcon instead. */
export { SquareFrancIcon as SquareFranc };

const SquareFullVariants = {
  "light": SquareFullIconLight,
  "regular": SquareFullIconRegular,
  "solid": SquareFullIconSolid,
  "thin": SquareFullIconThin,
};

export const SquareFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareFullVariants[variant as keyof typeof SquareFullVariants]
      ?? SquareFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareFullIcon instead. */
export { SquareFullIcon as SquareFull };

const SquareGVariants = {
  "light": SquareGIconLight,
  "regular": SquareGIconRegular,
  "solid": SquareGIconSolid,
  "thin": SquareGIconThin,
};

export const SquareGIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareGVariants[variant as keyof typeof SquareGVariants]
      ?? SquareGVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareGIcon instead. */
export { SquareGIcon as SquareG };

const SquareGuaraniVariants = {
  "light": SquareGuaraniIconLight,
  "regular": SquareGuaraniIconRegular,
  "solid": SquareGuaraniIconSolid,
  "thin": SquareGuaraniIconThin,
};

export const SquareGuaraniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareGuaraniVariants[variant as keyof typeof SquareGuaraniVariants]
      ?? SquareGuaraniVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareGuaraniIcon instead. */
export { SquareGuaraniIcon as SquareGuarani };

const SquareHalfVariants = {
  "light": SquareHalfIconLight,
  "regular": SquareHalfIconRegular,
  "solid": SquareHalfIconSolid,
  "thin": SquareHalfIconThin,
};

export const SquareHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareHalfVariants[variant as keyof typeof SquareHalfVariants]
      ?? SquareHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareHalfIcon instead. */
export { SquareHalfIcon as SquareHalf };

const SquareHalfHorizontalVariants = {
  "light": SquareHalfHorizontalIconLight,
  "regular": SquareHalfHorizontalIconRegular,
  "solid": SquareHalfHorizontalIconSolid,
  "thin": SquareHalfHorizontalIconThin,
};

export const SquareHalfHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareHalfHorizontalVariants[variant as keyof typeof SquareHalfHorizontalVariants]
      ?? SquareHalfHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareHalfHorizontalIcon instead. */
export { SquareHalfHorizontalIcon as SquareHalfHorizontal };

const SquareHalfStrokeVariants = {
  "light": SquareHalfStrokeIconLight,
  "regular": SquareHalfStrokeIconRegular,
  "solid": SquareHalfStrokeIconSolid,
  "thin": SquareHalfStrokeIconThin,
};

export const SquareHalfStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareHalfStrokeVariants[variant as keyof typeof SquareHalfStrokeVariants]
      ?? SquareHalfStrokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareHalfStrokeIcon instead. */
export { SquareHalfStrokeIcon as SquareHalfStroke };

const SquareHalfStrokeHorizontalVariants = {
  "light": SquareHalfStrokeHorizontalIconLight,
  "regular": SquareHalfStrokeHorizontalIconRegular,
  "solid": SquareHalfStrokeHorizontalIconSolid,
  "thin": SquareHalfStrokeHorizontalIconThin,
};

export const SquareHalfStrokeHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareHalfStrokeHorizontalVariants[variant as keyof typeof SquareHalfStrokeHorizontalVariants]
      ?? SquareHalfStrokeHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareHalfStrokeHorizontalIcon instead. */
export { SquareHalfStrokeHorizontalIcon as SquareHalfStrokeHorizontal };

const SquareHryvniaVariants = {
  "light": SquareHryvniaIconLight,
  "regular": SquareHryvniaIconRegular,
  "solid": SquareHryvniaIconSolid,
  "thin": SquareHryvniaIconThin,
};

export const SquareHryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareHryvniaVariants[variant as keyof typeof SquareHryvniaVariants]
      ?? SquareHryvniaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareHryvniaIcon instead. */
export { SquareHryvniaIcon as SquareHryvnia };

const SquareIVariants = {
  "light": SquareIIconLight,
  "regular": SquareIIconRegular,
  "solid": SquareIIconSolid,
  "thin": SquareIIconThin,
};

export const SquareIIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareIVariants[variant as keyof typeof SquareIVariants]
      ?? SquareIVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIIcon instead. */
export { SquareIIcon as SquareI };

const SquareIndianRupeeVariants = {
  "light": SquareIndianRupeeIconLight,
  "regular": SquareIndianRupeeIconRegular,
  "solid": SquareIndianRupeeIconSolid,
  "thin": SquareIndianRupeeIconThin,
};

export const SquareIndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareIndianRupeeVariants[variant as keyof typeof SquareIndianRupeeVariants]
      ?? SquareIndianRupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIndianRupeeIcon instead. */
export { SquareIndianRupeeIcon as SquareIndianRupee };

const SquareJVariants = {
  "light": SquareJIconLight,
  "regular": SquareJIconRegular,
  "solid": SquareJIconSolid,
  "thin": SquareJIconThin,
};

export const SquareJIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareJVariants[variant as keyof typeof SquareJVariants]
      ?? SquareJVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareJIcon instead. */
export { SquareJIcon as SquareJ };

const SquareKVariants = {
  "light": SquareKIconLight,
  "regular": SquareKIconRegular,
  "solid": SquareKIconSolid,
  "thin": SquareKIconThin,
};

export const SquareKIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareKVariants[variant as keyof typeof SquareKVariants]
      ?? SquareKVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareKIcon instead. */
export { SquareKIcon as SquareK };

const SquareKanbanVariants = {
  "light": SquareKanbanIconLight,
  "regular": SquareKanbanIconRegular,
  "solid": SquareKanbanIconSolid,
  "thin": SquareKanbanIconThin,
};

export const SquareKanbanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareKanbanVariants[variant as keyof typeof SquareKanbanVariants]
      ?? SquareKanbanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareKanbanIcon instead. */
export { SquareKanbanIcon as SquareKanban };

const SquareKipVariants = {
  "light": SquareKipIconLight,
  "regular": SquareKipIconRegular,
  "solid": SquareKipIconSolid,
  "thin": SquareKipIconThin,
};

export const SquareKipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareKipVariants[variant as keyof typeof SquareKipVariants]
      ?? SquareKipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareKipIcon instead. */
export { SquareKipIcon as SquareKip };

const SquareLVariants = {
  "light": SquareLIconLight,
  "regular": SquareLIconRegular,
  "solid": SquareLIconSolid,
  "thin": SquareLIconThin,
};

export const SquareLIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareLVariants[variant as keyof typeof SquareLVariants]
      ?? SquareLVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareLIcon instead. */
export { SquareLIcon as SquareL };

const SquareLariVariants = {
  "light": SquareLariIconLight,
  "regular": SquareLariIconRegular,
  "solid": SquareLariIconSolid,
  "thin": SquareLariIconThin,
};

export const SquareLariIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareLariVariants[variant as keyof typeof SquareLariVariants]
      ?? SquareLariVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareLariIcon instead. */
export { SquareLariIcon as SquareLari };

const SquareLiraVariants = {
  "light": SquareLiraIconLight,
  "regular": SquareLiraIconRegular,
  "solid": SquareLiraIconSolid,
  "thin": SquareLiraIconThin,
};

export const SquareLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareLiraVariants[variant as keyof typeof SquareLiraVariants]
      ?? SquareLiraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareLiraIcon instead. */
export { SquareLiraIcon as SquareLira };

const SquareListVariants = {
  "light": SquareListIconLight,
  "regular": SquareListIconRegular,
  "solid": SquareListIconSolid,
  "thin": SquareListIconThin,
};

export const SquareListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareListVariants[variant as keyof typeof SquareListVariants]
      ?? SquareListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareListIcon instead. */
export { SquareListIcon as SquareList };

const SquareLitecoinVariants = {
  "light": SquareLitecoinIconLight,
  "regular": SquareLitecoinIconRegular,
  "solid": SquareLitecoinIconSolid,
  "thin": SquareLitecoinIconThin,
};

export const SquareLitecoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareLitecoinVariants[variant as keyof typeof SquareLitecoinVariants]
      ?? SquareLitecoinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareLitecoinIcon instead. */
export { SquareLitecoinIcon as SquareLitecoin };

const SquareMVariants = {
  "light": SquareMIconLight,
  "regular": SquareMIconRegular,
  "solid": SquareMIconSolid,
  "thin": SquareMIconThin,
};

export const SquareMIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareMVariants[variant as keyof typeof SquareMVariants]
      ?? SquareMVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareMIcon instead. */
export { SquareMIcon as SquareM };

const SquareMalaysianRinggitVariants = {
  "light": SquareMalaysianRinggitIconLight,
  "regular": SquareMalaysianRinggitIconRegular,
  "solid": SquareMalaysianRinggitIconSolid,
  "thin": SquareMalaysianRinggitIconThin,
};

export const SquareMalaysianRinggitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareMalaysianRinggitVariants[variant as keyof typeof SquareMalaysianRinggitVariants]
      ?? SquareMalaysianRinggitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareMalaysianRinggitIcon instead. */
export { SquareMalaysianRinggitIcon as SquareMalaysianRinggit };

const SquareManatVariants = {
  "light": SquareManatIconLight,
  "regular": SquareManatIconRegular,
  "solid": SquareManatIconSolid,
  "thin": SquareManatIconThin,
};

export const SquareManatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareManatVariants[variant as keyof typeof SquareManatVariants]
      ?? SquareManatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareManatIcon instead. */
export { SquareManatIcon as SquareManat };

const SquareMicrophoneVariants = {
  "light": SquareMicrophoneIconLight,
  "regular": SquareMicrophoneIconRegular,
  "solid": SquareMicrophoneIconSolid,
  "thin": SquareMicrophoneIconThin,
};

export const SquareMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareMicrophoneVariants[variant as keyof typeof SquareMicrophoneVariants]
      ?? SquareMicrophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareMicrophoneIcon instead. */
export { SquareMicrophoneIcon as SquareMicrophone };

const SquareMillVariants = {
  "light": SquareMillIconLight,
  "regular": SquareMillIconRegular,
  "solid": SquareMillIconSolid,
  "thin": SquareMillIconThin,
};

export const SquareMillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareMillVariants[variant as keyof typeof SquareMillVariants]
      ?? SquareMillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareMillIcon instead. */
export { SquareMillIcon as SquareMill };

const SquareNVariants = {
  "light": SquareNIconLight,
  "regular": SquareNIconRegular,
  "solid": SquareNIconSolid,
  "thin": SquareNIconThin,
};

export const SquareNIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareNVariants[variant as keyof typeof SquareNVariants]
      ?? SquareNVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareNIcon instead. */
export { SquareNIcon as SquareN };

const SquareNairaVariants = {
  "light": SquareNairaIconLight,
  "regular": SquareNairaIconRegular,
  "solid": SquareNairaIconSolid,
  "thin": SquareNairaIconThin,
};

export const SquareNairaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareNairaVariants[variant as keyof typeof SquareNairaVariants]
      ?? SquareNairaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareNairaIcon instead. */
export { SquareNairaIcon as SquareNaira };

const SquareNfiVariants = {
  "light": SquareNfiIconLight,
  "regular": SquareNfiIconRegular,
  "solid": SquareNfiIconSolid,
  "thin": SquareNfiIconThin,
};

export const SquareNfiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareNfiVariants[variant as keyof typeof SquareNfiVariants]
      ?? SquareNfiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareNfiIcon instead. */
export { SquareNfiIcon as SquareNfi };

const SquareNorwegianKroneVariants = {
  "light": SquareNorwegianKroneIconLight,
  "regular": SquareNorwegianKroneIconRegular,
  "solid": SquareNorwegianKroneIconSolid,
  "thin": SquareNorwegianKroneIconThin,
};

export const SquareNorwegianKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareNorwegianKroneVariants[variant as keyof typeof SquareNorwegianKroneVariants]
      ?? SquareNorwegianKroneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareNorwegianKroneIcon instead. */
export { SquareNorwegianKroneIcon as SquareNorwegianKrone };

const SquareOVariants = {
  "light": SquareOIconLight,
  "regular": SquareOIconRegular,
  "solid": SquareOIconSolid,
  "thin": SquareOIconThin,
};

export const SquareOIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareOVariants[variant as keyof typeof SquareOVariants]
      ?? SquareOVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareOIcon instead. */
export { SquareOIcon as SquareO };

const SquarePVariants = {
  "light": SquarePIconLight,
  "regular": SquarePIconRegular,
  "solid": SquarePIconSolid,
  "thin": SquarePIconThin,
};

export const SquarePIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePVariants[variant as keyof typeof SquarePVariants]
      ?? SquarePVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePIcon instead. */
export { SquarePIcon as SquareP };

const SquarePersonConfinedVariants = {
  "light": SquarePersonConfinedIconLight,
  "regular": SquarePersonConfinedIconRegular,
  "solid": SquarePersonConfinedIconSolid,
  "thin": SquarePersonConfinedIconThin,
};

export const SquarePersonConfinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePersonConfinedVariants[variant as keyof typeof SquarePersonConfinedVariants]
      ?? SquarePersonConfinedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePersonConfinedIcon instead. */
export { SquarePersonConfinedIcon as SquarePersonConfined };

const SquarePeruvianSolesVariants = {
  "light": SquarePeruvianSolesIconLight,
  "regular": SquarePeruvianSolesIconRegular,
  "solid": SquarePeruvianSolesIconSolid,
  "thin": SquarePeruvianSolesIconThin,
};

export const SquarePeruvianSolesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePeruvianSolesVariants[variant as keyof typeof SquarePeruvianSolesVariants]
      ?? SquarePeruvianSolesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePeruvianSolesIcon instead. */
export { SquarePeruvianSolesIcon as SquarePeruvianSoles };

const SquarePesetaVariants = {
  "light": SquarePesetaIconLight,
  "regular": SquarePesetaIconRegular,
  "solid": SquarePesetaIconSolid,
  "thin": SquarePesetaIconThin,
};

export const SquarePesetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePesetaVariants[variant as keyof typeof SquarePesetaVariants]
      ?? SquarePesetaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePesetaIcon instead. */
export { SquarePesetaIcon as SquarePeseta };

const SquarePesoVariants = {
  "light": SquarePesoIconLight,
  "regular": SquarePesoIconRegular,
  "solid": SquarePesoIconSolid,
  "thin": SquarePesoIconThin,
};

export const SquarePesoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePesoVariants[variant as keyof typeof SquarePesoVariants]
      ?? SquarePesoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePesoIcon instead. */
export { SquarePesoIcon as SquarePeso };

const SquarePolishZlotyVariants = {
  "light": SquarePolishZlotyIconLight,
  "regular": SquarePolishZlotyIconRegular,
  "solid": SquarePolishZlotyIconSolid,
  "thin": SquarePolishZlotyIconThin,
};

export const SquarePolishZlotyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquarePolishZlotyVariants[variant as keyof typeof SquarePolishZlotyVariants]
      ?? SquarePolishZlotyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquarePolishZlotyIcon instead. */
export { SquarePolishZlotyIcon as SquarePolishZloty };

const SquareQVariants = {
  "light": SquareQIconLight,
  "regular": SquareQIconRegular,
  "solid": SquareQIconSolid,
  "thin": SquareQIconThin,
};

export const SquareQIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareQVariants[variant as keyof typeof SquareQVariants]
      ?? SquareQVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareQIcon instead. */
export { SquareQIcon as SquareQ };

const SquareQuartersVariants = {
  "light": SquareQuartersIconLight,
  "regular": SquareQuartersIconRegular,
  "solid": SquareQuartersIconSolid,
  "thin": SquareQuartersIconThin,
};

export const SquareQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareQuartersVariants[variant as keyof typeof SquareQuartersVariants]
      ?? SquareQuartersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareQuartersIcon instead. */
export { SquareQuartersIcon as SquareQuarters };

const SquareQuoteVariants = {
  "light": SquareQuoteIconLight,
  "regular": SquareQuoteIconRegular,
  "solid": SquareQuoteIconSolid,
  "thin": SquareQuoteIconThin,
};

export const SquareQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareQuoteVariants[variant as keyof typeof SquareQuoteVariants]
      ?? SquareQuoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareQuoteIcon instead. */
export { SquareQuoteIcon as SquareQuote };

const SquareRVariants = {
  "light": SquareRIconLight,
  "regular": SquareRIconRegular,
  "solid": SquareRIconSolid,
  "thin": SquareRIconThin,
};

export const SquareRIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRVariants[variant as keyof typeof SquareRVariants]
      ?? SquareRVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRIcon instead. */
export { SquareRIcon as SquareR };

const SquareRenminbiVariants = {
  "light": SquareRenminbiIconLight,
  "regular": SquareRenminbiIconRegular,
  "solid": SquareRenminbiIconSolid,
  "thin": SquareRenminbiIconThin,
};

export const SquareRenminbiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRenminbiVariants[variant as keyof typeof SquareRenminbiVariants]
      ?? SquareRenminbiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRenminbiIcon instead. */
export { SquareRenminbiIcon as SquareRenminbi };

const SquareRingVariants = {
  "light": SquareRingIconLight,
  "regular": SquareRingIconRegular,
  "solid": SquareRingIconSolid,
  "thin": SquareRingIconThin,
};

export const SquareRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRingVariants[variant as keyof typeof SquareRingVariants]
      ?? SquareRingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRingIcon instead. */
export { SquareRingIcon as SquareRing };

const SquareRootVariants = {
  "light": SquareRootIconLight,
  "regular": SquareRootIconRegular,
  "solid": SquareRootIconSolid,
  "thin": SquareRootIconThin,
};

export const SquareRootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRootVariants[variant as keyof typeof SquareRootVariants]
      ?? SquareRootVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRootIcon instead. */
export { SquareRootIcon as SquareRoot };

const SquareRootAltVariants = {
  "light": SquareRootAltIconLight,
  "regular": SquareRootAltIconRegular,
  "solid": SquareRootAltIconSolid,
  "thin": SquareRootAltIconThin,
};

export const SquareRootAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRootAltVariants[variant as keyof typeof SquareRootAltVariants]
      ?? SquareRootAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRootAltIcon instead. */
export { SquareRootAltIcon as SquareRootAlt };

const SquareRubleVariants = {
  "light": SquareRubleIconLight,
  "regular": SquareRubleIconRegular,
  "solid": SquareRubleIconSolid,
  "thin": SquareRubleIconThin,
};

export const SquareRubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRubleVariants[variant as keyof typeof SquareRubleVariants]
      ?? SquareRubleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRubleIcon instead. */
export { SquareRubleIcon as SquareRuble };

const SquareRupeeVariants = {
  "light": SquareRupeeIconLight,
  "regular": SquareRupeeIconRegular,
  "solid": SquareRupeeIconSolid,
  "thin": SquareRupeeIconThin,
};

export const SquareRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRupeeVariants[variant as keyof typeof SquareRupeeVariants]
      ?? SquareRupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRupeeIcon instead. */
export { SquareRupeeIcon as SquareRupee };

const SquareRupiahVariants = {
  "light": SquareRupiahIconLight,
  "regular": SquareRupiahIconRegular,
  "solid": SquareRupiahIconSolid,
  "thin": SquareRupiahIconThin,
};

export const SquareRupiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareRupiahVariants[variant as keyof typeof SquareRupiahVariants]
      ?? SquareRupiahVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareRupiahIcon instead. */
export { SquareRupiahIcon as SquareRupiah };

const SquareSVariants = {
  "light": SquareSIconLight,
  "regular": SquareSIconRegular,
  "solid": SquareSIconSolid,
  "thin": SquareSIconThin,
};

export const SquareSIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareSVariants[variant as keyof typeof SquareSVariants]
      ?? SquareSVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareSIcon instead. */
export { SquareSIcon as SquareS };

const SquareShekelVariants = {
  "light": SquareShekelIconLight,
  "regular": SquareShekelIconRegular,
  "solid": SquareShekelIconSolid,
  "thin": SquareShekelIconThin,
};

export const SquareShekelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareShekelVariants[variant as keyof typeof SquareShekelVariants]
      ?? SquareShekelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareShekelIcon instead. */
export { SquareShekelIcon as SquareShekel };

const SquareSmallVariants = {
  "light": SquareSmallIconLight,
  "regular": SquareSmallIconRegular,
  "solid": SquareSmallIconSolid,
  "thin": SquareSmallIconThin,
};

export const SquareSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareSmallVariants[variant as keyof typeof SquareSmallVariants]
      ?? SquareSmallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareSmallIcon instead. */
export { SquareSmallIcon as SquareSmall };

const SquareStarVariants = {
  "light": SquareStarIconLight,
  "regular": SquareStarIconRegular,
  "solid": SquareStarIconSolid,
  "thin": SquareStarIconThin,
};

export const SquareStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareStarVariants[variant as keyof typeof SquareStarVariants]
      ?? SquareStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareStarIcon instead. */
export { SquareStarIcon as SquareStar };

const SquareSterlingVariants = {
  "light": SquareSterlingIconLight,
  "regular": SquareSterlingIconRegular,
  "solid": SquareSterlingIconSolid,
  "thin": SquareSterlingIconThin,
};

export const SquareSterlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareSterlingVariants[variant as keyof typeof SquareSterlingVariants]
      ?? SquareSterlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareSterlingIcon instead. */
export { SquareSterlingIcon as SquareSterling };

const SquareSwedishKronaVariants = {
  "light": SquareSwedishKronaIconLight,
  "regular": SquareSwedishKronaIconRegular,
  "solid": SquareSwedishKronaIconSolid,
  "thin": SquareSwedishKronaIconThin,
};

export const SquareSwedishKronaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareSwedishKronaVariants[variant as keyof typeof SquareSwedishKronaVariants]
      ?? SquareSwedishKronaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareSwedishKronaIcon instead. */
export { SquareSwedishKronaIcon as SquareSwedishKrona };

const SquareTVariants = {
  "light": SquareTIconLight,
  "regular": SquareTIconRegular,
  "solid": SquareTIconSolid,
  "thin": SquareTIconThin,
};

export const SquareTIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareTVariants[variant as keyof typeof SquareTVariants]
      ?? SquareTVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareTIcon instead. */
export { SquareTIcon as SquareT };

const SquareTengeVariants = {
  "light": SquareTengeIconLight,
  "regular": SquareTengeIconRegular,
  "solid": SquareTengeIconSolid,
  "thin": SquareTengeIconThin,
};

export const SquareTengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareTengeVariants[variant as keyof typeof SquareTengeVariants]
      ?? SquareTengeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareTengeIcon instead. */
export { SquareTengeIcon as SquareTenge };

const SquareTerminalVariants = {
  "light": SquareTerminalIconLight,
  "regular": SquareTerminalIconRegular,
  "solid": SquareTerminalIconSolid,
  "thin": SquareTerminalIconThin,
};

export const SquareTerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareTerminalVariants[variant as keyof typeof SquareTerminalVariants]
      ?? SquareTerminalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareTerminalIcon instead. */
export { SquareTerminalIcon as SquareTerminal };

const SquareTugrikVariants = {
  "light": SquareTugrikIconLight,
  "regular": SquareTugrikIconRegular,
  "solid": SquareTugrikIconSolid,
  "thin": SquareTugrikIconThin,
};

export const SquareTugrikIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareTugrikVariants[variant as keyof typeof SquareTugrikVariants]
      ?? SquareTugrikVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareTugrikIcon instead. */
export { SquareTugrikIcon as SquareTugrik };

const SquareTurkishLiraVariants = {
  "light": SquareTurkishLiraIconLight,
  "regular": SquareTurkishLiraIconRegular,
  "solid": SquareTurkishLiraIconSolid,
  "thin": SquareTurkishLiraIconThin,
};

export const SquareTurkishLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareTurkishLiraVariants[variant as keyof typeof SquareTurkishLiraVariants]
      ?? SquareTurkishLiraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareTurkishLiraIcon instead. */
export { SquareTurkishLiraIcon as SquareTurkishLira };

const SquareUVariants = {
  "light": SquareUIconLight,
  "regular": SquareUIconRegular,
  "solid": SquareUIconSolid,
  "thin": SquareUIconThin,
};

export const SquareUIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareUVariants[variant as keyof typeof SquareUVariants]
      ?? SquareUVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareUIcon instead. */
export { SquareUIcon as SquareU };

const SquareUpLeftVariants = {
  "light": SquareUpLeftIconLight,
  "regular": SquareUpLeftIconRegular,
  "solid": SquareUpLeftIconSolid,
  "thin": SquareUpLeftIconThin,
};

export const SquareUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareUpLeftVariants[variant as keyof typeof SquareUpLeftVariants]
      ?? SquareUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareUpLeftIcon instead. */
export { SquareUpLeftIcon as SquareUpLeft };

const SquareUserVariants = {
  "light": SquareUserIconLight,
  "regular": SquareUserIconRegular,
  "solid": SquareUserIconSolid,
  "thin": SquareUserIconThin,
};

export const SquareUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareUserVariants[variant as keyof typeof SquareUserVariants]
      ?? SquareUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareUserIcon instead. */
export { SquareUserIcon as SquareUser };

const SquareVVariants = {
  "light": SquareVIconLight,
  "regular": SquareVIconRegular,
  "solid": SquareVIconSolid,
  "thin": SquareVIconThin,
};

export const SquareVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVVariants[variant as keyof typeof SquareVVariants]
      ?? SquareVVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareVIcon instead. */
export { SquareVIcon as SquareV };

const SquareVirusVariants = {
  "light": SquareVirusIconLight,
  "regular": SquareVirusIconRegular,
  "solid": SquareVirusIconSolid,
  "thin": SquareVirusIconThin,
};

export const SquareVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVirusVariants[variant as keyof typeof SquareVirusVariants]
      ?? SquareVirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareVirusIcon instead. */
export { SquareVirusIcon as SquareVirus };

const SquareWVariants = {
  "light": SquareWIconLight,
  "regular": SquareWIconRegular,
  "solid": SquareWIconSolid,
  "thin": SquareWIconThin,
};

export const SquareWIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareWVariants[variant as keyof typeof SquareWVariants]
      ?? SquareWVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareWIcon instead. */
export { SquareWIcon as SquareW };

const SquareWonVariants = {
  "light": SquareWonIconLight,
  "regular": SquareWonIconRegular,
  "solid": SquareWonIconSolid,
  "thin": SquareWonIconThin,
};

export const SquareWonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareWonVariants[variant as keyof typeof SquareWonVariants]
      ?? SquareWonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareWonIcon instead. */
export { SquareWonIcon as SquareWon };

const SquareXVariants = {
  "light": SquareXIconLight,
  "regular": SquareXIconRegular,
  "solid": SquareXIconSolid,
  "thin": SquareXIconThin,
};

export const SquareXIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareXVariants[variant as keyof typeof SquareXVariants]
      ?? SquareXVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareXIcon instead. */
export { SquareXIcon as SquareX };

const SquareXmarkVariants = {
  "light": SquareXmarkIconLight,
  "regular": SquareXmarkIconRegular,
  "solid": SquareXmarkIconSolid,
  "thin": SquareXmarkIconThin,
};

export const SquareXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareXmarkVariants[variant as keyof typeof SquareXmarkVariants]
      ?? SquareXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareXmarkIcon instead. */
export { SquareXmarkIcon as SquareXmark };

const SquareYVariants = {
  "light": SquareYIconLight,
  "regular": SquareYIconRegular,
  "solid": SquareYIconSolid,
  "thin": SquareYIconThin,
};

export const SquareYIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareYVariants[variant as keyof typeof SquareYVariants]
      ?? SquareYVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareYIcon instead. */
export { SquareYIcon as SquareY };

const SquareYenVariants = {
  "light": SquareYenIconLight,
  "regular": SquareYenIconRegular,
  "solid": SquareYenIconSolid,
  "thin": SquareYenIconThin,
};

export const SquareYenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareYenVariants[variant as keyof typeof SquareYenVariants]
      ?? SquareYenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareYenIcon instead. */
export { SquareYenIcon as SquareYen };

const SquareZVariants = {
  "light": SquareZIconLight,
  "regular": SquareZIconRegular,
  "solid": SquareZIconSolid,
  "thin": SquareZIconThin,
};

export const SquareZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareZVariants[variant as keyof typeof SquareZVariants]
      ?? SquareZVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareZIcon instead. */
export { SquareZIcon as SquareZ };

const SquareaporeDollarVariants = {
  "light": SquareaporeDollarIconLight,
  "regular": SquareaporeDollarIconRegular,
  "solid": SquareaporeDollarIconSolid,
  "thin": SquareaporeDollarIconThin,
};

export const SquareaporeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareaporeDollarVariants[variant as keyof typeof SquareaporeDollarVariants]
      ?? SquareaporeDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareaporeDollarIcon instead. */
export { SquareaporeDollarIcon as SquareaporeDollar };

const SquidVariants = {
  "light": SquidIconLight,
  "regular": SquidIconRegular,
  "solid": SquidIconSolid,
  "thin": SquidIconThin,
};

export const SquidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquidVariants[variant as keyof typeof SquidVariants]
      ?? SquidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquidIcon instead. */
export { SquidIcon as Squid };

const SquirrelVariants = {
  "light": SquirrelIconLight,
  "regular": SquirrelIconRegular,
  "solid": SquirrelIconSolid,
  "thin": SquirrelIconThin,
};

export const SquirrelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquirrelVariants[variant as keyof typeof SquirrelVariants]
      ?? SquirrelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquirrelIcon instead. */
export { SquirrelIcon as Squirrel };

const StadiumVariants = {
  "light": StadiumIconLight,
  "regular": StadiumIconRegular,
  "solid": StadiumIconSolid,
  "thin": StadiumIconThin,
};

export const StadiumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StadiumVariants[variant as keyof typeof StadiumVariants]
      ?? StadiumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StadiumIcon instead. */
export { StadiumIcon as Stadium };

const StaffVariants = {
  "light": StaffIconLight,
  "regular": StaffIconRegular,
  "solid": StaffIconSolid,
  "thin": StaffIconThin,
};

export const StaffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StaffVariants[variant as keyof typeof StaffVariants]
      ?? StaffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StaffIcon instead. */
export { StaffIcon as Staff };

const StairCarVariants = {
  "light": StairCarIconLight,
  "regular": StairCarIconRegular,
  "solid": StairCarIconSolid,
  "thin": StairCarIconThin,
};

export const StairCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StairCarVariants[variant as keyof typeof StairCarVariants]
      ?? StairCarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StairCarIcon instead. */
export { StairCarIcon as StairCar };

const StairsVariants = {
  "light": StairsIconLight,
  "regular": StairsIconRegular,
  "solid": StairsIconSolid,
  "thin": StairsIconThin,
};

export const StairsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StairsVariants[variant as keyof typeof StairsVariants]
      ?? StairsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StairsIcon instead. */
export { StairsIcon as Stairs };

const StampVariants = {
  "light": StampIconLight,
  "regular": StampIconRegular,
  "solid": StampIconSolid,
  "thin": StampIconThin,
};

export const StampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StampVariants[variant as keyof typeof StampVariants]
      ?? StampVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StampIcon instead. */
export { StampIcon as Stamp };

const StaplerVariants = {
  "light": StaplerIconLight,
  "regular": StaplerIconRegular,
  "solid": StaplerIconSolid,
  "thin": StaplerIconThin,
};

export const StaplerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StaplerVariants[variant as keyof typeof StaplerVariants]
      ?? StaplerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StaplerIcon instead. */
export { StaplerIcon as Stapler };

const StarVariants = {
  "light": StarIconLight,
  "regular": StarIconRegular,
  "solid": StarIconSolid,
  "thin": StarIconThin,
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarVariants[variant as keyof typeof StarVariants]
      ?? StarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarIcon instead. */
export { StarIcon as Star };

const StarAndCrescentVariants = {
  "light": StarAndCrescentIconLight,
  "regular": StarAndCrescentIconRegular,
  "solid": StarAndCrescentIconSolid,
  "thin": StarAndCrescentIconThin,
};

export const StarAndCrescentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarAndCrescentVariants[variant as keyof typeof StarAndCrescentVariants]
      ?? StarAndCrescentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarAndCrescentIcon instead. */
export { StarAndCrescentIcon as StarAndCrescent };

const StarChristmasVariants = {
  "light": StarChristmasIconLight,
  "regular": StarChristmasIconRegular,
  "solid": StarChristmasIconSolid,
  "thin": StarChristmasIconThin,
};

export const StarChristmasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarChristmasVariants[variant as keyof typeof StarChristmasVariants]
      ?? StarChristmasVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarChristmasIcon instead. */
export { StarChristmasIcon as StarChristmas };

const StarExclamationVariants = {
  "light": StarExclamationIconLight,
  "regular": StarExclamationIconRegular,
  "solid": StarExclamationIconSolid,
  "thin": StarExclamationIconThin,
};

export const StarExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarExclamationVariants[variant as keyof typeof StarExclamationVariants]
      ?? StarExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarExclamationIcon instead. */
export { StarExclamationIcon as StarExclamation };

const StarHalfVariants = {
  "light": StarHalfIconLight,
  "regular": StarHalfIconRegular,
  "solid": StarHalfIconSolid,
  "thin": StarHalfIconThin,
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfVariants[variant as keyof typeof StarHalfVariants]
      ?? StarHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfIcon instead. */
export { StarHalfIcon as StarHalf };

const StarHalfAltVariants = {
  "light": StarHalfAltIconLight,
  "regular": StarHalfAltIconRegular,
  "solid": StarHalfAltIconSolid,
  "thin": StarHalfAltIconThin,
};

export const StarHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfAltVariants[variant as keyof typeof StarHalfAltVariants]
      ?? StarHalfAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfAltIcon instead. */
export { StarHalfAltIcon as StarHalfAlt };

const StarOfDavidVariants = {
  "light": StarOfDavidIconLight,
  "regular": StarOfDavidIconRegular,
  "solid": StarOfDavidIconSolid,
  "thin": StarOfDavidIconThin,
};

export const StarOfDavidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarOfDavidVariants[variant as keyof typeof StarOfDavidVariants]
      ?? StarOfDavidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarOfDavidIcon instead. */
export { StarOfDavidIcon as StarOfDavid };

const StarOfLifeVariants = {
  "light": StarOfLifeIconLight,
  "regular": StarOfLifeIconRegular,
  "solid": StarOfLifeIconSolid,
  "thin": StarOfLifeIconThin,
};

export const StarOfLifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarOfLifeVariants[variant as keyof typeof StarOfLifeVariants]
      ?? StarOfLifeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarOfLifeIcon instead. */
export { StarOfLifeIcon as StarOfLife };

const StarSharpVariants = {
  "light": StarSharpIconLight,
  "regular": StarSharpIconRegular,
  "solid": StarSharpIconSolid,
  "thin": StarSharpIconThin,
};

export const StarSharpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarSharpVariants[variant as keyof typeof StarSharpVariants]
      ?? StarSharpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarSharpIcon instead. */
export { StarSharpIcon as StarSharp };

const StarSharpHalfVariants = {
  "light": StarSharpHalfIconLight,
  "regular": StarSharpHalfIconRegular,
  "solid": StarSharpHalfIconSolid,
  "thin": StarSharpHalfIconThin,
};

export const StarSharpHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarSharpHalfVariants[variant as keyof typeof StarSharpHalfVariants]
      ?? StarSharpHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarSharpHalfIcon instead. */
export { StarSharpHalfIcon as StarSharpHalf };

const StarSharpHalfAltVariants = {
  "light": StarSharpHalfAltIconLight,
  "regular": StarSharpHalfAltIconRegular,
  "solid": StarSharpHalfAltIconSolid,
  "thin": StarSharpHalfAltIconThin,
};

export const StarSharpHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarSharpHalfAltVariants[variant as keyof typeof StarSharpHalfAltVariants]
      ?? StarSharpHalfAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarSharpHalfAltIcon instead. */
export { StarSharpHalfAltIcon as StarSharpHalfAlt };

const StarShootingVariants = {
  "light": StarShootingIconLight,
  "regular": StarShootingIconRegular,
  "solid": StarShootingIconSolid,
  "thin": StarShootingIconThin,
};

export const StarShootingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarShootingVariants[variant as keyof typeof StarShootingVariants]
      ?? StarShootingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarShootingIcon instead. */
export { StarShootingIcon as StarShooting };

const StarfighterVariants = {
  "light": StarfighterIconLight,
  "regular": StarfighterIconRegular,
  "solid": StarfighterIconSolid,
  "thin": StarfighterIconThin,
};

export const StarfighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarfighterVariants[variant as keyof typeof StarfighterVariants]
      ?? StarfighterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarfighterIcon instead. */
export { StarfighterIcon as Starfighter };

const StarfighterAltVariants = {
  "light": StarfighterAltIconLight,
  "regular": StarfighterAltIconRegular,
  "solid": StarfighterAltIconSolid,
  "thin": StarfighterAltIconThin,
};

export const StarfighterAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarfighterAltVariants[variant as keyof typeof StarfighterAltVariants]
      ?? StarfighterAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarfighterAltIcon instead. */
export { StarfighterAltIcon as StarfighterAlt };

const StarfighterAltAdvancedVariants = {
  "light": StarfighterAltAdvancedIconLight,
  "regular": StarfighterAltAdvancedIconRegular,
  "solid": StarfighterAltAdvancedIconSolid,
  "thin": StarfighterAltAdvancedIconThin,
};

export const StarfighterAltAdvancedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarfighterAltAdvancedVariants[variant as keyof typeof StarfighterAltAdvancedVariants]
      ?? StarfighterAltAdvancedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarfighterAltAdvancedIcon instead. */
export { StarfighterAltAdvancedIcon as StarfighterAltAdvanced };

const StarsVariants = {
  "light": StarsIconLight,
  "regular": StarsIconRegular,
  "solid": StarsIconSolid,
  "thin": StarsIconThin,
};

export const StarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarsVariants[variant as keyof typeof StarsVariants]
      ?? StarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarsIcon instead. */
export { StarsIcon as Stars };

const StarshipVariants = {
  "light": StarshipIconLight,
  "regular": StarshipIconRegular,
  "solid": StarshipIconSolid,
  "thin": StarshipIconThin,
};

export const StarshipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarshipVariants[variant as keyof typeof StarshipVariants]
      ?? StarshipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarshipIcon instead. */
export { StarshipIcon as Starship };

const StarshipFreighterVariants = {
  "light": StarshipFreighterIconLight,
  "regular": StarshipFreighterIconRegular,
  "solid": StarshipFreighterIconSolid,
  "thin": StarshipFreighterIconThin,
};

export const StarshipFreighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarshipFreighterVariants[variant as keyof typeof StarshipFreighterVariants]
      ?? StarshipFreighterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarshipFreighterIcon instead. */
export { StarshipFreighterIcon as StarshipFreighter };

const SteakVariants = {
  "light": SteakIconLight,
  "regular": SteakIconRegular,
  "solid": SteakIconSolid,
  "thin": SteakIconThin,
};

export const SteakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SteakVariants[variant as keyof typeof SteakVariants]
      ?? SteakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SteakIcon instead. */
export { SteakIcon as Steak };

const SteeringWheelVariants = {
  "light": SteeringWheelIconLight,
  "regular": SteeringWheelIconRegular,
  "solid": SteeringWheelIconSolid,
  "thin": SteeringWheelIconThin,
};

export const SteeringWheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SteeringWheelVariants[variant as keyof typeof SteeringWheelVariants]
      ?? SteeringWheelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SteeringWheelIcon instead. */
export { SteeringWheelIcon as SteeringWheel };

const StethoscopeVariants = {
  "light": StethoscopeIconLight,
  "regular": StethoscopeIconRegular,
  "solid": StethoscopeIconSolid,
  "thin": StethoscopeIconThin,
};

export const StethoscopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StethoscopeVariants[variant as keyof typeof StethoscopeVariants]
      ?? StethoscopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StethoscopeIcon instead. */
export { StethoscopeIcon as Stethoscope };

const StockingVariants = {
  "light": StockingIconLight,
  "regular": StockingIconRegular,
  "solid": StockingIconSolid,
  "thin": StockingIconThin,
};

export const StockingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StockingVariants[variant as keyof typeof StockingVariants]
      ?? StockingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StockingIcon instead. */
export { StockingIcon as Stocking };

const StomachVariants = {
  "light": StomachIconLight,
  "regular": StomachIconRegular,
  "solid": StomachIconSolid,
  "thin": StomachIconThin,
};

export const StomachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StomachVariants[variant as keyof typeof StomachVariants]
      ?? StomachVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StomachIcon instead. */
export { StomachIcon as Stomach };

const StoolVariants = {
  "light": StoolIconLight,
  "regular": StoolIconRegular,
  "solid": StoolIconSolid,
  "thin": StoolIconThin,
};

export const StoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StoolVariants[variant as keyof typeof StoolVariants]
      ?? StoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StoolIcon instead. */
export { StoolIcon as Stool };

const StopVariants = {
  "light": StopIconLight,
  "regular": StopIconRegular,
  "solid": StopIconSolid,
  "thin": StopIconThin,
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopVariants[variant as keyof typeof StopVariants]
      ?? StopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopIcon instead. */
export { StopIcon as Stop };

const StopwatchVariants = {
  "light": StopwatchIconLight,
  "regular": StopwatchIconRegular,
  "solid": StopwatchIconSolid,
  "thin": StopwatchIconThin,
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopwatchVariants[variant as keyof typeof StopwatchVariants]
      ?? StopwatchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopwatchIcon instead. */
export { StopwatchIcon as Stopwatch };

const Stopwatch20Variants = {
  "light": Stopwatch20IconLight,
  "regular": Stopwatch20IconRegular,
  "solid": Stopwatch20IconSolid,
  "thin": Stopwatch20IconThin,
};

export const Stopwatch20Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Stopwatch20Variants[variant as keyof typeof Stopwatch20Variants]
      ?? Stopwatch20Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Stopwatch20Icon instead. */
export { Stopwatch20Icon as Stopwatch20 };

const StoreVariants = {
  "light": StoreIconLight,
  "regular": StoreIconRegular,
  "solid": StoreIconSolid,
  "thin": StoreIconThin,
};

export const StoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StoreVariants[variant as keyof typeof StoreVariants]
      ?? StoreVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StoreIcon instead. */
export { StoreIcon as Store };

const Store24Variants = {
  "light": Store24IconLight,
  "regular": Store24IconRegular,
  "solid": Store24IconSolid,
  "thin": Store24IconThin,
};

export const Store24Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Store24Variants[variant as keyof typeof Store24Variants]
      ?? Store24Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Store24Icon instead. */
export { Store24Icon as Store24 };

const StoreLockVariants = {
  "light": StoreLockIconLight,
  "regular": StoreLockIconRegular,
  "solid": StoreLockIconSolid,
  "thin": StoreLockIconThin,
};

export const StoreLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StoreLockVariants[variant as keyof typeof StoreLockVariants]
      ?? StoreLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StoreLockIcon instead. */
export { StoreLockIcon as StoreLock };

const StoreSlashVariants = {
  "light": StoreSlashIconLight,
  "regular": StoreSlashIconRegular,
  "solid": StoreSlashIconSolid,
  "thin": StoreSlashIconThin,
};

export const StoreSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StoreSlashVariants[variant as keyof typeof StoreSlashVariants]
      ?? StoreSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StoreSlashIcon instead. */
export { StoreSlashIcon as StoreSlash };

const StrawberryVariants = {
  "light": StrawberryIconLight,
  "regular": StrawberryIconRegular,
  "solid": StrawberryIconSolid,
  "thin": StrawberryIconThin,
};

export const StrawberryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StrawberryVariants[variant as keyof typeof StrawberryVariants]
      ?? StrawberryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StrawberryIcon instead. */
export { StrawberryIcon as Strawberry };

const StreetViewVariants = {
  "light": StreetViewIconLight,
  "regular": StreetViewIconRegular,
  "solid": StreetViewIconSolid,
  "thin": StreetViewIconThin,
};

export const StreetViewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StreetViewVariants[variant as keyof typeof StreetViewVariants]
      ?? StreetViewVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StreetViewIcon instead. */
export { StreetViewIcon as StreetView };

const StretcherVariants = {
  "light": StretcherIconLight,
  "regular": StretcherIconRegular,
  "solid": StretcherIconSolid,
  "thin": StretcherIconThin,
};

export const StretcherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StretcherVariants[variant as keyof typeof StretcherVariants]
      ?? StretcherVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StretcherIcon instead. */
export { StretcherIcon as Stretcher };

const StrikethroughVariants = {
  "light": StrikethroughIconLight,
  "regular": StrikethroughIconRegular,
  "solid": StrikethroughIconSolid,
  "thin": StrikethroughIconThin,
};

export const StrikethroughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StrikethroughVariants[variant as keyof typeof StrikethroughVariants]
      ?? StrikethroughVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StrikethroughIcon instead. */
export { StrikethroughIcon as Strikethrough };

const StroopwafelVariants = {
  "light": StroopwafelIconLight,
  "regular": StroopwafelIconRegular,
  "solid": StroopwafelIconSolid,
  "thin": StroopwafelIconThin,
};

export const StroopwafelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StroopwafelVariants[variant as keyof typeof StroopwafelVariants]
      ?? StroopwafelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StroopwafelIcon instead. */
export { StroopwafelIcon as Stroopwafel };

const SubscriptVariants = {
  "light": SubscriptIconLight,
  "regular": SubscriptIconRegular,
  "solid": SubscriptIconSolid,
  "thin": SubscriptIconThin,
};

export const SubscriptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubscriptVariants[variant as keyof typeof SubscriptVariants]
      ?? SubscriptVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubscriptIcon instead. */
export { SubscriptIcon as Subscript };

const SubtitlesVariants = {
  "light": SubtitlesIconLight,
  "regular": SubtitlesIconRegular,
  "solid": SubtitlesIconSolid,
  "thin": SubtitlesIconThin,
};

export const SubtitlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubtitlesVariants[variant as keyof typeof SubtitlesVariants]
      ?? SubtitlesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubtitlesIcon instead. */
export { SubtitlesIcon as Subtitles };

const SubtitlesSlashVariants = {
  "light": SubtitlesSlashIconLight,
  "regular": SubtitlesSlashIconRegular,
  "solid": SubtitlesSlashIconSolid,
  "thin": SubtitlesSlashIconThin,
};

export const SubtitlesSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubtitlesSlashVariants[variant as keyof typeof SubtitlesSlashVariants]
      ?? SubtitlesSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubtitlesSlashIcon instead. */
export { SubtitlesSlashIcon as SubtitlesSlash };

const SubwayVariants = {
  "light": SubwayIconLight,
  "regular": SubwayIconRegular,
  "solid": SubwayIconSolid,
  "thin": SubwayIconThin,
};

export const SubwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubwayVariants[variant as keyof typeof SubwayVariants]
      ?? SubwayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubwayIcon instead. */
export { SubwayIcon as Subway };

const SubwayTunnelVariants = {
  "light": SubwayTunnelIconLight,
  "regular": SubwayTunnelIconRegular,
  "solid": SubwayTunnelIconSolid,
  "thin": SubwayTunnelIconThin,
};

export const SubwayTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubwayTunnelVariants[variant as keyof typeof SubwayTunnelVariants]
      ?? SubwayTunnelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubwayTunnelIcon instead. */
export { SubwayTunnelIcon as SubwayTunnel };

const SuitcaseVariants = {
  "light": SuitcaseIconLight,
  "regular": SuitcaseIconRegular,
  "solid": SuitcaseIconSolid,
  "thin": SuitcaseIconThin,
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseVariants[variant as keyof typeof SuitcaseVariants]
      ?? SuitcaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseIcon instead. */
export { SuitcaseIcon as Suitcase };

const SuitcaseRollingVariants = {
  "light": SuitcaseRollingIconLight,
  "regular": SuitcaseRollingIconRegular,
  "solid": SuitcaseRollingIconSolid,
  "thin": SuitcaseRollingIconThin,
};

export const SuitcaseRollingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseRollingVariants[variant as keyof typeof SuitcaseRollingVariants]
      ?? SuitcaseRollingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseRollingIcon instead. */
export { SuitcaseRollingIcon as SuitcaseRolling };

const SunVariants = {
  "light": SunIconLight,
  "regular": SunIconRegular,
  "solid": SunIconSolid,
  "thin": SunIconThin,
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunVariants[variant as keyof typeof SunVariants]
      ?? SunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunIcon instead. */
export { SunIcon as Sun };

const SunAltVariants = {
  "light": SunAltIconLight,
  "regular": SunAltIconRegular,
  "solid": SunAltIconSolid,
  "thin": SunAltIconThin,
};

export const SunAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunAltVariants[variant as keyof typeof SunAltVariants]
      ?? SunAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunAltIcon instead. */
export { SunAltIcon as SunAlt };

const SunCloudVariants = {
  "light": SunCloudIconLight,
  "regular": SunCloudIconRegular,
  "solid": SunCloudIconSolid,
  "thin": SunCloudIconThin,
};

export const SunCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunCloudVariants[variant as keyof typeof SunCloudVariants]
      ?? SunCloudVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunCloudIcon instead. */
export { SunCloudIcon as SunCloud };

const SunDustVariants = {
  "light": SunDustIconLight,
  "regular": SunDustIconRegular,
  "solid": SunDustIconSolid,
  "thin": SunDustIconThin,
};

export const SunDustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunDustVariants[variant as keyof typeof SunDustVariants]
      ?? SunDustVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunDustIcon instead. */
export { SunDustIcon as SunDust };

const SunHazeVariants = {
  "light": SunHazeIconLight,
  "regular": SunHazeIconRegular,
  "solid": SunHazeIconSolid,
  "thin": SunHazeIconThin,
};

export const SunHazeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunHazeVariants[variant as keyof typeof SunHazeVariants]
      ?? SunHazeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunHazeIcon instead. */
export { SunHazeIcon as SunHaze };

const SunPlantWiltVariants = {
  "light": SunPlantWiltIconLight,
  "regular": SunPlantWiltIconRegular,
  "solid": SunPlantWiltIconSolid,
  "thin": SunPlantWiltIconThin,
};

export const SunPlantWiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunPlantWiltVariants[variant as keyof typeof SunPlantWiltVariants]
      ?? SunPlantWiltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunPlantWiltIcon instead. */
export { SunPlantWiltIcon as SunPlantWilt };

const SunglassesVariants = {
  "light": SunglassesIconLight,
  "regular": SunglassesIconRegular,
  "solid": SunglassesIconSolid,
  "thin": SunglassesIconThin,
};

export const SunglassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunglassesVariants[variant as keyof typeof SunglassesVariants]
      ?? SunglassesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunglassesIcon instead. */
export { SunglassesIcon as Sunglasses };

const SunriseVariants = {
  "light": SunriseIconLight,
  "regular": SunriseIconRegular,
  "solid": SunriseIconSolid,
  "thin": SunriseIconThin,
};

export const SunriseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunriseVariants[variant as keyof typeof SunriseVariants]
      ?? SunriseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunriseIcon instead. */
export { SunriseIcon as Sunrise };

const SunsetVariants = {
  "light": SunsetIconLight,
  "regular": SunsetIconRegular,
  "solid": SunsetIconSolid,
  "thin": SunsetIconThin,
};

export const SunsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunsetVariants[variant as keyof typeof SunsetVariants]
      ?? SunsetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunsetIcon instead. */
export { SunsetIcon as Sunset };

const SuperscriptVariants = {
  "light": SuperscriptIconLight,
  "regular": SuperscriptIconRegular,
  "solid": SuperscriptIconSolid,
  "thin": SuperscriptIconThin,
};

export const SuperscriptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuperscriptVariants[variant as keyof typeof SuperscriptVariants]
      ?? SuperscriptVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuperscriptIcon instead. */
export { SuperscriptIcon as Superscript };

const SwapVariants = {
  "light": SwapIconLight,
  "regular": SwapIconRegular,
  "solid": SwapIconSolid,
  "thin": SwapIconThin,
};

export const SwapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwapVariants[variant as keyof typeof SwapVariants]
      ?? SwapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwapIcon instead. */
export { SwapIcon as Swap };

const SwapArrowsVariants = {
  "light": SwapArrowsIconLight,
  "regular": SwapArrowsIconRegular,
  "solid": SwapArrowsIconSolid,
  "thin": SwapArrowsIconThin,
};

export const SwapArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwapArrowsVariants[variant as keyof typeof SwapArrowsVariants]
      ?? SwapArrowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwapArrowsIcon instead. */
export { SwapArrowsIcon as SwapArrows };

const SwatchbookVariants = {
  "light": SwatchbookIconLight,
  "regular": SwatchbookIconRegular,
  "solid": SwatchbookIconSolid,
  "thin": SwatchbookIconThin,
};

export const SwatchbookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwatchbookVariants[variant as keyof typeof SwatchbookVariants]
      ?? SwatchbookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwatchbookIcon instead. */
export { SwatchbookIcon as Swatchbook };

const SwedishKronaSignVariants = {
  "light": SwedishKronaSignIconLight,
  "regular": SwedishKronaSignIconRegular,
  "solid": SwedishKronaSignIconSolid,
  "thin": SwedishKronaSignIconThin,
};

export const SwedishKronaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwedishKronaSignVariants[variant as keyof typeof SwedishKronaSignVariants]
      ?? SwedishKronaSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwedishKronaSignIcon instead. */
export { SwedishKronaSignIcon as SwedishKronaSign };

const SwordVariants = {
  "light": SwordIconLight,
  "regular": SwordIconRegular,
  "solid": SwordIconSolid,
  "thin": SwordIconThin,
};

export const SwordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwordVariants[variant as keyof typeof SwordVariants]
      ?? SwordVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwordIcon instead. */
export { SwordIcon as Sword };

const SwordLaserVariants = {
  "light": SwordLaserIconLight,
  "regular": SwordLaserIconRegular,
  "solid": SwordLaserIconSolid,
  "thin": SwordLaserIconThin,
};

export const SwordLaserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwordLaserVariants[variant as keyof typeof SwordLaserVariants]
      ?? SwordLaserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwordLaserIcon instead. */
export { SwordLaserIcon as SwordLaser };

const SwordLaserAltVariants = {
  "light": SwordLaserAltIconLight,
  "regular": SwordLaserAltIconRegular,
  "solid": SwordLaserAltIconSolid,
  "thin": SwordLaserAltIconThin,
};

export const SwordLaserAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwordLaserAltVariants[variant as keyof typeof SwordLaserAltVariants]
      ?? SwordLaserAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwordLaserAltIcon instead. */
export { SwordLaserAltIcon as SwordLaserAlt };

const SwordsVariants = {
  "light": SwordsIconLight,
  "regular": SwordsIconRegular,
  "solid": SwordsIconSolid,
  "thin": SwordsIconThin,
};

export const SwordsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwordsVariants[variant as keyof typeof SwordsVariants]
      ?? SwordsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwordsIcon instead. */
export { SwordsIcon as Swords };

const SwordsLaserVariants = {
  "light": SwordsLaserIconLight,
  "regular": SwordsLaserIconRegular,
  "solid": SwordsLaserIconSolid,
  "thin": SwordsLaserIconThin,
};

export const SwordsLaserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SwordsLaserVariants[variant as keyof typeof SwordsLaserVariants]
      ?? SwordsLaserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SwordsLaserIcon instead. */
export { SwordsLaserIcon as SwordsLaser };

const SynagogueVariants = {
  "light": SynagogueIconLight,
  "regular": SynagogueIconRegular,
  "solid": SynagogueIconSolid,
  "thin": SynagogueIconThin,
};

export const SynagogueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SynagogueVariants[variant as keyof typeof SynagogueVariants]
      ?? SynagogueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SynagogueIcon instead. */
export { SynagogueIcon as Synagogue };

const SyringeVariants = {
  "light": SyringeIconLight,
  "regular": SyringeIconRegular,
  "solid": SyringeIconSolid,
  "thin": SyringeIconThin,
};

export const SyringeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SyringeVariants[variant as keyof typeof SyringeVariants]
      ?? SyringeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SyringeIcon instead. */
export { SyringeIcon as Syringe };

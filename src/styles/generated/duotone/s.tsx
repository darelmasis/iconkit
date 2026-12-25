import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  SIconLight,
  SIconRegular,
  SIconThin,
  SackIconDefault,
  SackIconLight,
  SackIconRegular,
  SackIconThin,
  SackDollarIconDefault,
  SackDollarIconLight,
  SackDollarIconRegular,
  SackDollarIconThin,
  SackXmarkIconDefault,
  SackXmarkIconLight,
  SackXmarkIconRegular,
  SackXmarkIconThin,
  SagittariusIconLight,
  SagittariusIconRegular,
  SagittariusIconThin,
  SailboatIconDefault,
  SailboatIconLight,
  SailboatIconRegular,
  SailboatIconThin,
  SaltShakerIconDefault,
  SaltShakerIconLight,
  SaltShakerIconRegular,
  SaltShakerIconThin,
  SandwichIconDefault,
  SandwichIconLight,
  SandwichIconRegular,
  SandwichIconThin,
  SatelliteIconDefault,
  SatelliteIconLight,
  SatelliteIconRegular,
  SatelliteIconThin,
  SatelliteDishIconDefault,
  SatelliteDishIconLight,
  SatelliteDishIconRegular,
  SatelliteDishIconThin,
  SausageIconDefault,
  SausageIconLight,
  SausageIconRegular,
  SausageIconThin,
  SaxHotIconDefault,
  SaxHotIconLight,
  SaxHotIconRegular,
  SaxHotIconThin,
  SaxophoneIconDefault,
  SaxophoneIconLight,
  SaxophoneIconRegular,
  SaxophoneIconThin,
  ScalpelIconDefault,
  ScalpelIconLight,
  ScalpelIconRegular,
  ScalpelIconThin,
  ScalpelLineDashedIconDefault,
  ScalpelLineDashedIconLight,
  ScalpelLineDashedIconRegular,
  ScalpelLineDashedIconThin,
  ScannerIconDefault,
  ScannerIconLight,
  ScannerIconRegular,
  ScannerIconThin,
  ScannerImageIconDefault,
  ScannerImageIconLight,
  ScannerImageIconRegular,
  ScannerImageIconThin,
  ScannerKeyboardIconDefault,
  ScannerKeyboardIconLight,
  ScannerKeyboardIconRegular,
  ScannerKeyboardIconThin,
  ScannerTouchscreenIconDefault,
  ScannerTouchscreenIconLight,
  ScannerTouchscreenIconRegular,
  ScannerTouchscreenIconThin,
  ScarecrowIconDefault,
  ScarecrowIconLight,
  ScarecrowIconRegular,
  ScarecrowIconThin,
  ScarfIconDefault,
  ScarfIconLight,
  ScarfIconRegular,
  ScarfIconThin,
  SchoolIconDefault,
  SchoolIconLight,
  SchoolIconRegular,
  SchoolIconThin,
  SchoolCircleCheckIconDefault,
  SchoolCircleCheckIconLight,
  SchoolCircleCheckIconRegular,
  SchoolCircleCheckIconThin,
  SchoolCircleExclamationIconDefault,
  SchoolCircleExclamationIconLight,
  SchoolCircleExclamationIconRegular,
  SchoolCircleExclamationIconThin,
  SchoolCircleXmarkIconDefault,
  SchoolCircleXmarkIconLight,
  SchoolCircleXmarkIconRegular,
  SchoolCircleXmarkIconThin,
  SchoolFlagIconDefault,
  SchoolFlagIconLight,
  SchoolFlagIconRegular,
  SchoolFlagIconThin,
  SchoolLockIconDefault,
  SchoolLockIconLight,
  SchoolLockIconRegular,
  SchoolLockIconThin,
  SchoolUnlockIconDefault,
  SchoolUnlockIconLight,
  SchoolUnlockIconRegular,
  SchoolUnlockIconThin,
  ScooterIconDefault,
  ScooterIconLight,
  ScooterIconRegular,
  ScooterIconThin,
  ScorpioIconLight,
  ScorpioIconRegular,
  ScorpioIconThin,
  ScreenUsersIconDefault,
  ScreenUsersIconLight,
  ScreenUsersIconRegular,
  ScreenUsersIconThin,
  ScreencastIconDefault,
  ScreencastIconLight,
  ScreencastIconRegular,
  ScreencastIconThin,
  ScrewdriverIconDefault,
  ScrewdriverIconLight,
  ScrewdriverIconRegular,
  ScrewdriverIconThin,
  ScrewdriverWrenchIconDefault,
  ScrewdriverWrenchIconLight,
  ScrewdriverWrenchIconRegular,
  ScrewdriverWrenchIconThin,
  ScribbleIconLight,
  ScribbleIconRegular,
  ScribbleIconThin,
  ScrollIconDefault,
  ScrollIconLight,
  ScrollIconRegular,
  ScrollIconThin,
  ScrollOldIconDefault,
  ScrollOldIconLight,
  ScrollOldIconRegular,
  ScrollOldIconThin,
  ScrollTorahIconDefault,
  ScrollTorahIconLight,
  ScrollTorahIconRegular,
  ScrollTorahIconThin,
  ScrubberIconDefault,
  ScrubberIconLight,
  ScrubberIconRegular,
  ScrubberIconThin,
  ScytheIconDefault,
  ScytheIconLight,
  ScytheIconRegular,
  ScytheIconThin,
  SdCardIconDefault,
  SdCardIconLight,
  SdCardIconRegular,
  SdCardIconThin,
  SdCardsIconDefault,
  SdCardsIconLight,
  SdCardsIconRegular,
  SdCardsIconThin,
  SealIconLight,
  SealIconRegular,
  SealIconThin,
  SealExclamationIconDefault,
  SealExclamationIconLight,
  SealExclamationIconRegular,
  SealExclamationIconThin,
  SealQuestionIconDefault,
  SealQuestionIconLight,
  SealQuestionIconRegular,
  SealQuestionIconThin,
  SeatIconDefault,
  SeatIconLight,
  SeatIconRegular,
  SeatIconThin,
  SeatAirlineIconDefault,
  SeatAirlineIconLight,
  SeatAirlineIconRegular,
  SeatAirlineIconThin,
  SeatAirlineWindowIconDefault,
  SeatAirlineWindowIconLight,
  SeatAirlineWindowIconRegular,
  SeatAirlineWindowIconThin,
  SeatsIconDefault,
  SeatsIconLight,
  SeatsIconRegular,
  SeatsIconThin,
  SectionIconDefault,
  SectionIconLight,
  SectionIconRegular,
  SectionIconThin,
  SeedlingIconDefault,
  SeedlingIconLight,
  SeedlingIconRegular,
  SeedlingIconThin,
  SemicolonIconDefault,
  SemicolonIconLight,
  SemicolonIconRegular,
  SemicolonIconThin,
  SendBackIconDefault,
  SendBackIconLight,
  SendBackIconRegular,
  SendBackIconThin,
  SendBackwardIconDefault,
  SendBackwardIconLight,
  SendBackwardIconRegular,
  SendBackwardIconThin,
  SensorIconDefault,
  SensorIconLight,
  SensorIconRegular,
  SensorIconThin,
  SensorAlertIconDefault,
  SensorAlertIconLight,
  SensorAlertIconRegular,
  SensorAlertIconThin,
  SensorCloudIconDefault,
  SensorCloudIconLight,
  SensorCloudIconRegular,
  SensorCloudIconThin,
  SensorFireIconDefault,
  SensorFireIconLight,
  SensorFireIconRegular,
  SensorFireIconThin,
  SensorOnIconDefault,
  SensorOnIconLight,
  SensorOnIconRegular,
  SensorOnIconThin,
  ServerIconDefault,
  ServerIconLight,
  ServerIconRegular,
  ServerIconThin,
  ShapesIconDefault,
  ShapesIconLight,
  ShapesIconRegular,
  ShapesIconThin,
  ShareAllIconDefault,
  ShareAllIconLight,
  ShareAllIconRegular,
  ShareAllIconThin,
  ShareAltIconDefault,
  ShareAltIconLight,
  ShareAltIconRegular,
  ShareAltIconThin,
  ShareAltSquareIconDefault,
  ShareAltSquareIconLight,
  ShareAltSquareIconRegular,
  ShareAltSquareIconThin,
  ShareFromSquareIconDefault,
  ShareFromSquareIconLight,
  ShareFromSquareIconRegular,
  ShareFromSquareIconThin,
  SheepIconDefault,
  SheepIconLight,
  SheepIconRegular,
  SheepIconThin,
  SheetPlasticIconDefault,
  SheetPlasticIconLight,
  SheetPlasticIconRegular,
  SheetPlasticIconThin,
  ShelvesEmptyIconLight,
  ShelvesEmptyIconRegular,
  ShelvesEmptyIconThin,
  ShieldIconLight,
  ShieldIconRegular,
  ShieldIconThin,
  ShieldAltIconDefault,
  ShieldAltIconLight,
  ShieldAltIconRegular,
  ShieldAltIconThin,
  ShieldCatIconDefault,
  ShieldCatIconLight,
  ShieldCatIconRegular,
  ShieldCatIconThin,
  ShieldCheckIconDefault,
  ShieldCheckIconLight,
  ShieldCheckIconRegular,
  ShieldCheckIconThin,
  ShieldCrossIconDefault,
  ShieldCrossIconLight,
  ShieldCrossIconRegular,
  ShieldCrossIconThin,
  ShieldDogIconDefault,
  ShieldDogIconLight,
  ShieldDogIconRegular,
  ShieldDogIconThin,
  ShieldExclamationIconDefault,
  ShieldExclamationIconLight,
  ShieldExclamationIconRegular,
  ShieldExclamationIconThin,
  ShieldHeartIconDefault,
  ShieldHeartIconLight,
  ShieldHeartIconRegular,
  ShieldHeartIconThin,
  ShieldKeyholeIconDefault,
  ShieldKeyholeIconLight,
  ShieldKeyholeIconRegular,
  ShieldKeyholeIconThin,
  ShieldMinusIconDefault,
  ShieldMinusIconLight,
  ShieldMinusIconRegular,
  ShieldMinusIconThin,
  ShieldPlusIconDefault,
  ShieldPlusIconLight,
  ShieldPlusIconRegular,
  ShieldPlusIconThin,
  ShieldQuarteredIconDefault,
  ShieldQuarteredIconLight,
  ShieldQuarteredIconRegular,
  ShieldQuarteredIconThin,
  ShieldSlashIconDefault,
  ShieldSlashIconLight,
  ShieldSlashIconRegular,
  ShieldSlashIconThin,
  ShieldTimesIconDefault,
  ShieldTimesIconLight,
  ShieldTimesIconRegular,
  ShieldTimesIconThin,
  ShieldUserIconDefault,
  ShieldUserIconLight,
  ShieldUserIconRegular,
  ShieldUserIconThin,
  ShieldVirusIconDefault,
  ShieldVirusIconLight,
  ShieldVirusIconRegular,
  ShieldVirusIconThin,
  ShipIconDefault,
  ShipIconLight,
  ShipIconRegular,
  ShipIconThin,
  ShipLargeIconDefault,
  ShipLargeIconLight,
  ShipLargeIconRegular,
  ShipLargeIconThin,
  ShippingFastIconDefault,
  ShippingFastIconLight,
  ShippingFastIconRegular,
  ShippingFastIconThin,
  ShippingTimedIconDefault,
  ShippingTimedIconLight,
  ShippingTimedIconRegular,
  ShippingTimedIconThin,
  ShirtIconDefault,
  ShirtIconLight,
  ShirtIconRegular,
  ShirtIconThin,
  ShirtJerseyIconDefault,
  ShirtJerseyIconLight,
  ShirtJerseyIconRegular,
  ShirtJerseyIconThin,
  ShirtLongSleeveIconDefault,
  ShirtLongSleeveIconLight,
  ShirtLongSleeveIconRegular,
  ShirtLongSleeveIconThin,
  ShirtRunningIconDefault,
  ShirtRunningIconLight,
  ShirtRunningIconRegular,
  ShirtRunningIconThin,
  ShirtTankTopIconLight,
  ShirtTankTopIconRegular,
  ShirtTankTopIconThin,
  ShishKebabIconDefault,
  ShishKebabIconLight,
  ShishKebabIconRegular,
  ShishKebabIconThin,
  ShoeIconDefault,
  ShoeIconLight,
  ShoeIconRegular,
  ShoeIconThin,
  ShoePrintsIconDefault,
  ShoePrintsIconLight,
  ShoePrintsIconRegular,
  ShoePrintsIconThin,
  ShopIconDefault,
  ShopIconLight,
  ShopIconRegular,
  ShopIconThin,
  Shop24IconDefault,
  Shop24IconLight,
  Shop24IconRegular,
  Shop24IconThin,
  ShopLockIconDefault,
  ShopLockIconLight,
  ShopLockIconRegular,
  ShopLockIconThin,
  ShopSlashIconDefault,
  ShopSlashIconLight,
  ShopSlashIconRegular,
  ShopSlashIconThin,
  ShortsIconDefault,
  ShortsIconLight,
  ShortsIconRegular,
  ShortsIconThin,
  ShovelIconDefault,
  ShovelIconLight,
  ShovelIconRegular,
  ShovelIconThin,
  ShovelSnowIconDefault,
  ShovelSnowIconLight,
  ShovelSnowIconRegular,
  ShovelSnowIconThin,
  ShowerIconDefault,
  ShowerIconLight,
  ShowerIconRegular,
  ShowerIconThin,
  ShowerAltIconDefault,
  ShowerAltIconLight,
  ShowerAltIconRegular,
  ShowerAltIconThin,
  ShredderIconDefault,
  ShredderIconLight,
  ShredderIconRegular,
  ShredderIconThin,
  ShrimpIconDefault,
  ShrimpIconLight,
  ShrimpIconRegular,
  ShrimpIconThin,
  ShuttersIconDefault,
  ShuttersIconLight,
  ShuttersIconRegular,
  ShuttersIconThin,
  ShuttleSpaceIconDefault,
  ShuttleSpaceIconLight,
  ShuttleSpaceIconRegular,
  ShuttleSpaceIconThin,
  ShuttleSpaceVerticalIconDefault,
  ShuttleSpaceVerticalIconLight,
  ShuttleSpaceVerticalIconRegular,
  ShuttleSpaceVerticalIconThin,
  ShuttleVanIconDefault,
  ShuttleVanIconLight,
  ShuttleVanIconRegular,
  ShuttleVanIconThin,
  ShuttlecockIconDefault,
  ShuttlecockIconLight,
  ShuttlecockIconRegular,
  ShuttlecockIconThin,
  SickleIconDefault,
  SickleIconLight,
  SickleIconRegular,
  SickleIconThin,
  SidebarIconDefault,
  SidebarIconLight,
  SidebarIconRegular,
  SidebarIconThin,
  SidebarFlipIconDefault,
  SidebarFlipIconLight,
  SidebarFlipIconRegular,
  SidebarFlipIconThin,
  SigmaIconLight,
  SigmaIconRegular,
  SigmaIconThin,
  SignIconDefault,
  SignIconLight,
  SignIconRegular,
  SignIconThin,
  SignPostIconDefault,
  SignPostIconLight,
  SignPostIconRegular,
  SignPostIconThin,
  SignPostsIconDefault,
  SignPostsIconLight,
  SignPostsIconRegular,
  SignPostsIconThin,
  SignPostsWrenchIconDefault,
  SignPostsWrenchIconLight,
  SignPostsWrenchIconRegular,
  SignPostsWrenchIconThin,
  SignalIconDefault,
  SignalIconLight,
  SignalIconRegular,
  SignalIconThin,
  Signal1IconDefault,
  Signal1IconLight,
  Signal1IconRegular,
  Signal1IconThin,
  Signal2IconDefault,
  Signal2IconLight,
  Signal2IconRegular,
  Signal2IconThin,
  Signal3IconDefault,
  Signal3IconLight,
  Signal3IconRegular,
  Signal3IconThin,
  Signal4IconDefault,
  Signal4IconLight,
  Signal4IconRegular,
  Signal4IconThin,
  SignalAltIconDefault,
  SignalAltIconLight,
  SignalAltIconRegular,
  SignalAltIconThin,
  SignalAlt1IconDefault,
  SignalAlt1IconLight,
  SignalAlt1IconRegular,
  SignalAlt1IconThin,
  SignalAlt2IconDefault,
  SignalAlt2IconLight,
  SignalAlt2IconRegular,
  SignalAlt2IconThin,
  SignalAlt3IconDefault,
  SignalAlt3IconLight,
  SignalAlt3IconRegular,
  SignalAlt3IconThin,
  SignalAltSlashIconDefault,
  SignalAltSlashIconLight,
  SignalAltSlashIconRegular,
  SignalAltSlashIconThin,
  SignalSlashIconDefault,
  SignalSlashIconLight,
  SignalSlashIconRegular,
  SignalSlashIconThin,
  SignalStreamIconDefault,
  SignalStreamIconLight,
  SignalStreamIconRegular,
  SignalStreamIconThin,
  SignalStreamSlashIconDefault,
  SignalStreamSlashIconLight,
  SignalStreamSlashIconRegular,
  SignalStreamSlashIconThin,
  SignaporeDollarSignIconDefault,
  SignaporeDollarSignIconLight,
  SignaporeDollarSignIconRegular,
  SignaporeDollarSignIconThin,
  SignatureIconDefault,
  SignatureIconLight,
  SignatureIconRegular,
  SignatureIconThin,
  SignatureLockIconDefault,
  SignatureLockIconLight,
  SignatureLockIconRegular,
  SignatureLockIconThin,
  SignatureSlashIconDefault,
  SignatureSlashIconLight,
  SignatureSlashIconRegular,
  SignatureSlashIconThin,
  SimCardIconDefault,
  SimCardIconLight,
  SimCardIconRegular,
  SimCardIconThin,
  SimCardsIconDefault,
  SimCardsIconLight,
  SimCardsIconRegular,
  SimCardsIconThin,
  SingleQuoteLeftIconLight,
  SingleQuoteLeftIconRegular,
  SingleQuoteLeftIconThin,
  SingleQuoteRightIconLight,
  SingleQuoteRightIconRegular,
  SingleQuoteRightIconThin,
  SinkIconDefault,
  SinkIconLight,
  SinkIconRegular,
  SinkIconThin,
  SirenIconDefault,
  SirenIconLight,
  SirenIconRegular,
  SirenIconThin,
  SirenOnIconDefault,
  SirenOnIconLight,
  SirenOnIconRegular,
  SirenOnIconThin,
  SitemapIconDefault,
  SitemapIconLight,
  SitemapIconRegular,
  SitemapIconThin,
  SkeletonIconDefault,
  SkeletonIconLight,
  SkeletonIconRegular,
  SkeletonIconThin,
  SkeletonRibsIconDefault,
  SkeletonRibsIconLight,
  SkeletonRibsIconRegular,
  SkeletonRibsIconThin,
  SkiBootIconDefault,
  SkiBootIconLight,
  SkiBootIconRegular,
  SkiBootIconThin,
  SkiBootSkiIconDefault,
  SkiBootSkiIconLight,
  SkiBootSkiIconRegular,
  SkiBootSkiIconThin,
  SkullIconDefault,
  SkullIconLight,
  SkullIconRegular,
  SkullIconThin,
  SkullCowIconDefault,
  SkullCowIconLight,
  SkullCowIconRegular,
  SkullCowIconThin,
  SkullCrossbonesIconDefault,
  SkullCrossbonesIconLight,
  SkullCrossbonesIconRegular,
  SkullCrossbonesIconThin,
  SlashIconLight,
  SlashIconRegular,
  SlashIconThin,
  SlashBackIconLight,
  SlashBackIconRegular,
  SlashBackIconThin,
  SlashForwardIconLight,
  SlashForwardIconRegular,
  SlashForwardIconThin,
  SleighIconDefault,
  SleighIconLight,
  SleighIconRegular,
  SleighIconThin,
  SliderIconDefault,
  SliderIconLight,
  SliderIconRegular,
  SliderIconThin,
  SliderCircleIconDefault,
  SliderCircleIconLight,
  SliderCircleIconRegular,
  SliderCircleIconThin,
  SlidersIconDefault,
  SlidersIconLight,
  SlidersIconRegular,
  SlidersIconThin,
  SlidersHSquareIconDefault,
  SlidersHSquareIconLight,
  SlidersHSquareIconRegular,
  SlidersHSquareIconThin,
  SlidersSimpleIconDefault,
  SlidersSimpleIconLight,
  SlidersSimpleIconRegular,
  SlidersSimpleIconThin,
  SlidersUpIconDefault,
  SlidersUpIconLight,
  SlidersUpIconRegular,
  SlidersUpIconThin,
  SlidersVSquareIconDefault,
  SlidersVSquareIconLight,
  SlidersVSquareIconRegular,
  SlidersVSquareIconThin,
  SlotMachineIconDefault,
  SlotMachineIconLight,
  SlotMachineIconRegular,
  SlotMachineIconThin,
  SmogIconDefault,
  SmogIconLight,
  SmogIconRegular,
  SmogIconThin,
  SmokeIconDefault,
  SmokeIconLight,
  SmokeIconRegular,
  SmokeIconThin,
  SmokingIconDefault,
  SmokingIconLight,
  SmokingIconRegular,
  SmokingIconThin,
  SnakeIconDefault,
  SnakeIconLight,
  SnakeIconRegular,
  SnakeIconThin,
  SneakerIconDefault,
  SneakerIconLight,
  SneakerIconRegular,
  SneakerIconThin,
  SneakerRunningIconDefault,
  SneakerRunningIconLight,
  SneakerRunningIconRegular,
  SneakerRunningIconThin,
  SnoozeIconDefault,
  SnoozeIconLight,
  SnoozeIconRegular,
  SnoozeIconThin,
  SnowBlowingIconDefault,
  SnowBlowingIconLight,
  SnowBlowingIconRegular,
  SnowBlowingIconThin,
  SnowflakeIconDefault,
  SnowflakeIconLight,
  SnowflakeIconRegular,
  SnowflakeIconThin,
  SnowflakeDropletsIconDefault,
  SnowflakeDropletsIconLight,
  SnowflakeDropletsIconRegular,
  SnowflakeDropletsIconThin,
  SnowflakesIconDefault,
  SnowflakesIconLight,
  SnowflakesIconRegular,
  SnowflakesIconThin,
  SnowmanIconDefault,
  SnowmanIconLight,
  SnowmanIconRegular,
  SnowmanIconThin,
  SnowmobileBlankIconDefault,
  SnowmobileBlankIconLight,
  SnowmobileBlankIconRegular,
  SnowmobileBlankIconThin,
  SnowplowIconDefault,
  SnowplowIconLight,
  SnowplowIconRegular,
  SnowplowIconThin,
  SoapIconDefault,
  SoapIconLight,
  SoapIconRegular,
  SoapIconThin,
  SocksIconDefault,
  SocksIconLight,
  SocksIconRegular,
  SocksIconThin,
  SolarPanelIconDefault,
  SolarPanelIconLight,
  SolarPanelIconRegular,
  SolarPanelIconThin,
  SolarSystemIconDefault,
  SolarSystemIconLight,
  SolarSystemIconRegular,
  SolarSystemIconThin,
  SortIconDefault,
  SortIconLight,
  SortIconRegular,
  SortIconThin,
  SortAscIconDefault,
  SortAscIconLight,
  SortAscIconRegular,
  SortAscIconThin,
  SortDescIconDefault,
  SortDescIconLight,
  SortDescIconRegular,
  SortDescIconThin,
  SpaceStationMoonIconDefault,
  SpaceStationMoonIconLight,
  SpaceStationMoonIconRegular,
  SpaceStationMoonIconThin,
  SpaceStationMoonAltIconDefault,
  SpaceStationMoonAltIconLight,
  SpaceStationMoonAltIconRegular,
  SpaceStationMoonAltIconThin,
  SpadeIconDefault,
  SpadeIconLight,
  SpadeIconRegular,
  SpadeIconThin,
  SparkleIconLight,
  SparkleIconRegular,
  SparkleIconThin,
  SparklesIconDefault,
  SparklesIconLight,
  SparklesIconRegular,
  SparklesIconThin,
  SpeakerIconDefault,
  SpeakerIconLight,
  SpeakerIconRegular,
  SpeakerIconThin,
  SpeakersIconDefault,
  SpeakersIconLight,
  SpeakersIconRegular,
  SpeakersIconThin,
  SpellCheckIconDefault,
  SpellCheckIconLight,
  SpellCheckIconRegular,
  SpellCheckIconThin,
  SpiderIconDefault,
  SpiderIconLight,
  SpiderIconRegular,
  SpiderIconThin,
  SpiderBlackWidowIconDefault,
  SpiderBlackWidowIconLight,
  SpiderBlackWidowIconRegular,
  SpiderBlackWidowIconThin,
  SpiderWebIconDefault,
  SpiderWebIconLight,
  SpiderWebIconRegular,
  SpiderWebIconThin,
  SpineIconDefault,
  SpineIconLight,
  SpineIconRegular,
  SpineIconThin,
  SpinnerIconDefault,
  SpinnerIconLight,
  SpinnerIconRegular,
  SpinnerIconThin,
  SpinnerScaleIconDefault,
  SpinnerScaleIconLight,
  SpinnerScaleIconRegular,
  SpinnerScaleIconThin,
  SpinnerThirdIconDefault,
  SpinnerThirdIconLight,
  SpinnerThirdIconRegular,
  SpinnerThirdIconThin,
  SpiralIconDefault,
  SpiralIconLight,
  SpiralIconRegular,
  SpiralIconThin,
  SplitIconDefault,
  SplitIconLight,
  SplitIconRegular,
  SplitIconThin,
  SplotchIconLight,
  SplotchIconRegular,
  SplotchIconThin,
  SpoonIconDefault,
  SpoonIconLight,
  SpoonIconRegular,
  SpoonIconThin,
  SportsballIconDefault,
  SportsballIconLight,
  SportsballIconRegular,
  SportsballIconThin,
  SprayCanIconDefault,
  SprayCanIconLight,
  SprayCanIconRegular,
  SprayCanIconThin,
  SprinklerIconDefault,
  SprinklerIconLight,
  SprinklerIconRegular,
  SprinklerIconThin,
  SprinklerCeilingIconDefault,
  SprinklerCeilingIconLight,
  SprinklerCeilingIconRegular,
  SprinklerCeilingIconThin,
  SquareIconLight,
  SquareIconRegular,
  SquareIconThin,
  Square0IconDefault,
  Square0IconLight,
  Square0IconRegular,
  Square0IconThin,
  Square1IconDefault,
  Square1IconLight,
  Square1IconRegular,
  Square1IconThin,
  Square2IconDefault,
  Square2IconLight,
  Square2IconRegular,
  Square2IconThin,
  Square3IconDefault,
  Square3IconLight,
  Square3IconRegular,
  Square3IconThin,
  Square4IconDefault,
  Square4IconLight,
  Square4IconRegular,
  Square4IconThin,
  Square5IconDefault,
  Square5IconLight,
  Square5IconRegular,
  Square5IconThin,
  Square6IconDefault,
  Square6IconLight,
  Square6IconRegular,
  Square6IconThin,
  Square7IconDefault,
  Square7IconLight,
  Square7IconRegular,
  Square7IconThin,
  Square8IconDefault,
  Square8IconLight,
  Square8IconRegular,
  Square8IconThin,
  Square9IconDefault,
  Square9IconLight,
  Square9IconRegular,
  Square9IconThin,
  SquareAIconDefault,
  SquareAIconLight,
  SquareAIconRegular,
  SquareAIconThin,
  SquareALockIconDefault,
  SquareALockIconLight,
  SquareALockIconRegular,
  SquareALockIconThin,
  SquareAmpersandIconDefault,
  SquareAmpersandIconLight,
  SquareAmpersandIconRegular,
  SquareAmpersandIconThin,
  SquareArrowDownLeftIconDefault,
  SquareArrowDownLeftIconLight,
  SquareArrowDownLeftIconRegular,
  SquareArrowDownLeftIconThin,
  SquareArrowDownRightIconDefault,
  SquareArrowDownRightIconLight,
  SquareArrowDownRightIconRegular,
  SquareArrowDownRightIconThin,
  SquareArrowUpLeftIconDefault,
  SquareArrowUpLeftIconLight,
  SquareArrowUpLeftIconRegular,
  SquareArrowUpLeftIconThin,
  SquareAustralIconDefault,
  SquareAustralIconLight,
  SquareAustralIconRegular,
  SquareAustralIconThin,
  SquareAustralianDollarIconDefault,
  SquareAustralianDollarIconLight,
  SquareAustralianDollarIconRegular,
  SquareAustralianDollarIconThin,
  SquareBIconDefault,
  SquareBIconLight,
  SquareBIconRegular,
  SquareBIconThin,
  SquareBahtIconDefault,
  SquareBahtIconLight,
  SquareBahtIconRegular,
  SquareBahtIconThin,
  SquareBangladeshiTakaIconDefault,
  SquareBangladeshiTakaIconLight,
  SquareBangladeshiTakaIconRegular,
  SquareBangladeshiTakaIconThin,
  SquareBinaryIconDefault,
  SquareBinaryIconLight,
  SquareBinaryIconRegular,
  SquareBinaryIconThin,
  SquareBitcoinIconDefault,
  SquareBitcoinIconLight,
  SquareBitcoinIconRegular,
  SquareBitcoinIconThin,
  SquareBoltIconDefault,
  SquareBoltIconLight,
  SquareBoltIconRegular,
  SquareBoltIconThin,
  SquareBrazilianRealIconDefault,
  SquareBrazilianRealIconLight,
  SquareBrazilianRealIconRegular,
  SquareBrazilianRealIconThin,
  SquareCIconDefault,
  SquareCIconLight,
  SquareCIconRegular,
  SquareCIconThin,
  SquareCediIconDefault,
  SquareCediIconLight,
  SquareCediIconRegular,
  SquareCediIconThin,
  SquareCentIconDefault,
  SquareCentIconLight,
  SquareCentIconRegular,
  SquareCentIconThin,
  SquareChfIconDefault,
  SquareChfIconLight,
  SquareChfIconRegular,
  SquareChfIconThin,
  SquareCodeIconDefault,
  SquareCodeIconLight,
  SquareCodeIconRegular,
  SquareCodeIconThin,
  SquareColonIconDefault,
  SquareColonIconLight,
  SquareColonIconRegular,
  SquareColonIconThin,
  SquareCruzeiroIconDefault,
  SquareCruzeiroIconLight,
  SquareCruzeiroIconRegular,
  SquareCruzeiroIconThin,
  SquareCurrencyIconDefault,
  SquareCurrencyIconLight,
  SquareCurrencyIconRegular,
  SquareCurrencyIconThin,
  SquareDIconDefault,
  SquareDIconLight,
  SquareDIconRegular,
  SquareDIconThin,
  SquareDanishKroneIconDefault,
  SquareDanishKroneIconLight,
  SquareDanishKroneIconRegular,
  SquareDanishKroneIconThin,
  SquareDashedIconDefault,
  SquareDashedIconLight,
  SquareDashedIconRegular,
  SquareDashedIconThin,
  SquareDashedCirclePlusIconDefault,
  SquareDashedCirclePlusIconLight,
  SquareDashedCirclePlusIconRegular,
  SquareDashedCirclePlusIconThin,
  SquareDivideIconDefault,
  SquareDivideIconLight,
  SquareDivideIconRegular,
  SquareDivideIconThin,
  SquareDongIconDefault,
  SquareDongIconLight,
  SquareDongIconRegular,
  SquareDongIconThin,
  SquareDownLeftIconDefault,
  SquareDownLeftIconLight,
  SquareDownLeftIconRegular,
  SquareDownLeftIconThin,
  SquareDownRightIconDefault,
  SquareDownRightIconLight,
  SquareDownRightIconRegular,
  SquareDownRightIconThin,
  SquareEIconDefault,
  SquareEIconLight,
  SquareEIconRegular,
  SquareEIconThin,
  SquareEllipsisIconDefault,
  SquareEllipsisIconLight,
  SquareEllipsisIconRegular,
  SquareEllipsisIconThin,
  SquareEllipsisVerticalIconDefault,
  SquareEllipsisVerticalIconLight,
  SquareEllipsisVerticalIconRegular,
  SquareEllipsisVerticalIconThin,
  SquareEqualsIconDefault,
  SquareEqualsIconLight,
  SquareEqualsIconRegular,
  SquareEqualsIconThin,
  SquareEuroIconDefault,
  SquareEuroIconLight,
  SquareEuroIconRegular,
  SquareEuroIconThin,
  SquareEurozoneIconDefault,
  SquareEurozoneIconLight,
  SquareEurozoneIconRegular,
  SquareEurozoneIconThin,
  SquareFIconDefault,
  SquareFIconLight,
  SquareFIconRegular,
  SquareFIconThin,
  SquareFlorinIconDefault,
  SquareFlorinIconLight,
  SquareFlorinIconRegular,
  SquareFlorinIconThin,
  SquareFrancIconDefault,
  SquareFrancIconLight,
  SquareFrancIconRegular,
  SquareFrancIconThin,
  SquareFullIconLight,
  SquareFullIconRegular,
  SquareFullIconThin,
  SquareGIconDefault,
  SquareGIconLight,
  SquareGIconRegular,
  SquareGIconThin,
  SquareGuaraniIconDefault,
  SquareGuaraniIconLight,
  SquareGuaraniIconRegular,
  SquareGuaraniIconThin,
  SquareHalfIconDefault,
  SquareHalfIconLight,
  SquareHalfIconRegular,
  SquareHalfIconThin,
  SquareHalfHorizontalIconDefault,
  SquareHalfHorizontalIconLight,
  SquareHalfHorizontalIconRegular,
  SquareHalfHorizontalIconThin,
  SquareHalfStrokeIconDefault,
  SquareHalfStrokeIconLight,
  SquareHalfStrokeIconRegular,
  SquareHalfStrokeIconThin,
  SquareHalfStrokeHorizontalIconDefault,
  SquareHalfStrokeHorizontalIconLight,
  SquareHalfStrokeHorizontalIconRegular,
  SquareHalfStrokeHorizontalIconThin,
  SquareHryvniaIconDefault,
  SquareHryvniaIconLight,
  SquareHryvniaIconRegular,
  SquareHryvniaIconThin,
  SquareIIconDefault,
  SquareIIconLight,
  SquareIIconRegular,
  SquareIIconThin,
  SquareIndianRupeeIconDefault,
  SquareIndianRupeeIconLight,
  SquareIndianRupeeIconRegular,
  SquareIndianRupeeIconThin,
  SquareJIconDefault,
  SquareJIconLight,
  SquareJIconRegular,
  SquareJIconThin,
  SquareKIconDefault,
  SquareKIconLight,
  SquareKIconRegular,
  SquareKIconThin,
  SquareKanbanIconDefault,
  SquareKanbanIconLight,
  SquareKanbanIconRegular,
  SquareKanbanIconThin,
  SquareKipIconDefault,
  SquareKipIconLight,
  SquareKipIconRegular,
  SquareKipIconThin,
  SquareLIconDefault,
  SquareLIconLight,
  SquareLIconRegular,
  SquareLIconThin,
  SquareLariIconDefault,
  SquareLariIconLight,
  SquareLariIconRegular,
  SquareLariIconThin,
  SquareLiraIconDefault,
  SquareLiraIconLight,
  SquareLiraIconRegular,
  SquareLiraIconThin,
  SquareListIconDefault,
  SquareListIconLight,
  SquareListIconRegular,
  SquareListIconThin,
  SquareLitecoinIconDefault,
  SquareLitecoinIconLight,
  SquareLitecoinIconRegular,
  SquareLitecoinIconThin,
  SquareMIconDefault,
  SquareMIconLight,
  SquareMIconRegular,
  SquareMIconThin,
  SquareMalaysianRinggitIconDefault,
  SquareMalaysianRinggitIconLight,
  SquareMalaysianRinggitIconRegular,
  SquareMalaysianRinggitIconThin,
  SquareManatIconDefault,
  SquareManatIconLight,
  SquareManatIconRegular,
  SquareManatIconThin,
  SquareMicrophoneIconDefault,
  SquareMicrophoneIconLight,
  SquareMicrophoneIconRegular,
  SquareMicrophoneIconThin,
  SquareMillIconDefault,
  SquareMillIconLight,
  SquareMillIconRegular,
  SquareMillIconThin,
  SquareNIconDefault,
  SquareNIconLight,
  SquareNIconRegular,
  SquareNIconThin,
  SquareNairaIconDefault,
  SquareNairaIconLight,
  SquareNairaIconRegular,
  SquareNairaIconThin,
  SquareNfiIconDefault,
  SquareNfiIconLight,
  SquareNfiIconRegular,
  SquareNfiIconThin,
  SquareNorwegianKroneIconDefault,
  SquareNorwegianKroneIconLight,
  SquareNorwegianKroneIconRegular,
  SquareNorwegianKroneIconThin,
  SquareOIconDefault,
  SquareOIconLight,
  SquareOIconRegular,
  SquareOIconThin,
  SquarePIconDefault,
  SquarePIconLight,
  SquarePIconRegular,
  SquarePIconThin,
  SquarePersonConfinedIconDefault,
  SquarePersonConfinedIconLight,
  SquarePersonConfinedIconRegular,
  SquarePersonConfinedIconThin,
  SquarePeruvianSolesIconDefault,
  SquarePeruvianSolesIconLight,
  SquarePeruvianSolesIconRegular,
  SquarePeruvianSolesIconThin,
  SquarePesetaIconDefault,
  SquarePesetaIconLight,
  SquarePesetaIconRegular,
  SquarePesetaIconThin,
  SquarePesoIconDefault,
  SquarePesoIconLight,
  SquarePesoIconRegular,
  SquarePesoIconThin,
  SquarePolishZlotyIconDefault,
  SquarePolishZlotyIconLight,
  SquarePolishZlotyIconRegular,
  SquarePolishZlotyIconThin,
  SquareQIconDefault,
  SquareQIconLight,
  SquareQIconRegular,
  SquareQIconThin,
  SquareQuartersIconDefault,
  SquareQuartersIconLight,
  SquareQuartersIconRegular,
  SquareQuartersIconThin,
  SquareQuoteIconDefault,
  SquareQuoteIconLight,
  SquareQuoteIconRegular,
  SquareQuoteIconThin,
  SquareRIconDefault,
  SquareRIconLight,
  SquareRIconRegular,
  SquareRIconThin,
  SquareRenminbiIconDefault,
  SquareRenminbiIconLight,
  SquareRenminbiIconRegular,
  SquareRenminbiIconThin,
  SquareRingIconDefault,
  SquareRingIconLight,
  SquareRingIconRegular,
  SquareRingIconThin,
  SquareRootIconLight,
  SquareRootIconRegular,
  SquareRootIconThin,
  SquareRootAltIconDefault,
  SquareRootAltIconLight,
  SquareRootAltIconRegular,
  SquareRootAltIconThin,
  SquareRubleIconDefault,
  SquareRubleIconLight,
  SquareRubleIconRegular,
  SquareRubleIconThin,
  SquareRupeeIconDefault,
  SquareRupeeIconLight,
  SquareRupeeIconRegular,
  SquareRupeeIconThin,
  SquareRupiahIconDefault,
  SquareRupiahIconLight,
  SquareRupiahIconRegular,
  SquareRupiahIconThin,
  SquareSIconDefault,
  SquareSIconLight,
  SquareSIconRegular,
  SquareSIconThin,
  SquareShekelIconDefault,
  SquareShekelIconLight,
  SquareShekelIconRegular,
  SquareShekelIconThin,
  SquareSmallIconLight,
  SquareSmallIconRegular,
  SquareSmallIconThin,
  SquareStarIconDefault,
  SquareStarIconLight,
  SquareStarIconRegular,
  SquareStarIconThin,
  SquareSterlingIconDefault,
  SquareSterlingIconLight,
  SquareSterlingIconRegular,
  SquareSterlingIconThin,
  SquareSwedishKronaIconDefault,
  SquareSwedishKronaIconLight,
  SquareSwedishKronaIconRegular,
  SquareSwedishKronaIconThin,
  SquareTIconDefault,
  SquareTIconLight,
  SquareTIconRegular,
  SquareTIconThin,
  SquareTengeIconDefault,
  SquareTengeIconLight,
  SquareTengeIconRegular,
  SquareTengeIconThin,
  SquareTerminalIconDefault,
  SquareTerminalIconLight,
  SquareTerminalIconRegular,
  SquareTerminalIconThin,
  SquareTugrikIconDefault,
  SquareTugrikIconLight,
  SquareTugrikIconRegular,
  SquareTugrikIconThin,
  SquareTurkishLiraIconDefault,
  SquareTurkishLiraIconLight,
  SquareTurkishLiraIconRegular,
  SquareTurkishLiraIconThin,
  SquareUIconDefault,
  SquareUIconLight,
  SquareUIconRegular,
  SquareUIconThin,
  SquareUpLeftIconDefault,
  SquareUpLeftIconLight,
  SquareUpLeftIconRegular,
  SquareUpLeftIconThin,
  SquareUserIconDefault,
  SquareUserIconLight,
  SquareUserIconRegular,
  SquareUserIconThin,
  SquareVIconDefault,
  SquareVIconLight,
  SquareVIconRegular,
  SquareVIconThin,
  SquareVirusIconDefault,
  SquareVirusIconLight,
  SquareVirusIconRegular,
  SquareVirusIconThin,
  SquareWIconDefault,
  SquareWIconLight,
  SquareWIconRegular,
  SquareWIconThin,
  SquareWonIconDefault,
  SquareWonIconLight,
  SquareWonIconRegular,
  SquareWonIconThin,
  SquareXIconDefault,
  SquareXIconLight,
  SquareXIconRegular,
  SquareXIconThin,
  SquareXmarkIconDefault,
  SquareXmarkIconLight,
  SquareXmarkIconRegular,
  SquareXmarkIconThin,
  SquareYIconDefault,
  SquareYIconLight,
  SquareYIconRegular,
  SquareYIconThin,
  SquareYenIconDefault,
  SquareYenIconLight,
  SquareYenIconRegular,
  SquareYenIconThin,
  SquareZIconDefault,
  SquareZIconLight,
  SquareZIconRegular,
  SquareZIconThin,
  SquareaporeDollarIconDefault,
  SquareaporeDollarIconLight,
  SquareaporeDollarIconRegular,
  SquareaporeDollarIconThin,
  SquidIconDefault,
  SquidIconLight,
  SquidIconRegular,
  SquidIconThin,
  SquirrelIconDefault,
  SquirrelIconLight,
  SquirrelIconRegular,
  SquirrelIconThin,
  StadiumIconDefault,
  StadiumIconLight,
  StadiumIconRegular,
  StadiumIconThin,
  StaffIconDefault,
  StaffIconLight,
  StaffIconRegular,
  StaffIconThin,
  StairCarIconDefault,
  StairCarIconLight,
  StairCarIconRegular,
  StairCarIconThin,
  StairsIconDefault,
  StairsIconLight,
  StairsIconRegular,
  StairsIconThin,
  StampIconDefault,
  StampIconLight,
  StampIconRegular,
  StampIconThin,
  StaplerIconDefault,
  StaplerIconLight,
  StaplerIconRegular,
  StaplerIconThin,
  StarIconLight,
  StarIconRegular,
  StarIconThin,
  StarAndCrescentIconDefault,
  StarAndCrescentIconLight,
  StarAndCrescentIconRegular,
  StarAndCrescentIconThin,
  StarChristmasIconDefault,
  StarChristmasIconLight,
  StarChristmasIconRegular,
  StarChristmasIconThin,
  StarExclamationIconDefault,
  StarExclamationIconLight,
  StarExclamationIconRegular,
  StarExclamationIconThin,
  StarHalfIconDefault,
  StarHalfIconLight,
  StarHalfIconRegular,
  StarHalfIconThin,
  StarHalfAltIconDefault,
  StarHalfAltIconLight,
  StarHalfAltIconRegular,
  StarHalfAltIconThin,
  StarOfDavidIconDefault,
  StarOfDavidIconLight,
  StarOfDavidIconRegular,
  StarOfDavidIconThin,
  StarOfLifeIconLight,
  StarOfLifeIconRegular,
  StarOfLifeIconThin,
  StarSharpIconLight,
  StarSharpIconRegular,
  StarSharpIconThin,
  StarSharpHalfIconDefault,
  StarSharpHalfIconLight,
  StarSharpHalfIconRegular,
  StarSharpHalfIconThin,
  StarSharpHalfAltIconDefault,
  StarSharpHalfAltIconLight,
  StarSharpHalfAltIconRegular,
  StarSharpHalfAltIconThin,
  StarShootingIconDefault,
  StarShootingIconLight,
  StarShootingIconRegular,
  StarShootingIconThin,
  StarfighterIconDefault,
  StarfighterIconLight,
  StarfighterIconRegular,
  StarfighterIconThin,
  StarfighterAltIconDefault,
  StarfighterAltIconLight,
  StarfighterAltIconRegular,
  StarfighterAltIconThin,
  StarfighterAltAdvancedIconDefault,
  StarfighterAltAdvancedIconLight,
  StarfighterAltAdvancedIconRegular,
  StarfighterAltAdvancedIconThin,
  StarsIconDefault,
  StarsIconLight,
  StarsIconRegular,
  StarsIconThin,
  StarshipIconDefault,
  StarshipIconLight,
  StarshipIconRegular,
  StarshipIconThin,
  StarshipFreighterIconDefault,
  StarshipFreighterIconLight,
  StarshipFreighterIconRegular,
  StarshipFreighterIconThin,
  SteakIconDefault,
  SteakIconLight,
  SteakIconRegular,
  SteakIconThin,
  SteeringWheelIconDefault,
  SteeringWheelIconLight,
  SteeringWheelIconRegular,
  SteeringWheelIconThin,
  StethoscopeIconDefault,
  StethoscopeIconLight,
  StethoscopeIconRegular,
  StethoscopeIconThin,
  StockingIconDefault,
  StockingIconLight,
  StockingIconRegular,
  StockingIconThin,
  StomachIconDefault,
  StomachIconLight,
  StomachIconRegular,
  StomachIconThin,
  StoolIconDefault,
  StoolIconLight,
  StoolIconRegular,
  StoolIconThin,
  StopIconLight,
  StopIconRegular,
  StopIconThin,
  StopwatchIconDefault,
  StopwatchIconLight,
  StopwatchIconRegular,
  StopwatchIconThin,
  Stopwatch20IconDefault,
  Stopwatch20IconLight,
  Stopwatch20IconRegular,
  Stopwatch20IconThin,
  StoreIconDefault,
  StoreIconLight,
  StoreIconRegular,
  StoreIconThin,
  Store24IconDefault,
  Store24IconLight,
  Store24IconRegular,
  Store24IconThin,
  StoreLockIconDefault,
  StoreLockIconLight,
  StoreLockIconRegular,
  StoreLockIconThin,
  StoreSlashIconDefault,
  StoreSlashIconLight,
  StoreSlashIconRegular,
  StoreSlashIconThin,
  StrawberryIconDefault,
  StrawberryIconLight,
  StrawberryIconRegular,
  StrawberryIconThin,
  StreetViewIconDefault,
  StreetViewIconLight,
  StreetViewIconRegular,
  StreetViewIconThin,
  StretcherIconDefault,
  StretcherIconLight,
  StretcherIconRegular,
  StretcherIconThin,
  StrikethroughIconDefault,
  StrikethroughIconLight,
  StrikethroughIconRegular,
  StrikethroughIconThin,
  StroopwafelIconDefault,
  StroopwafelIconLight,
  StroopwafelIconRegular,
  StroopwafelIconThin,
  SubscriptIconDefault,
  SubscriptIconLight,
  SubscriptIconRegular,
  SubscriptIconThin,
  SubtitlesIconDefault,
  SubtitlesIconLight,
  SubtitlesIconRegular,
  SubtitlesIconThin,
  SubtitlesSlashIconDefault,
  SubtitlesSlashIconLight,
  SubtitlesSlashIconRegular,
  SubtitlesSlashIconThin,
  SubwayIconDefault,
  SubwayIconLight,
  SubwayIconRegular,
  SubwayIconThin,
  SubwayTunnelIconDefault,
  SubwayTunnelIconLight,
  SubwayTunnelIconRegular,
  SubwayTunnelIconThin,
  SuitcaseIconDefault,
  SuitcaseIconLight,
  SuitcaseIconRegular,
  SuitcaseIconThin,
  SuitcaseRollingIconDefault,
  SuitcaseRollingIconLight,
  SuitcaseRollingIconRegular,
  SuitcaseRollingIconThin,
  SunIconDefault,
  SunIconLight,
  SunIconRegular,
  SunIconThin,
  SunAltIconDefault,
  SunAltIconLight,
  SunAltIconRegular,
  SunAltIconThin,
  SunCloudIconDefault,
  SunCloudIconLight,
  SunCloudIconRegular,
  SunCloudIconThin,
  SunDustIconDefault,
  SunDustIconLight,
  SunDustIconRegular,
  SunDustIconThin,
  SunHazeIconDefault,
  SunHazeIconLight,
  SunHazeIconRegular,
  SunHazeIconThin,
  SunPlantWiltIconDefault,
  SunPlantWiltIconLight,
  SunPlantWiltIconRegular,
  SunPlantWiltIconThin,
  SunglassesIconDefault,
  SunglassesIconLight,
  SunglassesIconRegular,
  SunglassesIconThin,
  SunriseIconDefault,
  SunriseIconLight,
  SunriseIconRegular,
  SunriseIconThin,
  SunsetIconDefault,
  SunsetIconLight,
  SunsetIconRegular,
  SunsetIconThin,
  SuperscriptIconDefault,
  SuperscriptIconLight,
  SuperscriptIconRegular,
  SuperscriptIconThin,
  SwapIconDefault,
  SwapIconLight,
  SwapIconRegular,
  SwapIconThin,
  SwapArrowsIconDefault,
  SwapArrowsIconLight,
  SwapArrowsIconRegular,
  SwapArrowsIconThin,
  SwatchbookIconDefault,
  SwatchbookIconLight,
  SwatchbookIconRegular,
  SwatchbookIconThin,
  SwedishKronaSignIconDefault,
  SwedishKronaSignIconLight,
  SwedishKronaSignIconRegular,
  SwedishKronaSignIconThin,
  SwordIconDefault,
  SwordIconLight,
  SwordIconRegular,
  SwordIconThin,
  SwordLaserIconDefault,
  SwordLaserIconLight,
  SwordLaserIconRegular,
  SwordLaserIconThin,
  SwordLaserAltIconDefault,
  SwordLaserAltIconLight,
  SwordLaserAltIconRegular,
  SwordLaserAltIconThin,
  SwordsIconDefault,
  SwordsIconLight,
  SwordsIconRegular,
  SwordsIconThin,
  SwordsLaserIconDefault,
  SwordsLaserIconLight,
  SwordsLaserIconRegular,
  SwordsLaserIconThin,
  SynagogueIconDefault,
  SynagogueIconLight,
  SynagogueIconRegular,
  SynagogueIconThin,
  SyringeIconDefault,
  SyringeIconLight,
  SyringeIconRegular,
  SyringeIconThin,
} from "../../../icons/static/duotone/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const SVariants = {
  "light": SIconLight,
  "regular": SIconRegular,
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
  "default": SackIconDefault,
  "light": SackIconLight,
  "regular": SackIconRegular,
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
  "default": SackDollarIconDefault,
  "light": SackDollarIconLight,
  "regular": SackDollarIconRegular,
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
  "default": SackXmarkIconDefault,
  "light": SackXmarkIconLight,
  "regular": SackXmarkIconRegular,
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
  "default": SailboatIconDefault,
  "light": SailboatIconLight,
  "regular": SailboatIconRegular,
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
  "default": SaltShakerIconDefault,
  "light": SaltShakerIconLight,
  "regular": SaltShakerIconRegular,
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
  "default": SandwichIconDefault,
  "light": SandwichIconLight,
  "regular": SandwichIconRegular,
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
  "default": SatelliteIconDefault,
  "light": SatelliteIconLight,
  "regular": SatelliteIconRegular,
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
  "default": SatelliteDishIconDefault,
  "light": SatelliteDishIconLight,
  "regular": SatelliteDishIconRegular,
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
  "default": SausageIconDefault,
  "light": SausageIconLight,
  "regular": SausageIconRegular,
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
  "default": SaxHotIconDefault,
  "light": SaxHotIconLight,
  "regular": SaxHotIconRegular,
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
  "default": SaxophoneIconDefault,
  "light": SaxophoneIconLight,
  "regular": SaxophoneIconRegular,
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
  "default": ScalpelIconDefault,
  "light": ScalpelIconLight,
  "regular": ScalpelIconRegular,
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
  "default": ScalpelLineDashedIconDefault,
  "light": ScalpelLineDashedIconLight,
  "regular": ScalpelLineDashedIconRegular,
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
  "default": ScannerIconDefault,
  "light": ScannerIconLight,
  "regular": ScannerIconRegular,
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
  "default": ScannerImageIconDefault,
  "light": ScannerImageIconLight,
  "regular": ScannerImageIconRegular,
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
  "default": ScannerKeyboardIconDefault,
  "light": ScannerKeyboardIconLight,
  "regular": ScannerKeyboardIconRegular,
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
  "default": ScannerTouchscreenIconDefault,
  "light": ScannerTouchscreenIconLight,
  "regular": ScannerTouchscreenIconRegular,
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
  "default": ScarecrowIconDefault,
  "light": ScarecrowIconLight,
  "regular": ScarecrowIconRegular,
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
  "default": ScarfIconDefault,
  "light": ScarfIconLight,
  "regular": ScarfIconRegular,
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
  "default": SchoolIconDefault,
  "light": SchoolIconLight,
  "regular": SchoolIconRegular,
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
  "default": SchoolCircleCheckIconDefault,
  "light": SchoolCircleCheckIconLight,
  "regular": SchoolCircleCheckIconRegular,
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
  "default": SchoolCircleExclamationIconDefault,
  "light": SchoolCircleExclamationIconLight,
  "regular": SchoolCircleExclamationIconRegular,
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
  "default": SchoolCircleXmarkIconDefault,
  "light": SchoolCircleXmarkIconLight,
  "regular": SchoolCircleXmarkIconRegular,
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
  "default": SchoolFlagIconDefault,
  "light": SchoolFlagIconLight,
  "regular": SchoolFlagIconRegular,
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
  "default": SchoolLockIconDefault,
  "light": SchoolLockIconLight,
  "regular": SchoolLockIconRegular,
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
  "default": SchoolUnlockIconDefault,
  "light": SchoolUnlockIconLight,
  "regular": SchoolUnlockIconRegular,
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
  "default": ScooterIconDefault,
  "light": ScooterIconLight,
  "regular": ScooterIconRegular,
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
  "default": ScreenUsersIconDefault,
  "light": ScreenUsersIconLight,
  "regular": ScreenUsersIconRegular,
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
  "default": ScreencastIconDefault,
  "light": ScreencastIconLight,
  "regular": ScreencastIconRegular,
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
  "default": ScrewdriverIconDefault,
  "light": ScrewdriverIconLight,
  "regular": ScrewdriverIconRegular,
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
  "default": ScrewdriverWrenchIconDefault,
  "light": ScrewdriverWrenchIconLight,
  "regular": ScrewdriverWrenchIconRegular,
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
  "default": ScrollIconDefault,
  "light": ScrollIconLight,
  "regular": ScrollIconRegular,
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
  "default": ScrollOldIconDefault,
  "light": ScrollOldIconLight,
  "regular": ScrollOldIconRegular,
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
  "default": ScrollTorahIconDefault,
  "light": ScrollTorahIconLight,
  "regular": ScrollTorahIconRegular,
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
  "default": ScrubberIconDefault,
  "light": ScrubberIconLight,
  "regular": ScrubberIconRegular,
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
  "default": ScytheIconDefault,
  "light": ScytheIconLight,
  "regular": ScytheIconRegular,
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
  "default": SdCardIconDefault,
  "light": SdCardIconLight,
  "regular": SdCardIconRegular,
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
  "default": SdCardsIconDefault,
  "light": SdCardsIconLight,
  "regular": SdCardsIconRegular,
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
  "default": SealExclamationIconDefault,
  "light": SealExclamationIconLight,
  "regular": SealExclamationIconRegular,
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
  "default": SealQuestionIconDefault,
  "light": SealQuestionIconLight,
  "regular": SealQuestionIconRegular,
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
  "default": SeatIconDefault,
  "light": SeatIconLight,
  "regular": SeatIconRegular,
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
  "default": SeatAirlineIconDefault,
  "light": SeatAirlineIconLight,
  "regular": SeatAirlineIconRegular,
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
  "default": SeatAirlineWindowIconDefault,
  "light": SeatAirlineWindowIconLight,
  "regular": SeatAirlineWindowIconRegular,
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
  "default": SeatsIconDefault,
  "light": SeatsIconLight,
  "regular": SeatsIconRegular,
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
  "default": SectionIconDefault,
  "light": SectionIconLight,
  "regular": SectionIconRegular,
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
  "default": SeedlingIconDefault,
  "light": SeedlingIconLight,
  "regular": SeedlingIconRegular,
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
  "default": SemicolonIconDefault,
  "light": SemicolonIconLight,
  "regular": SemicolonIconRegular,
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
  "default": SendBackIconDefault,
  "light": SendBackIconLight,
  "regular": SendBackIconRegular,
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
  "default": SendBackwardIconDefault,
  "light": SendBackwardIconLight,
  "regular": SendBackwardIconRegular,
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
  "default": SensorIconDefault,
  "light": SensorIconLight,
  "regular": SensorIconRegular,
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
  "default": SensorAlertIconDefault,
  "light": SensorAlertIconLight,
  "regular": SensorAlertIconRegular,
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
  "default": SensorCloudIconDefault,
  "light": SensorCloudIconLight,
  "regular": SensorCloudIconRegular,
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
  "default": SensorFireIconDefault,
  "light": SensorFireIconLight,
  "regular": SensorFireIconRegular,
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
  "default": SensorOnIconDefault,
  "light": SensorOnIconLight,
  "regular": SensorOnIconRegular,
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
  "default": ServerIconDefault,
  "light": ServerIconLight,
  "regular": ServerIconRegular,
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
  "default": ShapesIconDefault,
  "light": ShapesIconLight,
  "regular": ShapesIconRegular,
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
  "default": ShareAllIconDefault,
  "light": ShareAllIconLight,
  "regular": ShareAllIconRegular,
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
  "default": ShareAltIconDefault,
  "light": ShareAltIconLight,
  "regular": ShareAltIconRegular,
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
  "default": ShareAltSquareIconDefault,
  "light": ShareAltSquareIconLight,
  "regular": ShareAltSquareIconRegular,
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
  "default": ShareFromSquareIconDefault,
  "light": ShareFromSquareIconLight,
  "regular": ShareFromSquareIconRegular,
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
  "default": SheepIconDefault,
  "light": SheepIconLight,
  "regular": SheepIconRegular,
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
  "default": SheetPlasticIconDefault,
  "light": SheetPlasticIconLight,
  "regular": SheetPlasticIconRegular,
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
  "default": ShieldAltIconDefault,
  "light": ShieldAltIconLight,
  "regular": ShieldAltIconRegular,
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
  "default": ShieldCatIconDefault,
  "light": ShieldCatIconLight,
  "regular": ShieldCatIconRegular,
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
  "default": ShieldCheckIconDefault,
  "light": ShieldCheckIconLight,
  "regular": ShieldCheckIconRegular,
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
  "default": ShieldCrossIconDefault,
  "light": ShieldCrossIconLight,
  "regular": ShieldCrossIconRegular,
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
  "default": ShieldDogIconDefault,
  "light": ShieldDogIconLight,
  "regular": ShieldDogIconRegular,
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
  "default": ShieldExclamationIconDefault,
  "light": ShieldExclamationIconLight,
  "regular": ShieldExclamationIconRegular,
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
  "default": ShieldHeartIconDefault,
  "light": ShieldHeartIconLight,
  "regular": ShieldHeartIconRegular,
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
  "default": ShieldKeyholeIconDefault,
  "light": ShieldKeyholeIconLight,
  "regular": ShieldKeyholeIconRegular,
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
  "default": ShieldMinusIconDefault,
  "light": ShieldMinusIconLight,
  "regular": ShieldMinusIconRegular,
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
  "default": ShieldPlusIconDefault,
  "light": ShieldPlusIconLight,
  "regular": ShieldPlusIconRegular,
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
  "default": ShieldQuarteredIconDefault,
  "light": ShieldQuarteredIconLight,
  "regular": ShieldQuarteredIconRegular,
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
  "default": ShieldSlashIconDefault,
  "light": ShieldSlashIconLight,
  "regular": ShieldSlashIconRegular,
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
  "default": ShieldTimesIconDefault,
  "light": ShieldTimesIconLight,
  "regular": ShieldTimesIconRegular,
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
  "default": ShieldUserIconDefault,
  "light": ShieldUserIconLight,
  "regular": ShieldUserIconRegular,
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
  "default": ShieldVirusIconDefault,
  "light": ShieldVirusIconLight,
  "regular": ShieldVirusIconRegular,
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
  "default": ShipIconDefault,
  "light": ShipIconLight,
  "regular": ShipIconRegular,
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
  "default": ShipLargeIconDefault,
  "light": ShipLargeIconLight,
  "regular": ShipLargeIconRegular,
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
  "default": ShippingFastIconDefault,
  "light": ShippingFastIconLight,
  "regular": ShippingFastIconRegular,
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
  "default": ShippingTimedIconDefault,
  "light": ShippingTimedIconLight,
  "regular": ShippingTimedIconRegular,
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
  "default": ShirtIconDefault,
  "light": ShirtIconLight,
  "regular": ShirtIconRegular,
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
  "default": ShirtJerseyIconDefault,
  "light": ShirtJerseyIconLight,
  "regular": ShirtJerseyIconRegular,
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
  "default": ShirtLongSleeveIconDefault,
  "light": ShirtLongSleeveIconLight,
  "regular": ShirtLongSleeveIconRegular,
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
  "default": ShirtRunningIconDefault,
  "light": ShirtRunningIconLight,
  "regular": ShirtRunningIconRegular,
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
  "default": ShishKebabIconDefault,
  "light": ShishKebabIconLight,
  "regular": ShishKebabIconRegular,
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
  "default": ShoeIconDefault,
  "light": ShoeIconLight,
  "regular": ShoeIconRegular,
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
  "default": ShoePrintsIconDefault,
  "light": ShoePrintsIconLight,
  "regular": ShoePrintsIconRegular,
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
  "default": ShopIconDefault,
  "light": ShopIconLight,
  "regular": ShopIconRegular,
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
  "default": Shop24IconDefault,
  "light": Shop24IconLight,
  "regular": Shop24IconRegular,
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
  "default": ShopLockIconDefault,
  "light": ShopLockIconLight,
  "regular": ShopLockIconRegular,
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
  "default": ShopSlashIconDefault,
  "light": ShopSlashIconLight,
  "regular": ShopSlashIconRegular,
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
  "default": ShortsIconDefault,
  "light": ShortsIconLight,
  "regular": ShortsIconRegular,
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
  "default": ShovelIconDefault,
  "light": ShovelIconLight,
  "regular": ShovelIconRegular,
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
  "default": ShovelSnowIconDefault,
  "light": ShovelSnowIconLight,
  "regular": ShovelSnowIconRegular,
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
  "default": ShowerIconDefault,
  "light": ShowerIconLight,
  "regular": ShowerIconRegular,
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
  "default": ShowerAltIconDefault,
  "light": ShowerAltIconLight,
  "regular": ShowerAltIconRegular,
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
  "default": ShredderIconDefault,
  "light": ShredderIconLight,
  "regular": ShredderIconRegular,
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
  "default": ShrimpIconDefault,
  "light": ShrimpIconLight,
  "regular": ShrimpIconRegular,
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
  "default": ShuttersIconDefault,
  "light": ShuttersIconLight,
  "regular": ShuttersIconRegular,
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
  "default": ShuttleSpaceIconDefault,
  "light": ShuttleSpaceIconLight,
  "regular": ShuttleSpaceIconRegular,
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
  "default": ShuttleSpaceVerticalIconDefault,
  "light": ShuttleSpaceVerticalIconLight,
  "regular": ShuttleSpaceVerticalIconRegular,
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
  "default": ShuttleVanIconDefault,
  "light": ShuttleVanIconLight,
  "regular": ShuttleVanIconRegular,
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
  "default": ShuttlecockIconDefault,
  "light": ShuttlecockIconLight,
  "regular": ShuttlecockIconRegular,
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
  "default": SickleIconDefault,
  "light": SickleIconLight,
  "regular": SickleIconRegular,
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
  "default": SidebarIconDefault,
  "light": SidebarIconLight,
  "regular": SidebarIconRegular,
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
  "default": SidebarFlipIconDefault,
  "light": SidebarFlipIconLight,
  "regular": SidebarFlipIconRegular,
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
  "default": SignIconDefault,
  "light": SignIconLight,
  "regular": SignIconRegular,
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
  "default": SignPostIconDefault,
  "light": SignPostIconLight,
  "regular": SignPostIconRegular,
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
  "default": SignPostsIconDefault,
  "light": SignPostsIconLight,
  "regular": SignPostsIconRegular,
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
  "default": SignPostsWrenchIconDefault,
  "light": SignPostsWrenchIconLight,
  "regular": SignPostsWrenchIconRegular,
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
  "default": SignalIconDefault,
  "light": SignalIconLight,
  "regular": SignalIconRegular,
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
  "default": Signal1IconDefault,
  "light": Signal1IconLight,
  "regular": Signal1IconRegular,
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
  "default": Signal2IconDefault,
  "light": Signal2IconLight,
  "regular": Signal2IconRegular,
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
  "default": Signal3IconDefault,
  "light": Signal3IconLight,
  "regular": Signal3IconRegular,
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
  "default": Signal4IconDefault,
  "light": Signal4IconLight,
  "regular": Signal4IconRegular,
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
  "default": SignalAltIconDefault,
  "light": SignalAltIconLight,
  "regular": SignalAltIconRegular,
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
  "default": SignalAlt1IconDefault,
  "light": SignalAlt1IconLight,
  "regular": SignalAlt1IconRegular,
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
  "default": SignalAlt2IconDefault,
  "light": SignalAlt2IconLight,
  "regular": SignalAlt2IconRegular,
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
  "default": SignalAlt3IconDefault,
  "light": SignalAlt3IconLight,
  "regular": SignalAlt3IconRegular,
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
  "default": SignalAltSlashIconDefault,
  "light": SignalAltSlashIconLight,
  "regular": SignalAltSlashIconRegular,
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
  "default": SignalSlashIconDefault,
  "light": SignalSlashIconLight,
  "regular": SignalSlashIconRegular,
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
  "default": SignalStreamIconDefault,
  "light": SignalStreamIconLight,
  "regular": SignalStreamIconRegular,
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
  "default": SignalStreamSlashIconDefault,
  "light": SignalStreamSlashIconLight,
  "regular": SignalStreamSlashIconRegular,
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
  "default": SignaporeDollarSignIconDefault,
  "light": SignaporeDollarSignIconLight,
  "regular": SignaporeDollarSignIconRegular,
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
  "default": SignatureIconDefault,
  "light": SignatureIconLight,
  "regular": SignatureIconRegular,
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
  "default": SignatureLockIconDefault,
  "light": SignatureLockIconLight,
  "regular": SignatureLockIconRegular,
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
  "default": SignatureSlashIconDefault,
  "light": SignatureSlashIconLight,
  "regular": SignatureSlashIconRegular,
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
  "default": SimCardIconDefault,
  "light": SimCardIconLight,
  "regular": SimCardIconRegular,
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
  "default": SimCardsIconDefault,
  "light": SimCardsIconLight,
  "regular": SimCardsIconRegular,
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
  "default": SinkIconDefault,
  "light": SinkIconLight,
  "regular": SinkIconRegular,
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
  "default": SirenIconDefault,
  "light": SirenIconLight,
  "regular": SirenIconRegular,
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
  "default": SirenOnIconDefault,
  "light": SirenOnIconLight,
  "regular": SirenOnIconRegular,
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
  "default": SitemapIconDefault,
  "light": SitemapIconLight,
  "regular": SitemapIconRegular,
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
  "default": SkeletonIconDefault,
  "light": SkeletonIconLight,
  "regular": SkeletonIconRegular,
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
  "default": SkeletonRibsIconDefault,
  "light": SkeletonRibsIconLight,
  "regular": SkeletonRibsIconRegular,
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
  "default": SkiBootIconDefault,
  "light": SkiBootIconLight,
  "regular": SkiBootIconRegular,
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
  "default": SkiBootSkiIconDefault,
  "light": SkiBootSkiIconLight,
  "regular": SkiBootSkiIconRegular,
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
  "default": SkullIconDefault,
  "light": SkullIconLight,
  "regular": SkullIconRegular,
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
  "default": SkullCowIconDefault,
  "light": SkullCowIconLight,
  "regular": SkullCowIconRegular,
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
  "default": SkullCrossbonesIconDefault,
  "light": SkullCrossbonesIconLight,
  "regular": SkullCrossbonesIconRegular,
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
  "default": SleighIconDefault,
  "light": SleighIconLight,
  "regular": SleighIconRegular,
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
  "default": SliderIconDefault,
  "light": SliderIconLight,
  "regular": SliderIconRegular,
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
  "default": SliderCircleIconDefault,
  "light": SliderCircleIconLight,
  "regular": SliderCircleIconRegular,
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
  "default": SlidersIconDefault,
  "light": SlidersIconLight,
  "regular": SlidersIconRegular,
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
  "default": SlidersHSquareIconDefault,
  "light": SlidersHSquareIconLight,
  "regular": SlidersHSquareIconRegular,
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
  "default": SlidersSimpleIconDefault,
  "light": SlidersSimpleIconLight,
  "regular": SlidersSimpleIconRegular,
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
  "default": SlidersUpIconDefault,
  "light": SlidersUpIconLight,
  "regular": SlidersUpIconRegular,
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
  "default": SlidersVSquareIconDefault,
  "light": SlidersVSquareIconLight,
  "regular": SlidersVSquareIconRegular,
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
  "default": SlotMachineIconDefault,
  "light": SlotMachineIconLight,
  "regular": SlotMachineIconRegular,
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
  "default": SmogIconDefault,
  "light": SmogIconLight,
  "regular": SmogIconRegular,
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
  "default": SmokeIconDefault,
  "light": SmokeIconLight,
  "regular": SmokeIconRegular,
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
  "default": SmokingIconDefault,
  "light": SmokingIconLight,
  "regular": SmokingIconRegular,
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
  "default": SnakeIconDefault,
  "light": SnakeIconLight,
  "regular": SnakeIconRegular,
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
  "default": SneakerIconDefault,
  "light": SneakerIconLight,
  "regular": SneakerIconRegular,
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
  "default": SneakerRunningIconDefault,
  "light": SneakerRunningIconLight,
  "regular": SneakerRunningIconRegular,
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
  "default": SnoozeIconDefault,
  "light": SnoozeIconLight,
  "regular": SnoozeIconRegular,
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
  "default": SnowBlowingIconDefault,
  "light": SnowBlowingIconLight,
  "regular": SnowBlowingIconRegular,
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
  "default": SnowflakeIconDefault,
  "light": SnowflakeIconLight,
  "regular": SnowflakeIconRegular,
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
  "default": SnowflakeDropletsIconDefault,
  "light": SnowflakeDropletsIconLight,
  "regular": SnowflakeDropletsIconRegular,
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
  "default": SnowflakesIconDefault,
  "light": SnowflakesIconLight,
  "regular": SnowflakesIconRegular,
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
  "default": SnowmanIconDefault,
  "light": SnowmanIconLight,
  "regular": SnowmanIconRegular,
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
  "default": SnowmobileBlankIconDefault,
  "light": SnowmobileBlankIconLight,
  "regular": SnowmobileBlankIconRegular,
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
  "default": SnowplowIconDefault,
  "light": SnowplowIconLight,
  "regular": SnowplowIconRegular,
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
  "default": SoapIconDefault,
  "light": SoapIconLight,
  "regular": SoapIconRegular,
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
  "default": SocksIconDefault,
  "light": SocksIconLight,
  "regular": SocksIconRegular,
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
  "default": SolarPanelIconDefault,
  "light": SolarPanelIconLight,
  "regular": SolarPanelIconRegular,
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
  "default": SolarSystemIconDefault,
  "light": SolarSystemIconLight,
  "regular": SolarSystemIconRegular,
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
  "default": SortIconDefault,
  "light": SortIconLight,
  "regular": SortIconRegular,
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
  "default": SortAscIconDefault,
  "light": SortAscIconLight,
  "regular": SortAscIconRegular,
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
  "default": SortDescIconDefault,
  "light": SortDescIconLight,
  "regular": SortDescIconRegular,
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
  "default": SpaceStationMoonIconDefault,
  "light": SpaceStationMoonIconLight,
  "regular": SpaceStationMoonIconRegular,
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
  "default": SpaceStationMoonAltIconDefault,
  "light": SpaceStationMoonAltIconLight,
  "regular": SpaceStationMoonAltIconRegular,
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
  "default": SpadeIconDefault,
  "light": SpadeIconLight,
  "regular": SpadeIconRegular,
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
  "default": SparklesIconDefault,
  "light": SparklesIconLight,
  "regular": SparklesIconRegular,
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
  "default": SpeakerIconDefault,
  "light": SpeakerIconLight,
  "regular": SpeakerIconRegular,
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
  "default": SpeakersIconDefault,
  "light": SpeakersIconLight,
  "regular": SpeakersIconRegular,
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
  "default": SpellCheckIconDefault,
  "light": SpellCheckIconLight,
  "regular": SpellCheckIconRegular,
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
  "default": SpiderIconDefault,
  "light": SpiderIconLight,
  "regular": SpiderIconRegular,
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
  "default": SpiderBlackWidowIconDefault,
  "light": SpiderBlackWidowIconLight,
  "regular": SpiderBlackWidowIconRegular,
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
  "default": SpiderWebIconDefault,
  "light": SpiderWebIconLight,
  "regular": SpiderWebIconRegular,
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
  "default": SpineIconDefault,
  "light": SpineIconLight,
  "regular": SpineIconRegular,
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
  "default": SpinnerIconDefault,
  "light": SpinnerIconLight,
  "regular": SpinnerIconRegular,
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
  "default": SpinnerScaleIconDefault,
  "light": SpinnerScaleIconLight,
  "regular": SpinnerScaleIconRegular,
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
  "default": SpinnerThirdIconDefault,
  "light": SpinnerThirdIconLight,
  "regular": SpinnerThirdIconRegular,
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
  "default": SpiralIconDefault,
  "light": SpiralIconLight,
  "regular": SpiralIconRegular,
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
  "default": SplitIconDefault,
  "light": SplitIconLight,
  "regular": SplitIconRegular,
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
  "default": SpoonIconDefault,
  "light": SpoonIconLight,
  "regular": SpoonIconRegular,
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
  "default": SportsballIconDefault,
  "light": SportsballIconLight,
  "regular": SportsballIconRegular,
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
  "default": SprayCanIconDefault,
  "light": SprayCanIconLight,
  "regular": SprayCanIconRegular,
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
  "default": SprinklerIconDefault,
  "light": SprinklerIconLight,
  "regular": SprinklerIconRegular,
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
  "default": SprinklerCeilingIconDefault,
  "light": SprinklerCeilingIconLight,
  "regular": SprinklerCeilingIconRegular,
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
  "default": Square0IconDefault,
  "light": Square0IconLight,
  "regular": Square0IconRegular,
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
  "default": Square1IconDefault,
  "light": Square1IconLight,
  "regular": Square1IconRegular,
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
  "default": Square2IconDefault,
  "light": Square2IconLight,
  "regular": Square2IconRegular,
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
  "default": Square3IconDefault,
  "light": Square3IconLight,
  "regular": Square3IconRegular,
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
  "default": Square4IconDefault,
  "light": Square4IconLight,
  "regular": Square4IconRegular,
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
  "default": Square5IconDefault,
  "light": Square5IconLight,
  "regular": Square5IconRegular,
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
  "default": Square6IconDefault,
  "light": Square6IconLight,
  "regular": Square6IconRegular,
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
  "default": Square7IconDefault,
  "light": Square7IconLight,
  "regular": Square7IconRegular,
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
  "default": Square8IconDefault,
  "light": Square8IconLight,
  "regular": Square8IconRegular,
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
  "default": Square9IconDefault,
  "light": Square9IconLight,
  "regular": Square9IconRegular,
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
  "default": SquareAIconDefault,
  "light": SquareAIconLight,
  "regular": SquareAIconRegular,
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
  "default": SquareALockIconDefault,
  "light": SquareALockIconLight,
  "regular": SquareALockIconRegular,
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
  "default": SquareAmpersandIconDefault,
  "light": SquareAmpersandIconLight,
  "regular": SquareAmpersandIconRegular,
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
  "default": SquareArrowDownLeftIconDefault,
  "light": SquareArrowDownLeftIconLight,
  "regular": SquareArrowDownLeftIconRegular,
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
  "default": SquareArrowDownRightIconDefault,
  "light": SquareArrowDownRightIconLight,
  "regular": SquareArrowDownRightIconRegular,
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
  "default": SquareArrowUpLeftIconDefault,
  "light": SquareArrowUpLeftIconLight,
  "regular": SquareArrowUpLeftIconRegular,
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
  "default": SquareAustralIconDefault,
  "light": SquareAustralIconLight,
  "regular": SquareAustralIconRegular,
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
  "default": SquareAustralianDollarIconDefault,
  "light": SquareAustralianDollarIconLight,
  "regular": SquareAustralianDollarIconRegular,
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
  "default": SquareBIconDefault,
  "light": SquareBIconLight,
  "regular": SquareBIconRegular,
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
  "default": SquareBahtIconDefault,
  "light": SquareBahtIconLight,
  "regular": SquareBahtIconRegular,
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
  "default": SquareBangladeshiTakaIconDefault,
  "light": SquareBangladeshiTakaIconLight,
  "regular": SquareBangladeshiTakaIconRegular,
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
  "default": SquareBinaryIconDefault,
  "light": SquareBinaryIconLight,
  "regular": SquareBinaryIconRegular,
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
  "default": SquareBitcoinIconDefault,
  "light": SquareBitcoinIconLight,
  "regular": SquareBitcoinIconRegular,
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
  "default": SquareBoltIconDefault,
  "light": SquareBoltIconLight,
  "regular": SquareBoltIconRegular,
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
  "default": SquareBrazilianRealIconDefault,
  "light": SquareBrazilianRealIconLight,
  "regular": SquareBrazilianRealIconRegular,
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
  "default": SquareCIconDefault,
  "light": SquareCIconLight,
  "regular": SquareCIconRegular,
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
  "default": SquareCediIconDefault,
  "light": SquareCediIconLight,
  "regular": SquareCediIconRegular,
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
  "default": SquareCentIconDefault,
  "light": SquareCentIconLight,
  "regular": SquareCentIconRegular,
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
  "default": SquareChfIconDefault,
  "light": SquareChfIconLight,
  "regular": SquareChfIconRegular,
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
  "default": SquareCodeIconDefault,
  "light": SquareCodeIconLight,
  "regular": SquareCodeIconRegular,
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
  "default": SquareColonIconDefault,
  "light": SquareColonIconLight,
  "regular": SquareColonIconRegular,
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
  "default": SquareCruzeiroIconDefault,
  "light": SquareCruzeiroIconLight,
  "regular": SquareCruzeiroIconRegular,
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
  "default": SquareCurrencyIconDefault,
  "light": SquareCurrencyIconLight,
  "regular": SquareCurrencyIconRegular,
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
  "default": SquareDIconDefault,
  "light": SquareDIconLight,
  "regular": SquareDIconRegular,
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
  "default": SquareDanishKroneIconDefault,
  "light": SquareDanishKroneIconLight,
  "regular": SquareDanishKroneIconRegular,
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
  "default": SquareDashedIconDefault,
  "light": SquareDashedIconLight,
  "regular": SquareDashedIconRegular,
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
  "default": SquareDashedCirclePlusIconDefault,
  "light": SquareDashedCirclePlusIconLight,
  "regular": SquareDashedCirclePlusIconRegular,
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
  "default": SquareDivideIconDefault,
  "light": SquareDivideIconLight,
  "regular": SquareDivideIconRegular,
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
  "default": SquareDongIconDefault,
  "light": SquareDongIconLight,
  "regular": SquareDongIconRegular,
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
  "default": SquareDownLeftIconDefault,
  "light": SquareDownLeftIconLight,
  "regular": SquareDownLeftIconRegular,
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
  "default": SquareDownRightIconDefault,
  "light": SquareDownRightIconLight,
  "regular": SquareDownRightIconRegular,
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
  "default": SquareEIconDefault,
  "light": SquareEIconLight,
  "regular": SquareEIconRegular,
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
  "default": SquareEllipsisIconDefault,
  "light": SquareEllipsisIconLight,
  "regular": SquareEllipsisIconRegular,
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
  "default": SquareEllipsisVerticalIconDefault,
  "light": SquareEllipsisVerticalIconLight,
  "regular": SquareEllipsisVerticalIconRegular,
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
  "default": SquareEqualsIconDefault,
  "light": SquareEqualsIconLight,
  "regular": SquareEqualsIconRegular,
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
  "default": SquareEuroIconDefault,
  "light": SquareEuroIconLight,
  "regular": SquareEuroIconRegular,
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
  "default": SquareEurozoneIconDefault,
  "light": SquareEurozoneIconLight,
  "regular": SquareEurozoneIconRegular,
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
  "default": SquareFIconDefault,
  "light": SquareFIconLight,
  "regular": SquareFIconRegular,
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
  "default": SquareFlorinIconDefault,
  "light": SquareFlorinIconLight,
  "regular": SquareFlorinIconRegular,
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
  "default": SquareFrancIconDefault,
  "light": SquareFrancIconLight,
  "regular": SquareFrancIconRegular,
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
  "default": SquareGIconDefault,
  "light": SquareGIconLight,
  "regular": SquareGIconRegular,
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
  "default": SquareGuaraniIconDefault,
  "light": SquareGuaraniIconLight,
  "regular": SquareGuaraniIconRegular,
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
  "default": SquareHalfIconDefault,
  "light": SquareHalfIconLight,
  "regular": SquareHalfIconRegular,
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
  "default": SquareHalfHorizontalIconDefault,
  "light": SquareHalfHorizontalIconLight,
  "regular": SquareHalfHorizontalIconRegular,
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
  "default": SquareHalfStrokeIconDefault,
  "light": SquareHalfStrokeIconLight,
  "regular": SquareHalfStrokeIconRegular,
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
  "default": SquareHalfStrokeHorizontalIconDefault,
  "light": SquareHalfStrokeHorizontalIconLight,
  "regular": SquareHalfStrokeHorizontalIconRegular,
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
  "default": SquareHryvniaIconDefault,
  "light": SquareHryvniaIconLight,
  "regular": SquareHryvniaIconRegular,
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
  "default": SquareIIconDefault,
  "light": SquareIIconLight,
  "regular": SquareIIconRegular,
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
  "default": SquareIndianRupeeIconDefault,
  "light": SquareIndianRupeeIconLight,
  "regular": SquareIndianRupeeIconRegular,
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
  "default": SquareJIconDefault,
  "light": SquareJIconLight,
  "regular": SquareJIconRegular,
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
  "default": SquareKIconDefault,
  "light": SquareKIconLight,
  "regular": SquareKIconRegular,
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
  "default": SquareKanbanIconDefault,
  "light": SquareKanbanIconLight,
  "regular": SquareKanbanIconRegular,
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
  "default": SquareKipIconDefault,
  "light": SquareKipIconLight,
  "regular": SquareKipIconRegular,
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
  "default": SquareLIconDefault,
  "light": SquareLIconLight,
  "regular": SquareLIconRegular,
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
  "default": SquareLariIconDefault,
  "light": SquareLariIconLight,
  "regular": SquareLariIconRegular,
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
  "default": SquareLiraIconDefault,
  "light": SquareLiraIconLight,
  "regular": SquareLiraIconRegular,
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
  "default": SquareListIconDefault,
  "light": SquareListIconLight,
  "regular": SquareListIconRegular,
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
  "default": SquareLitecoinIconDefault,
  "light": SquareLitecoinIconLight,
  "regular": SquareLitecoinIconRegular,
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
  "default": SquareMIconDefault,
  "light": SquareMIconLight,
  "regular": SquareMIconRegular,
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
  "default": SquareMalaysianRinggitIconDefault,
  "light": SquareMalaysianRinggitIconLight,
  "regular": SquareMalaysianRinggitIconRegular,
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
  "default": SquareManatIconDefault,
  "light": SquareManatIconLight,
  "regular": SquareManatIconRegular,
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
  "default": SquareMicrophoneIconDefault,
  "light": SquareMicrophoneIconLight,
  "regular": SquareMicrophoneIconRegular,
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
  "default": SquareMillIconDefault,
  "light": SquareMillIconLight,
  "regular": SquareMillIconRegular,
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
  "default": SquareNIconDefault,
  "light": SquareNIconLight,
  "regular": SquareNIconRegular,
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
  "default": SquareNairaIconDefault,
  "light": SquareNairaIconLight,
  "regular": SquareNairaIconRegular,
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
  "default": SquareNfiIconDefault,
  "light": SquareNfiIconLight,
  "regular": SquareNfiIconRegular,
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
  "default": SquareNorwegianKroneIconDefault,
  "light": SquareNorwegianKroneIconLight,
  "regular": SquareNorwegianKroneIconRegular,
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
  "default": SquareOIconDefault,
  "light": SquareOIconLight,
  "regular": SquareOIconRegular,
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
  "default": SquarePIconDefault,
  "light": SquarePIconLight,
  "regular": SquarePIconRegular,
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
  "default": SquarePersonConfinedIconDefault,
  "light": SquarePersonConfinedIconLight,
  "regular": SquarePersonConfinedIconRegular,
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
  "default": SquarePeruvianSolesIconDefault,
  "light": SquarePeruvianSolesIconLight,
  "regular": SquarePeruvianSolesIconRegular,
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
  "default": SquarePesetaIconDefault,
  "light": SquarePesetaIconLight,
  "regular": SquarePesetaIconRegular,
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
  "default": SquarePesoIconDefault,
  "light": SquarePesoIconLight,
  "regular": SquarePesoIconRegular,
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
  "default": SquarePolishZlotyIconDefault,
  "light": SquarePolishZlotyIconLight,
  "regular": SquarePolishZlotyIconRegular,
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
  "default": SquareQIconDefault,
  "light": SquareQIconLight,
  "regular": SquareQIconRegular,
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
  "default": SquareQuartersIconDefault,
  "light": SquareQuartersIconLight,
  "regular": SquareQuartersIconRegular,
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
  "default": SquareQuoteIconDefault,
  "light": SquareQuoteIconLight,
  "regular": SquareQuoteIconRegular,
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
  "default": SquareRIconDefault,
  "light": SquareRIconLight,
  "regular": SquareRIconRegular,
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
  "default": SquareRenminbiIconDefault,
  "light": SquareRenminbiIconLight,
  "regular": SquareRenminbiIconRegular,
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
  "default": SquareRingIconDefault,
  "light": SquareRingIconLight,
  "regular": SquareRingIconRegular,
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
  "default": SquareRootAltIconDefault,
  "light": SquareRootAltIconLight,
  "regular": SquareRootAltIconRegular,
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
  "default": SquareRubleIconDefault,
  "light": SquareRubleIconLight,
  "regular": SquareRubleIconRegular,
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
  "default": SquareRupeeIconDefault,
  "light": SquareRupeeIconLight,
  "regular": SquareRupeeIconRegular,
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
  "default": SquareRupiahIconDefault,
  "light": SquareRupiahIconLight,
  "regular": SquareRupiahIconRegular,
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
  "default": SquareSIconDefault,
  "light": SquareSIconLight,
  "regular": SquareSIconRegular,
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
  "default": SquareShekelIconDefault,
  "light": SquareShekelIconLight,
  "regular": SquareShekelIconRegular,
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
  "default": SquareStarIconDefault,
  "light": SquareStarIconLight,
  "regular": SquareStarIconRegular,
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
  "default": SquareSterlingIconDefault,
  "light": SquareSterlingIconLight,
  "regular": SquareSterlingIconRegular,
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
  "default": SquareSwedishKronaIconDefault,
  "light": SquareSwedishKronaIconLight,
  "regular": SquareSwedishKronaIconRegular,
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
  "default": SquareTIconDefault,
  "light": SquareTIconLight,
  "regular": SquareTIconRegular,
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
  "default": SquareTengeIconDefault,
  "light": SquareTengeIconLight,
  "regular": SquareTengeIconRegular,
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
  "default": SquareTerminalIconDefault,
  "light": SquareTerminalIconLight,
  "regular": SquareTerminalIconRegular,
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
  "default": SquareTugrikIconDefault,
  "light": SquareTugrikIconLight,
  "regular": SquareTugrikIconRegular,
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
  "default": SquareTurkishLiraIconDefault,
  "light": SquareTurkishLiraIconLight,
  "regular": SquareTurkishLiraIconRegular,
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
  "default": SquareUIconDefault,
  "light": SquareUIconLight,
  "regular": SquareUIconRegular,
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
  "default": SquareUpLeftIconDefault,
  "light": SquareUpLeftIconLight,
  "regular": SquareUpLeftIconRegular,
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
  "default": SquareUserIconDefault,
  "light": SquareUserIconLight,
  "regular": SquareUserIconRegular,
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
  "default": SquareVIconDefault,
  "light": SquareVIconLight,
  "regular": SquareVIconRegular,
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
  "default": SquareVirusIconDefault,
  "light": SquareVirusIconLight,
  "regular": SquareVirusIconRegular,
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
  "default": SquareWIconDefault,
  "light": SquareWIconLight,
  "regular": SquareWIconRegular,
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
  "default": SquareWonIconDefault,
  "light": SquareWonIconLight,
  "regular": SquareWonIconRegular,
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
  "default": SquareXIconDefault,
  "light": SquareXIconLight,
  "regular": SquareXIconRegular,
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
  "default": SquareXmarkIconDefault,
  "light": SquareXmarkIconLight,
  "regular": SquareXmarkIconRegular,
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
  "default": SquareYIconDefault,
  "light": SquareYIconLight,
  "regular": SquareYIconRegular,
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
  "default": SquareYenIconDefault,
  "light": SquareYenIconLight,
  "regular": SquareYenIconRegular,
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
  "default": SquareZIconDefault,
  "light": SquareZIconLight,
  "regular": SquareZIconRegular,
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
  "default": SquareaporeDollarIconDefault,
  "light": SquareaporeDollarIconLight,
  "regular": SquareaporeDollarIconRegular,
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
  "default": SquidIconDefault,
  "light": SquidIconLight,
  "regular": SquidIconRegular,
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
  "default": SquirrelIconDefault,
  "light": SquirrelIconLight,
  "regular": SquirrelIconRegular,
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
  "default": StadiumIconDefault,
  "light": StadiumIconLight,
  "regular": StadiumIconRegular,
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
  "default": StaffIconDefault,
  "light": StaffIconLight,
  "regular": StaffIconRegular,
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
  "default": StairCarIconDefault,
  "light": StairCarIconLight,
  "regular": StairCarIconRegular,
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
  "default": StairsIconDefault,
  "light": StairsIconLight,
  "regular": StairsIconRegular,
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
  "default": StampIconDefault,
  "light": StampIconLight,
  "regular": StampIconRegular,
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
  "default": StaplerIconDefault,
  "light": StaplerIconLight,
  "regular": StaplerIconRegular,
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
  "default": StarAndCrescentIconDefault,
  "light": StarAndCrescentIconLight,
  "regular": StarAndCrescentIconRegular,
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
  "default": StarChristmasIconDefault,
  "light": StarChristmasIconLight,
  "regular": StarChristmasIconRegular,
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
  "default": StarExclamationIconDefault,
  "light": StarExclamationIconLight,
  "regular": StarExclamationIconRegular,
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
  "default": StarHalfIconDefault,
  "light": StarHalfIconLight,
  "regular": StarHalfIconRegular,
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
  "default": StarHalfAltIconDefault,
  "light": StarHalfAltIconLight,
  "regular": StarHalfAltIconRegular,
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
  "default": StarOfDavidIconDefault,
  "light": StarOfDavidIconLight,
  "regular": StarOfDavidIconRegular,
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
  "default": StarSharpHalfIconDefault,
  "light": StarSharpHalfIconLight,
  "regular": StarSharpHalfIconRegular,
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
  "default": StarSharpHalfAltIconDefault,
  "light": StarSharpHalfAltIconLight,
  "regular": StarSharpHalfAltIconRegular,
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
  "default": StarShootingIconDefault,
  "light": StarShootingIconLight,
  "regular": StarShootingIconRegular,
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
  "default": StarfighterIconDefault,
  "light": StarfighterIconLight,
  "regular": StarfighterIconRegular,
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
  "default": StarfighterAltIconDefault,
  "light": StarfighterAltIconLight,
  "regular": StarfighterAltIconRegular,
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
  "default": StarfighterAltAdvancedIconDefault,
  "light": StarfighterAltAdvancedIconLight,
  "regular": StarfighterAltAdvancedIconRegular,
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
  "default": StarsIconDefault,
  "light": StarsIconLight,
  "regular": StarsIconRegular,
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
  "default": StarshipIconDefault,
  "light": StarshipIconLight,
  "regular": StarshipIconRegular,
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
  "default": StarshipFreighterIconDefault,
  "light": StarshipFreighterIconLight,
  "regular": StarshipFreighterIconRegular,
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
  "default": SteakIconDefault,
  "light": SteakIconLight,
  "regular": SteakIconRegular,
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
  "default": SteeringWheelIconDefault,
  "light": SteeringWheelIconLight,
  "regular": SteeringWheelIconRegular,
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
  "default": StethoscopeIconDefault,
  "light": StethoscopeIconLight,
  "regular": StethoscopeIconRegular,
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
  "default": StockingIconDefault,
  "light": StockingIconLight,
  "regular": StockingIconRegular,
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
  "default": StomachIconDefault,
  "light": StomachIconLight,
  "regular": StomachIconRegular,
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
  "default": StoolIconDefault,
  "light": StoolIconLight,
  "regular": StoolIconRegular,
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
  "default": StopwatchIconDefault,
  "light": StopwatchIconLight,
  "regular": StopwatchIconRegular,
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
  "default": Stopwatch20IconDefault,
  "light": Stopwatch20IconLight,
  "regular": Stopwatch20IconRegular,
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
  "default": StoreIconDefault,
  "light": StoreIconLight,
  "regular": StoreIconRegular,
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
  "default": Store24IconDefault,
  "light": Store24IconLight,
  "regular": Store24IconRegular,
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
  "default": StoreLockIconDefault,
  "light": StoreLockIconLight,
  "regular": StoreLockIconRegular,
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
  "default": StoreSlashIconDefault,
  "light": StoreSlashIconLight,
  "regular": StoreSlashIconRegular,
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
  "default": StrawberryIconDefault,
  "light": StrawberryIconLight,
  "regular": StrawberryIconRegular,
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
  "default": StreetViewIconDefault,
  "light": StreetViewIconLight,
  "regular": StreetViewIconRegular,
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
  "default": StretcherIconDefault,
  "light": StretcherIconLight,
  "regular": StretcherIconRegular,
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
  "default": StrikethroughIconDefault,
  "light": StrikethroughIconLight,
  "regular": StrikethroughIconRegular,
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
  "default": StroopwafelIconDefault,
  "light": StroopwafelIconLight,
  "regular": StroopwafelIconRegular,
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
  "default": SubscriptIconDefault,
  "light": SubscriptIconLight,
  "regular": SubscriptIconRegular,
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
  "default": SubtitlesIconDefault,
  "light": SubtitlesIconLight,
  "regular": SubtitlesIconRegular,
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
  "default": SubtitlesSlashIconDefault,
  "light": SubtitlesSlashIconLight,
  "regular": SubtitlesSlashIconRegular,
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
  "default": SubwayIconDefault,
  "light": SubwayIconLight,
  "regular": SubwayIconRegular,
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
  "default": SubwayTunnelIconDefault,
  "light": SubwayTunnelIconLight,
  "regular": SubwayTunnelIconRegular,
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
  "default": SuitcaseIconDefault,
  "light": SuitcaseIconLight,
  "regular": SuitcaseIconRegular,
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
  "default": SuitcaseRollingIconDefault,
  "light": SuitcaseRollingIconLight,
  "regular": SuitcaseRollingIconRegular,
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
  "default": SunIconDefault,
  "light": SunIconLight,
  "regular": SunIconRegular,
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
  "default": SunAltIconDefault,
  "light": SunAltIconLight,
  "regular": SunAltIconRegular,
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
  "default": SunCloudIconDefault,
  "light": SunCloudIconLight,
  "regular": SunCloudIconRegular,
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
  "default": SunDustIconDefault,
  "light": SunDustIconLight,
  "regular": SunDustIconRegular,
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
  "default": SunHazeIconDefault,
  "light": SunHazeIconLight,
  "regular": SunHazeIconRegular,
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
  "default": SunPlantWiltIconDefault,
  "light": SunPlantWiltIconLight,
  "regular": SunPlantWiltIconRegular,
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
  "default": SunglassesIconDefault,
  "light": SunglassesIconLight,
  "regular": SunglassesIconRegular,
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
  "default": SunriseIconDefault,
  "light": SunriseIconLight,
  "regular": SunriseIconRegular,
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
  "default": SunsetIconDefault,
  "light": SunsetIconLight,
  "regular": SunsetIconRegular,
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
  "default": SuperscriptIconDefault,
  "light": SuperscriptIconLight,
  "regular": SuperscriptIconRegular,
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
  "default": SwapIconDefault,
  "light": SwapIconLight,
  "regular": SwapIconRegular,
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
  "default": SwapArrowsIconDefault,
  "light": SwapArrowsIconLight,
  "regular": SwapArrowsIconRegular,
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
  "default": SwatchbookIconDefault,
  "light": SwatchbookIconLight,
  "regular": SwatchbookIconRegular,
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
  "default": SwedishKronaSignIconDefault,
  "light": SwedishKronaSignIconLight,
  "regular": SwedishKronaSignIconRegular,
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
  "default": SwordIconDefault,
  "light": SwordIconLight,
  "regular": SwordIconRegular,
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
  "default": SwordLaserIconDefault,
  "light": SwordLaserIconLight,
  "regular": SwordLaserIconRegular,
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
  "default": SwordLaserAltIconDefault,
  "light": SwordLaserAltIconLight,
  "regular": SwordLaserAltIconRegular,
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
  "default": SwordsIconDefault,
  "light": SwordsIconLight,
  "regular": SwordsIconRegular,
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
  "default": SwordsLaserIconDefault,
  "light": SwordsLaserIconLight,
  "regular": SwordsLaserIconRegular,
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
  "default": SynagogueIconDefault,
  "light": SynagogueIconLight,
  "regular": SynagogueIconRegular,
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
  "default": SyringeIconDefault,
  "light": SyringeIconLight,
  "regular": SyringeIconRegular,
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

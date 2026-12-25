import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BIconLight,
  BIconRegular,
  BIconThin,
  BabyIconDefault,
  BabyIconLight,
  BabyIconRegular,
  BabyIconThin,
  BabyCarriageIconDefault,
  BabyCarriageIconLight,
  BabyCarriageIconRegular,
  BabyCarriageIconThin,
  BackpackIconDefault,
  BackpackIconLight,
  BackpackIconRegular,
  BackpackIconThin,
  BackspaceIconDefault,
  BackspaceIconLight,
  BackspaceIconRegular,
  BackspaceIconThin,
  BackwardIconDefault,
  BackwardIconLight,
  BackwardIconRegular,
  BackwardIconThin,
  BackwardFastIconDefault,
  BackwardFastIconLight,
  BackwardFastIconRegular,
  BackwardFastIconThin,
  BackwardStepIconDefault,
  BackwardStepIconLight,
  BackwardStepIconRegular,
  BackwardStepIconThin,
  BaconIconDefault,
  BaconIconLight,
  BaconIconRegular,
  BaconIconThin,
  BacteriaIconDefault,
  BacteriaIconLight,
  BacteriaIconRegular,
  BacteriaIconThin,
  BacteriumIconDefault,
  BacteriumIconLight,
  BacteriumIconRegular,
  BacteriumIconThin,
  BadgeIconLight,
  BadgeIconRegular,
  BadgeIconThin,
  BadgeCheckIconDefault,
  BadgeCheckIconLight,
  BadgeCheckIconRegular,
  BadgeCheckIconThin,
  BadgeDollarIconDefault,
  BadgeDollarIconLight,
  BadgeDollarIconRegular,
  BadgeDollarIconThin,
  BadgePercentIconDefault,
  BadgePercentIconLight,
  BadgePercentIconRegular,
  BadgePercentIconThin,
  BadgeSheriffIconDefault,
  BadgeSheriffIconLight,
  BadgeSheriffIconRegular,
  BadgeSheriffIconThin,
  BadgerHoneyIconDefault,
  BadgerHoneyIconLight,
  BadgerHoneyIconRegular,
  BadgerHoneyIconThin,
  BadmintonIconDefault,
  BadmintonIconLight,
  BadmintonIconRegular,
  BadmintonIconThin,
  BagSeedlingIconDefault,
  BagSeedlingIconLight,
  BagSeedlingIconRegular,
  BagSeedlingIconThin,
  BagShoppingIconDefault,
  BagShoppingIconLight,
  BagShoppingIconRegular,
  BagShoppingIconThin,
  BagShoppingMinusIconDefault,
  BagShoppingMinusIconLight,
  BagShoppingMinusIconRegular,
  BagShoppingMinusIconThin,
  BagShoppingPlusIconDefault,
  BagShoppingPlusIconLight,
  BagShoppingPlusIconRegular,
  BagShoppingPlusIconThin,
  BagelIconDefault,
  BagelIconLight,
  BagelIconRegular,
  BagelIconThin,
  BagsShoppingIconDefault,
  BagsShoppingIconLight,
  BagsShoppingIconRegular,
  BagsShoppingIconThin,
  BaguetteIconDefault,
  BaguetteIconLight,
  BaguetteIconRegular,
  BaguetteIconThin,
  BahaiIconDefault,
  BahaiIconLight,
  BahaiIconRegular,
  BahaiIconThin,
  BahtSignIconDefault,
  BahtSignIconLight,
  BahtSignIconRegular,
  BahtSignIconThin,
  BalanceScaleIconDefault,
  BalanceScaleIconLight,
  BalanceScaleIconRegular,
  BalanceScaleIconThin,
  BalanceScaleLeftIconDefault,
  BalanceScaleLeftIconLight,
  BalanceScaleLeftIconRegular,
  BalanceScaleLeftIconThin,
  BalanceScaleRightIconDefault,
  BalanceScaleRightIconLight,
  BalanceScaleRightIconRegular,
  BalanceScaleRightIconThin,
  BallPileIconDefault,
  BallPileIconLight,
  BallPileIconRegular,
  BallPileIconThin,
  BallYarnIconDefault,
  BallYarnIconLight,
  BallYarnIconRegular,
  BallYarnIconThin,
  BalloonIconDefault,
  BalloonIconLight,
  BalloonIconRegular,
  BalloonIconThin,
  BalloonsIconDefault,
  BalloonsIconLight,
  BalloonsIconRegular,
  BalloonsIconThin,
  BallotIconDefault,
  BallotIconLight,
  BallotIconRegular,
  BallotIconThin,
  BallotCheckIconDefault,
  BallotCheckIconLight,
  BallotCheckIconRegular,
  BallotCheckIconThin,
  BanIconDefault,
  BanIconLight,
  BanIconRegular,
  BanIconThin,
  BanBugIconDefault,
  BanBugIconLight,
  BanBugIconRegular,
  BanBugIconThin,
  BanParkingIconDefault,
  BanParkingIconLight,
  BanParkingIconRegular,
  BanParkingIconThin,
  BanSmokingIconDefault,
  BanSmokingIconLight,
  BanSmokingIconRegular,
  BanSmokingIconThin,
  BananaIconDefault,
  BananaIconLight,
  BananaIconRegular,
  BananaIconThin,
  BandAidIconDefault,
  BandAidIconLight,
  BandAidIconRegular,
  BandAidIconThin,
  BangladeshiTakaSignIconDefault,
  BangladeshiTakaSignIconLight,
  BangladeshiTakaSignIconRegular,
  BangladeshiTakaSignIconThin,
  BanjoIconDefault,
  BanjoIconLight,
  BanjoIconRegular,
  BanjoIconThin,
  BankIconDefault,
  BankIconLight,
  BankIconRegular,
  BankIconThin,
  BarChartIconDefault,
  BarChartIconLight,
  BarChartIconRegular,
  BarChartIconThin,
  BarProgressIconDefault,
  BarProgressIconLight,
  BarProgressIconRegular,
  BarProgressIconThin,
  BarProgressEmptyIconLight,
  BarProgressEmptyIconRegular,
  BarProgressEmptyIconThin,
  BarProgressFullIconDefault,
  BarProgressFullIconLight,
  BarProgressFullIconRegular,
  BarProgressFullIconThin,
  BarProgressHalfIconDefault,
  BarProgressHalfIconLight,
  BarProgressHalfIconRegular,
  BarProgressHalfIconThin,
  BarProgressQuarterIconDefault,
  BarProgressQuarterIconLight,
  BarProgressQuarterIconRegular,
  BarProgressQuarterIconThin,
  BarProgressThreeQuartersIconDefault,
  BarProgressThreeQuartersIconLight,
  BarProgressThreeQuartersIconRegular,
  BarProgressThreeQuartersIconThin,
  BarcodeIconDefault,
  BarcodeIconLight,
  BarcodeIconRegular,
  BarcodeIconThin,
  BarcodeAltIconDefault,
  BarcodeAltIconLight,
  BarcodeAltIconRegular,
  BarcodeAltIconThin,
  BarcodeReadIconDefault,
  BarcodeReadIconLight,
  BarcodeReadIconRegular,
  BarcodeReadIconThin,
  BarcodeScanIconDefault,
  BarcodeScanIconLight,
  BarcodeScanIconRegular,
  BarcodeScanIconThin,
  BarnIconDefault,
  BarnIconLight,
  BarnIconRegular,
  BarnIconThin,
  BarnSiloIconDefault,
  BarnSiloIconLight,
  BarnSiloIconRegular,
  BarnSiloIconThin,
  BarsIconDefault,
  BarsIconLight,
  BarsIconRegular,
  BarsIconThin,
  BarsFilterIconDefault,
  BarsFilterIconLight,
  BarsFilterIconRegular,
  BarsFilterIconThin,
  BarsProgressIconDefault,
  BarsProgressIconLight,
  BarsProgressIconRegular,
  BarsProgressIconThin,
  BarsSortIconDefault,
  BarsSortIconLight,
  BarsSortIconRegular,
  BarsSortIconThin,
  BarsStaggeredIconDefault,
  BarsStaggeredIconLight,
  BarsStaggeredIconRegular,
  BarsStaggeredIconThin,
  BaseballIconDefault,
  BaseballIconLight,
  BaseballIconRegular,
  BaseballIconThin,
  BaseballBatIconDefault,
  BaseballBatIconLight,
  BaseballBatIconRegular,
  BaseballBatIconThin,
  BaseballBatBallIconDefault,
  BaseballBatBallIconLight,
  BaseballBatBallIconRegular,
  BaseballBatBallIconThin,
  BasketShoppingIconDefault,
  BasketShoppingIconLight,
  BasketShoppingIconRegular,
  BasketShoppingIconThin,
  BasketShoppingMinusIconDefault,
  BasketShoppingMinusIconLight,
  BasketShoppingMinusIconRegular,
  BasketShoppingMinusIconThin,
  BasketShoppingPlusIconDefault,
  BasketShoppingPlusIconLight,
  BasketShoppingPlusIconRegular,
  BasketShoppingPlusIconThin,
  BasketShoppingSimpleIconDefault,
  BasketShoppingSimpleIconLight,
  BasketShoppingSimpleIconRegular,
  BasketShoppingSimpleIconThin,
  BasketballIconDefault,
  BasketballIconLight,
  BasketballIconRegular,
  BasketballIconThin,
  BasketballHoopIconDefault,
  BasketballHoopIconLight,
  BasketballHoopIconRegular,
  BasketballHoopIconThin,
  BatIconDefault,
  BatIconLight,
  BatIconRegular,
  BatIconThin,
  BathIconDefault,
  BathIconLight,
  BathIconRegular,
  BathIconThin,
  BatteryIconDefault,
  BatteryIconLight,
  BatteryIconRegular,
  BatteryIconThin,
  Battery0IconLight,
  Battery0IconRegular,
  Battery0IconThin,
  Battery1IconDefault,
  Battery1IconLight,
  Battery1IconRegular,
  Battery1IconThin,
  Battery2IconDefault,
  Battery2IconLight,
  Battery2IconRegular,
  Battery2IconThin,
  Battery3IconDefault,
  Battery3IconLight,
  Battery3IconRegular,
  Battery3IconThin,
  Battery4IconDefault,
  Battery4IconLight,
  Battery4IconRegular,
  Battery4IconThin,
  BatteryBoltIconDefault,
  BatteryBoltIconLight,
  BatteryBoltIconRegular,
  BatteryBoltIconThin,
  BatteryCarIconDefault,
  BatteryCarIconLight,
  BatteryCarIconRegular,
  BatteryCarIconThin,
  BatteryExclamationIconDefault,
  BatteryExclamationIconLight,
  BatteryExclamationIconRegular,
  BatteryExclamationIconThin,
  BatterySlashIconDefault,
  BatterySlashIconLight,
  BatterySlashIconRegular,
  BatterySlashIconThin,
  BedIconDefault,
  BedIconLight,
  BedIconRegular,
  BedIconThin,
  BedAltIconDefault,
  BedAltIconLight,
  BedAltIconRegular,
  BedAltIconThin,
  BedBunkIconDefault,
  BedBunkIconLight,
  BedBunkIconRegular,
  BedBunkIconThin,
  BedEmptyIconDefault,
  BedEmptyIconLight,
  BedEmptyIconRegular,
  BedEmptyIconThin,
  BedPulseIconDefault,
  BedPulseIconLight,
  BedPulseIconRegular,
  BedPulseIconThin,
  BeeIconDefault,
  BeeIconLight,
  BeeIconRegular,
  BeeIconThin,
  BeerIconDefault,
  BeerIconLight,
  BeerIconRegular,
  BeerIconThin,
  BeerFoamIconDefault,
  BeerFoamIconLight,
  BeerFoamIconRegular,
  BeerFoamIconThin,
  BellIconDefault,
  BellIconLight,
  BellIconRegular,
  BellIconThin,
  BellConciergeIconDefault,
  BellConciergeIconLight,
  BellConciergeIconRegular,
  BellConciergeIconThin,
  BellExclamationIconDefault,
  BellExclamationIconLight,
  BellExclamationIconRegular,
  BellExclamationIconThin,
  BellOnIconDefault,
  BellOnIconLight,
  BellOnIconRegular,
  BellOnIconThin,
  BellPlusIconDefault,
  BellPlusIconLight,
  BellPlusIconRegular,
  BellPlusIconThin,
  BellRingIconDefault,
  BellRingIconLight,
  BellRingIconRegular,
  BellRingIconThin,
  BellSchoolIconDefault,
  BellSchoolIconLight,
  BellSchoolIconRegular,
  BellSchoolIconThin,
  BellSchoolSlashIconDefault,
  BellSchoolSlashIconLight,
  BellSchoolSlashIconRegular,
  BellSchoolSlashIconThin,
  BellSlashIconDefault,
  BellSlashIconLight,
  BellSlashIconRegular,
  BellSlashIconThin,
  BellsIconDefault,
  BellsIconLight,
  BellsIconRegular,
  BellsIconThin,
  BenchTreeIconDefault,
  BenchTreeIconLight,
  BenchTreeIconRegular,
  BenchTreeIconThin,
  BetamaxIconDefault,
  BetamaxIconLight,
  BetamaxIconRegular,
  BetamaxIconThin,
  BezierCurveIconDefault,
  BezierCurveIconLight,
  BezierCurveIconRegular,
  BezierCurveIconThin,
  BibleIconDefault,
  BibleIconLight,
  BibleIconRegular,
  BibleIconThin,
  BicepIconDefault,
  BicepIconLight,
  BicepIconRegular,
  BicepIconThin,
  BicycleIconDefault,
  BicycleIconLight,
  BicycleIconRegular,
  BicycleIconThin,
  BikingIconDefault,
  BikingIconLight,
  BikingIconRegular,
  BikingIconThin,
  BikingMountainIconDefault,
  BikingMountainIconLight,
  BikingMountainIconRegular,
  BikingMountainIconThin,
  BillboardIconDefault,
  BillboardIconLight,
  BillboardIconRegular,
  BillboardIconThin,
  BinIconDefault,
  BinIconLight,
  BinIconRegular,
  BinIconThin,
  BinBottlesIconDefault,
  BinBottlesIconLight,
  BinBottlesIconRegular,
  BinBottlesIconThin,
  BinBottlesRecycleIconDefault,
  BinBottlesRecycleIconLight,
  BinBottlesRecycleIconRegular,
  BinBottlesRecycleIconThin,
  BinRecycleIconDefault,
  BinRecycleIconLight,
  BinRecycleIconRegular,
  BinRecycleIconThin,
  BinaryIconDefault,
  BinaryIconLight,
  BinaryIconRegular,
  BinaryIconThin,
  BinaryCircleCheckIconDefault,
  BinaryCircleCheckIconLight,
  BinaryCircleCheckIconRegular,
  BinaryCircleCheckIconThin,
  BinaryLockIconDefault,
  BinaryLockIconLight,
  BinaryLockIconRegular,
  BinaryLockIconThin,
  BinarySlashIconDefault,
  BinarySlashIconLight,
  BinarySlashIconRegular,
  BinarySlashIconThin,
  BinocularsIconDefault,
  BinocularsIconLight,
  BinocularsIconRegular,
  BinocularsIconThin,
  BiohazardIconDefault,
  BiohazardIconLight,
  BiohazardIconRegular,
  BiohazardIconThin,
  BirdIconDefault,
  BirdIconLight,
  BirdIconRegular,
  BirdIconThin,
  BirthdayCakeIconDefault,
  BirthdayCakeIconLight,
  BirthdayCakeIconRegular,
  BirthdayCakeIconThin,
  BitcoinSignIconDefault,
  BitcoinSignIconLight,
  BitcoinSignIconRegular,
  BitcoinSignIconThin,
  BlackboardIconDefault,
  BlackboardIconLight,
  BlackboardIconRegular,
  BlackboardIconThin,
  BlanketIconDefault,
  BlanketIconLight,
  BlanketIconRegular,
  BlanketIconThin,
  BlanketFireIconDefault,
  BlanketFireIconLight,
  BlanketFireIconRegular,
  BlanketFireIconThin,
  BlenderIconDefault,
  BlenderIconLight,
  BlenderIconRegular,
  BlenderIconThin,
  BlenderPhoneIconDefault,
  BlenderPhoneIconLight,
  BlenderPhoneIconRegular,
  BlenderPhoneIconThin,
  BlindIconDefault,
  BlindIconLight,
  BlindIconRegular,
  BlindIconThin,
  BlindsIconDefault,
  BlindsIconLight,
  BlindsIconRegular,
  BlindsIconThin,
  BlindsOpenIconDefault,
  BlindsOpenIconLight,
  BlindsOpenIconRegular,
  BlindsOpenIconThin,
  BlindsRaisedIconDefault,
  BlindsRaisedIconLight,
  BlindsRaisedIconRegular,
  BlindsRaisedIconThin,
  BlockIconDefault,
  BlockIconLight,
  BlockIconRegular,
  BlockIconThin,
  BlockBrickIconDefault,
  BlockBrickIconLight,
  BlockBrickIconRegular,
  BlockBrickIconThin,
  BlockBrickFireIconDefault,
  BlockBrickFireIconLight,
  BlockBrickFireIconRegular,
  BlockBrickFireIconThin,
  BlockQuestionIconDefault,
  BlockQuestionIconLight,
  BlockQuestionIconRegular,
  BlockQuestionIconThin,
  BlockQuoteIconDefault,
  BlockQuoteIconLight,
  BlockQuoteIconRegular,
  BlockQuoteIconThin,
  BlogIconDefault,
  BlogIconLight,
  BlogIconRegular,
  BlogIconThin,
  BlueberriesIconDefault,
  BlueberriesIconLight,
  BlueberriesIconRegular,
  BlueberriesIconThin,
  BluetoothIconLight,
  BluetoothIconRegular,
  BluetoothIconThin,
  BoldIconLight,
  BoldIconRegular,
  BoldIconThin,
  BoltIconLight,
  BoltIconRegular,
  BoltIconThin,
  BoltAutoIconDefault,
  BoltAutoIconLight,
  BoltAutoIconRegular,
  BoltAutoIconThin,
  BoltLightningIconLight,
  BoltLightningIconRegular,
  BoltLightningIconThin,
  BoltSlashIconDefault,
  BoltSlashIconLight,
  BoltSlashIconRegular,
  BoltSlashIconThin,
  BombIconDefault,
  BombIconLight,
  BombIconRegular,
  BombIconThin,
  BoneIconLight,
  BoneIconRegular,
  BoneIconThin,
  BoneBreakIconDefault,
  BoneBreakIconLight,
  BoneBreakIconRegular,
  BoneBreakIconThin,
  BongIconDefault,
  BongIconLight,
  BongIconRegular,
  BongIconThin,
  BookIconDefault,
  BookIconLight,
  BookIconRegular,
  BookIconThin,
  BookAltIconDefault,
  BookAltIconLight,
  BookAltIconRegular,
  BookAltIconThin,
  BookArrowRightIconDefault,
  BookArrowRightIconLight,
  BookArrowRightIconRegular,
  BookArrowRightIconThin,
  BookArrowUpIconDefault,
  BookArrowUpIconLight,
  BookArrowUpIconRegular,
  BookArrowUpIconThin,
  BookBookmarkIconDefault,
  BookBookmarkIconLight,
  BookBookmarkIconRegular,
  BookBookmarkIconThin,
  BookCircleIconDefault,
  BookCircleIconLight,
  BookCircleIconRegular,
  BookCircleIconThin,
  BookCircleArrowRightIconDefault,
  BookCircleArrowRightIconLight,
  BookCircleArrowRightIconRegular,
  BookCircleArrowRightIconThin,
  BookCircleArrowUpIconDefault,
  BookCircleArrowUpIconLight,
  BookCircleArrowUpIconRegular,
  BookCircleArrowUpIconThin,
  BookCopyIconDefault,
  BookCopyIconLight,
  BookCopyIconRegular,
  BookCopyIconThin,
  BookDeadIconDefault,
  BookDeadIconLight,
  BookDeadIconRegular,
  BookDeadIconThin,
  BookFontIconDefault,
  BookFontIconLight,
  BookFontIconRegular,
  BookFontIconThin,
  BookHeartIconDefault,
  BookHeartIconLight,
  BookHeartIconRegular,
  BookHeartIconThin,
  BookJournalWhillsIconDefault,
  BookJournalWhillsIconLight,
  BookJournalWhillsIconRegular,
  BookJournalWhillsIconThin,
  BookLawIconDefault,
  BookLawIconLight,
  BookLawIconRegular,
  BookLawIconThin,
  BookMedicalIconDefault,
  BookMedicalIconLight,
  BookMedicalIconRegular,
  BookMedicalIconThin,
  BookOpenIconDefault,
  BookOpenIconLight,
  BookOpenIconRegular,
  BookOpenIconThin,
  BookOpenAltIconDefault,
  BookOpenAltIconLight,
  BookOpenAltIconRegular,
  BookOpenAltIconThin,
  BookOpenLinesIconDefault,
  BookOpenLinesIconLight,
  BookOpenLinesIconRegular,
  BookOpenLinesIconThin,
  BookOpenReaderIconDefault,
  BookOpenReaderIconLight,
  BookOpenReaderIconRegular,
  BookOpenReaderIconThin,
  BookQuranIconDefault,
  BookQuranIconLight,
  BookQuranIconRegular,
  BookQuranIconThin,
  BookSparklesIconDefault,
  BookSparklesIconLight,
  BookSparklesIconRegular,
  BookSparklesIconThin,
  BookSpineIconDefault,
  BookSpineIconLight,
  BookSpineIconRegular,
  BookSpineIconThin,
  BookTanakhIconDefault,
  BookTanakhIconLight,
  BookTanakhIconRegular,
  BookTanakhIconThin,
  BookUserIconDefault,
  BookUserIconLight,
  BookUserIconRegular,
  BookUserIconThin,
  BookmarkIconDefault,
  BookmarkIconLight,
  BookmarkIconRegular,
  BookmarkIconThin,
  BookmarkCircleIconDefault,
  BookmarkCircleIconLight,
  BookmarkCircleIconRegular,
  BookmarkCircleIconThin,
  BookmarkPlusIconDefault,
  BookmarkPlusIconLight,
  BookmarkPlusIconRegular,
  BookmarkPlusIconThin,
  BookmarkSlashIconDefault,
  BookmarkSlashIconLight,
  BookmarkSlashIconRegular,
  BookmarkSlashIconThin,
  BooksIconDefault,
  BooksIconLight,
  BooksIconRegular,
  BooksIconThin,
  BooksMedicalIconDefault,
  BooksMedicalIconLight,
  BooksMedicalIconRegular,
  BooksMedicalIconThin,
  BoomboxIconDefault,
  BoomboxIconLight,
  BoomboxIconRegular,
  BoomboxIconThin,
  BootIconDefault,
  BootIconLight,
  BootIconRegular,
  BootIconThin,
  BootHeeledIconDefault,
  BootHeeledIconLight,
  BootHeeledIconRegular,
  BootHeeledIconThin,
  BoothCurtainIconDefault,
  BoothCurtainIconLight,
  BoothCurtainIconRegular,
  BoothCurtainIconThin,
  BorderAllIconDefault,
  BorderAllIconLight,
  BorderAllIconRegular,
  BorderAllIconThin,
  BorderBottomIconDefault,
  BorderBottomIconLight,
  BorderBottomIconRegular,
  BorderBottomIconThin,
  BorderBottomRightIconDefault,
  BorderBottomRightIconLight,
  BorderBottomRightIconRegular,
  BorderBottomRightIconThin,
  BorderCenterHIconDefault,
  BorderCenterHIconLight,
  BorderCenterHIconRegular,
  BorderCenterHIconThin,
  BorderCenterVIconDefault,
  BorderCenterVIconLight,
  BorderCenterVIconRegular,
  BorderCenterVIconThin,
  BorderInnerIconDefault,
  BorderInnerIconLight,
  BorderInnerIconRegular,
  BorderInnerIconThin,
  BorderLeftIconDefault,
  BorderLeftIconLight,
  BorderLeftIconRegular,
  BorderLeftIconThin,
  BorderNoneIconLight,
  BorderNoneIconRegular,
  BorderNoneIconThin,
  BorderOuterIconDefault,
  BorderOuterIconLight,
  BorderOuterIconRegular,
  BorderOuterIconThin,
  BorderRightIconDefault,
  BorderRightIconLight,
  BorderRightIconRegular,
  BorderRightIconThin,
  BorderStyleIconDefault,
  BorderStyleIconLight,
  BorderStyleIconRegular,
  BorderStyleIconThin,
  BorderTopIconDefault,
  BorderTopIconLight,
  BorderTopIconRegular,
  BorderTopIconThin,
  BoreHoleIconDefault,
  BoreHoleIconLight,
  BoreHoleIconRegular,
  BoreHoleIconThin,
  BottleBabyIconDefault,
  BottleBabyIconLight,
  BottleBabyIconRegular,
  BottleBabyIconThin,
  BottleDropletIconDefault,
  BottleDropletIconLight,
  BottleDropletIconRegular,
  BottleDropletIconThin,
  BottleWaterIconDefault,
  BottleWaterIconLight,
  BottleWaterIconRegular,
  BottleWaterIconThin,
  BowArcheryIconDefault,
  BowArcheryIconLight,
  BowArcheryIconRegular,
  BowArcheryIconThin,
  BowArrowIconDefault,
  BowArrowIconLight,
  BowArrowIconRegular,
  BowArrowIconThin,
  BowlChopsticksIconDefault,
  BowlChopsticksIconLight,
  BowlChopsticksIconRegular,
  BowlChopsticksIconThin,
  BowlChopsticksNoodlesIconDefault,
  BowlChopsticksNoodlesIconLight,
  BowlChopsticksNoodlesIconRegular,
  BowlChopsticksNoodlesIconThin,
  BowlFoodIconDefault,
  BowlFoodIconLight,
  BowlFoodIconRegular,
  BowlFoodIconThin,
  BowlHotIconDefault,
  BowlHotIconLight,
  BowlHotIconRegular,
  BowlHotIconThin,
  BowlRiceIconDefault,
  BowlRiceIconLight,
  BowlRiceIconRegular,
  BowlRiceIconThin,
  BowlSaladIconDefault,
  BowlSaladIconLight,
  BowlSaladIconRegular,
  BowlSaladIconThin,
  BowlScoopIconDefault,
  BowlScoopIconLight,
  BowlScoopIconRegular,
  BowlScoopIconThin,
  BowlScoopsIconDefault,
  BowlScoopsIconLight,
  BowlScoopsIconRegular,
  BowlScoopsIconThin,
  BowlSoftServeIconDefault,
  BowlSoftServeIconLight,
  BowlSoftServeIconRegular,
  BowlSoftServeIconThin,
  BowlSpoonIconDefault,
  BowlSpoonIconLight,
  BowlSpoonIconRegular,
  BowlSpoonIconThin,
  BowlingBallIconDefault,
  BowlingBallIconLight,
  BowlingBallIconRegular,
  BowlingBallIconThin,
  BowlingBallPinIconDefault,
  BowlingBallPinIconLight,
  BowlingBallPinIconRegular,
  BowlingBallPinIconThin,
  BowlingPinsIconDefault,
  BowlingPinsIconLight,
  BowlingPinsIconRegular,
  BowlingPinsIconThin,
  BoxIconDefault,
  BoxIconLight,
  BoxIconRegular,
  BoxIconThin,
  BoxAltIconDefault,
  BoxAltIconLight,
  BoxAltIconRegular,
  BoxAltIconThin,
  BoxArrowDownIconDefault,
  BoxArrowDownIconLight,
  BoxArrowDownIconRegular,
  BoxArrowDownIconThin,
  BoxArrowDownArrowUpIconDefault,
  BoxArrowDownArrowUpIconLight,
  BoxArrowDownArrowUpIconRegular,
  BoxArrowDownArrowUpIconThin,
  BoxArrowDownMagnifyingGlassIconDefault,
  BoxArrowDownMagnifyingGlassIconLight,
  BoxArrowDownMagnifyingGlassIconRegular,
  BoxArrowDownMagnifyingGlassIconThin,
  BoxArrowUpIconDefault,
  BoxArrowUpIconLight,
  BoxArrowUpIconRegular,
  BoxArrowUpIconThin,
  BoxBallotIconDefault,
  BoxBallotIconLight,
  BoxBallotIconRegular,
  BoxBallotIconThin,
  BoxCheckIconDefault,
  BoxCheckIconLight,
  BoxCheckIconRegular,
  BoxCheckIconThin,
  BoxCircleCheckIconDefault,
  BoxCircleCheckIconLight,
  BoxCircleCheckIconRegular,
  BoxCircleCheckIconThin,
  BoxDollarIconDefault,
  BoxDollarIconLight,
  BoxDollarIconRegular,
  BoxDollarIconThin,
  BoxFragileIconDefault,
  BoxFragileIconLight,
  BoxFragileIconRegular,
  BoxFragileIconThin,
  BoxFullIconDefault,
  BoxFullIconLight,
  BoxFullIconRegular,
  BoxFullIconThin,
  BoxHeartIconDefault,
  BoxHeartIconLight,
  BoxHeartIconRegular,
  BoxHeartIconThin,
  BoxIsometricIconDefault,
  BoxIsometricIconLight,
  BoxIsometricIconRegular,
  BoxIsometricIconThin,
  BoxIsometricTapeIconDefault,
  BoxIsometricTapeIconLight,
  BoxIsometricTapeIconRegular,
  BoxIsometricTapeIconThin,
  BoxMagnifyingGlassIconDefault,
  BoxMagnifyingGlassIconLight,
  BoxMagnifyingGlassIconRegular,
  BoxMagnifyingGlassIconThin,
  BoxOpenIconDefault,
  BoxOpenIconLight,
  BoxOpenIconRegular,
  BoxOpenIconThin,
  BoxTissueIconDefault,
  BoxTissueIconLight,
  BoxTissueIconRegular,
  BoxTissueIconThin,
  BoxUpIconDefault,
  BoxUpIconLight,
  BoxUpIconRegular,
  BoxUpIconThin,
  BoxesIconDefault,
  BoxesIconLight,
  BoxesIconRegular,
  BoxesIconThin,
  BoxesPackingIconDefault,
  BoxesPackingIconLight,
  BoxesPackingIconRegular,
  BoxesPackingIconThin,
  BoxingGloveIconDefault,
  BoxingGloveIconLight,
  BoxingGloveIconRegular,
  BoxingGloveIconThin,
  BraIconDefault,
  BraIconLight,
  BraIconRegular,
  BraIconThin,
  BracketIconLight,
  BracketIconRegular,
  BracketIconThin,
  BracketCurlyIconLight,
  BracketCurlyIconRegular,
  BracketCurlyIconThin,
  BracketCurlyRightIconLight,
  BracketCurlyRightIconRegular,
  BracketCurlyRightIconThin,
  BracketRoundIconLight,
  BracketRoundIconRegular,
  BracketRoundIconThin,
  BracketRoundRightIconLight,
  BracketRoundRightIconRegular,
  BracketRoundRightIconThin,
  BracketSquareRightIconLight,
  BracketSquareRightIconRegular,
  BracketSquareRightIconThin,
  BracketsIconDefault,
  BracketsIconLight,
  BracketsIconRegular,
  BracketsIconThin,
  BracketsCurlyIconDefault,
  BracketsCurlyIconLight,
  BracketsCurlyIconRegular,
  BracketsCurlyIconThin,
  BracketsRoundIconDefault,
  BracketsRoundIconLight,
  BracketsRoundIconRegular,
  BracketsRoundIconThin,
  BrailleIconDefault,
  BrailleIconLight,
  BrailleIconRegular,
  BrailleIconThin,
  BrainIconDefault,
  BrainIconLight,
  BrainIconRegular,
  BrainIconThin,
  BrainArrowCurvedRightIconDefault,
  BrainArrowCurvedRightIconLight,
  BrainArrowCurvedRightIconRegular,
  BrainArrowCurvedRightIconThin,
  BrainCircuitIconDefault,
  BrainCircuitIconLight,
  BrainCircuitIconRegular,
  BrainCircuitIconThin,
  BrakeWarningIconDefault,
  BrakeWarningIconLight,
  BrakeWarningIconRegular,
  BrakeWarningIconThin,
  BrazilianRealSignIconDefault,
  BrazilianRealSignIconLight,
  BrazilianRealSignIconRegular,
  BrazilianRealSignIconThin,
  BreadLoafIconDefault,
  BreadLoafIconLight,
  BreadLoafIconRegular,
  BreadLoafIconThin,
  BreadSliceIconDefault,
  BreadSliceIconLight,
  BreadSliceIconRegular,
  BreadSliceIconThin,
  BreadSliceButterIconDefault,
  BreadSliceButterIconLight,
  BreadSliceButterIconRegular,
  BreadSliceButterIconThin,
  BridgeIconDefault,
  BridgeIconLight,
  BridgeIconRegular,
  BridgeIconThin,
  BridgeCircleCheckIconDefault,
  BridgeCircleCheckIconLight,
  BridgeCircleCheckIconRegular,
  BridgeCircleCheckIconThin,
  BridgeCircleExclamationIconDefault,
  BridgeCircleExclamationIconLight,
  BridgeCircleExclamationIconRegular,
  BridgeCircleExclamationIconThin,
  BridgeCircleXmarkIconDefault,
  BridgeCircleXmarkIconLight,
  BridgeCircleXmarkIconRegular,
  BridgeCircleXmarkIconThin,
  BridgeLockIconDefault,
  BridgeLockIconLight,
  BridgeLockIconRegular,
  BridgeLockIconThin,
  BridgeSuspensionIconDefault,
  BridgeSuspensionIconLight,
  BridgeSuspensionIconRegular,
  BridgeSuspensionIconThin,
  BridgeWaterIconDefault,
  BridgeWaterIconLight,
  BridgeWaterIconRegular,
  BridgeWaterIconThin,
  BriefcaseIconDefault,
  BriefcaseIconLight,
  BriefcaseIconRegular,
  BriefcaseIconThin,
  BriefcaseArrowRightIconDefault,
  BriefcaseArrowRightIconLight,
  BriefcaseArrowRightIconRegular,
  BriefcaseArrowRightIconThin,
  BriefcaseBlankIconDefault,
  BriefcaseBlankIconLight,
  BriefcaseBlankIconRegular,
  BriefcaseBlankIconThin,
  BriefcaseClockIconDefault,
  BriefcaseClockIconLight,
  BriefcaseClockIconRegular,
  BriefcaseClockIconThin,
  BriefcaseMedicalIconDefault,
  BriefcaseMedicalIconLight,
  BriefcaseMedicalIconRegular,
  BriefcaseMedicalIconThin,
  BriefsIconDefault,
  BriefsIconLight,
  BriefsIconRegular,
  BriefsIconThin,
  BrightnessIconDefault,
  BrightnessIconLight,
  BrightnessIconRegular,
  BrightnessIconThin,
  BrightnessLowIconDefault,
  BrightnessLowIconLight,
  BrightnessLowIconRegular,
  BrightnessLowIconThin,
  BringForwardIconDefault,
  BringForwardIconLight,
  BringForwardIconRegular,
  BringForwardIconThin,
  BringFrontIconDefault,
  BringFrontIconLight,
  BringFrontIconRegular,
  BringFrontIconThin,
  BroadcastTowerIconDefault,
  BroadcastTowerIconLight,
  BroadcastTowerIconRegular,
  BroadcastTowerIconThin,
  BroccoliIconDefault,
  BroccoliIconLight,
  BroccoliIconRegular,
  BroccoliIconThin,
  BroomIconDefault,
  BroomIconLight,
  BroomIconRegular,
  BroomIconThin,
  BroomBallIconDefault,
  BroomBallIconLight,
  BroomBallIconRegular,
  BroomBallIconThin,
  BroomWideIconDefault,
  BroomWideIconLight,
  BroomWideIconRegular,
  BroomWideIconThin,
  BrowserIconDefault,
  BrowserIconLight,
  BrowserIconRegular,
  BrowserIconThin,
  BrowsersIconDefault,
  BrowsersIconLight,
  BrowsersIconRegular,
  BrowsersIconThin,
  BrushIconDefault,
  BrushIconLight,
  BrushIconRegular,
  BrushIconThin,
  BucketIconDefault,
  BucketIconLight,
  BucketIconRegular,
  BucketIconThin,
  BugIconDefault,
  BugIconLight,
  BugIconRegular,
  BugIconThin,
  BugSlashIconDefault,
  BugSlashIconLight,
  BugSlashIconRegular,
  BugSlashIconThin,
  BugsIconDefault,
  BugsIconLight,
  BugsIconRegular,
  BugsIconThin,
  BuildingIconDefault,
  BuildingIconLight,
  BuildingIconRegular,
  BuildingIconThin,
  BuildingCircleArrowRightIconDefault,
  BuildingCircleArrowRightIconLight,
  BuildingCircleArrowRightIconRegular,
  BuildingCircleArrowRightIconThin,
  BuildingCircleCheckIconDefault,
  BuildingCircleCheckIconLight,
  BuildingCircleCheckIconRegular,
  BuildingCircleCheckIconThin,
  BuildingCircleExclamationIconDefault,
  BuildingCircleExclamationIconLight,
  BuildingCircleExclamationIconRegular,
  BuildingCircleExclamationIconThin,
  BuildingCircleXmarkIconDefault,
  BuildingCircleXmarkIconLight,
  BuildingCircleXmarkIconRegular,
  BuildingCircleXmarkIconThin,
  BuildingFlagIconDefault,
  BuildingFlagIconLight,
  BuildingFlagIconRegular,
  BuildingFlagIconThin,
  BuildingLockIconDefault,
  BuildingLockIconLight,
  BuildingLockIconRegular,
  BuildingLockIconThin,
  BuildingMagnifyingGlassIconDefault,
  BuildingMagnifyingGlassIconLight,
  BuildingMagnifyingGlassIconRegular,
  BuildingMagnifyingGlassIconThin,
  BuildingMemoIconDefault,
  BuildingMemoIconLight,
  BuildingMemoIconRegular,
  BuildingMemoIconThin,
  BuildingNgoIconDefault,
  BuildingNgoIconLight,
  BuildingNgoIconRegular,
  BuildingNgoIconThin,
  BuildingShieldIconDefault,
  BuildingShieldIconLight,
  BuildingShieldIconRegular,
  BuildingShieldIconThin,
  BuildingUnIconDefault,
  BuildingUnIconLight,
  BuildingUnIconRegular,
  BuildingUnIconThin,
  BuildingUserIconDefault,
  BuildingUserIconLight,
  BuildingUserIconRegular,
  BuildingUserIconThin,
  BuildingWheatIconDefault,
  BuildingWheatIconLight,
  BuildingWheatIconRegular,
  BuildingWheatIconThin,
  BuildingsIconDefault,
  BuildingsIconLight,
  BuildingsIconRegular,
  BuildingsIconThin,
  BulldozerIconDefault,
  BulldozerIconLight,
  BulldozerIconRegular,
  BulldozerIconThin,
  BullhornIconDefault,
  BullhornIconLight,
  BullhornIconRegular,
  BullhornIconThin,
  BullseyeIconDefault,
  BullseyeIconLight,
  BullseyeIconRegular,
  BullseyeIconThin,
  BullseyeArrowIconDefault,
  BullseyeArrowIconLight,
  BullseyeArrowIconRegular,
  BullseyeArrowIconThin,
  BullseyePointerIconDefault,
  BullseyePointerIconLight,
  BullseyePointerIconRegular,
  BullseyePointerIconThin,
  BuoyIconDefault,
  BuoyIconLight,
  BuoyIconRegular,
  BuoyIconThin,
  BuoyMooringIconDefault,
  BuoyMooringIconLight,
  BuoyMooringIconRegular,
  BuoyMooringIconThin,
  BurgerIconDefault,
  BurgerIconLight,
  BurgerIconRegular,
  BurgerIconThin,
  BurgerCheeseIconDefault,
  BurgerCheeseIconLight,
  BurgerCheeseIconRegular,
  BurgerCheeseIconThin,
  BurgerFriesIconDefault,
  BurgerFriesIconLight,
  BurgerFriesIconRegular,
  BurgerFriesIconThin,
  BurgerGlassIconDefault,
  BurgerGlassIconLight,
  BurgerGlassIconRegular,
  BurgerGlassIconThin,
  BurgerLettuceIconDefault,
  BurgerLettuceIconLight,
  BurgerLettuceIconRegular,
  BurgerLettuceIconThin,
  BurgerSodaIconDefault,
  BurgerSodaIconLight,
  BurgerSodaIconRegular,
  BurgerSodaIconThin,
  BurnIconDefault,
  BurnIconLight,
  BurnIconRegular,
  BurnIconThin,
  BurritoIconDefault,
  BurritoIconLight,
  BurritoIconRegular,
  BurritoIconThin,
  BurstIconDefault,
  BurstIconLight,
  BurstIconRegular,
  BurstIconThin,
  BurstNewIconDefault,
  BurstNewIconLight,
  BurstNewIconRegular,
  BurstNewIconThin,
  BusIconDefault,
  BusIconLight,
  BusIconRegular,
  BusIconThin,
  BusAltIconDefault,
  BusAltIconLight,
  BusAltIconRegular,
  BusAltIconThin,
  BusSchoolIconDefault,
  BusSchoolIconLight,
  BusSchoolIconRegular,
  BusSchoolIconThin,
  BusSideIconDefault,
  BusSideIconLight,
  BusSideIconRegular,
  BusSideIconThin,
  BusStopIconDefault,
  BusStopIconLight,
  BusStopIconRegular,
  BusStopIconThin,
  BusinessFrontIconDefault,
  BusinessFrontIconLight,
  BusinessFrontIconRegular,
  BusinessFrontIconThin,
  ButterIconDefault,
  ButterIconLight,
  ButterIconRegular,
  ButterIconThin,
  ButterflyIconLight,
  ButterflyIconRegular,
  ButterflyIconThin,
} from "../../../icons/static/duotone/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BVariants = {
  "light": BIconLight,
  "regular": BIconRegular,
  "thin": BIconThin,
};

export const BIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BVariants[variant as keyof typeof BVariants]
      ?? BVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BIcon instead. */
export { BIcon as B };

const BabyVariants = {
  "default": BabyIconDefault,
  "light": BabyIconLight,
  "regular": BabyIconRegular,
  "thin": BabyIconThin,
};

export const BabyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BabyVariants[variant as keyof typeof BabyVariants]
      ?? BabyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BabyIcon instead. */
export { BabyIcon as Baby };

const BabyCarriageVariants = {
  "default": BabyCarriageIconDefault,
  "light": BabyCarriageIconLight,
  "regular": BabyCarriageIconRegular,
  "thin": BabyCarriageIconThin,
};

export const BabyCarriageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BabyCarriageVariants[variant as keyof typeof BabyCarriageVariants]
      ?? BabyCarriageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BabyCarriageIcon instead. */
export { BabyCarriageIcon as BabyCarriage };

const BackpackVariants = {
  "default": BackpackIconDefault,
  "light": BackpackIconLight,
  "regular": BackpackIconRegular,
  "thin": BackpackIconThin,
};

export const BackpackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackpackVariants[variant as keyof typeof BackpackVariants]
      ?? BackpackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackpackIcon instead. */
export { BackpackIcon as Backpack };

const BackspaceVariants = {
  "default": BackspaceIconDefault,
  "light": BackspaceIconLight,
  "regular": BackspaceIconRegular,
  "thin": BackspaceIconThin,
};

export const BackspaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackspaceVariants[variant as keyof typeof BackspaceVariants]
      ?? BackspaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackspaceIcon instead. */
export { BackspaceIcon as Backspace };

const BackwardVariants = {
  "default": BackwardIconDefault,
  "light": BackwardIconLight,
  "regular": BackwardIconRegular,
  "thin": BackwardIconThin,
};

export const BackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardVariants[variant as keyof typeof BackwardVariants]
      ?? BackwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardIcon instead. */
export { BackwardIcon as Backward };

const BackwardFastVariants = {
  "default": BackwardFastIconDefault,
  "light": BackwardFastIconLight,
  "regular": BackwardFastIconRegular,
  "thin": BackwardFastIconThin,
};

export const BackwardFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardFastVariants[variant as keyof typeof BackwardFastVariants]
      ?? BackwardFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardFastIcon instead. */
export { BackwardFastIcon as BackwardFast };

const BackwardStepVariants = {
  "default": BackwardStepIconDefault,
  "light": BackwardStepIconLight,
  "regular": BackwardStepIconRegular,
  "thin": BackwardStepIconThin,
};

export const BackwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardStepVariants[variant as keyof typeof BackwardStepVariants]
      ?? BackwardStepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardStepIcon instead. */
export { BackwardStepIcon as BackwardStep };

const BaconVariants = {
  "default": BaconIconDefault,
  "light": BaconIconLight,
  "regular": BaconIconRegular,
  "thin": BaconIconThin,
};

export const BaconIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BaconVariants[variant as keyof typeof BaconVariants]
      ?? BaconVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BaconIcon instead. */
export { BaconIcon as Bacon };

const BacteriaVariants = {
  "default": BacteriaIconDefault,
  "light": BacteriaIconLight,
  "regular": BacteriaIconRegular,
  "thin": BacteriaIconThin,
};

export const BacteriaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BacteriaVariants[variant as keyof typeof BacteriaVariants]
      ?? BacteriaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BacteriaIcon instead. */
export { BacteriaIcon as Bacteria };

const BacteriumVariants = {
  "default": BacteriumIconDefault,
  "light": BacteriumIconLight,
  "regular": BacteriumIconRegular,
  "thin": BacteriumIconThin,
};

export const BacteriumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BacteriumVariants[variant as keyof typeof BacteriumVariants]
      ?? BacteriumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BacteriumIcon instead. */
export { BacteriumIcon as Bacterium };

const BadgeVariants = {
  "light": BadgeIconLight,
  "regular": BadgeIconRegular,
  "thin": BadgeIconThin,
};

export const BadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgeVariants[variant as keyof typeof BadgeVariants]
      ?? BadgeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgeIcon instead. */
export { BadgeIcon as Badge };

const BadgeCheckVariants = {
  "default": BadgeCheckIconDefault,
  "light": BadgeCheckIconLight,
  "regular": BadgeCheckIconRegular,
  "thin": BadgeCheckIconThin,
};

export const BadgeCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgeCheckVariants[variant as keyof typeof BadgeCheckVariants]
      ?? BadgeCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgeCheckIcon instead. */
export { BadgeCheckIcon as BadgeCheck };

const BadgeDollarVariants = {
  "default": BadgeDollarIconDefault,
  "light": BadgeDollarIconLight,
  "regular": BadgeDollarIconRegular,
  "thin": BadgeDollarIconThin,
};

export const BadgeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgeDollarVariants[variant as keyof typeof BadgeDollarVariants]
      ?? BadgeDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgeDollarIcon instead. */
export { BadgeDollarIcon as BadgeDollar };

const BadgePercentVariants = {
  "default": BadgePercentIconDefault,
  "light": BadgePercentIconLight,
  "regular": BadgePercentIconRegular,
  "thin": BadgePercentIconThin,
};

export const BadgePercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgePercentVariants[variant as keyof typeof BadgePercentVariants]
      ?? BadgePercentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgePercentIcon instead. */
export { BadgePercentIcon as BadgePercent };

const BadgeSheriffVariants = {
  "default": BadgeSheriffIconDefault,
  "light": BadgeSheriffIconLight,
  "regular": BadgeSheriffIconRegular,
  "thin": BadgeSheriffIconThin,
};

export const BadgeSheriffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgeSheriffVariants[variant as keyof typeof BadgeSheriffVariants]
      ?? BadgeSheriffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgeSheriffIcon instead. */
export { BadgeSheriffIcon as BadgeSheriff };

const BadgerHoneyVariants = {
  "default": BadgerHoneyIconDefault,
  "light": BadgerHoneyIconLight,
  "regular": BadgerHoneyIconRegular,
  "thin": BadgerHoneyIconThin,
};

export const BadgerHoneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadgerHoneyVariants[variant as keyof typeof BadgerHoneyVariants]
      ?? BadgerHoneyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadgerHoneyIcon instead. */
export { BadgerHoneyIcon as BadgerHoney };

const BadmintonVariants = {
  "default": BadmintonIconDefault,
  "light": BadmintonIconLight,
  "regular": BadmintonIconRegular,
  "thin": BadmintonIconThin,
};

export const BadmintonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BadmintonVariants[variant as keyof typeof BadmintonVariants]
      ?? BadmintonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BadmintonIcon instead. */
export { BadmintonIcon as Badminton };

const BagSeedlingVariants = {
  "default": BagSeedlingIconDefault,
  "light": BagSeedlingIconLight,
  "regular": BagSeedlingIconRegular,
  "thin": BagSeedlingIconThin,
};

export const BagSeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagSeedlingVariants[variant as keyof typeof BagSeedlingVariants]
      ?? BagSeedlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagSeedlingIcon instead. */
export { BagSeedlingIcon as BagSeedling };

const BagShoppingVariants = {
  "default": BagShoppingIconDefault,
  "light": BagShoppingIconLight,
  "regular": BagShoppingIconRegular,
  "thin": BagShoppingIconThin,
};

export const BagShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingVariants[variant as keyof typeof BagShoppingVariants]
      ?? BagShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingIcon instead. */
export { BagShoppingIcon as BagShopping };

const BagShoppingMinusVariants = {
  "default": BagShoppingMinusIconDefault,
  "light": BagShoppingMinusIconLight,
  "regular": BagShoppingMinusIconRegular,
  "thin": BagShoppingMinusIconThin,
};

export const BagShoppingMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingMinusVariants[variant as keyof typeof BagShoppingMinusVariants]
      ?? BagShoppingMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingMinusIcon instead. */
export { BagShoppingMinusIcon as BagShoppingMinus };

const BagShoppingPlusVariants = {
  "default": BagShoppingPlusIconDefault,
  "light": BagShoppingPlusIconLight,
  "regular": BagShoppingPlusIconRegular,
  "thin": BagShoppingPlusIconThin,
};

export const BagShoppingPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingPlusVariants[variant as keyof typeof BagShoppingPlusVariants]
      ?? BagShoppingPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingPlusIcon instead. */
export { BagShoppingPlusIcon as BagShoppingPlus };

const BagelVariants = {
  "default": BagelIconDefault,
  "light": BagelIconLight,
  "regular": BagelIconRegular,
  "thin": BagelIconThin,
};

export const BagelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagelVariants[variant as keyof typeof BagelVariants]
      ?? BagelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagelIcon instead. */
export { BagelIcon as Bagel };

const BagsShoppingVariants = {
  "default": BagsShoppingIconDefault,
  "light": BagsShoppingIconLight,
  "regular": BagsShoppingIconRegular,
  "thin": BagsShoppingIconThin,
};

export const BagsShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagsShoppingVariants[variant as keyof typeof BagsShoppingVariants]
      ?? BagsShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagsShoppingIcon instead. */
export { BagsShoppingIcon as BagsShopping };

const BaguetteVariants = {
  "default": BaguetteIconDefault,
  "light": BaguetteIconLight,
  "regular": BaguetteIconRegular,
  "thin": BaguetteIconThin,
};

export const BaguetteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BaguetteVariants[variant as keyof typeof BaguetteVariants]
      ?? BaguetteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BaguetteIcon instead. */
export { BaguetteIcon as Baguette };

const BahaiVariants = {
  "default": BahaiIconDefault,
  "light": BahaiIconLight,
  "regular": BahaiIconRegular,
  "thin": BahaiIconThin,
};

export const BahaiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BahaiVariants[variant as keyof typeof BahaiVariants]
      ?? BahaiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BahaiIcon instead. */
export { BahaiIcon as Bahai };

const BahtSignVariants = {
  "default": BahtSignIconDefault,
  "light": BahtSignIconLight,
  "regular": BahtSignIconRegular,
  "thin": BahtSignIconThin,
};

export const BahtSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BahtSignVariants[variant as keyof typeof BahtSignVariants]
      ?? BahtSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BahtSignIcon instead. */
export { BahtSignIcon as BahtSign };

const BalanceScaleVariants = {
  "default": BalanceScaleIconDefault,
  "light": BalanceScaleIconLight,
  "regular": BalanceScaleIconRegular,
  "thin": BalanceScaleIconThin,
};

export const BalanceScaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BalanceScaleVariants[variant as keyof typeof BalanceScaleVariants]
      ?? BalanceScaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BalanceScaleIcon instead. */
export { BalanceScaleIcon as BalanceScale };

const BalanceScaleLeftVariants = {
  "default": BalanceScaleLeftIconDefault,
  "light": BalanceScaleLeftIconLight,
  "regular": BalanceScaleLeftIconRegular,
  "thin": BalanceScaleLeftIconThin,
};

export const BalanceScaleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BalanceScaleLeftVariants[variant as keyof typeof BalanceScaleLeftVariants]
      ?? BalanceScaleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BalanceScaleLeftIcon instead. */
export { BalanceScaleLeftIcon as BalanceScaleLeft };

const BalanceScaleRightVariants = {
  "default": BalanceScaleRightIconDefault,
  "light": BalanceScaleRightIconLight,
  "regular": BalanceScaleRightIconRegular,
  "thin": BalanceScaleRightIconThin,
};

export const BalanceScaleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BalanceScaleRightVariants[variant as keyof typeof BalanceScaleRightVariants]
      ?? BalanceScaleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BalanceScaleRightIcon instead. */
export { BalanceScaleRightIcon as BalanceScaleRight };

const BallPileVariants = {
  "default": BallPileIconDefault,
  "light": BallPileIconLight,
  "regular": BallPileIconRegular,
  "thin": BallPileIconThin,
};

export const BallPileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BallPileVariants[variant as keyof typeof BallPileVariants]
      ?? BallPileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BallPileIcon instead. */
export { BallPileIcon as BallPile };

const BallYarnVariants = {
  "default": BallYarnIconDefault,
  "light": BallYarnIconLight,
  "regular": BallYarnIconRegular,
  "thin": BallYarnIconThin,
};

export const BallYarnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BallYarnVariants[variant as keyof typeof BallYarnVariants]
      ?? BallYarnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BallYarnIcon instead. */
export { BallYarnIcon as BallYarn };

const BalloonVariants = {
  "default": BalloonIconDefault,
  "light": BalloonIconLight,
  "regular": BalloonIconRegular,
  "thin": BalloonIconThin,
};

export const BalloonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BalloonVariants[variant as keyof typeof BalloonVariants]
      ?? BalloonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BalloonIcon instead. */
export { BalloonIcon as Balloon };

const BalloonsVariants = {
  "default": BalloonsIconDefault,
  "light": BalloonsIconLight,
  "regular": BalloonsIconRegular,
  "thin": BalloonsIconThin,
};

export const BalloonsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BalloonsVariants[variant as keyof typeof BalloonsVariants]
      ?? BalloonsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BalloonsIcon instead. */
export { BalloonsIcon as Balloons };

const BallotVariants = {
  "default": BallotIconDefault,
  "light": BallotIconLight,
  "regular": BallotIconRegular,
  "thin": BallotIconThin,
};

export const BallotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BallotVariants[variant as keyof typeof BallotVariants]
      ?? BallotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BallotIcon instead. */
export { BallotIcon as Ballot };

const BallotCheckVariants = {
  "default": BallotCheckIconDefault,
  "light": BallotCheckIconLight,
  "regular": BallotCheckIconRegular,
  "thin": BallotCheckIconThin,
};

export const BallotCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BallotCheckVariants[variant as keyof typeof BallotCheckVariants]
      ?? BallotCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BallotCheckIcon instead. */
export { BallotCheckIcon as BallotCheck };

const BanVariants = {
  "default": BanIconDefault,
  "light": BanIconLight,
  "regular": BanIconRegular,
  "thin": BanIconThin,
};

export const BanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanVariants[variant as keyof typeof BanVariants]
      ?? BanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanIcon instead. */
export { BanIcon as Ban };

const BanBugVariants = {
  "default": BanBugIconDefault,
  "light": BanBugIconLight,
  "regular": BanBugIconRegular,
  "thin": BanBugIconThin,
};

export const BanBugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanBugVariants[variant as keyof typeof BanBugVariants]
      ?? BanBugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanBugIcon instead. */
export { BanBugIcon as BanBug };

const BanParkingVariants = {
  "default": BanParkingIconDefault,
  "light": BanParkingIconLight,
  "regular": BanParkingIconRegular,
  "thin": BanParkingIconThin,
};

export const BanParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanParkingVariants[variant as keyof typeof BanParkingVariants]
      ?? BanParkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanParkingIcon instead. */
export { BanParkingIcon as BanParking };

const BanSmokingVariants = {
  "default": BanSmokingIconDefault,
  "light": BanSmokingIconLight,
  "regular": BanSmokingIconRegular,
  "thin": BanSmokingIconThin,
};

export const BanSmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanSmokingVariants[variant as keyof typeof BanSmokingVariants]
      ?? BanSmokingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanSmokingIcon instead. */
export { BanSmokingIcon as BanSmoking };

const BananaVariants = {
  "default": BananaIconDefault,
  "light": BananaIconLight,
  "regular": BananaIconRegular,
  "thin": BananaIconThin,
};

export const BananaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BananaVariants[variant as keyof typeof BananaVariants]
      ?? BananaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BananaIcon instead. */
export { BananaIcon as Banana };

const BandAidVariants = {
  "default": BandAidIconDefault,
  "light": BandAidIconLight,
  "regular": BandAidIconRegular,
  "thin": BandAidIconThin,
};

export const BandAidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BandAidVariants[variant as keyof typeof BandAidVariants]
      ?? BandAidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BandAidIcon instead. */
export { BandAidIcon as BandAid };

const BangladeshiTakaSignVariants = {
  "default": BangladeshiTakaSignIconDefault,
  "light": BangladeshiTakaSignIconLight,
  "regular": BangladeshiTakaSignIconRegular,
  "thin": BangladeshiTakaSignIconThin,
};

export const BangladeshiTakaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BangladeshiTakaSignVariants[variant as keyof typeof BangladeshiTakaSignVariants]
      ?? BangladeshiTakaSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BangladeshiTakaSignIcon instead. */
export { BangladeshiTakaSignIcon as BangladeshiTakaSign };

const BanjoVariants = {
  "default": BanjoIconDefault,
  "light": BanjoIconLight,
  "regular": BanjoIconRegular,
  "thin": BanjoIconThin,
};

export const BanjoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanjoVariants[variant as keyof typeof BanjoVariants]
      ?? BanjoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanjoIcon instead. */
export { BanjoIcon as Banjo };

const BankVariants = {
  "default": BankIconDefault,
  "light": BankIconLight,
  "regular": BankIconRegular,
  "thin": BankIconThin,
};

export const BankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BankVariants[variant as keyof typeof BankVariants]
      ?? BankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BankIcon instead. */
export { BankIcon as Bank };

const BarChartVariants = {
  "default": BarChartIconDefault,
  "light": BarChartIconLight,
  "regular": BarChartIconRegular,
  "thin": BarChartIconThin,
};

export const BarChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarChartVariants[variant as keyof typeof BarChartVariants]
      ?? BarChartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarChartIcon instead. */
export { BarChartIcon as BarChart };

const BarProgressVariants = {
  "default": BarProgressIconDefault,
  "light": BarProgressIconLight,
  "regular": BarProgressIconRegular,
  "thin": BarProgressIconThin,
};

export const BarProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressVariants[variant as keyof typeof BarProgressVariants]
      ?? BarProgressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressIcon instead. */
export { BarProgressIcon as BarProgress };

const BarProgressEmptyVariants = {
  "light": BarProgressEmptyIconLight,
  "regular": BarProgressEmptyIconRegular,
  "thin": BarProgressEmptyIconThin,
};

export const BarProgressEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressEmptyVariants[variant as keyof typeof BarProgressEmptyVariants]
      ?? BarProgressEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressEmptyIcon instead. */
export { BarProgressEmptyIcon as BarProgressEmpty };

const BarProgressFullVariants = {
  "default": BarProgressFullIconDefault,
  "light": BarProgressFullIconLight,
  "regular": BarProgressFullIconRegular,
  "thin": BarProgressFullIconThin,
};

export const BarProgressFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressFullVariants[variant as keyof typeof BarProgressFullVariants]
      ?? BarProgressFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressFullIcon instead. */
export { BarProgressFullIcon as BarProgressFull };

const BarProgressHalfVariants = {
  "default": BarProgressHalfIconDefault,
  "light": BarProgressHalfIconLight,
  "regular": BarProgressHalfIconRegular,
  "thin": BarProgressHalfIconThin,
};

export const BarProgressHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressHalfVariants[variant as keyof typeof BarProgressHalfVariants]
      ?? BarProgressHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressHalfIcon instead. */
export { BarProgressHalfIcon as BarProgressHalf };

const BarProgressQuarterVariants = {
  "default": BarProgressQuarterIconDefault,
  "light": BarProgressQuarterIconLight,
  "regular": BarProgressQuarterIconRegular,
  "thin": BarProgressQuarterIconThin,
};

export const BarProgressQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressQuarterVariants[variant as keyof typeof BarProgressQuarterVariants]
      ?? BarProgressQuarterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressQuarterIcon instead. */
export { BarProgressQuarterIcon as BarProgressQuarter };

const BarProgressThreeQuartersVariants = {
  "default": BarProgressThreeQuartersIconDefault,
  "light": BarProgressThreeQuartersIconLight,
  "regular": BarProgressThreeQuartersIconRegular,
  "thin": BarProgressThreeQuartersIconThin,
};

export const BarProgressThreeQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarProgressThreeQuartersVariants[variant as keyof typeof BarProgressThreeQuartersVariants]
      ?? BarProgressThreeQuartersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarProgressThreeQuartersIcon instead. */
export { BarProgressThreeQuartersIcon as BarProgressThreeQuarters };

const BarcodeVariants = {
  "default": BarcodeIconDefault,
  "light": BarcodeIconLight,
  "regular": BarcodeIconRegular,
  "thin": BarcodeIconThin,
};

export const BarcodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarcodeVariants[variant as keyof typeof BarcodeVariants]
      ?? BarcodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarcodeIcon instead. */
export { BarcodeIcon as Barcode };

const BarcodeAltVariants = {
  "default": BarcodeAltIconDefault,
  "light": BarcodeAltIconLight,
  "regular": BarcodeAltIconRegular,
  "thin": BarcodeAltIconThin,
};

export const BarcodeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarcodeAltVariants[variant as keyof typeof BarcodeAltVariants]
      ?? BarcodeAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarcodeAltIcon instead. */
export { BarcodeAltIcon as BarcodeAlt };

const BarcodeReadVariants = {
  "default": BarcodeReadIconDefault,
  "light": BarcodeReadIconLight,
  "regular": BarcodeReadIconRegular,
  "thin": BarcodeReadIconThin,
};

export const BarcodeReadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarcodeReadVariants[variant as keyof typeof BarcodeReadVariants]
      ?? BarcodeReadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarcodeReadIcon instead. */
export { BarcodeReadIcon as BarcodeRead };

const BarcodeScanVariants = {
  "default": BarcodeScanIconDefault,
  "light": BarcodeScanIconLight,
  "regular": BarcodeScanIconRegular,
  "thin": BarcodeScanIconThin,
};

export const BarcodeScanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarcodeScanVariants[variant as keyof typeof BarcodeScanVariants]
      ?? BarcodeScanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarcodeScanIcon instead. */
export { BarcodeScanIcon as BarcodeScan };

const BarnVariants = {
  "default": BarnIconDefault,
  "light": BarnIconLight,
  "regular": BarnIconRegular,
  "thin": BarnIconThin,
};

export const BarnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarnVariants[variant as keyof typeof BarnVariants]
      ?? BarnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarnIcon instead. */
export { BarnIcon as Barn };

const BarnSiloVariants = {
  "default": BarnSiloIconDefault,
  "light": BarnSiloIconLight,
  "regular": BarnSiloIconRegular,
  "thin": BarnSiloIconThin,
};

export const BarnSiloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarnSiloVariants[variant as keyof typeof BarnSiloVariants]
      ?? BarnSiloVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarnSiloIcon instead. */
export { BarnSiloIcon as BarnSilo };

const BarsVariants = {
  "default": BarsIconDefault,
  "light": BarsIconLight,
  "regular": BarsIconRegular,
  "thin": BarsIconThin,
};

export const BarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsVariants[variant as keyof typeof BarsVariants]
      ?? BarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsIcon instead. */
export { BarsIcon as Bars };

const BarsFilterVariants = {
  "default": BarsFilterIconDefault,
  "light": BarsFilterIconLight,
  "regular": BarsFilterIconRegular,
  "thin": BarsFilterIconThin,
};

export const BarsFilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsFilterVariants[variant as keyof typeof BarsFilterVariants]
      ?? BarsFilterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsFilterIcon instead. */
export { BarsFilterIcon as BarsFilter };

const BarsProgressVariants = {
  "default": BarsProgressIconDefault,
  "light": BarsProgressIconLight,
  "regular": BarsProgressIconRegular,
  "thin": BarsProgressIconThin,
};

export const BarsProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsProgressVariants[variant as keyof typeof BarsProgressVariants]
      ?? BarsProgressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsProgressIcon instead. */
export { BarsProgressIcon as BarsProgress };

const BarsSortVariants = {
  "default": BarsSortIconDefault,
  "light": BarsSortIconLight,
  "regular": BarsSortIconRegular,
  "thin": BarsSortIconThin,
};

export const BarsSortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsSortVariants[variant as keyof typeof BarsSortVariants]
      ?? BarsSortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsSortIcon instead. */
export { BarsSortIcon as BarsSort };

const BarsStaggeredVariants = {
  "default": BarsStaggeredIconDefault,
  "light": BarsStaggeredIconLight,
  "regular": BarsStaggeredIconRegular,
  "thin": BarsStaggeredIconThin,
};

export const BarsStaggeredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsStaggeredVariants[variant as keyof typeof BarsStaggeredVariants]
      ?? BarsStaggeredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsStaggeredIcon instead. */
export { BarsStaggeredIcon as BarsStaggered };

const BaseballVariants = {
  "default": BaseballIconDefault,
  "light": BaseballIconLight,
  "regular": BaseballIconRegular,
  "thin": BaseballIconThin,
};

export const BaseballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BaseballVariants[variant as keyof typeof BaseballVariants]
      ?? BaseballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BaseballIcon instead. */
export { BaseballIcon as Baseball };

const BaseballBatVariants = {
  "default": BaseballBatIconDefault,
  "light": BaseballBatIconLight,
  "regular": BaseballBatIconRegular,
  "thin": BaseballBatIconThin,
};

export const BaseballBatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BaseballBatVariants[variant as keyof typeof BaseballBatVariants]
      ?? BaseballBatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BaseballBatIcon instead. */
export { BaseballBatIcon as BaseballBat };

const BaseballBatBallVariants = {
  "default": BaseballBatBallIconDefault,
  "light": BaseballBatBallIconLight,
  "regular": BaseballBatBallIconRegular,
  "thin": BaseballBatBallIconThin,
};

export const BaseballBatBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BaseballBatBallVariants[variant as keyof typeof BaseballBatBallVariants]
      ?? BaseballBatBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BaseballBatBallIcon instead. */
export { BaseballBatBallIcon as BaseballBatBall };

const BasketShoppingVariants = {
  "default": BasketShoppingIconDefault,
  "light": BasketShoppingIconLight,
  "regular": BasketShoppingIconRegular,
  "thin": BasketShoppingIconThin,
};

export const BasketShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketShoppingVariants[variant as keyof typeof BasketShoppingVariants]
      ?? BasketShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketShoppingIcon instead. */
export { BasketShoppingIcon as BasketShopping };

const BasketShoppingMinusVariants = {
  "default": BasketShoppingMinusIconDefault,
  "light": BasketShoppingMinusIconLight,
  "regular": BasketShoppingMinusIconRegular,
  "thin": BasketShoppingMinusIconThin,
};

export const BasketShoppingMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketShoppingMinusVariants[variant as keyof typeof BasketShoppingMinusVariants]
      ?? BasketShoppingMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketShoppingMinusIcon instead. */
export { BasketShoppingMinusIcon as BasketShoppingMinus };

const BasketShoppingPlusVariants = {
  "default": BasketShoppingPlusIconDefault,
  "light": BasketShoppingPlusIconLight,
  "regular": BasketShoppingPlusIconRegular,
  "thin": BasketShoppingPlusIconThin,
};

export const BasketShoppingPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketShoppingPlusVariants[variant as keyof typeof BasketShoppingPlusVariants]
      ?? BasketShoppingPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketShoppingPlusIcon instead. */
export { BasketShoppingPlusIcon as BasketShoppingPlus };

const BasketShoppingSimpleVariants = {
  "default": BasketShoppingSimpleIconDefault,
  "light": BasketShoppingSimpleIconLight,
  "regular": BasketShoppingSimpleIconRegular,
  "thin": BasketShoppingSimpleIconThin,
};

export const BasketShoppingSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketShoppingSimpleVariants[variant as keyof typeof BasketShoppingSimpleVariants]
      ?? BasketShoppingSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketShoppingSimpleIcon instead. */
export { BasketShoppingSimpleIcon as BasketShoppingSimple };

const BasketballVariants = {
  "default": BasketballIconDefault,
  "light": BasketballIconLight,
  "regular": BasketballIconRegular,
  "thin": BasketballIconThin,
};

export const BasketballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketballVariants[variant as keyof typeof BasketballVariants]
      ?? BasketballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketballIcon instead. */
export { BasketballIcon as Basketball };

const BasketballHoopVariants = {
  "default": BasketballHoopIconDefault,
  "light": BasketballHoopIconLight,
  "regular": BasketballHoopIconRegular,
  "thin": BasketballHoopIconThin,
};

export const BasketballHoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BasketballHoopVariants[variant as keyof typeof BasketballHoopVariants]
      ?? BasketballHoopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BasketballHoopIcon instead. */
export { BasketballHoopIcon as BasketballHoop };

const BatVariants = {
  "default": BatIconDefault,
  "light": BatIconLight,
  "regular": BatIconRegular,
  "thin": BatIconThin,
};

export const BatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatVariants[variant as keyof typeof BatVariants]
      ?? BatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatIcon instead. */
export { BatIcon as Bat };

const BathVariants = {
  "default": BathIconDefault,
  "light": BathIconLight,
  "regular": BathIconRegular,
  "thin": BathIconThin,
};

export const BathIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BathVariants[variant as keyof typeof BathVariants]
      ?? BathVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BathIcon instead. */
export { BathIcon as Bath };

const BatteryVariants = {
  "default": BatteryIconDefault,
  "light": BatteryIconLight,
  "regular": BatteryIconRegular,
  "thin": BatteryIconThin,
};

export const BatteryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryVariants[variant as keyof typeof BatteryVariants]
      ?? BatteryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryIcon instead. */
export { BatteryIcon as Battery };

const Battery0Variants = {
  "light": Battery0IconLight,
  "regular": Battery0IconRegular,
  "thin": Battery0IconThin,
};

export const Battery0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery0Variants[variant as keyof typeof Battery0Variants]
      ?? Battery0Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery0Icon instead. */
export { Battery0Icon as Battery0 };

const Battery1Variants = {
  "default": Battery1IconDefault,
  "light": Battery1IconLight,
  "regular": Battery1IconRegular,
  "thin": Battery1IconThin,
};

export const Battery1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery1Variants[variant as keyof typeof Battery1Variants]
      ?? Battery1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery1Icon instead. */
export { Battery1Icon as Battery1 };

const Battery2Variants = {
  "default": Battery2IconDefault,
  "light": Battery2IconLight,
  "regular": Battery2IconRegular,
  "thin": Battery2IconThin,
};

export const Battery2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery2Variants[variant as keyof typeof Battery2Variants]
      ?? Battery2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery2Icon instead. */
export { Battery2Icon as Battery2 };

const Battery3Variants = {
  "default": Battery3IconDefault,
  "light": Battery3IconLight,
  "regular": Battery3IconRegular,
  "thin": Battery3IconThin,
};

export const Battery3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery3Variants[variant as keyof typeof Battery3Variants]
      ?? Battery3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery3Icon instead. */
export { Battery3Icon as Battery3 };

const Battery4Variants = {
  "default": Battery4IconDefault,
  "light": Battery4IconLight,
  "regular": Battery4IconRegular,
  "thin": Battery4IconThin,
};

export const Battery4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery4Variants[variant as keyof typeof Battery4Variants]
      ?? Battery4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery4Icon instead. */
export { Battery4Icon as Battery4 };

const BatteryBoltVariants = {
  "default": BatteryBoltIconDefault,
  "light": BatteryBoltIconLight,
  "regular": BatteryBoltIconRegular,
  "thin": BatteryBoltIconThin,
};

export const BatteryBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryBoltVariants[variant as keyof typeof BatteryBoltVariants]
      ?? BatteryBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryBoltIcon instead. */
export { BatteryBoltIcon as BatteryBolt };

const BatteryCarVariants = {
  "default": BatteryCarIconDefault,
  "light": BatteryCarIconLight,
  "regular": BatteryCarIconRegular,
  "thin": BatteryCarIconThin,
};

export const BatteryCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryCarVariants[variant as keyof typeof BatteryCarVariants]
      ?? BatteryCarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryCarIcon instead. */
export { BatteryCarIcon as BatteryCar };

const BatteryExclamationVariants = {
  "default": BatteryExclamationIconDefault,
  "light": BatteryExclamationIconLight,
  "regular": BatteryExclamationIconRegular,
  "thin": BatteryExclamationIconThin,
};

export const BatteryExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryExclamationVariants[variant as keyof typeof BatteryExclamationVariants]
      ?? BatteryExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryExclamationIcon instead. */
export { BatteryExclamationIcon as BatteryExclamation };

const BatterySlashVariants = {
  "default": BatterySlashIconDefault,
  "light": BatterySlashIconLight,
  "regular": BatterySlashIconRegular,
  "thin": BatterySlashIconThin,
};

export const BatterySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatterySlashVariants[variant as keyof typeof BatterySlashVariants]
      ?? BatterySlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatterySlashIcon instead. */
export { BatterySlashIcon as BatterySlash };

const BedVariants = {
  "default": BedIconDefault,
  "light": BedIconLight,
  "regular": BedIconRegular,
  "thin": BedIconThin,
};

export const BedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedVariants[variant as keyof typeof BedVariants]
      ?? BedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedIcon instead. */
export { BedIcon as Bed };

const BedAltVariants = {
  "default": BedAltIconDefault,
  "light": BedAltIconLight,
  "regular": BedAltIconRegular,
  "thin": BedAltIconThin,
};

export const BedAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedAltVariants[variant as keyof typeof BedAltVariants]
      ?? BedAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedAltIcon instead. */
export { BedAltIcon as BedAlt };

const BedBunkVariants = {
  "default": BedBunkIconDefault,
  "light": BedBunkIconLight,
  "regular": BedBunkIconRegular,
  "thin": BedBunkIconThin,
};

export const BedBunkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedBunkVariants[variant as keyof typeof BedBunkVariants]
      ?? BedBunkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedBunkIcon instead. */
export { BedBunkIcon as BedBunk };

const BedEmptyVariants = {
  "default": BedEmptyIconDefault,
  "light": BedEmptyIconLight,
  "regular": BedEmptyIconRegular,
  "thin": BedEmptyIconThin,
};

export const BedEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedEmptyVariants[variant as keyof typeof BedEmptyVariants]
      ?? BedEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedEmptyIcon instead. */
export { BedEmptyIcon as BedEmpty };

const BedPulseVariants = {
  "default": BedPulseIconDefault,
  "light": BedPulseIconLight,
  "regular": BedPulseIconRegular,
  "thin": BedPulseIconThin,
};

export const BedPulseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedPulseVariants[variant as keyof typeof BedPulseVariants]
      ?? BedPulseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedPulseIcon instead. */
export { BedPulseIcon as BedPulse };

const BeeVariants = {
  "default": BeeIconDefault,
  "light": BeeIconLight,
  "regular": BeeIconRegular,
  "thin": BeeIconThin,
};

export const BeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BeeVariants[variant as keyof typeof BeeVariants]
      ?? BeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BeeIcon instead. */
export { BeeIcon as Bee };

const BeerVariants = {
  "default": BeerIconDefault,
  "light": BeerIconLight,
  "regular": BeerIconRegular,
  "thin": BeerIconThin,
};

export const BeerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BeerVariants[variant as keyof typeof BeerVariants]
      ?? BeerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BeerIcon instead. */
export { BeerIcon as Beer };

const BeerFoamVariants = {
  "default": BeerFoamIconDefault,
  "light": BeerFoamIconLight,
  "regular": BeerFoamIconRegular,
  "thin": BeerFoamIconThin,
};

export const BeerFoamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BeerFoamVariants[variant as keyof typeof BeerFoamVariants]
      ?? BeerFoamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BeerFoamIcon instead. */
export { BeerFoamIcon as BeerFoam };

const BellVariants = {
  "default": BellIconDefault,
  "light": BellIconLight,
  "regular": BellIconRegular,
  "thin": BellIconThin,
};

export const BellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellVariants[variant as keyof typeof BellVariants]
      ?? BellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellIcon instead. */
export { BellIcon as Bell };

const BellConciergeVariants = {
  "default": BellConciergeIconDefault,
  "light": BellConciergeIconLight,
  "regular": BellConciergeIconRegular,
  "thin": BellConciergeIconThin,
};

export const BellConciergeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellConciergeVariants[variant as keyof typeof BellConciergeVariants]
      ?? BellConciergeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellConciergeIcon instead. */
export { BellConciergeIcon as BellConcierge };

const BellExclamationVariants = {
  "default": BellExclamationIconDefault,
  "light": BellExclamationIconLight,
  "regular": BellExclamationIconRegular,
  "thin": BellExclamationIconThin,
};

export const BellExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellExclamationVariants[variant as keyof typeof BellExclamationVariants]
      ?? BellExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellExclamationIcon instead. */
export { BellExclamationIcon as BellExclamation };

const BellOnVariants = {
  "default": BellOnIconDefault,
  "light": BellOnIconLight,
  "regular": BellOnIconRegular,
  "thin": BellOnIconThin,
};

export const BellOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellOnVariants[variant as keyof typeof BellOnVariants]
      ?? BellOnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellOnIcon instead. */
export { BellOnIcon as BellOn };

const BellPlusVariants = {
  "default": BellPlusIconDefault,
  "light": BellPlusIconLight,
  "regular": BellPlusIconRegular,
  "thin": BellPlusIconThin,
};

export const BellPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellPlusVariants[variant as keyof typeof BellPlusVariants]
      ?? BellPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellPlusIcon instead. */
export { BellPlusIcon as BellPlus };

const BellRingVariants = {
  "default": BellRingIconDefault,
  "light": BellRingIconLight,
  "regular": BellRingIconRegular,
  "thin": BellRingIconThin,
};

export const BellRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellRingVariants[variant as keyof typeof BellRingVariants]
      ?? BellRingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellRingIcon instead. */
export { BellRingIcon as BellRing };

const BellSchoolVariants = {
  "default": BellSchoolIconDefault,
  "light": BellSchoolIconLight,
  "regular": BellSchoolIconRegular,
  "thin": BellSchoolIconThin,
};

export const BellSchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellSchoolVariants[variant as keyof typeof BellSchoolVariants]
      ?? BellSchoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellSchoolIcon instead. */
export { BellSchoolIcon as BellSchool };

const BellSchoolSlashVariants = {
  "default": BellSchoolSlashIconDefault,
  "light": BellSchoolSlashIconLight,
  "regular": BellSchoolSlashIconRegular,
  "thin": BellSchoolSlashIconThin,
};

export const BellSchoolSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellSchoolSlashVariants[variant as keyof typeof BellSchoolSlashVariants]
      ?? BellSchoolSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellSchoolSlashIcon instead. */
export { BellSchoolSlashIcon as BellSchoolSlash };

const BellSlashVariants = {
  "default": BellSlashIconDefault,
  "light": BellSlashIconLight,
  "regular": BellSlashIconRegular,
  "thin": BellSlashIconThin,
};

export const BellSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellSlashVariants[variant as keyof typeof BellSlashVariants]
      ?? BellSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellSlashIcon instead. */
export { BellSlashIcon as BellSlash };

const BellsVariants = {
  "default": BellsIconDefault,
  "light": BellsIconLight,
  "regular": BellsIconRegular,
  "thin": BellsIconThin,
};

export const BellsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellsVariants[variant as keyof typeof BellsVariants]
      ?? BellsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellsIcon instead. */
export { BellsIcon as Bells };

const BenchTreeVariants = {
  "default": BenchTreeIconDefault,
  "light": BenchTreeIconLight,
  "regular": BenchTreeIconRegular,
  "thin": BenchTreeIconThin,
};

export const BenchTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BenchTreeVariants[variant as keyof typeof BenchTreeVariants]
      ?? BenchTreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BenchTreeIcon instead. */
export { BenchTreeIcon as BenchTree };

const BetamaxVariants = {
  "default": BetamaxIconDefault,
  "light": BetamaxIconLight,
  "regular": BetamaxIconRegular,
  "thin": BetamaxIconThin,
};

export const BetamaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BetamaxVariants[variant as keyof typeof BetamaxVariants]
      ?? BetamaxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BetamaxIcon instead. */
export { BetamaxIcon as Betamax };

const BezierCurveVariants = {
  "default": BezierCurveIconDefault,
  "light": BezierCurveIconLight,
  "regular": BezierCurveIconRegular,
  "thin": BezierCurveIconThin,
};

export const BezierCurveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BezierCurveVariants[variant as keyof typeof BezierCurveVariants]
      ?? BezierCurveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BezierCurveIcon instead. */
export { BezierCurveIcon as BezierCurve };

const BibleVariants = {
  "default": BibleIconDefault,
  "light": BibleIconLight,
  "regular": BibleIconRegular,
  "thin": BibleIconThin,
};

export const BibleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BibleVariants[variant as keyof typeof BibleVariants]
      ?? BibleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BibleIcon instead. */
export { BibleIcon as Bible };

const BicepVariants = {
  "default": BicepIconDefault,
  "light": BicepIconLight,
  "regular": BicepIconRegular,
  "thin": BicepIconThin,
};

export const BicepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BicepVariants[variant as keyof typeof BicepVariants]
      ?? BicepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BicepIcon instead. */
export { BicepIcon as Bicep };

const BicycleVariants = {
  "default": BicycleIconDefault,
  "light": BicycleIconLight,
  "regular": BicycleIconRegular,
  "thin": BicycleIconThin,
};

export const BicycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BicycleVariants[variant as keyof typeof BicycleVariants]
      ?? BicycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BicycleIcon instead. */
export { BicycleIcon as Bicycle };

const BikingVariants = {
  "default": BikingIconDefault,
  "light": BikingIconLight,
  "regular": BikingIconRegular,
  "thin": BikingIconThin,
};

export const BikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BikingVariants[variant as keyof typeof BikingVariants]
      ?? BikingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BikingIcon instead. */
export { BikingIcon as Biking };

const BikingMountainVariants = {
  "default": BikingMountainIconDefault,
  "light": BikingMountainIconLight,
  "regular": BikingMountainIconRegular,
  "thin": BikingMountainIconThin,
};

export const BikingMountainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BikingMountainVariants[variant as keyof typeof BikingMountainVariants]
      ?? BikingMountainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BikingMountainIcon instead. */
export { BikingMountainIcon as BikingMountain };

const BillboardVariants = {
  "default": BillboardIconDefault,
  "light": BillboardIconLight,
  "regular": BillboardIconRegular,
  "thin": BillboardIconThin,
};

export const BillboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BillboardVariants[variant as keyof typeof BillboardVariants]
      ?? BillboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BillboardIcon instead. */
export { BillboardIcon as Billboard };

const BinVariants = {
  "default": BinIconDefault,
  "light": BinIconLight,
  "regular": BinIconRegular,
  "thin": BinIconThin,
};

export const BinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinVariants[variant as keyof typeof BinVariants]
      ?? BinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinIcon instead. */
export { BinIcon as Bin };

const BinBottlesVariants = {
  "default": BinBottlesIconDefault,
  "light": BinBottlesIconLight,
  "regular": BinBottlesIconRegular,
  "thin": BinBottlesIconThin,
};

export const BinBottlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinBottlesVariants[variant as keyof typeof BinBottlesVariants]
      ?? BinBottlesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinBottlesIcon instead. */
export { BinBottlesIcon as BinBottles };

const BinBottlesRecycleVariants = {
  "default": BinBottlesRecycleIconDefault,
  "light": BinBottlesRecycleIconLight,
  "regular": BinBottlesRecycleIconRegular,
  "thin": BinBottlesRecycleIconThin,
};

export const BinBottlesRecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinBottlesRecycleVariants[variant as keyof typeof BinBottlesRecycleVariants]
      ?? BinBottlesRecycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinBottlesRecycleIcon instead. */
export { BinBottlesRecycleIcon as BinBottlesRecycle };

const BinRecycleVariants = {
  "default": BinRecycleIconDefault,
  "light": BinRecycleIconLight,
  "regular": BinRecycleIconRegular,
  "thin": BinRecycleIconThin,
};

export const BinRecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinRecycleVariants[variant as keyof typeof BinRecycleVariants]
      ?? BinRecycleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinRecycleIcon instead. */
export { BinRecycleIcon as BinRecycle };

const BinaryVariants = {
  "default": BinaryIconDefault,
  "light": BinaryIconLight,
  "regular": BinaryIconRegular,
  "thin": BinaryIconThin,
};

export const BinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinaryVariants[variant as keyof typeof BinaryVariants]
      ?? BinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinaryIcon instead. */
export { BinaryIcon as Binary };

const BinaryCircleCheckVariants = {
  "default": BinaryCircleCheckIconDefault,
  "light": BinaryCircleCheckIconLight,
  "regular": BinaryCircleCheckIconRegular,
  "thin": BinaryCircleCheckIconThin,
};

export const BinaryCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinaryCircleCheckVariants[variant as keyof typeof BinaryCircleCheckVariants]
      ?? BinaryCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinaryCircleCheckIcon instead. */
export { BinaryCircleCheckIcon as BinaryCircleCheck };

const BinaryLockVariants = {
  "default": BinaryLockIconDefault,
  "light": BinaryLockIconLight,
  "regular": BinaryLockIconRegular,
  "thin": BinaryLockIconThin,
};

export const BinaryLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinaryLockVariants[variant as keyof typeof BinaryLockVariants]
      ?? BinaryLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinaryLockIcon instead. */
export { BinaryLockIcon as BinaryLock };

const BinarySlashVariants = {
  "default": BinarySlashIconDefault,
  "light": BinarySlashIconLight,
  "regular": BinarySlashIconRegular,
  "thin": BinarySlashIconThin,
};

export const BinarySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinarySlashVariants[variant as keyof typeof BinarySlashVariants]
      ?? BinarySlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinarySlashIcon instead. */
export { BinarySlashIcon as BinarySlash };

const BinocularsVariants = {
  "default": BinocularsIconDefault,
  "light": BinocularsIconLight,
  "regular": BinocularsIconRegular,
  "thin": BinocularsIconThin,
};

export const BinocularsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BinocularsVariants[variant as keyof typeof BinocularsVariants]
      ?? BinocularsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BinocularsIcon instead. */
export { BinocularsIcon as Binoculars };

const BiohazardVariants = {
  "default": BiohazardIconDefault,
  "light": BiohazardIconLight,
  "regular": BiohazardIconRegular,
  "thin": BiohazardIconThin,
};

export const BiohazardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BiohazardVariants[variant as keyof typeof BiohazardVariants]
      ?? BiohazardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BiohazardIcon instead. */
export { BiohazardIcon as Biohazard };

const BirdVariants = {
  "default": BirdIconDefault,
  "light": BirdIconLight,
  "regular": BirdIconRegular,
  "thin": BirdIconThin,
};

export const BirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BirdVariants[variant as keyof typeof BirdVariants]
      ?? BirdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BirdIcon instead. */
export { BirdIcon as Bird };

const BirthdayCakeVariants = {
  "default": BirthdayCakeIconDefault,
  "light": BirthdayCakeIconLight,
  "regular": BirthdayCakeIconRegular,
  "thin": BirthdayCakeIconThin,
};

export const BirthdayCakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BirthdayCakeVariants[variant as keyof typeof BirthdayCakeVariants]
      ?? BirthdayCakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BirthdayCakeIcon instead. */
export { BirthdayCakeIcon as BirthdayCake };

const BitcoinSignVariants = {
  "default": BitcoinSignIconDefault,
  "light": BitcoinSignIconLight,
  "regular": BitcoinSignIconRegular,
  "thin": BitcoinSignIconThin,
};

export const BitcoinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BitcoinSignVariants[variant as keyof typeof BitcoinSignVariants]
      ?? BitcoinSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BitcoinSignIcon instead. */
export { BitcoinSignIcon as BitcoinSign };

const BlackboardVariants = {
  "default": BlackboardIconDefault,
  "light": BlackboardIconLight,
  "regular": BlackboardIconRegular,
  "thin": BlackboardIconThin,
};

export const BlackboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlackboardVariants[variant as keyof typeof BlackboardVariants]
      ?? BlackboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlackboardIcon instead. */
export { BlackboardIcon as Blackboard };

const BlanketVariants = {
  "default": BlanketIconDefault,
  "light": BlanketIconLight,
  "regular": BlanketIconRegular,
  "thin": BlanketIconThin,
};

export const BlanketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlanketVariants[variant as keyof typeof BlanketVariants]
      ?? BlanketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlanketIcon instead. */
export { BlanketIcon as Blanket };

const BlanketFireVariants = {
  "default": BlanketFireIconDefault,
  "light": BlanketFireIconLight,
  "regular": BlanketFireIconRegular,
  "thin": BlanketFireIconThin,
};

export const BlanketFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlanketFireVariants[variant as keyof typeof BlanketFireVariants]
      ?? BlanketFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlanketFireIcon instead. */
export { BlanketFireIcon as BlanketFire };

const BlenderVariants = {
  "default": BlenderIconDefault,
  "light": BlenderIconLight,
  "regular": BlenderIconRegular,
  "thin": BlenderIconThin,
};

export const BlenderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlenderVariants[variant as keyof typeof BlenderVariants]
      ?? BlenderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlenderIcon instead. */
export { BlenderIcon as Blender };

const BlenderPhoneVariants = {
  "default": BlenderPhoneIconDefault,
  "light": BlenderPhoneIconLight,
  "regular": BlenderPhoneIconRegular,
  "thin": BlenderPhoneIconThin,
};

export const BlenderPhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlenderPhoneVariants[variant as keyof typeof BlenderPhoneVariants]
      ?? BlenderPhoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlenderPhoneIcon instead. */
export { BlenderPhoneIcon as BlenderPhone };

const BlindVariants = {
  "default": BlindIconDefault,
  "light": BlindIconLight,
  "regular": BlindIconRegular,
  "thin": BlindIconThin,
};

export const BlindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlindVariants[variant as keyof typeof BlindVariants]
      ?? BlindVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlindIcon instead. */
export { BlindIcon as Blind };

const BlindsVariants = {
  "default": BlindsIconDefault,
  "light": BlindsIconLight,
  "regular": BlindsIconRegular,
  "thin": BlindsIconThin,
};

export const BlindsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlindsVariants[variant as keyof typeof BlindsVariants]
      ?? BlindsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlindsIcon instead. */
export { BlindsIcon as Blinds };

const BlindsOpenVariants = {
  "default": BlindsOpenIconDefault,
  "light": BlindsOpenIconLight,
  "regular": BlindsOpenIconRegular,
  "thin": BlindsOpenIconThin,
};

export const BlindsOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlindsOpenVariants[variant as keyof typeof BlindsOpenVariants]
      ?? BlindsOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlindsOpenIcon instead. */
export { BlindsOpenIcon as BlindsOpen };

const BlindsRaisedVariants = {
  "default": BlindsRaisedIconDefault,
  "light": BlindsRaisedIconLight,
  "regular": BlindsRaisedIconRegular,
  "thin": BlindsRaisedIconThin,
};

export const BlindsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlindsRaisedVariants[variant as keyof typeof BlindsRaisedVariants]
      ?? BlindsRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlindsRaisedIcon instead. */
export { BlindsRaisedIcon as BlindsRaised };

const BlockVariants = {
  "default": BlockIconDefault,
  "light": BlockIconLight,
  "regular": BlockIconRegular,
  "thin": BlockIconThin,
};

export const BlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockVariants[variant as keyof typeof BlockVariants]
      ?? BlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockIcon instead. */
export { BlockIcon as Block };

const BlockBrickVariants = {
  "default": BlockBrickIconDefault,
  "light": BlockBrickIconLight,
  "regular": BlockBrickIconRegular,
  "thin": BlockBrickIconThin,
};

export const BlockBrickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockBrickVariants[variant as keyof typeof BlockBrickVariants]
      ?? BlockBrickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockBrickIcon instead. */
export { BlockBrickIcon as BlockBrick };

const BlockBrickFireVariants = {
  "default": BlockBrickFireIconDefault,
  "light": BlockBrickFireIconLight,
  "regular": BlockBrickFireIconRegular,
  "thin": BlockBrickFireIconThin,
};

export const BlockBrickFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockBrickFireVariants[variant as keyof typeof BlockBrickFireVariants]
      ?? BlockBrickFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockBrickFireIcon instead. */
export { BlockBrickFireIcon as BlockBrickFire };

const BlockQuestionVariants = {
  "default": BlockQuestionIconDefault,
  "light": BlockQuestionIconLight,
  "regular": BlockQuestionIconRegular,
  "thin": BlockQuestionIconThin,
};

export const BlockQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockQuestionVariants[variant as keyof typeof BlockQuestionVariants]
      ?? BlockQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockQuestionIcon instead. */
export { BlockQuestionIcon as BlockQuestion };

const BlockQuoteVariants = {
  "default": BlockQuoteIconDefault,
  "light": BlockQuoteIconLight,
  "regular": BlockQuoteIconRegular,
  "thin": BlockQuoteIconThin,
};

export const BlockQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockQuoteVariants[variant as keyof typeof BlockQuoteVariants]
      ?? BlockQuoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockQuoteIcon instead. */
export { BlockQuoteIcon as BlockQuote };

const BlogVariants = {
  "default": BlogIconDefault,
  "light": BlogIconLight,
  "regular": BlogIconRegular,
  "thin": BlogIconThin,
};

export const BlogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlogVariants[variant as keyof typeof BlogVariants]
      ?? BlogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlogIcon instead. */
export { BlogIcon as Blog };

const BlueberriesVariants = {
  "default": BlueberriesIconDefault,
  "light": BlueberriesIconLight,
  "regular": BlueberriesIconRegular,
  "thin": BlueberriesIconThin,
};

export const BlueberriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlueberriesVariants[variant as keyof typeof BlueberriesVariants]
      ?? BlueberriesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlueberriesIcon instead. */
export { BlueberriesIcon as Blueberries };

const BluetoothVariants = {
  "light": BluetoothIconLight,
  "regular": BluetoothIconRegular,
  "thin": BluetoothIconThin,
};

export const BluetoothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BluetoothVariants[variant as keyof typeof BluetoothVariants]
      ?? BluetoothVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BluetoothIcon instead. */
export { BluetoothIcon as Bluetooth };

const BoldVariants = {
  "light": BoldIconLight,
  "regular": BoldIconRegular,
  "thin": BoldIconThin,
};

export const BoldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoldVariants[variant as keyof typeof BoldVariants]
      ?? BoldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoldIcon instead. */
export { BoldIcon as Bold };

const BoltVariants = {
  "light": BoltIconLight,
  "regular": BoltIconRegular,
  "thin": BoltIconThin,
};

export const BoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltVariants[variant as keyof typeof BoltVariants]
      ?? BoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltIcon instead. */
export { BoltIcon as Bolt };

const BoltAutoVariants = {
  "default": BoltAutoIconDefault,
  "light": BoltAutoIconLight,
  "regular": BoltAutoIconRegular,
  "thin": BoltAutoIconThin,
};

export const BoltAutoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltAutoVariants[variant as keyof typeof BoltAutoVariants]
      ?? BoltAutoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltAutoIcon instead. */
export { BoltAutoIcon as BoltAuto };

const BoltLightningVariants = {
  "light": BoltLightningIconLight,
  "regular": BoltLightningIconRegular,
  "thin": BoltLightningIconThin,
};

export const BoltLightningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltLightningVariants[variant as keyof typeof BoltLightningVariants]
      ?? BoltLightningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltLightningIcon instead. */
export { BoltLightningIcon as BoltLightning };

const BoltSlashVariants = {
  "default": BoltSlashIconDefault,
  "light": BoltSlashIconLight,
  "regular": BoltSlashIconRegular,
  "thin": BoltSlashIconThin,
};

export const BoltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltSlashVariants[variant as keyof typeof BoltSlashVariants]
      ?? BoltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltSlashIcon instead. */
export { BoltSlashIcon as BoltSlash };

const BombVariants = {
  "default": BombIconDefault,
  "light": BombIconLight,
  "regular": BombIconRegular,
  "thin": BombIconThin,
};

export const BombIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BombVariants[variant as keyof typeof BombVariants]
      ?? BombVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BombIcon instead. */
export { BombIcon as Bomb };

const BoneVariants = {
  "light": BoneIconLight,
  "regular": BoneIconRegular,
  "thin": BoneIconThin,
};

export const BoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoneVariants[variant as keyof typeof BoneVariants]
      ?? BoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoneIcon instead. */
export { BoneIcon as Bone };

const BoneBreakVariants = {
  "default": BoneBreakIconDefault,
  "light": BoneBreakIconLight,
  "regular": BoneBreakIconRegular,
  "thin": BoneBreakIconThin,
};

export const BoneBreakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoneBreakVariants[variant as keyof typeof BoneBreakVariants]
      ?? BoneBreakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoneBreakIcon instead. */
export { BoneBreakIcon as BoneBreak };

const BongVariants = {
  "default": BongIconDefault,
  "light": BongIconLight,
  "regular": BongIconRegular,
  "thin": BongIconThin,
};

export const BongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BongVariants[variant as keyof typeof BongVariants]
      ?? BongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BongIcon instead. */
export { BongIcon as Bong };

const BookVariants = {
  "default": BookIconDefault,
  "light": BookIconLight,
  "regular": BookIconRegular,
  "thin": BookIconThin,
};

export const BookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookVariants[variant as keyof typeof BookVariants]
      ?? BookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookIcon instead. */
export { BookIcon as Book };

const BookAltVariants = {
  "default": BookAltIconDefault,
  "light": BookAltIconLight,
  "regular": BookAltIconRegular,
  "thin": BookAltIconThin,
};

export const BookAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookAltVariants[variant as keyof typeof BookAltVariants]
      ?? BookAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookAltIcon instead. */
export { BookAltIcon as BookAlt };

const BookArrowRightVariants = {
  "default": BookArrowRightIconDefault,
  "light": BookArrowRightIconLight,
  "regular": BookArrowRightIconRegular,
  "thin": BookArrowRightIconThin,
};

export const BookArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookArrowRightVariants[variant as keyof typeof BookArrowRightVariants]
      ?? BookArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookArrowRightIcon instead. */
export { BookArrowRightIcon as BookArrowRight };

const BookArrowUpVariants = {
  "default": BookArrowUpIconDefault,
  "light": BookArrowUpIconLight,
  "regular": BookArrowUpIconRegular,
  "thin": BookArrowUpIconThin,
};

export const BookArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookArrowUpVariants[variant as keyof typeof BookArrowUpVariants]
      ?? BookArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookArrowUpIcon instead. */
export { BookArrowUpIcon as BookArrowUp };

const BookBookmarkVariants = {
  "default": BookBookmarkIconDefault,
  "light": BookBookmarkIconLight,
  "regular": BookBookmarkIconRegular,
  "thin": BookBookmarkIconThin,
};

export const BookBookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookBookmarkVariants[variant as keyof typeof BookBookmarkVariants]
      ?? BookBookmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookBookmarkIcon instead. */
export { BookBookmarkIcon as BookBookmark };

const BookCircleVariants = {
  "default": BookCircleIconDefault,
  "light": BookCircleIconLight,
  "regular": BookCircleIconRegular,
  "thin": BookCircleIconThin,
};

export const BookCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookCircleVariants[variant as keyof typeof BookCircleVariants]
      ?? BookCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookCircleIcon instead. */
export { BookCircleIcon as BookCircle };

const BookCircleArrowRightVariants = {
  "default": BookCircleArrowRightIconDefault,
  "light": BookCircleArrowRightIconLight,
  "regular": BookCircleArrowRightIconRegular,
  "thin": BookCircleArrowRightIconThin,
};

export const BookCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookCircleArrowRightVariants[variant as keyof typeof BookCircleArrowRightVariants]
      ?? BookCircleArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookCircleArrowRightIcon instead. */
export { BookCircleArrowRightIcon as BookCircleArrowRight };

const BookCircleArrowUpVariants = {
  "default": BookCircleArrowUpIconDefault,
  "light": BookCircleArrowUpIconLight,
  "regular": BookCircleArrowUpIconRegular,
  "thin": BookCircleArrowUpIconThin,
};

export const BookCircleArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookCircleArrowUpVariants[variant as keyof typeof BookCircleArrowUpVariants]
      ?? BookCircleArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookCircleArrowUpIcon instead. */
export { BookCircleArrowUpIcon as BookCircleArrowUp };

const BookCopyVariants = {
  "default": BookCopyIconDefault,
  "light": BookCopyIconLight,
  "regular": BookCopyIconRegular,
  "thin": BookCopyIconThin,
};

export const BookCopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookCopyVariants[variant as keyof typeof BookCopyVariants]
      ?? BookCopyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookCopyIcon instead. */
export { BookCopyIcon as BookCopy };

const BookDeadVariants = {
  "default": BookDeadIconDefault,
  "light": BookDeadIconLight,
  "regular": BookDeadIconRegular,
  "thin": BookDeadIconThin,
};

export const BookDeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookDeadVariants[variant as keyof typeof BookDeadVariants]
      ?? BookDeadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookDeadIcon instead. */
export { BookDeadIcon as BookDead };

const BookFontVariants = {
  "default": BookFontIconDefault,
  "light": BookFontIconLight,
  "regular": BookFontIconRegular,
  "thin": BookFontIconThin,
};

export const BookFontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookFontVariants[variant as keyof typeof BookFontVariants]
      ?? BookFontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookFontIcon instead. */
export { BookFontIcon as BookFont };

const BookHeartVariants = {
  "default": BookHeartIconDefault,
  "light": BookHeartIconLight,
  "regular": BookHeartIconRegular,
  "thin": BookHeartIconThin,
};

export const BookHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookHeartVariants[variant as keyof typeof BookHeartVariants]
      ?? BookHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookHeartIcon instead. */
export { BookHeartIcon as BookHeart };

const BookJournalWhillsVariants = {
  "default": BookJournalWhillsIconDefault,
  "light": BookJournalWhillsIconLight,
  "regular": BookJournalWhillsIconRegular,
  "thin": BookJournalWhillsIconThin,
};

export const BookJournalWhillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookJournalWhillsVariants[variant as keyof typeof BookJournalWhillsVariants]
      ?? BookJournalWhillsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookJournalWhillsIcon instead. */
export { BookJournalWhillsIcon as BookJournalWhills };

const BookLawVariants = {
  "default": BookLawIconDefault,
  "light": BookLawIconLight,
  "regular": BookLawIconRegular,
  "thin": BookLawIconThin,
};

export const BookLawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookLawVariants[variant as keyof typeof BookLawVariants]
      ?? BookLawVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookLawIcon instead. */
export { BookLawIcon as BookLaw };

const BookMedicalVariants = {
  "default": BookMedicalIconDefault,
  "light": BookMedicalIconLight,
  "regular": BookMedicalIconRegular,
  "thin": BookMedicalIconThin,
};

export const BookMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookMedicalVariants[variant as keyof typeof BookMedicalVariants]
      ?? BookMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookMedicalIcon instead. */
export { BookMedicalIcon as BookMedical };

const BookOpenVariants = {
  "default": BookOpenIconDefault,
  "light": BookOpenIconLight,
  "regular": BookOpenIconRegular,
  "thin": BookOpenIconThin,
};

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenVariants[variant as keyof typeof BookOpenVariants]
      ?? BookOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenIcon instead. */
export { BookOpenIcon as BookOpen };

const BookOpenAltVariants = {
  "default": BookOpenAltIconDefault,
  "light": BookOpenAltIconLight,
  "regular": BookOpenAltIconRegular,
  "thin": BookOpenAltIconThin,
};

export const BookOpenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenAltVariants[variant as keyof typeof BookOpenAltVariants]
      ?? BookOpenAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenAltIcon instead. */
export { BookOpenAltIcon as BookOpenAlt };

const BookOpenLinesVariants = {
  "default": BookOpenLinesIconDefault,
  "light": BookOpenLinesIconLight,
  "regular": BookOpenLinesIconRegular,
  "thin": BookOpenLinesIconThin,
};

export const BookOpenLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenLinesVariants[variant as keyof typeof BookOpenLinesVariants]
      ?? BookOpenLinesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenLinesIcon instead. */
export { BookOpenLinesIcon as BookOpenLines };

const BookOpenReaderVariants = {
  "default": BookOpenReaderIconDefault,
  "light": BookOpenReaderIconLight,
  "regular": BookOpenReaderIconRegular,
  "thin": BookOpenReaderIconThin,
};

export const BookOpenReaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenReaderVariants[variant as keyof typeof BookOpenReaderVariants]
      ?? BookOpenReaderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenReaderIcon instead. */
export { BookOpenReaderIcon as BookOpenReader };

const BookQuranVariants = {
  "default": BookQuranIconDefault,
  "light": BookQuranIconLight,
  "regular": BookQuranIconRegular,
  "thin": BookQuranIconThin,
};

export const BookQuranIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookQuranVariants[variant as keyof typeof BookQuranVariants]
      ?? BookQuranVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookQuranIcon instead. */
export { BookQuranIcon as BookQuran };

const BookSparklesVariants = {
  "default": BookSparklesIconDefault,
  "light": BookSparklesIconLight,
  "regular": BookSparklesIconRegular,
  "thin": BookSparklesIconThin,
};

export const BookSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookSparklesVariants[variant as keyof typeof BookSparklesVariants]
      ?? BookSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookSparklesIcon instead. */
export { BookSparklesIcon as BookSparkles };

const BookSpineVariants = {
  "default": BookSpineIconDefault,
  "light": BookSpineIconLight,
  "regular": BookSpineIconRegular,
  "thin": BookSpineIconThin,
};

export const BookSpineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookSpineVariants[variant as keyof typeof BookSpineVariants]
      ?? BookSpineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookSpineIcon instead. */
export { BookSpineIcon as BookSpine };

const BookTanakhVariants = {
  "default": BookTanakhIconDefault,
  "light": BookTanakhIconLight,
  "regular": BookTanakhIconRegular,
  "thin": BookTanakhIconThin,
};

export const BookTanakhIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookTanakhVariants[variant as keyof typeof BookTanakhVariants]
      ?? BookTanakhVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookTanakhIcon instead. */
export { BookTanakhIcon as BookTanakh };

const BookUserVariants = {
  "default": BookUserIconDefault,
  "light": BookUserIconLight,
  "regular": BookUserIconRegular,
  "thin": BookUserIconThin,
};

export const BookUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookUserVariants[variant as keyof typeof BookUserVariants]
      ?? BookUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookUserIcon instead. */
export { BookUserIcon as BookUser };

const BookmarkVariants = {
  "default": BookmarkIconDefault,
  "light": BookmarkIconLight,
  "regular": BookmarkIconRegular,
  "thin": BookmarkIconThin,
};

export const BookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkVariants[variant as keyof typeof BookmarkVariants]
      ?? BookmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkIcon instead. */
export { BookmarkIcon as Bookmark };

const BookmarkCircleVariants = {
  "default": BookmarkCircleIconDefault,
  "light": BookmarkCircleIconLight,
  "regular": BookmarkCircleIconRegular,
  "thin": BookmarkCircleIconThin,
};

export const BookmarkCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkCircleVariants[variant as keyof typeof BookmarkCircleVariants]
      ?? BookmarkCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkCircleIcon instead. */
export { BookmarkCircleIcon as BookmarkCircle };

const BookmarkPlusVariants = {
  "default": BookmarkPlusIconDefault,
  "light": BookmarkPlusIconLight,
  "regular": BookmarkPlusIconRegular,
  "thin": BookmarkPlusIconThin,
};

export const BookmarkPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkPlusVariants[variant as keyof typeof BookmarkPlusVariants]
      ?? BookmarkPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkPlusIcon instead. */
export { BookmarkPlusIcon as BookmarkPlus };

const BookmarkSlashVariants = {
  "default": BookmarkSlashIconDefault,
  "light": BookmarkSlashIconLight,
  "regular": BookmarkSlashIconRegular,
  "thin": BookmarkSlashIconThin,
};

export const BookmarkSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkSlashVariants[variant as keyof typeof BookmarkSlashVariants]
      ?? BookmarkSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkSlashIcon instead. */
export { BookmarkSlashIcon as BookmarkSlash };

const BooksVariants = {
  "default": BooksIconDefault,
  "light": BooksIconLight,
  "regular": BooksIconRegular,
  "thin": BooksIconThin,
};

export const BooksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BooksVariants[variant as keyof typeof BooksVariants]
      ?? BooksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BooksIcon instead. */
export { BooksIcon as Books };

const BooksMedicalVariants = {
  "default": BooksMedicalIconDefault,
  "light": BooksMedicalIconLight,
  "regular": BooksMedicalIconRegular,
  "thin": BooksMedicalIconThin,
};

export const BooksMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BooksMedicalVariants[variant as keyof typeof BooksMedicalVariants]
      ?? BooksMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BooksMedicalIcon instead. */
export { BooksMedicalIcon as BooksMedical };

const BoomboxVariants = {
  "default": BoomboxIconDefault,
  "light": BoomboxIconLight,
  "regular": BoomboxIconRegular,
  "thin": BoomboxIconThin,
};

export const BoomboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoomboxVariants[variant as keyof typeof BoomboxVariants]
      ?? BoomboxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoomboxIcon instead. */
export { BoomboxIcon as Boombox };

const BootVariants = {
  "default": BootIconDefault,
  "light": BootIconLight,
  "regular": BootIconRegular,
  "thin": BootIconThin,
};

export const BootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BootVariants[variant as keyof typeof BootVariants]
      ?? BootVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BootIcon instead. */
export { BootIcon as Boot };

const BootHeeledVariants = {
  "default": BootHeeledIconDefault,
  "light": BootHeeledIconLight,
  "regular": BootHeeledIconRegular,
  "thin": BootHeeledIconThin,
};

export const BootHeeledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BootHeeledVariants[variant as keyof typeof BootHeeledVariants]
      ?? BootHeeledVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BootHeeledIcon instead. */
export { BootHeeledIcon as BootHeeled };

const BoothCurtainVariants = {
  "default": BoothCurtainIconDefault,
  "light": BoothCurtainIconLight,
  "regular": BoothCurtainIconRegular,
  "thin": BoothCurtainIconThin,
};

export const BoothCurtainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoothCurtainVariants[variant as keyof typeof BoothCurtainVariants]
      ?? BoothCurtainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoothCurtainIcon instead. */
export { BoothCurtainIcon as BoothCurtain };

const BorderAllVariants = {
  "default": BorderAllIconDefault,
  "light": BorderAllIconLight,
  "regular": BorderAllIconRegular,
  "thin": BorderAllIconThin,
};

export const BorderAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderAllVariants[variant as keyof typeof BorderAllVariants]
      ?? BorderAllVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderAllIcon instead. */
export { BorderAllIcon as BorderAll };

const BorderBottomVariants = {
  "default": BorderBottomIconDefault,
  "light": BorderBottomIconLight,
  "regular": BorderBottomIconRegular,
  "thin": BorderBottomIconThin,
};

export const BorderBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderBottomVariants[variant as keyof typeof BorderBottomVariants]
      ?? BorderBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderBottomIcon instead. */
export { BorderBottomIcon as BorderBottom };

const BorderBottomRightVariants = {
  "default": BorderBottomRightIconDefault,
  "light": BorderBottomRightIconLight,
  "regular": BorderBottomRightIconRegular,
  "thin": BorderBottomRightIconThin,
};

export const BorderBottomRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderBottomRightVariants[variant as keyof typeof BorderBottomRightVariants]
      ?? BorderBottomRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderBottomRightIcon instead. */
export { BorderBottomRightIcon as BorderBottomRight };

const BorderCenterHVariants = {
  "default": BorderCenterHIconDefault,
  "light": BorderCenterHIconLight,
  "regular": BorderCenterHIconRegular,
  "thin": BorderCenterHIconThin,
};

export const BorderCenterHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderCenterHVariants[variant as keyof typeof BorderCenterHVariants]
      ?? BorderCenterHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderCenterHIcon instead. */
export { BorderCenterHIcon as BorderCenterH };

const BorderCenterVVariants = {
  "default": BorderCenterVIconDefault,
  "light": BorderCenterVIconLight,
  "regular": BorderCenterVIconRegular,
  "thin": BorderCenterVIconThin,
};

export const BorderCenterVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderCenterVVariants[variant as keyof typeof BorderCenterVVariants]
      ?? BorderCenterVVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderCenterVIcon instead. */
export { BorderCenterVIcon as BorderCenterV };

const BorderInnerVariants = {
  "default": BorderInnerIconDefault,
  "light": BorderInnerIconLight,
  "regular": BorderInnerIconRegular,
  "thin": BorderInnerIconThin,
};

export const BorderInnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderInnerVariants[variant as keyof typeof BorderInnerVariants]
      ?? BorderInnerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderInnerIcon instead. */
export { BorderInnerIcon as BorderInner };

const BorderLeftVariants = {
  "default": BorderLeftIconDefault,
  "light": BorderLeftIconLight,
  "regular": BorderLeftIconRegular,
  "thin": BorderLeftIconThin,
};

export const BorderLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderLeftVariants[variant as keyof typeof BorderLeftVariants]
      ?? BorderLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderLeftIcon instead. */
export { BorderLeftIcon as BorderLeft };

const BorderNoneVariants = {
  "light": BorderNoneIconLight,
  "regular": BorderNoneIconRegular,
  "thin": BorderNoneIconThin,
};

export const BorderNoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderNoneVariants[variant as keyof typeof BorderNoneVariants]
      ?? BorderNoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderNoneIcon instead. */
export { BorderNoneIcon as BorderNone };

const BorderOuterVariants = {
  "default": BorderOuterIconDefault,
  "light": BorderOuterIconLight,
  "regular": BorderOuterIconRegular,
  "thin": BorderOuterIconThin,
};

export const BorderOuterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderOuterVariants[variant as keyof typeof BorderOuterVariants]
      ?? BorderOuterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderOuterIcon instead. */
export { BorderOuterIcon as BorderOuter };

const BorderRightVariants = {
  "default": BorderRightIconDefault,
  "light": BorderRightIconLight,
  "regular": BorderRightIconRegular,
  "thin": BorderRightIconThin,
};

export const BorderRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderRightVariants[variant as keyof typeof BorderRightVariants]
      ?? BorderRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderRightIcon instead. */
export { BorderRightIcon as BorderRight };

const BorderStyleVariants = {
  "default": BorderStyleIconDefault,
  "light": BorderStyleIconLight,
  "regular": BorderStyleIconRegular,
  "thin": BorderStyleIconThin,
};

export const BorderStyleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderStyleVariants[variant as keyof typeof BorderStyleVariants]
      ?? BorderStyleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderStyleIcon instead. */
export { BorderStyleIcon as BorderStyle };

const BorderTopVariants = {
  "default": BorderTopIconDefault,
  "light": BorderTopIconLight,
  "regular": BorderTopIconRegular,
  "thin": BorderTopIconThin,
};

export const BorderTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BorderTopVariants[variant as keyof typeof BorderTopVariants]
      ?? BorderTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BorderTopIcon instead. */
export { BorderTopIcon as BorderTop };

const BoreHoleVariants = {
  "default": BoreHoleIconDefault,
  "light": BoreHoleIconLight,
  "regular": BoreHoleIconRegular,
  "thin": BoreHoleIconThin,
};

export const BoreHoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoreHoleVariants[variant as keyof typeof BoreHoleVariants]
      ?? BoreHoleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoreHoleIcon instead. */
export { BoreHoleIcon as BoreHole };

const BottleBabyVariants = {
  "default": BottleBabyIconDefault,
  "light": BottleBabyIconLight,
  "regular": BottleBabyIconRegular,
  "thin": BottleBabyIconThin,
};

export const BottleBabyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BottleBabyVariants[variant as keyof typeof BottleBabyVariants]
      ?? BottleBabyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BottleBabyIcon instead. */
export { BottleBabyIcon as BottleBaby };

const BottleDropletVariants = {
  "default": BottleDropletIconDefault,
  "light": BottleDropletIconLight,
  "regular": BottleDropletIconRegular,
  "thin": BottleDropletIconThin,
};

export const BottleDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BottleDropletVariants[variant as keyof typeof BottleDropletVariants]
      ?? BottleDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BottleDropletIcon instead. */
export { BottleDropletIcon as BottleDroplet };

const BottleWaterVariants = {
  "default": BottleWaterIconDefault,
  "light": BottleWaterIconLight,
  "regular": BottleWaterIconRegular,
  "thin": BottleWaterIconThin,
};

export const BottleWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BottleWaterVariants[variant as keyof typeof BottleWaterVariants]
      ?? BottleWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BottleWaterIcon instead. */
export { BottleWaterIcon as BottleWater };

const BowArcheryVariants = {
  "default": BowArcheryIconDefault,
  "light": BowArcheryIconLight,
  "regular": BowArcheryIconRegular,
  "thin": BowArcheryIconThin,
};

export const BowArcheryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowArcheryVariants[variant as keyof typeof BowArcheryVariants]
      ?? BowArcheryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowArcheryIcon instead. */
export { BowArcheryIcon as BowArchery };

const BowArrowVariants = {
  "default": BowArrowIconDefault,
  "light": BowArrowIconLight,
  "regular": BowArrowIconRegular,
  "thin": BowArrowIconThin,
};

export const BowArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowArrowVariants[variant as keyof typeof BowArrowVariants]
      ?? BowArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowArrowIcon instead. */
export { BowArrowIcon as BowArrow };

const BowlChopsticksVariants = {
  "default": BowlChopsticksIconDefault,
  "light": BowlChopsticksIconLight,
  "regular": BowlChopsticksIconRegular,
  "thin": BowlChopsticksIconThin,
};

export const BowlChopsticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlChopsticksVariants[variant as keyof typeof BowlChopsticksVariants]
      ?? BowlChopsticksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlChopsticksIcon instead. */
export { BowlChopsticksIcon as BowlChopsticks };

const BowlChopsticksNoodlesVariants = {
  "default": BowlChopsticksNoodlesIconDefault,
  "light": BowlChopsticksNoodlesIconLight,
  "regular": BowlChopsticksNoodlesIconRegular,
  "thin": BowlChopsticksNoodlesIconThin,
};

export const BowlChopsticksNoodlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlChopsticksNoodlesVariants[variant as keyof typeof BowlChopsticksNoodlesVariants]
      ?? BowlChopsticksNoodlesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlChopsticksNoodlesIcon instead. */
export { BowlChopsticksNoodlesIcon as BowlChopsticksNoodles };

const BowlFoodVariants = {
  "default": BowlFoodIconDefault,
  "light": BowlFoodIconLight,
  "regular": BowlFoodIconRegular,
  "thin": BowlFoodIconThin,
};

export const BowlFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlFoodVariants[variant as keyof typeof BowlFoodVariants]
      ?? BowlFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlFoodIcon instead. */
export { BowlFoodIcon as BowlFood };

const BowlHotVariants = {
  "default": BowlHotIconDefault,
  "light": BowlHotIconLight,
  "regular": BowlHotIconRegular,
  "thin": BowlHotIconThin,
};

export const BowlHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlHotVariants[variant as keyof typeof BowlHotVariants]
      ?? BowlHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlHotIcon instead. */
export { BowlHotIcon as BowlHot };

const BowlRiceVariants = {
  "default": BowlRiceIconDefault,
  "light": BowlRiceIconLight,
  "regular": BowlRiceIconRegular,
  "thin": BowlRiceIconThin,
};

export const BowlRiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlRiceVariants[variant as keyof typeof BowlRiceVariants]
      ?? BowlRiceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlRiceIcon instead. */
export { BowlRiceIcon as BowlRice };

const BowlSaladVariants = {
  "default": BowlSaladIconDefault,
  "light": BowlSaladIconLight,
  "regular": BowlSaladIconRegular,
  "thin": BowlSaladIconThin,
};

export const BowlSaladIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlSaladVariants[variant as keyof typeof BowlSaladVariants]
      ?? BowlSaladVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlSaladIcon instead. */
export { BowlSaladIcon as BowlSalad };

const BowlScoopVariants = {
  "default": BowlScoopIconDefault,
  "light": BowlScoopIconLight,
  "regular": BowlScoopIconRegular,
  "thin": BowlScoopIconThin,
};

export const BowlScoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlScoopVariants[variant as keyof typeof BowlScoopVariants]
      ?? BowlScoopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlScoopIcon instead. */
export { BowlScoopIcon as BowlScoop };

const BowlScoopsVariants = {
  "default": BowlScoopsIconDefault,
  "light": BowlScoopsIconLight,
  "regular": BowlScoopsIconRegular,
  "thin": BowlScoopsIconThin,
};

export const BowlScoopsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlScoopsVariants[variant as keyof typeof BowlScoopsVariants]
      ?? BowlScoopsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlScoopsIcon instead. */
export { BowlScoopsIcon as BowlScoops };

const BowlSoftServeVariants = {
  "default": BowlSoftServeIconDefault,
  "light": BowlSoftServeIconLight,
  "regular": BowlSoftServeIconRegular,
  "thin": BowlSoftServeIconThin,
};

export const BowlSoftServeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlSoftServeVariants[variant as keyof typeof BowlSoftServeVariants]
      ?? BowlSoftServeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlSoftServeIcon instead. */
export { BowlSoftServeIcon as BowlSoftServe };

const BowlSpoonVariants = {
  "default": BowlSpoonIconDefault,
  "light": BowlSpoonIconLight,
  "regular": BowlSpoonIconRegular,
  "thin": BowlSpoonIconThin,
};

export const BowlSpoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlSpoonVariants[variant as keyof typeof BowlSpoonVariants]
      ?? BowlSpoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlSpoonIcon instead. */
export { BowlSpoonIcon as BowlSpoon };

const BowlingBallVariants = {
  "default": BowlingBallIconDefault,
  "light": BowlingBallIconLight,
  "regular": BowlingBallIconRegular,
  "thin": BowlingBallIconThin,
};

export const BowlingBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlingBallVariants[variant as keyof typeof BowlingBallVariants]
      ?? BowlingBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlingBallIcon instead. */
export { BowlingBallIcon as BowlingBall };

const BowlingBallPinVariants = {
  "default": BowlingBallPinIconDefault,
  "light": BowlingBallPinIconLight,
  "regular": BowlingBallPinIconRegular,
  "thin": BowlingBallPinIconThin,
};

export const BowlingBallPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlingBallPinVariants[variant as keyof typeof BowlingBallPinVariants]
      ?? BowlingBallPinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlingBallPinIcon instead. */
export { BowlingBallPinIcon as BowlingBallPin };

const BowlingPinsVariants = {
  "default": BowlingPinsIconDefault,
  "light": BowlingPinsIconLight,
  "regular": BowlingPinsIconRegular,
  "thin": BowlingPinsIconThin,
};

export const BowlingPinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BowlingPinsVariants[variant as keyof typeof BowlingPinsVariants]
      ?? BowlingPinsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BowlingPinsIcon instead. */
export { BowlingPinsIcon as BowlingPins };

const BoxVariants = {
  "default": BoxIconDefault,
  "light": BoxIconLight,
  "regular": BoxIconRegular,
  "thin": BoxIconThin,
};

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxVariants[variant as keyof typeof BoxVariants]
      ?? BoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIcon instead. */
export { BoxIcon as Box };

const BoxAltVariants = {
  "default": BoxAltIconDefault,
  "light": BoxAltIconLight,
  "regular": BoxAltIconRegular,
  "thin": BoxAltIconThin,
};

export const BoxAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxAltVariants[variant as keyof typeof BoxAltVariants]
      ?? BoxAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxAltIcon instead. */
export { BoxAltIcon as BoxAlt };

const BoxArrowDownVariants = {
  "default": BoxArrowDownIconDefault,
  "light": BoxArrowDownIconLight,
  "regular": BoxArrowDownIconRegular,
  "thin": BoxArrowDownIconThin,
};

export const BoxArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxArrowDownVariants[variant as keyof typeof BoxArrowDownVariants]
      ?? BoxArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxArrowDownIcon instead. */
export { BoxArrowDownIcon as BoxArrowDown };

const BoxArrowDownArrowUpVariants = {
  "default": BoxArrowDownArrowUpIconDefault,
  "light": BoxArrowDownArrowUpIconLight,
  "regular": BoxArrowDownArrowUpIconRegular,
  "thin": BoxArrowDownArrowUpIconThin,
};

export const BoxArrowDownArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxArrowDownArrowUpVariants[variant as keyof typeof BoxArrowDownArrowUpVariants]
      ?? BoxArrowDownArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxArrowDownArrowUpIcon instead. */
export { BoxArrowDownArrowUpIcon as BoxArrowDownArrowUp };

const BoxArrowDownMagnifyingGlassVariants = {
  "default": BoxArrowDownMagnifyingGlassIconDefault,
  "light": BoxArrowDownMagnifyingGlassIconLight,
  "regular": BoxArrowDownMagnifyingGlassIconRegular,
  "thin": BoxArrowDownMagnifyingGlassIconThin,
};

export const BoxArrowDownMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxArrowDownMagnifyingGlassVariants[variant as keyof typeof BoxArrowDownMagnifyingGlassVariants]
      ?? BoxArrowDownMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxArrowDownMagnifyingGlassIcon instead. */
export { BoxArrowDownMagnifyingGlassIcon as BoxArrowDownMagnifyingGlass };

const BoxArrowUpVariants = {
  "default": BoxArrowUpIconDefault,
  "light": BoxArrowUpIconLight,
  "regular": BoxArrowUpIconRegular,
  "thin": BoxArrowUpIconThin,
};

export const BoxArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxArrowUpVariants[variant as keyof typeof BoxArrowUpVariants]
      ?? BoxArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxArrowUpIcon instead. */
export { BoxArrowUpIcon as BoxArrowUp };

const BoxBallotVariants = {
  "default": BoxBallotIconDefault,
  "light": BoxBallotIconLight,
  "regular": BoxBallotIconRegular,
  "thin": BoxBallotIconThin,
};

export const BoxBallotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxBallotVariants[variant as keyof typeof BoxBallotVariants]
      ?? BoxBallotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxBallotIcon instead. */
export { BoxBallotIcon as BoxBallot };

const BoxCheckVariants = {
  "default": BoxCheckIconDefault,
  "light": BoxCheckIconLight,
  "regular": BoxCheckIconRegular,
  "thin": BoxCheckIconThin,
};

export const BoxCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxCheckVariants[variant as keyof typeof BoxCheckVariants]
      ?? BoxCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxCheckIcon instead. */
export { BoxCheckIcon as BoxCheck };

const BoxCircleCheckVariants = {
  "default": BoxCircleCheckIconDefault,
  "light": BoxCircleCheckIconLight,
  "regular": BoxCircleCheckIconRegular,
  "thin": BoxCircleCheckIconThin,
};

export const BoxCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxCircleCheckVariants[variant as keyof typeof BoxCircleCheckVariants]
      ?? BoxCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxCircleCheckIcon instead. */
export { BoxCircleCheckIcon as BoxCircleCheck };

const BoxDollarVariants = {
  "default": BoxDollarIconDefault,
  "light": BoxDollarIconLight,
  "regular": BoxDollarIconRegular,
  "thin": BoxDollarIconThin,
};

export const BoxDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxDollarVariants[variant as keyof typeof BoxDollarVariants]
      ?? BoxDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxDollarIcon instead. */
export { BoxDollarIcon as BoxDollar };

const BoxFragileVariants = {
  "default": BoxFragileIconDefault,
  "light": BoxFragileIconLight,
  "regular": BoxFragileIconRegular,
  "thin": BoxFragileIconThin,
};

export const BoxFragileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxFragileVariants[variant as keyof typeof BoxFragileVariants]
      ?? BoxFragileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxFragileIcon instead. */
export { BoxFragileIcon as BoxFragile };

const BoxFullVariants = {
  "default": BoxFullIconDefault,
  "light": BoxFullIconLight,
  "regular": BoxFullIconRegular,
  "thin": BoxFullIconThin,
};

export const BoxFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxFullVariants[variant as keyof typeof BoxFullVariants]
      ?? BoxFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxFullIcon instead. */
export { BoxFullIcon as BoxFull };

const BoxHeartVariants = {
  "default": BoxHeartIconDefault,
  "light": BoxHeartIconLight,
  "regular": BoxHeartIconRegular,
  "thin": BoxHeartIconThin,
};

export const BoxHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxHeartVariants[variant as keyof typeof BoxHeartVariants]
      ?? BoxHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxHeartIcon instead. */
export { BoxHeartIcon as BoxHeart };

const BoxIsometricVariants = {
  "default": BoxIsometricIconDefault,
  "light": BoxIsometricIconLight,
  "regular": BoxIsometricIconRegular,
  "thin": BoxIsometricIconThin,
};

export const BoxIsometricIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxIsometricVariants[variant as keyof typeof BoxIsometricVariants]
      ?? BoxIsometricVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIsometricIcon instead. */
export { BoxIsometricIcon as BoxIsometric };

const BoxIsometricTapeVariants = {
  "default": BoxIsometricTapeIconDefault,
  "light": BoxIsometricTapeIconLight,
  "regular": BoxIsometricTapeIconRegular,
  "thin": BoxIsometricTapeIconThin,
};

export const BoxIsometricTapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxIsometricTapeVariants[variant as keyof typeof BoxIsometricTapeVariants]
      ?? BoxIsometricTapeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIsometricTapeIcon instead. */
export { BoxIsometricTapeIcon as BoxIsometricTape };

const BoxMagnifyingGlassVariants = {
  "default": BoxMagnifyingGlassIconDefault,
  "light": BoxMagnifyingGlassIconLight,
  "regular": BoxMagnifyingGlassIconRegular,
  "thin": BoxMagnifyingGlassIconThin,
};

export const BoxMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxMagnifyingGlassVariants[variant as keyof typeof BoxMagnifyingGlassVariants]
      ?? BoxMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxMagnifyingGlassIcon instead. */
export { BoxMagnifyingGlassIcon as BoxMagnifyingGlass };

const BoxOpenVariants = {
  "default": BoxOpenIconDefault,
  "light": BoxOpenIconLight,
  "regular": BoxOpenIconRegular,
  "thin": BoxOpenIconThin,
};

export const BoxOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxOpenVariants[variant as keyof typeof BoxOpenVariants]
      ?? BoxOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxOpenIcon instead. */
export { BoxOpenIcon as BoxOpen };

const BoxTissueVariants = {
  "default": BoxTissueIconDefault,
  "light": BoxTissueIconLight,
  "regular": BoxTissueIconRegular,
  "thin": BoxTissueIconThin,
};

export const BoxTissueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxTissueVariants[variant as keyof typeof BoxTissueVariants]
      ?? BoxTissueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxTissueIcon instead. */
export { BoxTissueIcon as BoxTissue };

const BoxUpVariants = {
  "default": BoxUpIconDefault,
  "light": BoxUpIconLight,
  "regular": BoxUpIconRegular,
  "thin": BoxUpIconThin,
};

export const BoxUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxUpVariants[variant as keyof typeof BoxUpVariants]
      ?? BoxUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxUpIcon instead. */
export { BoxUpIcon as BoxUp };

const BoxesVariants = {
  "default": BoxesIconDefault,
  "light": BoxesIconLight,
  "regular": BoxesIconRegular,
  "thin": BoxesIconThin,
};

export const BoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxesVariants[variant as keyof typeof BoxesVariants]
      ?? BoxesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxesIcon instead. */
export { BoxesIcon as Boxes };

const BoxesPackingVariants = {
  "default": BoxesPackingIconDefault,
  "light": BoxesPackingIconLight,
  "regular": BoxesPackingIconRegular,
  "thin": BoxesPackingIconThin,
};

export const BoxesPackingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxesPackingVariants[variant as keyof typeof BoxesPackingVariants]
      ?? BoxesPackingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxesPackingIcon instead. */
export { BoxesPackingIcon as BoxesPacking };

const BoxingGloveVariants = {
  "default": BoxingGloveIconDefault,
  "light": BoxingGloveIconLight,
  "regular": BoxingGloveIconRegular,
  "thin": BoxingGloveIconThin,
};

export const BoxingGloveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxingGloveVariants[variant as keyof typeof BoxingGloveVariants]
      ?? BoxingGloveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxingGloveIcon instead. */
export { BoxingGloveIcon as BoxingGlove };

const BraVariants = {
  "default": BraIconDefault,
  "light": BraIconLight,
  "regular": BraIconRegular,
  "thin": BraIconThin,
};

export const BraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BraVariants[variant as keyof typeof BraVariants]
      ?? BraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BraIcon instead. */
export { BraIcon as Bra };

const BracketVariants = {
  "light": BracketIconLight,
  "regular": BracketIconRegular,
  "thin": BracketIconThin,
};

export const BracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketVariants[variant as keyof typeof BracketVariants]
      ?? BracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketIcon instead. */
export { BracketIcon as Bracket };

const BracketCurlyVariants = {
  "light": BracketCurlyIconLight,
  "regular": BracketCurlyIconRegular,
  "thin": BracketCurlyIconThin,
};

export const BracketCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketCurlyVariants[variant as keyof typeof BracketCurlyVariants]
      ?? BracketCurlyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketCurlyIcon instead. */
export { BracketCurlyIcon as BracketCurly };

const BracketCurlyRightVariants = {
  "light": BracketCurlyRightIconLight,
  "regular": BracketCurlyRightIconRegular,
  "thin": BracketCurlyRightIconThin,
};

export const BracketCurlyRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketCurlyRightVariants[variant as keyof typeof BracketCurlyRightVariants]
      ?? BracketCurlyRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketCurlyRightIcon instead. */
export { BracketCurlyRightIcon as BracketCurlyRight };

const BracketRoundVariants = {
  "light": BracketRoundIconLight,
  "regular": BracketRoundIconRegular,
  "thin": BracketRoundIconThin,
};

export const BracketRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketRoundVariants[variant as keyof typeof BracketRoundVariants]
      ?? BracketRoundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketRoundIcon instead. */
export { BracketRoundIcon as BracketRound };

const BracketRoundRightVariants = {
  "light": BracketRoundRightIconLight,
  "regular": BracketRoundRightIconRegular,
  "thin": BracketRoundRightIconThin,
};

export const BracketRoundRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketRoundRightVariants[variant as keyof typeof BracketRoundRightVariants]
      ?? BracketRoundRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketRoundRightIcon instead. */
export { BracketRoundRightIcon as BracketRoundRight };

const BracketSquareRightVariants = {
  "light": BracketSquareRightIconLight,
  "regular": BracketSquareRightIconRegular,
  "thin": BracketSquareRightIconThin,
};

export const BracketSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketSquareRightVariants[variant as keyof typeof BracketSquareRightVariants]
      ?? BracketSquareRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketSquareRightIcon instead. */
export { BracketSquareRightIcon as BracketSquareRight };

const BracketsVariants = {
  "default": BracketsIconDefault,
  "light": BracketsIconLight,
  "regular": BracketsIconRegular,
  "thin": BracketsIconThin,
};

export const BracketsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketsVariants[variant as keyof typeof BracketsVariants]
      ?? BracketsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketsIcon instead. */
export { BracketsIcon as Brackets };

const BracketsCurlyVariants = {
  "default": BracketsCurlyIconDefault,
  "light": BracketsCurlyIconLight,
  "regular": BracketsCurlyIconRegular,
  "thin": BracketsCurlyIconThin,
};

export const BracketsCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketsCurlyVariants[variant as keyof typeof BracketsCurlyVariants]
      ?? BracketsCurlyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketsCurlyIcon instead. */
export { BracketsCurlyIcon as BracketsCurly };

const BracketsRoundVariants = {
  "default": BracketsRoundIconDefault,
  "light": BracketsRoundIconLight,
  "regular": BracketsRoundIconRegular,
  "thin": BracketsRoundIconThin,
};

export const BracketsRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BracketsRoundVariants[variant as keyof typeof BracketsRoundVariants]
      ?? BracketsRoundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BracketsRoundIcon instead. */
export { BracketsRoundIcon as BracketsRound };

const BrailleVariants = {
  "default": BrailleIconDefault,
  "light": BrailleIconLight,
  "regular": BrailleIconRegular,
  "thin": BrailleIconThin,
};

export const BrailleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrailleVariants[variant as keyof typeof BrailleVariants]
      ?? BrailleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrailleIcon instead. */
export { BrailleIcon as Braille };

const BrainVariants = {
  "default": BrainIconDefault,
  "light": BrainIconLight,
  "regular": BrainIconRegular,
  "thin": BrainIconThin,
};

export const BrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrainVariants[variant as keyof typeof BrainVariants]
      ?? BrainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrainIcon instead. */
export { BrainIcon as Brain };

const BrainArrowCurvedRightVariants = {
  "default": BrainArrowCurvedRightIconDefault,
  "light": BrainArrowCurvedRightIconLight,
  "regular": BrainArrowCurvedRightIconRegular,
  "thin": BrainArrowCurvedRightIconThin,
};

export const BrainArrowCurvedRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrainArrowCurvedRightVariants[variant as keyof typeof BrainArrowCurvedRightVariants]
      ?? BrainArrowCurvedRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrainArrowCurvedRightIcon instead. */
export { BrainArrowCurvedRightIcon as BrainArrowCurvedRight };

const BrainCircuitVariants = {
  "default": BrainCircuitIconDefault,
  "light": BrainCircuitIconLight,
  "regular": BrainCircuitIconRegular,
  "thin": BrainCircuitIconThin,
};

export const BrainCircuitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrainCircuitVariants[variant as keyof typeof BrainCircuitVariants]
      ?? BrainCircuitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrainCircuitIcon instead. */
export { BrainCircuitIcon as BrainCircuit };

const BrakeWarningVariants = {
  "default": BrakeWarningIconDefault,
  "light": BrakeWarningIconLight,
  "regular": BrakeWarningIconRegular,
  "thin": BrakeWarningIconThin,
};

export const BrakeWarningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrakeWarningVariants[variant as keyof typeof BrakeWarningVariants]
      ?? BrakeWarningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrakeWarningIcon instead. */
export { BrakeWarningIcon as BrakeWarning };

const BrazilianRealSignVariants = {
  "default": BrazilianRealSignIconDefault,
  "light": BrazilianRealSignIconLight,
  "regular": BrazilianRealSignIconRegular,
  "thin": BrazilianRealSignIconThin,
};

export const BrazilianRealSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrazilianRealSignVariants[variant as keyof typeof BrazilianRealSignVariants]
      ?? BrazilianRealSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrazilianRealSignIcon instead. */
export { BrazilianRealSignIcon as BrazilianRealSign };

const BreadLoafVariants = {
  "default": BreadLoafIconDefault,
  "light": BreadLoafIconLight,
  "regular": BreadLoafIconRegular,
  "thin": BreadLoafIconThin,
};

export const BreadLoafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BreadLoafVariants[variant as keyof typeof BreadLoafVariants]
      ?? BreadLoafVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BreadLoafIcon instead. */
export { BreadLoafIcon as BreadLoaf };

const BreadSliceVariants = {
  "default": BreadSliceIconDefault,
  "light": BreadSliceIconLight,
  "regular": BreadSliceIconRegular,
  "thin": BreadSliceIconThin,
};

export const BreadSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BreadSliceVariants[variant as keyof typeof BreadSliceVariants]
      ?? BreadSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BreadSliceIcon instead. */
export { BreadSliceIcon as BreadSlice };

const BreadSliceButterVariants = {
  "default": BreadSliceButterIconDefault,
  "light": BreadSliceButterIconLight,
  "regular": BreadSliceButterIconRegular,
  "thin": BreadSliceButterIconThin,
};

export const BreadSliceButterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BreadSliceButterVariants[variant as keyof typeof BreadSliceButterVariants]
      ?? BreadSliceButterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BreadSliceButterIcon instead. */
export { BreadSliceButterIcon as BreadSliceButter };

const BridgeVariants = {
  "default": BridgeIconDefault,
  "light": BridgeIconLight,
  "regular": BridgeIconRegular,
  "thin": BridgeIconThin,
};

export const BridgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeVariants[variant as keyof typeof BridgeVariants]
      ?? BridgeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeIcon instead. */
export { BridgeIcon as Bridge };

const BridgeCircleCheckVariants = {
  "default": BridgeCircleCheckIconDefault,
  "light": BridgeCircleCheckIconLight,
  "regular": BridgeCircleCheckIconRegular,
  "thin": BridgeCircleCheckIconThin,
};

export const BridgeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeCircleCheckVariants[variant as keyof typeof BridgeCircleCheckVariants]
      ?? BridgeCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeCircleCheckIcon instead. */
export { BridgeCircleCheckIcon as BridgeCircleCheck };

const BridgeCircleExclamationVariants = {
  "default": BridgeCircleExclamationIconDefault,
  "light": BridgeCircleExclamationIconLight,
  "regular": BridgeCircleExclamationIconRegular,
  "thin": BridgeCircleExclamationIconThin,
};

export const BridgeCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeCircleExclamationVariants[variant as keyof typeof BridgeCircleExclamationVariants]
      ?? BridgeCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeCircleExclamationIcon instead. */
export { BridgeCircleExclamationIcon as BridgeCircleExclamation };

const BridgeCircleXmarkVariants = {
  "default": BridgeCircleXmarkIconDefault,
  "light": BridgeCircleXmarkIconLight,
  "regular": BridgeCircleXmarkIconRegular,
  "thin": BridgeCircleXmarkIconThin,
};

export const BridgeCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeCircleXmarkVariants[variant as keyof typeof BridgeCircleXmarkVariants]
      ?? BridgeCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeCircleXmarkIcon instead. */
export { BridgeCircleXmarkIcon as BridgeCircleXmark };

const BridgeLockVariants = {
  "default": BridgeLockIconDefault,
  "light": BridgeLockIconLight,
  "regular": BridgeLockIconRegular,
  "thin": BridgeLockIconThin,
};

export const BridgeLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeLockVariants[variant as keyof typeof BridgeLockVariants]
      ?? BridgeLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeLockIcon instead. */
export { BridgeLockIcon as BridgeLock };

const BridgeSuspensionVariants = {
  "default": BridgeSuspensionIconDefault,
  "light": BridgeSuspensionIconLight,
  "regular": BridgeSuspensionIconRegular,
  "thin": BridgeSuspensionIconThin,
};

export const BridgeSuspensionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeSuspensionVariants[variant as keyof typeof BridgeSuspensionVariants]
      ?? BridgeSuspensionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeSuspensionIcon instead. */
export { BridgeSuspensionIcon as BridgeSuspension };

const BridgeWaterVariants = {
  "default": BridgeWaterIconDefault,
  "light": BridgeWaterIconLight,
  "regular": BridgeWaterIconRegular,
  "thin": BridgeWaterIconThin,
};

export const BridgeWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BridgeWaterVariants[variant as keyof typeof BridgeWaterVariants]
      ?? BridgeWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BridgeWaterIcon instead. */
export { BridgeWaterIcon as BridgeWater };

const BriefcaseVariants = {
  "default": BriefcaseIconDefault,
  "light": BriefcaseIconLight,
  "regular": BriefcaseIconRegular,
  "thin": BriefcaseIconThin,
};

export const BriefcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseVariants[variant as keyof typeof BriefcaseVariants]
      ?? BriefcaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseIcon instead. */
export { BriefcaseIcon as Briefcase };

const BriefcaseArrowRightVariants = {
  "default": BriefcaseArrowRightIconDefault,
  "light": BriefcaseArrowRightIconLight,
  "regular": BriefcaseArrowRightIconRegular,
  "thin": BriefcaseArrowRightIconThin,
};

export const BriefcaseArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseArrowRightVariants[variant as keyof typeof BriefcaseArrowRightVariants]
      ?? BriefcaseArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseArrowRightIcon instead. */
export { BriefcaseArrowRightIcon as BriefcaseArrowRight };

const BriefcaseBlankVariants = {
  "default": BriefcaseBlankIconDefault,
  "light": BriefcaseBlankIconLight,
  "regular": BriefcaseBlankIconRegular,
  "thin": BriefcaseBlankIconThin,
};

export const BriefcaseBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseBlankVariants[variant as keyof typeof BriefcaseBlankVariants]
      ?? BriefcaseBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseBlankIcon instead. */
export { BriefcaseBlankIcon as BriefcaseBlank };

const BriefcaseClockVariants = {
  "default": BriefcaseClockIconDefault,
  "light": BriefcaseClockIconLight,
  "regular": BriefcaseClockIconRegular,
  "thin": BriefcaseClockIconThin,
};

export const BriefcaseClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseClockVariants[variant as keyof typeof BriefcaseClockVariants]
      ?? BriefcaseClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseClockIcon instead. */
export { BriefcaseClockIcon as BriefcaseClock };

const BriefcaseMedicalVariants = {
  "default": BriefcaseMedicalIconDefault,
  "light": BriefcaseMedicalIconLight,
  "regular": BriefcaseMedicalIconRegular,
  "thin": BriefcaseMedicalIconThin,
};

export const BriefcaseMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseMedicalVariants[variant as keyof typeof BriefcaseMedicalVariants]
      ?? BriefcaseMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseMedicalIcon instead. */
export { BriefcaseMedicalIcon as BriefcaseMedical };

const BriefsVariants = {
  "default": BriefsIconDefault,
  "light": BriefsIconLight,
  "regular": BriefsIconRegular,
  "thin": BriefsIconThin,
};

export const BriefsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefsVariants[variant as keyof typeof BriefsVariants]
      ?? BriefsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefsIcon instead. */
export { BriefsIcon as Briefs };

const BrightnessVariants = {
  "default": BrightnessIconDefault,
  "light": BrightnessIconLight,
  "regular": BrightnessIconRegular,
  "thin": BrightnessIconThin,
};

export const BrightnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrightnessVariants[variant as keyof typeof BrightnessVariants]
      ?? BrightnessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrightnessIcon instead. */
export { BrightnessIcon as Brightness };

const BrightnessLowVariants = {
  "default": BrightnessLowIconDefault,
  "light": BrightnessLowIconLight,
  "regular": BrightnessLowIconRegular,
  "thin": BrightnessLowIconThin,
};

export const BrightnessLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrightnessLowVariants[variant as keyof typeof BrightnessLowVariants]
      ?? BrightnessLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrightnessLowIcon instead. */
export { BrightnessLowIcon as BrightnessLow };

const BringForwardVariants = {
  "default": BringForwardIconDefault,
  "light": BringForwardIconLight,
  "regular": BringForwardIconRegular,
  "thin": BringForwardIconThin,
};

export const BringForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BringForwardVariants[variant as keyof typeof BringForwardVariants]
      ?? BringForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BringForwardIcon instead. */
export { BringForwardIcon as BringForward };

const BringFrontVariants = {
  "default": BringFrontIconDefault,
  "light": BringFrontIconLight,
  "regular": BringFrontIconRegular,
  "thin": BringFrontIconThin,
};

export const BringFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BringFrontVariants[variant as keyof typeof BringFrontVariants]
      ?? BringFrontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BringFrontIcon instead. */
export { BringFrontIcon as BringFront };

const BroadcastTowerVariants = {
  "default": BroadcastTowerIconDefault,
  "light": BroadcastTowerIconLight,
  "regular": BroadcastTowerIconRegular,
  "thin": BroadcastTowerIconThin,
};

export const BroadcastTowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BroadcastTowerVariants[variant as keyof typeof BroadcastTowerVariants]
      ?? BroadcastTowerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BroadcastTowerIcon instead. */
export { BroadcastTowerIcon as BroadcastTower };

const BroccoliVariants = {
  "default": BroccoliIconDefault,
  "light": BroccoliIconLight,
  "regular": BroccoliIconRegular,
  "thin": BroccoliIconThin,
};

export const BroccoliIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BroccoliVariants[variant as keyof typeof BroccoliVariants]
      ?? BroccoliVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BroccoliIcon instead. */
export { BroccoliIcon as Broccoli };

const BroomVariants = {
  "default": BroomIconDefault,
  "light": BroomIconLight,
  "regular": BroomIconRegular,
  "thin": BroomIconThin,
};

export const BroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BroomVariants[variant as keyof typeof BroomVariants]
      ?? BroomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BroomIcon instead. */
export { BroomIcon as Broom };

const BroomBallVariants = {
  "default": BroomBallIconDefault,
  "light": BroomBallIconLight,
  "regular": BroomBallIconRegular,
  "thin": BroomBallIconThin,
};

export const BroomBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BroomBallVariants[variant as keyof typeof BroomBallVariants]
      ?? BroomBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BroomBallIcon instead. */
export { BroomBallIcon as BroomBall };

const BroomWideVariants = {
  "default": BroomWideIconDefault,
  "light": BroomWideIconLight,
  "regular": BroomWideIconRegular,
  "thin": BroomWideIconThin,
};

export const BroomWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BroomWideVariants[variant as keyof typeof BroomWideVariants]
      ?? BroomWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BroomWideIcon instead. */
export { BroomWideIcon as BroomWide };

const BrowserVariants = {
  "default": BrowserIconDefault,
  "light": BrowserIconLight,
  "regular": BrowserIconRegular,
  "thin": BrowserIconThin,
};

export const BrowserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrowserVariants[variant as keyof typeof BrowserVariants]
      ?? BrowserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrowserIcon instead. */
export { BrowserIcon as Browser };

const BrowsersVariants = {
  "default": BrowsersIconDefault,
  "light": BrowsersIconLight,
  "regular": BrowsersIconRegular,
  "thin": BrowsersIconThin,
};

export const BrowsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrowsersVariants[variant as keyof typeof BrowsersVariants]
      ?? BrowsersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrowsersIcon instead. */
export { BrowsersIcon as Browsers };

const BrushVariants = {
  "default": BrushIconDefault,
  "light": BrushIconLight,
  "regular": BrushIconRegular,
  "thin": BrushIconThin,
};

export const BrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BrushVariants[variant as keyof typeof BrushVariants]
      ?? BrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BrushIcon instead. */
export { BrushIcon as Brush };

const BucketVariants = {
  "default": BucketIconDefault,
  "light": BucketIconLight,
  "regular": BucketIconRegular,
  "thin": BucketIconThin,
};

export const BucketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BucketVariants[variant as keyof typeof BucketVariants]
      ?? BucketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BucketIcon instead. */
export { BucketIcon as Bucket };

const BugVariants = {
  "default": BugIconDefault,
  "light": BugIconLight,
  "regular": BugIconRegular,
  "thin": BugIconThin,
};

export const BugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugVariants[variant as keyof typeof BugVariants]
      ?? BugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugIcon instead. */
export { BugIcon as Bug };

const BugSlashVariants = {
  "default": BugSlashIconDefault,
  "light": BugSlashIconLight,
  "regular": BugSlashIconRegular,
  "thin": BugSlashIconThin,
};

export const BugSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugSlashVariants[variant as keyof typeof BugSlashVariants]
      ?? BugSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugSlashIcon instead. */
export { BugSlashIcon as BugSlash };

const BugsVariants = {
  "default": BugsIconDefault,
  "light": BugsIconLight,
  "regular": BugsIconRegular,
  "thin": BugsIconThin,
};

export const BugsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugsVariants[variant as keyof typeof BugsVariants]
      ?? BugsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugsIcon instead. */
export { BugsIcon as Bugs };

const BuildingVariants = {
  "default": BuildingIconDefault,
  "light": BuildingIconLight,
  "regular": BuildingIconRegular,
  "thin": BuildingIconThin,
};

export const BuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingVariants[variant as keyof typeof BuildingVariants]
      ?? BuildingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingIcon instead. */
export { BuildingIcon as Building };

const BuildingCircleArrowRightVariants = {
  "default": BuildingCircleArrowRightIconDefault,
  "light": BuildingCircleArrowRightIconLight,
  "regular": BuildingCircleArrowRightIconRegular,
  "thin": BuildingCircleArrowRightIconThin,
};

export const BuildingCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingCircleArrowRightVariants[variant as keyof typeof BuildingCircleArrowRightVariants]
      ?? BuildingCircleArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingCircleArrowRightIcon instead. */
export { BuildingCircleArrowRightIcon as BuildingCircleArrowRight };

const BuildingCircleCheckVariants = {
  "default": BuildingCircleCheckIconDefault,
  "light": BuildingCircleCheckIconLight,
  "regular": BuildingCircleCheckIconRegular,
  "thin": BuildingCircleCheckIconThin,
};

export const BuildingCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingCircleCheckVariants[variant as keyof typeof BuildingCircleCheckVariants]
      ?? BuildingCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingCircleCheckIcon instead. */
export { BuildingCircleCheckIcon as BuildingCircleCheck };

const BuildingCircleExclamationVariants = {
  "default": BuildingCircleExclamationIconDefault,
  "light": BuildingCircleExclamationIconLight,
  "regular": BuildingCircleExclamationIconRegular,
  "thin": BuildingCircleExclamationIconThin,
};

export const BuildingCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingCircleExclamationVariants[variant as keyof typeof BuildingCircleExclamationVariants]
      ?? BuildingCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingCircleExclamationIcon instead. */
export { BuildingCircleExclamationIcon as BuildingCircleExclamation };

const BuildingCircleXmarkVariants = {
  "default": BuildingCircleXmarkIconDefault,
  "light": BuildingCircleXmarkIconLight,
  "regular": BuildingCircleXmarkIconRegular,
  "thin": BuildingCircleXmarkIconThin,
};

export const BuildingCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingCircleXmarkVariants[variant as keyof typeof BuildingCircleXmarkVariants]
      ?? BuildingCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingCircleXmarkIcon instead. */
export { BuildingCircleXmarkIcon as BuildingCircleXmark };

const BuildingFlagVariants = {
  "default": BuildingFlagIconDefault,
  "light": BuildingFlagIconLight,
  "regular": BuildingFlagIconRegular,
  "thin": BuildingFlagIconThin,
};

export const BuildingFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingFlagVariants[variant as keyof typeof BuildingFlagVariants]
      ?? BuildingFlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingFlagIcon instead. */
export { BuildingFlagIcon as BuildingFlag };

const BuildingLockVariants = {
  "default": BuildingLockIconDefault,
  "light": BuildingLockIconLight,
  "regular": BuildingLockIconRegular,
  "thin": BuildingLockIconThin,
};

export const BuildingLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingLockVariants[variant as keyof typeof BuildingLockVariants]
      ?? BuildingLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingLockIcon instead. */
export { BuildingLockIcon as BuildingLock };

const BuildingMagnifyingGlassVariants = {
  "default": BuildingMagnifyingGlassIconDefault,
  "light": BuildingMagnifyingGlassIconLight,
  "regular": BuildingMagnifyingGlassIconRegular,
  "thin": BuildingMagnifyingGlassIconThin,
};

export const BuildingMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingMagnifyingGlassVariants[variant as keyof typeof BuildingMagnifyingGlassVariants]
      ?? BuildingMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingMagnifyingGlassIcon instead. */
export { BuildingMagnifyingGlassIcon as BuildingMagnifyingGlass };

const BuildingMemoVariants = {
  "default": BuildingMemoIconDefault,
  "light": BuildingMemoIconLight,
  "regular": BuildingMemoIconRegular,
  "thin": BuildingMemoIconThin,
};

export const BuildingMemoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingMemoVariants[variant as keyof typeof BuildingMemoVariants]
      ?? BuildingMemoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingMemoIcon instead. */
export { BuildingMemoIcon as BuildingMemo };

const BuildingNgoVariants = {
  "default": BuildingNgoIconDefault,
  "light": BuildingNgoIconLight,
  "regular": BuildingNgoIconRegular,
  "thin": BuildingNgoIconThin,
};

export const BuildingNgoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingNgoVariants[variant as keyof typeof BuildingNgoVariants]
      ?? BuildingNgoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingNgoIcon instead. */
export { BuildingNgoIcon as BuildingNgo };

const BuildingShieldVariants = {
  "default": BuildingShieldIconDefault,
  "light": BuildingShieldIconLight,
  "regular": BuildingShieldIconRegular,
  "thin": BuildingShieldIconThin,
};

export const BuildingShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingShieldVariants[variant as keyof typeof BuildingShieldVariants]
      ?? BuildingShieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingShieldIcon instead. */
export { BuildingShieldIcon as BuildingShield };

const BuildingUnVariants = {
  "default": BuildingUnIconDefault,
  "light": BuildingUnIconLight,
  "regular": BuildingUnIconRegular,
  "thin": BuildingUnIconThin,
};

export const BuildingUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingUnVariants[variant as keyof typeof BuildingUnVariants]
      ?? BuildingUnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingUnIcon instead. */
export { BuildingUnIcon as BuildingUn };

const BuildingUserVariants = {
  "default": BuildingUserIconDefault,
  "light": BuildingUserIconLight,
  "regular": BuildingUserIconRegular,
  "thin": BuildingUserIconThin,
};

export const BuildingUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingUserVariants[variant as keyof typeof BuildingUserVariants]
      ?? BuildingUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingUserIcon instead. */
export { BuildingUserIcon as BuildingUser };

const BuildingWheatVariants = {
  "default": BuildingWheatIconDefault,
  "light": BuildingWheatIconLight,
  "regular": BuildingWheatIconRegular,
  "thin": BuildingWheatIconThin,
};

export const BuildingWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingWheatVariants[variant as keyof typeof BuildingWheatVariants]
      ?? BuildingWheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingWheatIcon instead. */
export { BuildingWheatIcon as BuildingWheat };

const BuildingsVariants = {
  "default": BuildingsIconDefault,
  "light": BuildingsIconLight,
  "regular": BuildingsIconRegular,
  "thin": BuildingsIconThin,
};

export const BuildingsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingsVariants[variant as keyof typeof BuildingsVariants]
      ?? BuildingsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingsIcon instead. */
export { BuildingsIcon as Buildings };

const BulldozerVariants = {
  "default": BulldozerIconDefault,
  "light": BulldozerIconLight,
  "regular": BulldozerIconRegular,
  "thin": BulldozerIconThin,
};

export const BulldozerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BulldozerVariants[variant as keyof typeof BulldozerVariants]
      ?? BulldozerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BulldozerIcon instead. */
export { BulldozerIcon as Bulldozer };

const BullhornVariants = {
  "default": BullhornIconDefault,
  "light": BullhornIconLight,
  "regular": BullhornIconRegular,
  "thin": BullhornIconThin,
};

export const BullhornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BullhornVariants[variant as keyof typeof BullhornVariants]
      ?? BullhornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BullhornIcon instead. */
export { BullhornIcon as Bullhorn };

const BullseyeVariants = {
  "default": BullseyeIconDefault,
  "light": BullseyeIconLight,
  "regular": BullseyeIconRegular,
  "thin": BullseyeIconThin,
};

export const BullseyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BullseyeVariants[variant as keyof typeof BullseyeVariants]
      ?? BullseyeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BullseyeIcon instead. */
export { BullseyeIcon as Bullseye };

const BullseyeArrowVariants = {
  "default": BullseyeArrowIconDefault,
  "light": BullseyeArrowIconLight,
  "regular": BullseyeArrowIconRegular,
  "thin": BullseyeArrowIconThin,
};

export const BullseyeArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BullseyeArrowVariants[variant as keyof typeof BullseyeArrowVariants]
      ?? BullseyeArrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BullseyeArrowIcon instead. */
export { BullseyeArrowIcon as BullseyeArrow };

const BullseyePointerVariants = {
  "default": BullseyePointerIconDefault,
  "light": BullseyePointerIconLight,
  "regular": BullseyePointerIconRegular,
  "thin": BullseyePointerIconThin,
};

export const BullseyePointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BullseyePointerVariants[variant as keyof typeof BullseyePointerVariants]
      ?? BullseyePointerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BullseyePointerIcon instead. */
export { BullseyePointerIcon as BullseyePointer };

const BuoyVariants = {
  "default": BuoyIconDefault,
  "light": BuoyIconLight,
  "regular": BuoyIconRegular,
  "thin": BuoyIconThin,
};

export const BuoyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuoyVariants[variant as keyof typeof BuoyVariants]
      ?? BuoyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuoyIcon instead. */
export { BuoyIcon as Buoy };

const BuoyMooringVariants = {
  "default": BuoyMooringIconDefault,
  "light": BuoyMooringIconLight,
  "regular": BuoyMooringIconRegular,
  "thin": BuoyMooringIconThin,
};

export const BuoyMooringIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuoyMooringVariants[variant as keyof typeof BuoyMooringVariants]
      ?? BuoyMooringVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuoyMooringIcon instead. */
export { BuoyMooringIcon as BuoyMooring };

const BurgerVariants = {
  "default": BurgerIconDefault,
  "light": BurgerIconLight,
  "regular": BurgerIconRegular,
  "thin": BurgerIconThin,
};

export const BurgerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerVariants[variant as keyof typeof BurgerVariants]
      ?? BurgerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerIcon instead. */
export { BurgerIcon as Burger };

const BurgerCheeseVariants = {
  "default": BurgerCheeseIconDefault,
  "light": BurgerCheeseIconLight,
  "regular": BurgerCheeseIconRegular,
  "thin": BurgerCheeseIconThin,
};

export const BurgerCheeseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerCheeseVariants[variant as keyof typeof BurgerCheeseVariants]
      ?? BurgerCheeseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerCheeseIcon instead. */
export { BurgerCheeseIcon as BurgerCheese };

const BurgerFriesVariants = {
  "default": BurgerFriesIconDefault,
  "light": BurgerFriesIconLight,
  "regular": BurgerFriesIconRegular,
  "thin": BurgerFriesIconThin,
};

export const BurgerFriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerFriesVariants[variant as keyof typeof BurgerFriesVariants]
      ?? BurgerFriesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerFriesIcon instead. */
export { BurgerFriesIcon as BurgerFries };

const BurgerGlassVariants = {
  "default": BurgerGlassIconDefault,
  "light": BurgerGlassIconLight,
  "regular": BurgerGlassIconRegular,
  "thin": BurgerGlassIconThin,
};

export const BurgerGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerGlassVariants[variant as keyof typeof BurgerGlassVariants]
      ?? BurgerGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerGlassIcon instead. */
export { BurgerGlassIcon as BurgerGlass };

const BurgerLettuceVariants = {
  "default": BurgerLettuceIconDefault,
  "light": BurgerLettuceIconLight,
  "regular": BurgerLettuceIconRegular,
  "thin": BurgerLettuceIconThin,
};

export const BurgerLettuceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerLettuceVariants[variant as keyof typeof BurgerLettuceVariants]
      ?? BurgerLettuceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerLettuceIcon instead. */
export { BurgerLettuceIcon as BurgerLettuce };

const BurgerSodaVariants = {
  "default": BurgerSodaIconDefault,
  "light": BurgerSodaIconLight,
  "regular": BurgerSodaIconRegular,
  "thin": BurgerSodaIconThin,
};

export const BurgerSodaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerSodaVariants[variant as keyof typeof BurgerSodaVariants]
      ?? BurgerSodaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerSodaIcon instead. */
export { BurgerSodaIcon as BurgerSoda };

const BurnVariants = {
  "default": BurnIconDefault,
  "light": BurnIconLight,
  "regular": BurnIconRegular,
  "thin": BurnIconThin,
};

export const BurnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurnVariants[variant as keyof typeof BurnVariants]
      ?? BurnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurnIcon instead. */
export { BurnIcon as Burn };

const BurritoVariants = {
  "default": BurritoIconDefault,
  "light": BurritoIconLight,
  "regular": BurritoIconRegular,
  "thin": BurritoIconThin,
};

export const BurritoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurritoVariants[variant as keyof typeof BurritoVariants]
      ?? BurritoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurritoIcon instead. */
export { BurritoIcon as Burrito };

const BurstVariants = {
  "default": BurstIconDefault,
  "light": BurstIconLight,
  "regular": BurstIconRegular,
  "thin": BurstIconThin,
};

export const BurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurstVariants[variant as keyof typeof BurstVariants]
      ?? BurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurstIcon instead. */
export { BurstIcon as Burst };

const BurstNewVariants = {
  "default": BurstNewIconDefault,
  "light": BurstNewIconLight,
  "regular": BurstNewIconRegular,
  "thin": BurstNewIconThin,
};

export const BurstNewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurstNewVariants[variant as keyof typeof BurstNewVariants]
      ?? BurstNewVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurstNewIcon instead. */
export { BurstNewIcon as BurstNew };

const BusVariants = {
  "default": BusIconDefault,
  "light": BusIconLight,
  "regular": BusIconRegular,
  "thin": BusIconThin,
};

export const BusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusVariants[variant as keyof typeof BusVariants]
      ?? BusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusIcon instead. */
export { BusIcon as Bus };

const BusAltVariants = {
  "default": BusAltIconDefault,
  "light": BusAltIconLight,
  "regular": BusAltIconRegular,
  "thin": BusAltIconThin,
};

export const BusAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusAltVariants[variant as keyof typeof BusAltVariants]
      ?? BusAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusAltIcon instead. */
export { BusAltIcon as BusAlt };

const BusSchoolVariants = {
  "default": BusSchoolIconDefault,
  "light": BusSchoolIconLight,
  "regular": BusSchoolIconRegular,
  "thin": BusSchoolIconThin,
};

export const BusSchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusSchoolVariants[variant as keyof typeof BusSchoolVariants]
      ?? BusSchoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusSchoolIcon instead. */
export { BusSchoolIcon as BusSchool };

const BusSideVariants = {
  "default": BusSideIconDefault,
  "light": BusSideIconLight,
  "regular": BusSideIconRegular,
  "thin": BusSideIconThin,
};

export const BusSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusSideVariants[variant as keyof typeof BusSideVariants]
      ?? BusSideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusSideIcon instead. */
export { BusSideIcon as BusSide };

const BusStopVariants = {
  "default": BusStopIconDefault,
  "light": BusStopIconLight,
  "regular": BusStopIconRegular,
  "thin": BusStopIconThin,
};

export const BusStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusStopVariants[variant as keyof typeof BusStopVariants]
      ?? BusStopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusStopIcon instead. */
export { BusStopIcon as BusStop };

const BusinessFrontVariants = {
  "default": BusinessFrontIconDefault,
  "light": BusinessFrontIconLight,
  "regular": BusinessFrontIconRegular,
  "thin": BusinessFrontIconThin,
};

export const BusinessFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusinessFrontVariants[variant as keyof typeof BusinessFrontVariants]
      ?? BusinessFrontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusinessFrontIcon instead. */
export { BusinessFrontIcon as BusinessFront };

const ButterVariants = {
  "default": ButterIconDefault,
  "light": ButterIconLight,
  "regular": ButterIconRegular,
  "thin": ButterIconThin,
};

export const ButterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ButterVariants[variant as keyof typeof ButterVariants]
      ?? ButterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ButterIcon instead. */
export { ButterIcon as Butter };

const ButterflyVariants = {
  "light": ButterflyIconLight,
  "regular": ButterflyIconRegular,
  "thin": ButterflyIconThin,
};

export const ButterflyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ButterflyVariants[variant as keyof typeof ButterflyVariants]
      ?? ButterflyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ButterflyIcon instead. */
export { ButterflyIcon as Butterfly };

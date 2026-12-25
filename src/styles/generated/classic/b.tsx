import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BIconLight,
  BIconRegular,
  BIconSolid,
  BIconThin,
  BabyIconLight,
  BabyIconRegular,
  BabyIconSolid,
  BabyIconThin,
  BabyCarriageIconLight,
  BabyCarriageIconRegular,
  BabyCarriageIconSolid,
  BabyCarriageIconThin,
  BackpackIconLight,
  BackpackIconRegular,
  BackpackIconSolid,
  BackpackIconThin,
  BackspaceIconLight,
  BackspaceIconRegular,
  BackspaceIconSolid,
  BackspaceIconThin,
  BackwardIconLight,
  BackwardIconRegular,
  BackwardIconSolid,
  BackwardIconThin,
  BackwardFastIconLight,
  BackwardFastIconRegular,
  BackwardFastIconSolid,
  BackwardFastIconThin,
  BackwardStepIconLight,
  BackwardStepIconRegular,
  BackwardStepIconSolid,
  BackwardStepIconThin,
  BaconIconLight,
  BaconIconRegular,
  BaconIconSolid,
  BaconIconThin,
  BacteriaIconLight,
  BacteriaIconRegular,
  BacteriaIconSolid,
  BacteriaIconThin,
  BacteriumIconLight,
  BacteriumIconRegular,
  BacteriumIconSolid,
  BacteriumIconThin,
  BadgeIconLight,
  BadgeIconRegular,
  BadgeIconSolid,
  BadgeIconThin,
  BadgeCheckIconLight,
  BadgeCheckIconRegular,
  BadgeCheckIconSolid,
  BadgeCheckIconThin,
  BadgeDollarIconLight,
  BadgeDollarIconRegular,
  BadgeDollarIconSolid,
  BadgeDollarIconThin,
  BadgePercentIconLight,
  BadgePercentIconRegular,
  BadgePercentIconSolid,
  BadgePercentIconThin,
  BadgeSheriffIconLight,
  BadgeSheriffIconRegular,
  BadgeSheriffIconSolid,
  BadgeSheriffIconThin,
  BadgerHoneyIconLight,
  BadgerHoneyIconRegular,
  BadgerHoneyIconSolid,
  BadgerHoneyIconThin,
  BadmintonIconLight,
  BadmintonIconRegular,
  BadmintonIconSolid,
  BadmintonIconThin,
  BagSeedlingIconLight,
  BagSeedlingIconRegular,
  BagSeedlingIconSolid,
  BagSeedlingIconThin,
  BagShoppingIconLight,
  BagShoppingIconRegular,
  BagShoppingIconSolid,
  BagShoppingIconThin,
  BagShoppingMinusIconLight,
  BagShoppingMinusIconRegular,
  BagShoppingMinusIconSolid,
  BagShoppingMinusIconThin,
  BagShoppingPlusIconLight,
  BagShoppingPlusIconRegular,
  BagShoppingPlusIconSolid,
  BagShoppingPlusIconThin,
  BagelIconLight,
  BagelIconRegular,
  BagelIconSolid,
  BagelIconThin,
  BagsShoppingIconLight,
  BagsShoppingIconRegular,
  BagsShoppingIconSolid,
  BagsShoppingIconThin,
  BaguetteIconLight,
  BaguetteIconRegular,
  BaguetteIconSolid,
  BaguetteIconThin,
  BahaiIconLight,
  BahaiIconRegular,
  BahaiIconSolid,
  BahaiIconThin,
  BahtSignIconLight,
  BahtSignIconRegular,
  BahtSignIconSolid,
  BahtSignIconThin,
  BalanceScaleIconLight,
  BalanceScaleIconRegular,
  BalanceScaleIconSolid,
  BalanceScaleIconThin,
  BalanceScaleLeftIconLight,
  BalanceScaleLeftIconRegular,
  BalanceScaleLeftIconSolid,
  BalanceScaleLeftIconThin,
  BalanceScaleRightIconLight,
  BalanceScaleRightIconRegular,
  BalanceScaleRightIconSolid,
  BalanceScaleRightIconThin,
  BallPileIconLight,
  BallPileIconRegular,
  BallPileIconSolid,
  BallPileIconThin,
  BallYarnIconLight,
  BallYarnIconRegular,
  BallYarnIconSolid,
  BallYarnIconThin,
  BalloonIconLight,
  BalloonIconRegular,
  BalloonIconSolid,
  BalloonIconThin,
  BalloonsIconLight,
  BalloonsIconRegular,
  BalloonsIconSolid,
  BalloonsIconThin,
  BallotIconLight,
  BallotIconRegular,
  BallotIconSolid,
  BallotIconThin,
  BallotCheckIconLight,
  BallotCheckIconRegular,
  BallotCheckIconSolid,
  BallotCheckIconThin,
  BanIconLight,
  BanIconRegular,
  BanIconSolid,
  BanIconThin,
  BanBugIconLight,
  BanBugIconRegular,
  BanBugIconSolid,
  BanBugIconThin,
  BanParkingIconLight,
  BanParkingIconRegular,
  BanParkingIconSolid,
  BanParkingIconThin,
  BanSmokingIconLight,
  BanSmokingIconRegular,
  BanSmokingIconSolid,
  BanSmokingIconThin,
  BananaIconLight,
  BananaIconRegular,
  BananaIconSolid,
  BananaIconThin,
  BandAidIconLight,
  BandAidIconRegular,
  BandAidIconSolid,
  BandAidIconThin,
  BangladeshiTakaSignIconLight,
  BangladeshiTakaSignIconRegular,
  BangladeshiTakaSignIconSolid,
  BangladeshiTakaSignIconThin,
  BanjoIconLight,
  BanjoIconRegular,
  BanjoIconSolid,
  BanjoIconThin,
  BankIconLight,
  BankIconRegular,
  BankIconSolid,
  BankIconThin,
  BarChartIconLight,
  BarChartIconRegular,
  BarChartIconSolid,
  BarChartIconThin,
  BarProgressIconLight,
  BarProgressIconRegular,
  BarProgressIconSolid,
  BarProgressIconThin,
  BarProgressEmptyIconLight,
  BarProgressEmptyIconRegular,
  BarProgressEmptyIconSolid,
  BarProgressEmptyIconThin,
  BarProgressFullIconLight,
  BarProgressFullIconRegular,
  BarProgressFullIconSolid,
  BarProgressFullIconThin,
  BarProgressHalfIconLight,
  BarProgressHalfIconRegular,
  BarProgressHalfIconSolid,
  BarProgressHalfIconThin,
  BarProgressQuarterIconLight,
  BarProgressQuarterIconRegular,
  BarProgressQuarterIconSolid,
  BarProgressQuarterIconThin,
  BarProgressThreeQuartersIconLight,
  BarProgressThreeQuartersIconRegular,
  BarProgressThreeQuartersIconSolid,
  BarProgressThreeQuartersIconThin,
  BarcodeIconLight,
  BarcodeIconRegular,
  BarcodeIconSolid,
  BarcodeIconThin,
  BarcodeAltIconLight,
  BarcodeAltIconRegular,
  BarcodeAltIconSolid,
  BarcodeAltIconThin,
  BarcodeReadIconLight,
  BarcodeReadIconRegular,
  BarcodeReadIconSolid,
  BarcodeReadIconThin,
  BarcodeScanIconLight,
  BarcodeScanIconRegular,
  BarcodeScanIconSolid,
  BarcodeScanIconThin,
  BarnIconLight,
  BarnIconRegular,
  BarnIconSolid,
  BarnIconThin,
  BarnSiloIconLight,
  BarnSiloIconRegular,
  BarnSiloIconSolid,
  BarnSiloIconThin,
  BarsIconLight,
  BarsIconRegular,
  BarsIconSolid,
  BarsIconThin,
  BarsFilterIconLight,
  BarsFilterIconRegular,
  BarsFilterIconSolid,
  BarsFilterIconThin,
  BarsProgressIconLight,
  BarsProgressIconRegular,
  BarsProgressIconSolid,
  BarsProgressIconThin,
  BarsSortIconLight,
  BarsSortIconRegular,
  BarsSortIconSolid,
  BarsSortIconThin,
  BarsStaggeredIconLight,
  BarsStaggeredIconRegular,
  BarsStaggeredIconSolid,
  BarsStaggeredIconThin,
  BaseballIconLight,
  BaseballIconRegular,
  BaseballIconSolid,
  BaseballIconThin,
  BaseballBatIconLight,
  BaseballBatIconRegular,
  BaseballBatIconSolid,
  BaseballBatIconThin,
  BaseballBatBallIconLight,
  BaseballBatBallIconRegular,
  BaseballBatBallIconSolid,
  BaseballBatBallIconThin,
  BasketShoppingIconLight,
  BasketShoppingIconRegular,
  BasketShoppingIconSolid,
  BasketShoppingIconThin,
  BasketShoppingMinusIconLight,
  BasketShoppingMinusIconRegular,
  BasketShoppingMinusIconSolid,
  BasketShoppingMinusIconThin,
  BasketShoppingPlusIconLight,
  BasketShoppingPlusIconRegular,
  BasketShoppingPlusIconSolid,
  BasketShoppingPlusIconThin,
  BasketShoppingSimpleIconLight,
  BasketShoppingSimpleIconRegular,
  BasketShoppingSimpleIconSolid,
  BasketShoppingSimpleIconThin,
  BasketballIconLight,
  BasketballIconRegular,
  BasketballIconSolid,
  BasketballIconThin,
  BasketballHoopIconLight,
  BasketballHoopIconRegular,
  BasketballHoopIconSolid,
  BasketballHoopIconThin,
  BatIconLight,
  BatIconRegular,
  BatIconSolid,
  BatIconThin,
  BathIconLight,
  BathIconRegular,
  BathIconSolid,
  BathIconThin,
  BatteryIconLight,
  BatteryIconRegular,
  BatteryIconSolid,
  BatteryIconThin,
  Battery0IconLight,
  Battery0IconRegular,
  Battery0IconSolid,
  Battery0IconThin,
  Battery1IconLight,
  Battery1IconRegular,
  Battery1IconSolid,
  Battery1IconThin,
  Battery2IconLight,
  Battery2IconRegular,
  Battery2IconSolid,
  Battery2IconThin,
  Battery3IconLight,
  Battery3IconRegular,
  Battery3IconSolid,
  Battery3IconThin,
  Battery4IconLight,
  Battery4IconRegular,
  Battery4IconSolid,
  Battery4IconThin,
  BatteryBoltIconLight,
  BatteryBoltIconRegular,
  BatteryBoltIconSolid,
  BatteryBoltIconThin,
  BatteryCarIconLight,
  BatteryCarIconRegular,
  BatteryCarIconSolid,
  BatteryCarIconThin,
  BatteryExclamationIconLight,
  BatteryExclamationIconRegular,
  BatteryExclamationIconSolid,
  BatteryExclamationIconThin,
  BatterySlashIconLight,
  BatterySlashIconRegular,
  BatterySlashIconSolid,
  BatterySlashIconThin,
  BedIconLight,
  BedIconRegular,
  BedIconSolid,
  BedIconThin,
  BedAltIconLight,
  BedAltIconRegular,
  BedAltIconSolid,
  BedAltIconThin,
  BedBunkIconLight,
  BedBunkIconRegular,
  BedBunkIconSolid,
  BedBunkIconThin,
  BedEmptyIconLight,
  BedEmptyIconRegular,
  BedEmptyIconSolid,
  BedEmptyIconThin,
  BedPulseIconLight,
  BedPulseIconRegular,
  BedPulseIconSolid,
  BedPulseIconThin,
  BeeIconLight,
  BeeIconRegular,
  BeeIconSolid,
  BeeIconThin,
  BeerIconLight,
  BeerIconRegular,
  BeerIconSolid,
  BeerIconThin,
  BeerFoamIconLight,
  BeerFoamIconRegular,
  BeerFoamIconSolid,
  BeerFoamIconThin,
  BellIconLight,
  BellIconRegular,
  BellIconSolid,
  BellIconThin,
  BellConciergeIconLight,
  BellConciergeIconRegular,
  BellConciergeIconSolid,
  BellConciergeIconThin,
  BellExclamationIconLight,
  BellExclamationIconRegular,
  BellExclamationIconSolid,
  BellExclamationIconThin,
  BellOnIconLight,
  BellOnIconRegular,
  BellOnIconSolid,
  BellOnIconThin,
  BellPlusIconLight,
  BellPlusIconRegular,
  BellPlusIconSolid,
  BellPlusIconThin,
  BellRingIconLight,
  BellRingIconRegular,
  BellRingIconSolid,
  BellRingIconThin,
  BellSchoolIconLight,
  BellSchoolIconRegular,
  BellSchoolIconSolid,
  BellSchoolIconThin,
  BellSchoolSlashIconLight,
  BellSchoolSlashIconRegular,
  BellSchoolSlashIconSolid,
  BellSchoolSlashIconThin,
  BellSlashIconLight,
  BellSlashIconRegular,
  BellSlashIconSolid,
  BellSlashIconThin,
  BellsIconLight,
  BellsIconRegular,
  BellsIconSolid,
  BellsIconThin,
  BenchTreeIconLight,
  BenchTreeIconRegular,
  BenchTreeIconSolid,
  BenchTreeIconThin,
  BetamaxIconLight,
  BetamaxIconRegular,
  BetamaxIconSolid,
  BetamaxIconThin,
  BezierCurveIconLight,
  BezierCurveIconRegular,
  BezierCurveIconSolid,
  BezierCurveIconThin,
  BibleIconLight,
  BibleIconRegular,
  BibleIconSolid,
  BibleIconThin,
  BicepIconLight,
  BicepIconRegular,
  BicepIconSolid,
  BicepIconThin,
  BicycleIconLight,
  BicycleIconRegular,
  BicycleIconSolid,
  BicycleIconThin,
  BikingIconLight,
  BikingIconRegular,
  BikingIconSolid,
  BikingIconThin,
  BikingMountainIconLight,
  BikingMountainIconRegular,
  BikingMountainIconSolid,
  BikingMountainIconThin,
  BillboardIconLight,
  BillboardIconRegular,
  BillboardIconSolid,
  BillboardIconThin,
  BinIconLight,
  BinIconRegular,
  BinIconSolid,
  BinIconThin,
  BinBottlesIconLight,
  BinBottlesIconRegular,
  BinBottlesIconSolid,
  BinBottlesIconThin,
  BinBottlesRecycleIconLight,
  BinBottlesRecycleIconRegular,
  BinBottlesRecycleIconSolid,
  BinBottlesRecycleIconThin,
  BinRecycleIconLight,
  BinRecycleIconRegular,
  BinRecycleIconSolid,
  BinRecycleIconThin,
  BinaryIconLight,
  BinaryIconRegular,
  BinaryIconSolid,
  BinaryIconThin,
  BinaryCircleCheckIconLight,
  BinaryCircleCheckIconRegular,
  BinaryCircleCheckIconSolid,
  BinaryCircleCheckIconThin,
  BinaryLockIconLight,
  BinaryLockIconRegular,
  BinaryLockIconSolid,
  BinaryLockIconThin,
  BinarySlashIconLight,
  BinarySlashIconRegular,
  BinarySlashIconSolid,
  BinarySlashIconThin,
  BinocularsIconLight,
  BinocularsIconRegular,
  BinocularsIconSolid,
  BinocularsIconThin,
  BiohazardIconLight,
  BiohazardIconRegular,
  BiohazardIconSolid,
  BiohazardIconThin,
  BirdIconLight,
  BirdIconRegular,
  BirdIconSolid,
  BirdIconThin,
  BirthdayCakeIconLight,
  BirthdayCakeIconRegular,
  BirthdayCakeIconSolid,
  BirthdayCakeIconThin,
  BitcoinSignIconLight,
  BitcoinSignIconRegular,
  BitcoinSignIconSolid,
  BitcoinSignIconThin,
  BlackboardIconLight,
  BlackboardIconRegular,
  BlackboardIconSolid,
  BlackboardIconThin,
  BlanketIconLight,
  BlanketIconRegular,
  BlanketIconSolid,
  BlanketIconThin,
  BlanketFireIconLight,
  BlanketFireIconRegular,
  BlanketFireIconSolid,
  BlanketFireIconThin,
  BlenderIconLight,
  BlenderIconRegular,
  BlenderIconSolid,
  BlenderIconThin,
  BlenderPhoneIconLight,
  BlenderPhoneIconRegular,
  BlenderPhoneIconSolid,
  BlenderPhoneIconThin,
  BlindIconLight,
  BlindIconRegular,
  BlindIconSolid,
  BlindIconThin,
  BlindsIconLight,
  BlindsIconRegular,
  BlindsIconSolid,
  BlindsIconThin,
  BlindsOpenIconLight,
  BlindsOpenIconRegular,
  BlindsOpenIconSolid,
  BlindsOpenIconThin,
  BlindsRaisedIconLight,
  BlindsRaisedIconRegular,
  BlindsRaisedIconSolid,
  BlindsRaisedIconThin,
  BlockIconLight,
  BlockIconRegular,
  BlockIconSolid,
  BlockIconThin,
  BlockBrickIconLight,
  BlockBrickIconRegular,
  BlockBrickIconSolid,
  BlockBrickIconThin,
  BlockBrickFireIconLight,
  BlockBrickFireIconRegular,
  BlockBrickFireIconSolid,
  BlockBrickFireIconThin,
  BlockQuestionIconLight,
  BlockQuestionIconRegular,
  BlockQuestionIconSolid,
  BlockQuestionIconThin,
  BlockQuoteIconLight,
  BlockQuoteIconRegular,
  BlockQuoteIconSolid,
  BlockQuoteIconThin,
  BlogIconLight,
  BlogIconRegular,
  BlogIconSolid,
  BlogIconThin,
  BlueberriesIconLight,
  BlueberriesIconRegular,
  BlueberriesIconSolid,
  BlueberriesIconThin,
  BluetoothIconLight,
  BluetoothIconRegular,
  BluetoothIconSolid,
  BluetoothIconThin,
  BoldIconLight,
  BoldIconRegular,
  BoldIconSolid,
  BoldIconThin,
  BoltIconLight,
  BoltIconRegular,
  BoltIconSolid,
  BoltIconThin,
  BoltAutoIconLight,
  BoltAutoIconRegular,
  BoltAutoIconSolid,
  BoltAutoIconThin,
  BoltLightningIconLight,
  BoltLightningIconRegular,
  BoltLightningIconSolid,
  BoltLightningIconThin,
  BoltSlashIconLight,
  BoltSlashIconRegular,
  BoltSlashIconSolid,
  BoltSlashIconThin,
  BombIconLight,
  BombIconRegular,
  BombIconSolid,
  BombIconThin,
  BoneIconLight,
  BoneIconRegular,
  BoneIconSolid,
  BoneIconThin,
  BoneBreakIconLight,
  BoneBreakIconRegular,
  BoneBreakIconSolid,
  BoneBreakIconThin,
  BongIconLight,
  BongIconRegular,
  BongIconSolid,
  BongIconThin,
  BookIconLight,
  BookIconRegular,
  BookIconSolid,
  BookIconThin,
  BookAltIconLight,
  BookAltIconRegular,
  BookAltIconSolid,
  BookAltIconThin,
  BookArrowRightIconLight,
  BookArrowRightIconRegular,
  BookArrowRightIconSolid,
  BookArrowRightIconThin,
  BookArrowUpIconLight,
  BookArrowUpIconRegular,
  BookArrowUpIconSolid,
  BookArrowUpIconThin,
  BookBookmarkIconLight,
  BookBookmarkIconRegular,
  BookBookmarkIconSolid,
  BookBookmarkIconThin,
  BookCircleIconLight,
  BookCircleIconRegular,
  BookCircleIconSolid,
  BookCircleIconThin,
  BookCircleArrowRightIconLight,
  BookCircleArrowRightIconRegular,
  BookCircleArrowRightIconSolid,
  BookCircleArrowRightIconThin,
  BookCircleArrowUpIconLight,
  BookCircleArrowUpIconRegular,
  BookCircleArrowUpIconSolid,
  BookCircleArrowUpIconThin,
  BookCopyIconLight,
  BookCopyIconRegular,
  BookCopyIconSolid,
  BookCopyIconThin,
  BookDeadIconLight,
  BookDeadIconRegular,
  BookDeadIconSolid,
  BookDeadIconThin,
  BookFontIconLight,
  BookFontIconRegular,
  BookFontIconSolid,
  BookFontIconThin,
  BookHeartIconLight,
  BookHeartIconRegular,
  BookHeartIconSolid,
  BookHeartIconThin,
  BookJournalWhillsIconLight,
  BookJournalWhillsIconRegular,
  BookJournalWhillsIconSolid,
  BookJournalWhillsIconThin,
  BookLawIconLight,
  BookLawIconRegular,
  BookLawIconSolid,
  BookLawIconThin,
  BookMedicalIconLight,
  BookMedicalIconRegular,
  BookMedicalIconSolid,
  BookMedicalIconThin,
  BookOpenIconLight,
  BookOpenIconRegular,
  BookOpenIconSolid,
  BookOpenIconThin,
  BookOpenAltIconLight,
  BookOpenAltIconRegular,
  BookOpenAltIconSolid,
  BookOpenAltIconThin,
  BookOpenLinesIconLight,
  BookOpenLinesIconRegular,
  BookOpenLinesIconSolid,
  BookOpenLinesIconThin,
  BookOpenReaderIconLight,
  BookOpenReaderIconRegular,
  BookOpenReaderIconSolid,
  BookOpenReaderIconThin,
  BookQuranIconLight,
  BookQuranIconRegular,
  BookQuranIconSolid,
  BookQuranIconThin,
  BookSparklesIconLight,
  BookSparklesIconRegular,
  BookSparklesIconSolid,
  BookSparklesIconThin,
  BookSpineIconLight,
  BookSpineIconRegular,
  BookSpineIconSolid,
  BookSpineIconThin,
  BookTanakhIconLight,
  BookTanakhIconRegular,
  BookTanakhIconSolid,
  BookTanakhIconThin,
  BookUserIconLight,
  BookUserIconRegular,
  BookUserIconSolid,
  BookUserIconThin,
  BookmarkIconLight,
  BookmarkIconRegular,
  BookmarkIconSolid,
  BookmarkIconThin,
  BookmarkCircleIconLight,
  BookmarkCircleIconRegular,
  BookmarkCircleIconSolid,
  BookmarkCircleIconThin,
  BookmarkPlusIconLight,
  BookmarkPlusIconRegular,
  BookmarkPlusIconSolid,
  BookmarkPlusIconThin,
  BookmarkSlashIconLight,
  BookmarkSlashIconRegular,
  BookmarkSlashIconSolid,
  BookmarkSlashIconThin,
  BooksIconLight,
  BooksIconRegular,
  BooksIconSolid,
  BooksIconThin,
  BooksMedicalIconLight,
  BooksMedicalIconRegular,
  BooksMedicalIconSolid,
  BooksMedicalIconThin,
  BoomboxIconLight,
  BoomboxIconRegular,
  BoomboxIconSolid,
  BoomboxIconThin,
  BootIconLight,
  BootIconRegular,
  BootIconSolid,
  BootIconThin,
  BootHeeledIconLight,
  BootHeeledIconRegular,
  BootHeeledIconSolid,
  BootHeeledIconThin,
  BoothCurtainIconLight,
  BoothCurtainIconRegular,
  BoothCurtainIconSolid,
  BoothCurtainIconThin,
  BorderAllIconLight,
  BorderAllIconRegular,
  BorderAllIconSolid,
  BorderAllIconThin,
  BorderBottomIconLight,
  BorderBottomIconRegular,
  BorderBottomIconSolid,
  BorderBottomIconThin,
  BorderBottomRightIconLight,
  BorderBottomRightIconRegular,
  BorderBottomRightIconSolid,
  BorderBottomRightIconThin,
  BorderCenterHIconLight,
  BorderCenterHIconRegular,
  BorderCenterHIconSolid,
  BorderCenterHIconThin,
  BorderCenterVIconLight,
  BorderCenterVIconRegular,
  BorderCenterVIconSolid,
  BorderCenterVIconThin,
  BorderInnerIconLight,
  BorderInnerIconRegular,
  BorderInnerIconSolid,
  BorderInnerIconThin,
  BorderLeftIconLight,
  BorderLeftIconRegular,
  BorderLeftIconSolid,
  BorderLeftIconThin,
  BorderNoneIconLight,
  BorderNoneIconRegular,
  BorderNoneIconSolid,
  BorderNoneIconThin,
  BorderOuterIconLight,
  BorderOuterIconRegular,
  BorderOuterIconSolid,
  BorderOuterIconThin,
  BorderRightIconLight,
  BorderRightIconRegular,
  BorderRightIconSolid,
  BorderRightIconThin,
  BorderStyleIconLight,
  BorderStyleIconRegular,
  BorderStyleIconSolid,
  BorderStyleIconThin,
  BorderTopIconLight,
  BorderTopIconRegular,
  BorderTopIconSolid,
  BorderTopIconThin,
  BoreHoleIconLight,
  BoreHoleIconRegular,
  BoreHoleIconSolid,
  BoreHoleIconThin,
  BottleBabyIconLight,
  BottleBabyIconRegular,
  BottleBabyIconSolid,
  BottleBabyIconThin,
  BottleDropletIconLight,
  BottleDropletIconRegular,
  BottleDropletIconSolid,
  BottleDropletIconThin,
  BottleWaterIconLight,
  BottleWaterIconRegular,
  BottleWaterIconSolid,
  BottleWaterIconThin,
  BowArcheryIconLight,
  BowArcheryIconRegular,
  BowArcheryIconSolid,
  BowArcheryIconThin,
  BowArrowIconLight,
  BowArrowIconRegular,
  BowArrowIconSolid,
  BowArrowIconThin,
  BowlChopsticksIconLight,
  BowlChopsticksIconRegular,
  BowlChopsticksIconSolid,
  BowlChopsticksIconThin,
  BowlChopsticksNoodlesIconLight,
  BowlChopsticksNoodlesIconRegular,
  BowlChopsticksNoodlesIconSolid,
  BowlChopsticksNoodlesIconThin,
  BowlFoodIconLight,
  BowlFoodIconRegular,
  BowlFoodIconSolid,
  BowlFoodIconThin,
  BowlHotIconLight,
  BowlHotIconRegular,
  BowlHotIconSolid,
  BowlHotIconThin,
  BowlRiceIconLight,
  BowlRiceIconRegular,
  BowlRiceIconSolid,
  BowlRiceIconThin,
  BowlSaladIconLight,
  BowlSaladIconRegular,
  BowlSaladIconSolid,
  BowlSaladIconThin,
  BowlScoopIconLight,
  BowlScoopIconRegular,
  BowlScoopIconSolid,
  BowlScoopIconThin,
  BowlScoopsIconLight,
  BowlScoopsIconRegular,
  BowlScoopsIconSolid,
  BowlScoopsIconThin,
  BowlSoftServeIconLight,
  BowlSoftServeIconRegular,
  BowlSoftServeIconSolid,
  BowlSoftServeIconThin,
  BowlSpoonIconLight,
  BowlSpoonIconRegular,
  BowlSpoonIconSolid,
  BowlSpoonIconThin,
  BowlingBallIconLight,
  BowlingBallIconRegular,
  BowlingBallIconSolid,
  BowlingBallIconThin,
  BowlingBallPinIconLight,
  BowlingBallPinIconRegular,
  BowlingBallPinIconSolid,
  BowlingBallPinIconThin,
  BowlingPinsIconLight,
  BowlingPinsIconRegular,
  BowlingPinsIconSolid,
  BowlingPinsIconThin,
  BoxIconLight,
  BoxIconRegular,
  BoxIconSolid,
  BoxIconThin,
  BoxAltIconLight,
  BoxAltIconRegular,
  BoxAltIconSolid,
  BoxAltIconThin,
  BoxArrowDownIconLight,
  BoxArrowDownIconRegular,
  BoxArrowDownIconSolid,
  BoxArrowDownIconThin,
  BoxArrowDownArrowUpIconLight,
  BoxArrowDownArrowUpIconRegular,
  BoxArrowDownArrowUpIconSolid,
  BoxArrowDownArrowUpIconThin,
  BoxArrowDownMagnifyingGlassIconLight,
  BoxArrowDownMagnifyingGlassIconRegular,
  BoxArrowDownMagnifyingGlassIconSolid,
  BoxArrowDownMagnifyingGlassIconThin,
  BoxArrowUpIconLight,
  BoxArrowUpIconRegular,
  BoxArrowUpIconSolid,
  BoxArrowUpIconThin,
  BoxBallotIconLight,
  BoxBallotIconRegular,
  BoxBallotIconSolid,
  BoxBallotIconThin,
  BoxCheckIconLight,
  BoxCheckIconRegular,
  BoxCheckIconSolid,
  BoxCheckIconThin,
  BoxCircleCheckIconLight,
  BoxCircleCheckIconRegular,
  BoxCircleCheckIconSolid,
  BoxCircleCheckIconThin,
  BoxDollarIconLight,
  BoxDollarIconRegular,
  BoxDollarIconSolid,
  BoxDollarIconThin,
  BoxFragileIconLight,
  BoxFragileIconRegular,
  BoxFragileIconSolid,
  BoxFragileIconThin,
  BoxFullIconLight,
  BoxFullIconRegular,
  BoxFullIconSolid,
  BoxFullIconThin,
  BoxHeartIconLight,
  BoxHeartIconRegular,
  BoxHeartIconSolid,
  BoxHeartIconThin,
  BoxIsometricIconLight,
  BoxIsometricIconRegular,
  BoxIsometricIconSolid,
  BoxIsometricIconThin,
  BoxIsometricTapeIconLight,
  BoxIsometricTapeIconRegular,
  BoxIsometricTapeIconSolid,
  BoxIsometricTapeIconThin,
  BoxMagnifyingGlassIconLight,
  BoxMagnifyingGlassIconRegular,
  BoxMagnifyingGlassIconSolid,
  BoxMagnifyingGlassIconThin,
  BoxOpenIconLight,
  BoxOpenIconRegular,
  BoxOpenIconSolid,
  BoxOpenIconThin,
  BoxTissueIconLight,
  BoxTissueIconRegular,
  BoxTissueIconSolid,
  BoxTissueIconThin,
  BoxUpIconLight,
  BoxUpIconRegular,
  BoxUpIconSolid,
  BoxUpIconThin,
  BoxesIconLight,
  BoxesIconRegular,
  BoxesIconSolid,
  BoxesIconThin,
  BoxesPackingIconLight,
  BoxesPackingIconRegular,
  BoxesPackingIconSolid,
  BoxesPackingIconThin,
  BoxingGloveIconLight,
  BoxingGloveIconRegular,
  BoxingGloveIconSolid,
  BoxingGloveIconThin,
  BraIconLight,
  BraIconRegular,
  BraIconSolid,
  BraIconThin,
  BracketIconLight,
  BracketIconRegular,
  BracketIconSolid,
  BracketIconThin,
  BracketCurlyIconLight,
  BracketCurlyIconRegular,
  BracketCurlyIconSolid,
  BracketCurlyIconThin,
  BracketCurlyRightIconLight,
  BracketCurlyRightIconRegular,
  BracketCurlyRightIconSolid,
  BracketCurlyRightIconThin,
  BracketRoundIconLight,
  BracketRoundIconRegular,
  BracketRoundIconSolid,
  BracketRoundIconThin,
  BracketRoundRightIconLight,
  BracketRoundRightIconRegular,
  BracketRoundRightIconSolid,
  BracketRoundRightIconThin,
  BracketSquareRightIconLight,
  BracketSquareRightIconRegular,
  BracketSquareRightIconSolid,
  BracketSquareRightIconThin,
  BracketsIconLight,
  BracketsIconRegular,
  BracketsIconSolid,
  BracketsIconThin,
  BracketsCurlyIconLight,
  BracketsCurlyIconRegular,
  BracketsCurlyIconSolid,
  BracketsCurlyIconThin,
  BracketsRoundIconLight,
  BracketsRoundIconRegular,
  BracketsRoundIconSolid,
  BracketsRoundIconThin,
  BrailleIconLight,
  BrailleIconRegular,
  BrailleIconSolid,
  BrailleIconThin,
  BrainIconLight,
  BrainIconRegular,
  BrainIconSolid,
  BrainIconThin,
  BrainArrowCurvedRightIconLight,
  BrainArrowCurvedRightIconRegular,
  BrainArrowCurvedRightIconSolid,
  BrainArrowCurvedRightIconThin,
  BrainCircuitIconLight,
  BrainCircuitIconRegular,
  BrainCircuitIconSolid,
  BrainCircuitIconThin,
  BrakeWarningIconLight,
  BrakeWarningIconRegular,
  BrakeWarningIconSolid,
  BrakeWarningIconThin,
  BrazilianRealSignIconLight,
  BrazilianRealSignIconRegular,
  BrazilianRealSignIconSolid,
  BrazilianRealSignIconThin,
  BreadLoafIconLight,
  BreadLoafIconRegular,
  BreadLoafIconSolid,
  BreadLoafIconThin,
  BreadSliceIconLight,
  BreadSliceIconRegular,
  BreadSliceIconSolid,
  BreadSliceIconThin,
  BreadSliceButterIconLight,
  BreadSliceButterIconRegular,
  BreadSliceButterIconSolid,
  BreadSliceButterIconThin,
  BridgeIconLight,
  BridgeIconRegular,
  BridgeIconSolid,
  BridgeIconThin,
  BridgeCircleCheckIconLight,
  BridgeCircleCheckIconRegular,
  BridgeCircleCheckIconSolid,
  BridgeCircleCheckIconThin,
  BridgeCircleExclamationIconLight,
  BridgeCircleExclamationIconRegular,
  BridgeCircleExclamationIconSolid,
  BridgeCircleExclamationIconThin,
  BridgeCircleXmarkIconLight,
  BridgeCircleXmarkIconRegular,
  BridgeCircleXmarkIconSolid,
  BridgeCircleXmarkIconThin,
  BridgeLockIconLight,
  BridgeLockIconRegular,
  BridgeLockIconSolid,
  BridgeLockIconThin,
  BridgeSuspensionIconLight,
  BridgeSuspensionIconRegular,
  BridgeSuspensionIconSolid,
  BridgeSuspensionIconThin,
  BridgeWaterIconLight,
  BridgeWaterIconRegular,
  BridgeWaterIconSolid,
  BridgeWaterIconThin,
  BriefcaseIconLight,
  BriefcaseIconRegular,
  BriefcaseIconSolid,
  BriefcaseIconThin,
  BriefcaseArrowRightIconLight,
  BriefcaseArrowRightIconRegular,
  BriefcaseArrowRightIconSolid,
  BriefcaseArrowRightIconThin,
  BriefcaseBlankIconLight,
  BriefcaseBlankIconRegular,
  BriefcaseBlankIconSolid,
  BriefcaseBlankIconThin,
  BriefcaseClockIconLight,
  BriefcaseClockIconRegular,
  BriefcaseClockIconSolid,
  BriefcaseClockIconThin,
  BriefcaseMedicalIconLight,
  BriefcaseMedicalIconRegular,
  BriefcaseMedicalIconSolid,
  BriefcaseMedicalIconThin,
  BriefsIconLight,
  BriefsIconRegular,
  BriefsIconSolid,
  BriefsIconThin,
  BrightnessIconLight,
  BrightnessIconRegular,
  BrightnessIconSolid,
  BrightnessIconThin,
  BrightnessLowIconLight,
  BrightnessLowIconRegular,
  BrightnessLowIconSolid,
  BrightnessLowIconThin,
  BringForwardIconLight,
  BringForwardIconRegular,
  BringForwardIconSolid,
  BringForwardIconThin,
  BringFrontIconLight,
  BringFrontIconRegular,
  BringFrontIconSolid,
  BringFrontIconThin,
  BroadcastTowerIconLight,
  BroadcastTowerIconRegular,
  BroadcastTowerIconSolid,
  BroadcastTowerIconThin,
  BroccoliIconLight,
  BroccoliIconRegular,
  BroccoliIconSolid,
  BroccoliIconThin,
  BroomIconLight,
  BroomIconRegular,
  BroomIconSolid,
  BroomIconThin,
  BroomBallIconLight,
  BroomBallIconRegular,
  BroomBallIconSolid,
  BroomBallIconThin,
  BroomWideIconLight,
  BroomWideIconRegular,
  BroomWideIconSolid,
  BroomWideIconThin,
  BrowserIconLight,
  BrowserIconRegular,
  BrowserIconSolid,
  BrowserIconThin,
  BrowsersIconLight,
  BrowsersIconRegular,
  BrowsersIconSolid,
  BrowsersIconThin,
  BrushIconLight,
  BrushIconRegular,
  BrushIconSolid,
  BrushIconThin,
  BucketIconLight,
  BucketIconRegular,
  BucketIconSolid,
  BucketIconThin,
  BugIconLight,
  BugIconRegular,
  BugIconSolid,
  BugIconThin,
  BugSlashIconLight,
  BugSlashIconRegular,
  BugSlashIconSolid,
  BugSlashIconThin,
  BugsIconLight,
  BugsIconRegular,
  BugsIconSolid,
  BugsIconThin,
  BuildingIconLight,
  BuildingIconRegular,
  BuildingIconSolid,
  BuildingIconThin,
  BuildingCircleArrowRightIconLight,
  BuildingCircleArrowRightIconRegular,
  BuildingCircleArrowRightIconSolid,
  BuildingCircleArrowRightIconThin,
  BuildingCircleCheckIconLight,
  BuildingCircleCheckIconRegular,
  BuildingCircleCheckIconSolid,
  BuildingCircleCheckIconThin,
  BuildingCircleExclamationIconLight,
  BuildingCircleExclamationIconRegular,
  BuildingCircleExclamationIconSolid,
  BuildingCircleExclamationIconThin,
  BuildingCircleXmarkIconLight,
  BuildingCircleXmarkIconRegular,
  BuildingCircleXmarkIconSolid,
  BuildingCircleXmarkIconThin,
  BuildingFlagIconLight,
  BuildingFlagIconRegular,
  BuildingFlagIconSolid,
  BuildingFlagIconThin,
  BuildingLockIconLight,
  BuildingLockIconRegular,
  BuildingLockIconSolid,
  BuildingLockIconThin,
  BuildingMagnifyingGlassIconLight,
  BuildingMagnifyingGlassIconRegular,
  BuildingMagnifyingGlassIconSolid,
  BuildingMagnifyingGlassIconThin,
  BuildingMemoIconLight,
  BuildingMemoIconRegular,
  BuildingMemoIconSolid,
  BuildingMemoIconThin,
  BuildingNgoIconLight,
  BuildingNgoIconRegular,
  BuildingNgoIconSolid,
  BuildingNgoIconThin,
  BuildingShieldIconLight,
  BuildingShieldIconRegular,
  BuildingShieldIconSolid,
  BuildingShieldIconThin,
  BuildingUnIconLight,
  BuildingUnIconRegular,
  BuildingUnIconSolid,
  BuildingUnIconThin,
  BuildingUserIconLight,
  BuildingUserIconRegular,
  BuildingUserIconSolid,
  BuildingUserIconThin,
  BuildingWheatIconLight,
  BuildingWheatIconRegular,
  BuildingWheatIconSolid,
  BuildingWheatIconThin,
  BuildingsIconLight,
  BuildingsIconRegular,
  BuildingsIconSolid,
  BuildingsIconThin,
  BulldozerIconLight,
  BulldozerIconRegular,
  BulldozerIconSolid,
  BulldozerIconThin,
  BullhornIconLight,
  BullhornIconRegular,
  BullhornIconSolid,
  BullhornIconThin,
  BullseyeIconLight,
  BullseyeIconRegular,
  BullseyeIconSolid,
  BullseyeIconThin,
  BullseyeArrowIconLight,
  BullseyeArrowIconRegular,
  BullseyeArrowIconSolid,
  BullseyeArrowIconThin,
  BullseyePointerIconLight,
  BullseyePointerIconRegular,
  BullseyePointerIconSolid,
  BullseyePointerIconThin,
  BuoyIconLight,
  BuoyIconRegular,
  BuoyIconSolid,
  BuoyIconThin,
  BuoyMooringIconLight,
  BuoyMooringIconRegular,
  BuoyMooringIconSolid,
  BuoyMooringIconThin,
  BurgerIconLight,
  BurgerIconRegular,
  BurgerIconSolid,
  BurgerIconThin,
  BurgerCheeseIconLight,
  BurgerCheeseIconRegular,
  BurgerCheeseIconSolid,
  BurgerCheeseIconThin,
  BurgerFriesIconLight,
  BurgerFriesIconRegular,
  BurgerFriesIconSolid,
  BurgerFriesIconThin,
  BurgerGlassIconLight,
  BurgerGlassIconRegular,
  BurgerGlassIconSolid,
  BurgerGlassIconThin,
  BurgerLettuceIconLight,
  BurgerLettuceIconRegular,
  BurgerLettuceIconSolid,
  BurgerLettuceIconThin,
  BurgerSodaIconLight,
  BurgerSodaIconRegular,
  BurgerSodaIconSolid,
  BurgerSodaIconThin,
  BurnIconLight,
  BurnIconRegular,
  BurnIconSolid,
  BurnIconThin,
  BurritoIconLight,
  BurritoIconRegular,
  BurritoIconSolid,
  BurritoIconThin,
  BurstIconLight,
  BurstIconRegular,
  BurstIconSolid,
  BurstIconThin,
  BurstNewIconLight,
  BurstNewIconRegular,
  BurstNewIconSolid,
  BurstNewIconThin,
  BusIconLight,
  BusIconRegular,
  BusIconSolid,
  BusIconThin,
  BusAltIconLight,
  BusAltIconRegular,
  BusAltIconSolid,
  BusAltIconThin,
  BusSchoolIconLight,
  BusSchoolIconRegular,
  BusSchoolIconSolid,
  BusSchoolIconThin,
  BusSideIconLight,
  BusSideIconRegular,
  BusSideIconSolid,
  BusSideIconThin,
  BusStopIconLight,
  BusStopIconRegular,
  BusStopIconSolid,
  BusStopIconThin,
  BusinessFrontIconLight,
  BusinessFrontIconRegular,
  BusinessFrontIconSolid,
  BusinessFrontIconThin,
  ButterIconLight,
  ButterIconRegular,
  ButterIconSolid,
  ButterIconThin,
  ButterflyIconLight,
  ButterflyIconRegular,
  ButterflyIconSolid,
  ButterflyIconThin,
} from "../../../icons/static/classic/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BVariants = {
  "light": BIconLight,
  "regular": BIconRegular,
  "solid": BIconSolid,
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
  "light": BabyIconLight,
  "regular": BabyIconRegular,
  "solid": BabyIconSolid,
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
  "light": BabyCarriageIconLight,
  "regular": BabyCarriageIconRegular,
  "solid": BabyCarriageIconSolid,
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
  "light": BackpackIconLight,
  "regular": BackpackIconRegular,
  "solid": BackpackIconSolid,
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
  "light": BackspaceIconLight,
  "regular": BackspaceIconRegular,
  "solid": BackspaceIconSolid,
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
  "light": BackwardIconLight,
  "regular": BackwardIconRegular,
  "solid": BackwardIconSolid,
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
  "light": BackwardFastIconLight,
  "regular": BackwardFastIconRegular,
  "solid": BackwardFastIconSolid,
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
  "light": BackwardStepIconLight,
  "regular": BackwardStepIconRegular,
  "solid": BackwardStepIconSolid,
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
  "light": BaconIconLight,
  "regular": BaconIconRegular,
  "solid": BaconIconSolid,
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
  "light": BacteriaIconLight,
  "regular": BacteriaIconRegular,
  "solid": BacteriaIconSolid,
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
  "light": BacteriumIconLight,
  "regular": BacteriumIconRegular,
  "solid": BacteriumIconSolid,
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
  "solid": BadgeIconSolid,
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
  "light": BadgeCheckIconLight,
  "regular": BadgeCheckIconRegular,
  "solid": BadgeCheckIconSolid,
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
  "light": BadgeDollarIconLight,
  "regular": BadgeDollarIconRegular,
  "solid": BadgeDollarIconSolid,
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
  "light": BadgePercentIconLight,
  "regular": BadgePercentIconRegular,
  "solid": BadgePercentIconSolid,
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
  "light": BadgeSheriffIconLight,
  "regular": BadgeSheriffIconRegular,
  "solid": BadgeSheriffIconSolid,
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
  "light": BadgerHoneyIconLight,
  "regular": BadgerHoneyIconRegular,
  "solid": BadgerHoneyIconSolid,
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
  "light": BadmintonIconLight,
  "regular": BadmintonIconRegular,
  "solid": BadmintonIconSolid,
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
  "light": BagSeedlingIconLight,
  "regular": BagSeedlingIconRegular,
  "solid": BagSeedlingIconSolid,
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
  "light": BagShoppingIconLight,
  "regular": BagShoppingIconRegular,
  "solid": BagShoppingIconSolid,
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
  "light": BagShoppingMinusIconLight,
  "regular": BagShoppingMinusIconRegular,
  "solid": BagShoppingMinusIconSolid,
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
  "light": BagShoppingPlusIconLight,
  "regular": BagShoppingPlusIconRegular,
  "solid": BagShoppingPlusIconSolid,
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
  "light": BagelIconLight,
  "regular": BagelIconRegular,
  "solid": BagelIconSolid,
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
  "light": BagsShoppingIconLight,
  "regular": BagsShoppingIconRegular,
  "solid": BagsShoppingIconSolid,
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
  "light": BaguetteIconLight,
  "regular": BaguetteIconRegular,
  "solid": BaguetteIconSolid,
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
  "light": BahaiIconLight,
  "regular": BahaiIconRegular,
  "solid": BahaiIconSolid,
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
  "light": BahtSignIconLight,
  "regular": BahtSignIconRegular,
  "solid": BahtSignIconSolid,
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
  "light": BalanceScaleIconLight,
  "regular": BalanceScaleIconRegular,
  "solid": BalanceScaleIconSolid,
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
  "light": BalanceScaleLeftIconLight,
  "regular": BalanceScaleLeftIconRegular,
  "solid": BalanceScaleLeftIconSolid,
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
  "light": BalanceScaleRightIconLight,
  "regular": BalanceScaleRightIconRegular,
  "solid": BalanceScaleRightIconSolid,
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
  "light": BallPileIconLight,
  "regular": BallPileIconRegular,
  "solid": BallPileIconSolid,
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
  "light": BallYarnIconLight,
  "regular": BallYarnIconRegular,
  "solid": BallYarnIconSolid,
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
  "light": BalloonIconLight,
  "regular": BalloonIconRegular,
  "solid": BalloonIconSolid,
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
  "light": BalloonsIconLight,
  "regular": BalloonsIconRegular,
  "solid": BalloonsIconSolid,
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
  "light": BallotIconLight,
  "regular": BallotIconRegular,
  "solid": BallotIconSolid,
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
  "light": BallotCheckIconLight,
  "regular": BallotCheckIconRegular,
  "solid": BallotCheckIconSolid,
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
  "light": BanIconLight,
  "regular": BanIconRegular,
  "solid": BanIconSolid,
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
  "light": BanBugIconLight,
  "regular": BanBugIconRegular,
  "solid": BanBugIconSolid,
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
  "light": BanParkingIconLight,
  "regular": BanParkingIconRegular,
  "solid": BanParkingIconSolid,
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
  "light": BanSmokingIconLight,
  "regular": BanSmokingIconRegular,
  "solid": BanSmokingIconSolid,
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
  "light": BananaIconLight,
  "regular": BananaIconRegular,
  "solid": BananaIconSolid,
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
  "light": BandAidIconLight,
  "regular": BandAidIconRegular,
  "solid": BandAidIconSolid,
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
  "light": BangladeshiTakaSignIconLight,
  "regular": BangladeshiTakaSignIconRegular,
  "solid": BangladeshiTakaSignIconSolid,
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
  "light": BanjoIconLight,
  "regular": BanjoIconRegular,
  "solid": BanjoIconSolid,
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
  "light": BankIconLight,
  "regular": BankIconRegular,
  "solid": BankIconSolid,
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
  "light": BarChartIconLight,
  "regular": BarChartIconRegular,
  "solid": BarChartIconSolid,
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
  "light": BarProgressIconLight,
  "regular": BarProgressIconRegular,
  "solid": BarProgressIconSolid,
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
  "solid": BarProgressEmptyIconSolid,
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
  "light": BarProgressFullIconLight,
  "regular": BarProgressFullIconRegular,
  "solid": BarProgressFullIconSolid,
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
  "light": BarProgressHalfIconLight,
  "regular": BarProgressHalfIconRegular,
  "solid": BarProgressHalfIconSolid,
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
  "light": BarProgressQuarterIconLight,
  "regular": BarProgressQuarterIconRegular,
  "solid": BarProgressQuarterIconSolid,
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
  "light": BarProgressThreeQuartersIconLight,
  "regular": BarProgressThreeQuartersIconRegular,
  "solid": BarProgressThreeQuartersIconSolid,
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
  "light": BarcodeIconLight,
  "regular": BarcodeIconRegular,
  "solid": BarcodeIconSolid,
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
  "light": BarcodeAltIconLight,
  "regular": BarcodeAltIconRegular,
  "solid": BarcodeAltIconSolid,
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
  "light": BarcodeReadIconLight,
  "regular": BarcodeReadIconRegular,
  "solid": BarcodeReadIconSolid,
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
  "light": BarcodeScanIconLight,
  "regular": BarcodeScanIconRegular,
  "solid": BarcodeScanIconSolid,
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
  "light": BarnIconLight,
  "regular": BarnIconRegular,
  "solid": BarnIconSolid,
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
  "light": BarnSiloIconLight,
  "regular": BarnSiloIconRegular,
  "solid": BarnSiloIconSolid,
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
  "light": BarsIconLight,
  "regular": BarsIconRegular,
  "solid": BarsIconSolid,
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
  "light": BarsFilterIconLight,
  "regular": BarsFilterIconRegular,
  "solid": BarsFilterIconSolid,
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
  "light": BarsProgressIconLight,
  "regular": BarsProgressIconRegular,
  "solid": BarsProgressIconSolid,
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
  "light": BarsSortIconLight,
  "regular": BarsSortIconRegular,
  "solid": BarsSortIconSolid,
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
  "light": BarsStaggeredIconLight,
  "regular": BarsStaggeredIconRegular,
  "solid": BarsStaggeredIconSolid,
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
  "light": BaseballIconLight,
  "regular": BaseballIconRegular,
  "solid": BaseballIconSolid,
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
  "light": BaseballBatIconLight,
  "regular": BaseballBatIconRegular,
  "solid": BaseballBatIconSolid,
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
  "light": BaseballBatBallIconLight,
  "regular": BaseballBatBallIconRegular,
  "solid": BaseballBatBallIconSolid,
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
  "light": BasketShoppingIconLight,
  "regular": BasketShoppingIconRegular,
  "solid": BasketShoppingIconSolid,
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
  "light": BasketShoppingMinusIconLight,
  "regular": BasketShoppingMinusIconRegular,
  "solid": BasketShoppingMinusIconSolid,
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
  "light": BasketShoppingPlusIconLight,
  "regular": BasketShoppingPlusIconRegular,
  "solid": BasketShoppingPlusIconSolid,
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
  "light": BasketShoppingSimpleIconLight,
  "regular": BasketShoppingSimpleIconRegular,
  "solid": BasketShoppingSimpleIconSolid,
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
  "light": BasketballIconLight,
  "regular": BasketballIconRegular,
  "solid": BasketballIconSolid,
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
  "light": BasketballHoopIconLight,
  "regular": BasketballHoopIconRegular,
  "solid": BasketballHoopIconSolid,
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
  "light": BatIconLight,
  "regular": BatIconRegular,
  "solid": BatIconSolid,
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
  "light": BathIconLight,
  "regular": BathIconRegular,
  "solid": BathIconSolid,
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
  "light": BatteryIconLight,
  "regular": BatteryIconRegular,
  "solid": BatteryIconSolid,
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
  "solid": Battery0IconSolid,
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
  "light": Battery1IconLight,
  "regular": Battery1IconRegular,
  "solid": Battery1IconSolid,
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
  "light": Battery2IconLight,
  "regular": Battery2IconRegular,
  "solid": Battery2IconSolid,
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
  "light": Battery3IconLight,
  "regular": Battery3IconRegular,
  "solid": Battery3IconSolid,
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
  "light": Battery4IconLight,
  "regular": Battery4IconRegular,
  "solid": Battery4IconSolid,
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
  "light": BatteryBoltIconLight,
  "regular": BatteryBoltIconRegular,
  "solid": BatteryBoltIconSolid,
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
  "light": BatteryCarIconLight,
  "regular": BatteryCarIconRegular,
  "solid": BatteryCarIconSolid,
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
  "light": BatteryExclamationIconLight,
  "regular": BatteryExclamationIconRegular,
  "solid": BatteryExclamationIconSolid,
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
  "light": BatterySlashIconLight,
  "regular": BatterySlashIconRegular,
  "solid": BatterySlashIconSolid,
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
  "light": BedIconLight,
  "regular": BedIconRegular,
  "solid": BedIconSolid,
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
  "light": BedAltIconLight,
  "regular": BedAltIconRegular,
  "solid": BedAltIconSolid,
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
  "light": BedBunkIconLight,
  "regular": BedBunkIconRegular,
  "solid": BedBunkIconSolid,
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
  "light": BedEmptyIconLight,
  "regular": BedEmptyIconRegular,
  "solid": BedEmptyIconSolid,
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
  "light": BedPulseIconLight,
  "regular": BedPulseIconRegular,
  "solid": BedPulseIconSolid,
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
  "light": BeeIconLight,
  "regular": BeeIconRegular,
  "solid": BeeIconSolid,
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
  "light": BeerIconLight,
  "regular": BeerIconRegular,
  "solid": BeerIconSolid,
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
  "light": BeerFoamIconLight,
  "regular": BeerFoamIconRegular,
  "solid": BeerFoamIconSolid,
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
  "light": BellIconLight,
  "regular": BellIconRegular,
  "solid": BellIconSolid,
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
  "light": BellConciergeIconLight,
  "regular": BellConciergeIconRegular,
  "solid": BellConciergeIconSolid,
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
  "light": BellExclamationIconLight,
  "regular": BellExclamationIconRegular,
  "solid": BellExclamationIconSolid,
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
  "light": BellOnIconLight,
  "regular": BellOnIconRegular,
  "solid": BellOnIconSolid,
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
  "light": BellPlusIconLight,
  "regular": BellPlusIconRegular,
  "solid": BellPlusIconSolid,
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
  "light": BellRingIconLight,
  "regular": BellRingIconRegular,
  "solid": BellRingIconSolid,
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
  "light": BellSchoolIconLight,
  "regular": BellSchoolIconRegular,
  "solid": BellSchoolIconSolid,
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
  "light": BellSchoolSlashIconLight,
  "regular": BellSchoolSlashIconRegular,
  "solid": BellSchoolSlashIconSolid,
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
  "light": BellSlashIconLight,
  "regular": BellSlashIconRegular,
  "solid": BellSlashIconSolid,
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
  "light": BellsIconLight,
  "regular": BellsIconRegular,
  "solid": BellsIconSolid,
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
  "light": BenchTreeIconLight,
  "regular": BenchTreeIconRegular,
  "solid": BenchTreeIconSolid,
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
  "light": BetamaxIconLight,
  "regular": BetamaxIconRegular,
  "solid": BetamaxIconSolid,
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
  "light": BezierCurveIconLight,
  "regular": BezierCurveIconRegular,
  "solid": BezierCurveIconSolid,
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
  "light": BibleIconLight,
  "regular": BibleIconRegular,
  "solid": BibleIconSolid,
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
  "light": BicepIconLight,
  "regular": BicepIconRegular,
  "solid": BicepIconSolid,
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
  "light": BicycleIconLight,
  "regular": BicycleIconRegular,
  "solid": BicycleIconSolid,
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
  "light": BikingIconLight,
  "regular": BikingIconRegular,
  "solid": BikingIconSolid,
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
  "light": BikingMountainIconLight,
  "regular": BikingMountainIconRegular,
  "solid": BikingMountainIconSolid,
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
  "light": BillboardIconLight,
  "regular": BillboardIconRegular,
  "solid": BillboardIconSolid,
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
  "light": BinIconLight,
  "regular": BinIconRegular,
  "solid": BinIconSolid,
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
  "light": BinBottlesIconLight,
  "regular": BinBottlesIconRegular,
  "solid": BinBottlesIconSolid,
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
  "light": BinBottlesRecycleIconLight,
  "regular": BinBottlesRecycleIconRegular,
  "solid": BinBottlesRecycleIconSolid,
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
  "light": BinRecycleIconLight,
  "regular": BinRecycleIconRegular,
  "solid": BinRecycleIconSolid,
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
  "light": BinaryIconLight,
  "regular": BinaryIconRegular,
  "solid": BinaryIconSolid,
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
  "light": BinaryCircleCheckIconLight,
  "regular": BinaryCircleCheckIconRegular,
  "solid": BinaryCircleCheckIconSolid,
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
  "light": BinaryLockIconLight,
  "regular": BinaryLockIconRegular,
  "solid": BinaryLockIconSolid,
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
  "light": BinarySlashIconLight,
  "regular": BinarySlashIconRegular,
  "solid": BinarySlashIconSolid,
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
  "light": BinocularsIconLight,
  "regular": BinocularsIconRegular,
  "solid": BinocularsIconSolid,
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
  "light": BiohazardIconLight,
  "regular": BiohazardIconRegular,
  "solid": BiohazardIconSolid,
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
  "light": BirdIconLight,
  "regular": BirdIconRegular,
  "solid": BirdIconSolid,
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
  "light": BirthdayCakeIconLight,
  "regular": BirthdayCakeIconRegular,
  "solid": BirthdayCakeIconSolid,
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
  "light": BitcoinSignIconLight,
  "regular": BitcoinSignIconRegular,
  "solid": BitcoinSignIconSolid,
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
  "light": BlackboardIconLight,
  "regular": BlackboardIconRegular,
  "solid": BlackboardIconSolid,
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
  "light": BlanketIconLight,
  "regular": BlanketIconRegular,
  "solid": BlanketIconSolid,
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
  "light": BlanketFireIconLight,
  "regular": BlanketFireIconRegular,
  "solid": BlanketFireIconSolid,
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
  "light": BlenderIconLight,
  "regular": BlenderIconRegular,
  "solid": BlenderIconSolid,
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
  "light": BlenderPhoneIconLight,
  "regular": BlenderPhoneIconRegular,
  "solid": BlenderPhoneIconSolid,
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
  "light": BlindIconLight,
  "regular": BlindIconRegular,
  "solid": BlindIconSolid,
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
  "light": BlindsIconLight,
  "regular": BlindsIconRegular,
  "solid": BlindsIconSolid,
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
  "light": BlindsOpenIconLight,
  "regular": BlindsOpenIconRegular,
  "solid": BlindsOpenIconSolid,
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
  "light": BlindsRaisedIconLight,
  "regular": BlindsRaisedIconRegular,
  "solid": BlindsRaisedIconSolid,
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
  "light": BlockIconLight,
  "regular": BlockIconRegular,
  "solid": BlockIconSolid,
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
  "light": BlockBrickIconLight,
  "regular": BlockBrickIconRegular,
  "solid": BlockBrickIconSolid,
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
  "light": BlockBrickFireIconLight,
  "regular": BlockBrickFireIconRegular,
  "solid": BlockBrickFireIconSolid,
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
  "light": BlockQuestionIconLight,
  "regular": BlockQuestionIconRegular,
  "solid": BlockQuestionIconSolid,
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
  "light": BlockQuoteIconLight,
  "regular": BlockQuoteIconRegular,
  "solid": BlockQuoteIconSolid,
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
  "light": BlogIconLight,
  "regular": BlogIconRegular,
  "solid": BlogIconSolid,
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
  "light": BlueberriesIconLight,
  "regular": BlueberriesIconRegular,
  "solid": BlueberriesIconSolid,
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
  "solid": BluetoothIconSolid,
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
  "solid": BoldIconSolid,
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
  "solid": BoltIconSolid,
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
  "light": BoltAutoIconLight,
  "regular": BoltAutoIconRegular,
  "solid": BoltAutoIconSolid,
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
  "solid": BoltLightningIconSolid,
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
  "light": BoltSlashIconLight,
  "regular": BoltSlashIconRegular,
  "solid": BoltSlashIconSolid,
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
  "light": BombIconLight,
  "regular": BombIconRegular,
  "solid": BombIconSolid,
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
  "solid": BoneIconSolid,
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
  "light": BoneBreakIconLight,
  "regular": BoneBreakIconRegular,
  "solid": BoneBreakIconSolid,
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
  "light": BongIconLight,
  "regular": BongIconRegular,
  "solid": BongIconSolid,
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
  "light": BookIconLight,
  "regular": BookIconRegular,
  "solid": BookIconSolid,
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
  "light": BookAltIconLight,
  "regular": BookAltIconRegular,
  "solid": BookAltIconSolid,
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
  "light": BookArrowRightIconLight,
  "regular": BookArrowRightIconRegular,
  "solid": BookArrowRightIconSolid,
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
  "light": BookArrowUpIconLight,
  "regular": BookArrowUpIconRegular,
  "solid": BookArrowUpIconSolid,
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
  "light": BookBookmarkIconLight,
  "regular": BookBookmarkIconRegular,
  "solid": BookBookmarkIconSolid,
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
  "light": BookCircleIconLight,
  "regular": BookCircleIconRegular,
  "solid": BookCircleIconSolid,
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
  "light": BookCircleArrowRightIconLight,
  "regular": BookCircleArrowRightIconRegular,
  "solid": BookCircleArrowRightIconSolid,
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
  "light": BookCircleArrowUpIconLight,
  "regular": BookCircleArrowUpIconRegular,
  "solid": BookCircleArrowUpIconSolid,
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
  "light": BookCopyIconLight,
  "regular": BookCopyIconRegular,
  "solid": BookCopyIconSolid,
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
  "light": BookDeadIconLight,
  "regular": BookDeadIconRegular,
  "solid": BookDeadIconSolid,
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
  "light": BookFontIconLight,
  "regular": BookFontIconRegular,
  "solid": BookFontIconSolid,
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
  "light": BookHeartIconLight,
  "regular": BookHeartIconRegular,
  "solid": BookHeartIconSolid,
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
  "light": BookJournalWhillsIconLight,
  "regular": BookJournalWhillsIconRegular,
  "solid": BookJournalWhillsIconSolid,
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
  "light": BookLawIconLight,
  "regular": BookLawIconRegular,
  "solid": BookLawIconSolid,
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
  "light": BookMedicalIconLight,
  "regular": BookMedicalIconRegular,
  "solid": BookMedicalIconSolid,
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
  "light": BookOpenIconLight,
  "regular": BookOpenIconRegular,
  "solid": BookOpenIconSolid,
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
  "light": BookOpenAltIconLight,
  "regular": BookOpenAltIconRegular,
  "solid": BookOpenAltIconSolid,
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
  "light": BookOpenLinesIconLight,
  "regular": BookOpenLinesIconRegular,
  "solid": BookOpenLinesIconSolid,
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
  "light": BookOpenReaderIconLight,
  "regular": BookOpenReaderIconRegular,
  "solid": BookOpenReaderIconSolid,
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
  "light": BookQuranIconLight,
  "regular": BookQuranIconRegular,
  "solid": BookQuranIconSolid,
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
  "light": BookSparklesIconLight,
  "regular": BookSparklesIconRegular,
  "solid": BookSparklesIconSolid,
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
  "light": BookSpineIconLight,
  "regular": BookSpineIconRegular,
  "solid": BookSpineIconSolid,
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
  "light": BookTanakhIconLight,
  "regular": BookTanakhIconRegular,
  "solid": BookTanakhIconSolid,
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
  "light": BookUserIconLight,
  "regular": BookUserIconRegular,
  "solid": BookUserIconSolid,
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
  "light": BookmarkIconLight,
  "regular": BookmarkIconRegular,
  "solid": BookmarkIconSolid,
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
  "light": BookmarkCircleIconLight,
  "regular": BookmarkCircleIconRegular,
  "solid": BookmarkCircleIconSolid,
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
  "light": BookmarkPlusIconLight,
  "regular": BookmarkPlusIconRegular,
  "solid": BookmarkPlusIconSolid,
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
  "light": BookmarkSlashIconLight,
  "regular": BookmarkSlashIconRegular,
  "solid": BookmarkSlashIconSolid,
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
  "light": BooksIconLight,
  "regular": BooksIconRegular,
  "solid": BooksIconSolid,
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
  "light": BooksMedicalIconLight,
  "regular": BooksMedicalIconRegular,
  "solid": BooksMedicalIconSolid,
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
  "light": BoomboxIconLight,
  "regular": BoomboxIconRegular,
  "solid": BoomboxIconSolid,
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
  "light": BootIconLight,
  "regular": BootIconRegular,
  "solid": BootIconSolid,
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
  "light": BootHeeledIconLight,
  "regular": BootHeeledIconRegular,
  "solid": BootHeeledIconSolid,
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
  "light": BoothCurtainIconLight,
  "regular": BoothCurtainIconRegular,
  "solid": BoothCurtainIconSolid,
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
  "light": BorderAllIconLight,
  "regular": BorderAllIconRegular,
  "solid": BorderAllIconSolid,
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
  "light": BorderBottomIconLight,
  "regular": BorderBottomIconRegular,
  "solid": BorderBottomIconSolid,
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
  "light": BorderBottomRightIconLight,
  "regular": BorderBottomRightIconRegular,
  "solid": BorderBottomRightIconSolid,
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
  "light": BorderCenterHIconLight,
  "regular": BorderCenterHIconRegular,
  "solid": BorderCenterHIconSolid,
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
  "light": BorderCenterVIconLight,
  "regular": BorderCenterVIconRegular,
  "solid": BorderCenterVIconSolid,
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
  "light": BorderInnerIconLight,
  "regular": BorderInnerIconRegular,
  "solid": BorderInnerIconSolid,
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
  "light": BorderLeftIconLight,
  "regular": BorderLeftIconRegular,
  "solid": BorderLeftIconSolid,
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
  "solid": BorderNoneIconSolid,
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
  "light": BorderOuterIconLight,
  "regular": BorderOuterIconRegular,
  "solid": BorderOuterIconSolid,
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
  "light": BorderRightIconLight,
  "regular": BorderRightIconRegular,
  "solid": BorderRightIconSolid,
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
  "light": BorderStyleIconLight,
  "regular": BorderStyleIconRegular,
  "solid": BorderStyleIconSolid,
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
  "light": BorderTopIconLight,
  "regular": BorderTopIconRegular,
  "solid": BorderTopIconSolid,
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
  "light": BoreHoleIconLight,
  "regular": BoreHoleIconRegular,
  "solid": BoreHoleIconSolid,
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
  "light": BottleBabyIconLight,
  "regular": BottleBabyIconRegular,
  "solid": BottleBabyIconSolid,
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
  "light": BottleDropletIconLight,
  "regular": BottleDropletIconRegular,
  "solid": BottleDropletIconSolid,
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
  "light": BottleWaterIconLight,
  "regular": BottleWaterIconRegular,
  "solid": BottleWaterIconSolid,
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
  "light": BowArcheryIconLight,
  "regular": BowArcheryIconRegular,
  "solid": BowArcheryIconSolid,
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
  "light": BowArrowIconLight,
  "regular": BowArrowIconRegular,
  "solid": BowArrowIconSolid,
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
  "light": BowlChopsticksIconLight,
  "regular": BowlChopsticksIconRegular,
  "solid": BowlChopsticksIconSolid,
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
  "light": BowlChopsticksNoodlesIconLight,
  "regular": BowlChopsticksNoodlesIconRegular,
  "solid": BowlChopsticksNoodlesIconSolid,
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
  "light": BowlFoodIconLight,
  "regular": BowlFoodIconRegular,
  "solid": BowlFoodIconSolid,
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
  "light": BowlHotIconLight,
  "regular": BowlHotIconRegular,
  "solid": BowlHotIconSolid,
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
  "light": BowlRiceIconLight,
  "regular": BowlRiceIconRegular,
  "solid": BowlRiceIconSolid,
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
  "light": BowlSaladIconLight,
  "regular": BowlSaladIconRegular,
  "solid": BowlSaladIconSolid,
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
  "light": BowlScoopIconLight,
  "regular": BowlScoopIconRegular,
  "solid": BowlScoopIconSolid,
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
  "light": BowlScoopsIconLight,
  "regular": BowlScoopsIconRegular,
  "solid": BowlScoopsIconSolid,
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
  "light": BowlSoftServeIconLight,
  "regular": BowlSoftServeIconRegular,
  "solid": BowlSoftServeIconSolid,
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
  "light": BowlSpoonIconLight,
  "regular": BowlSpoonIconRegular,
  "solid": BowlSpoonIconSolid,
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
  "light": BowlingBallIconLight,
  "regular": BowlingBallIconRegular,
  "solid": BowlingBallIconSolid,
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
  "light": BowlingBallPinIconLight,
  "regular": BowlingBallPinIconRegular,
  "solid": BowlingBallPinIconSolid,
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
  "light": BowlingPinsIconLight,
  "regular": BowlingPinsIconRegular,
  "solid": BowlingPinsIconSolid,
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
  "light": BoxIconLight,
  "regular": BoxIconRegular,
  "solid": BoxIconSolid,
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
  "light": BoxAltIconLight,
  "regular": BoxAltIconRegular,
  "solid": BoxAltIconSolid,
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
  "light": BoxArrowDownIconLight,
  "regular": BoxArrowDownIconRegular,
  "solid": BoxArrowDownIconSolid,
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
  "light": BoxArrowDownArrowUpIconLight,
  "regular": BoxArrowDownArrowUpIconRegular,
  "solid": BoxArrowDownArrowUpIconSolid,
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
  "light": BoxArrowDownMagnifyingGlassIconLight,
  "regular": BoxArrowDownMagnifyingGlassIconRegular,
  "solid": BoxArrowDownMagnifyingGlassIconSolid,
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
  "light": BoxArrowUpIconLight,
  "regular": BoxArrowUpIconRegular,
  "solid": BoxArrowUpIconSolid,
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
  "light": BoxBallotIconLight,
  "regular": BoxBallotIconRegular,
  "solid": BoxBallotIconSolid,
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
  "light": BoxCheckIconLight,
  "regular": BoxCheckIconRegular,
  "solid": BoxCheckIconSolid,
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
  "light": BoxCircleCheckIconLight,
  "regular": BoxCircleCheckIconRegular,
  "solid": BoxCircleCheckIconSolid,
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
  "light": BoxDollarIconLight,
  "regular": BoxDollarIconRegular,
  "solid": BoxDollarIconSolid,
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
  "light": BoxFragileIconLight,
  "regular": BoxFragileIconRegular,
  "solid": BoxFragileIconSolid,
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
  "light": BoxFullIconLight,
  "regular": BoxFullIconRegular,
  "solid": BoxFullIconSolid,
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
  "light": BoxHeartIconLight,
  "regular": BoxHeartIconRegular,
  "solid": BoxHeartIconSolid,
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
  "light": BoxIsometricIconLight,
  "regular": BoxIsometricIconRegular,
  "solid": BoxIsometricIconSolid,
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
  "light": BoxIsometricTapeIconLight,
  "regular": BoxIsometricTapeIconRegular,
  "solid": BoxIsometricTapeIconSolid,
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
  "light": BoxMagnifyingGlassIconLight,
  "regular": BoxMagnifyingGlassIconRegular,
  "solid": BoxMagnifyingGlassIconSolid,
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
  "light": BoxOpenIconLight,
  "regular": BoxOpenIconRegular,
  "solid": BoxOpenIconSolid,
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
  "light": BoxTissueIconLight,
  "regular": BoxTissueIconRegular,
  "solid": BoxTissueIconSolid,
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
  "light": BoxUpIconLight,
  "regular": BoxUpIconRegular,
  "solid": BoxUpIconSolid,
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
  "light": BoxesIconLight,
  "regular": BoxesIconRegular,
  "solid": BoxesIconSolid,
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
  "light": BoxesPackingIconLight,
  "regular": BoxesPackingIconRegular,
  "solid": BoxesPackingIconSolid,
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
  "light": BoxingGloveIconLight,
  "regular": BoxingGloveIconRegular,
  "solid": BoxingGloveIconSolid,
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
  "light": BraIconLight,
  "regular": BraIconRegular,
  "solid": BraIconSolid,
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
  "solid": BracketIconSolid,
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
  "solid": BracketCurlyIconSolid,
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
  "solid": BracketCurlyRightIconSolid,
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
  "solid": BracketRoundIconSolid,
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
  "solid": BracketRoundRightIconSolid,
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
  "solid": BracketSquareRightIconSolid,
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
  "light": BracketsIconLight,
  "regular": BracketsIconRegular,
  "solid": BracketsIconSolid,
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
  "light": BracketsCurlyIconLight,
  "regular": BracketsCurlyIconRegular,
  "solid": BracketsCurlyIconSolid,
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
  "light": BracketsRoundIconLight,
  "regular": BracketsRoundIconRegular,
  "solid": BracketsRoundIconSolid,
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
  "light": BrailleIconLight,
  "regular": BrailleIconRegular,
  "solid": BrailleIconSolid,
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
  "light": BrainIconLight,
  "regular": BrainIconRegular,
  "solid": BrainIconSolid,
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
  "light": BrainArrowCurvedRightIconLight,
  "regular": BrainArrowCurvedRightIconRegular,
  "solid": BrainArrowCurvedRightIconSolid,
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
  "light": BrainCircuitIconLight,
  "regular": BrainCircuitIconRegular,
  "solid": BrainCircuitIconSolid,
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
  "light": BrakeWarningIconLight,
  "regular": BrakeWarningIconRegular,
  "solid": BrakeWarningIconSolid,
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
  "light": BrazilianRealSignIconLight,
  "regular": BrazilianRealSignIconRegular,
  "solid": BrazilianRealSignIconSolid,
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
  "light": BreadLoafIconLight,
  "regular": BreadLoafIconRegular,
  "solid": BreadLoafIconSolid,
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
  "light": BreadSliceIconLight,
  "regular": BreadSliceIconRegular,
  "solid": BreadSliceIconSolid,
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
  "light": BreadSliceButterIconLight,
  "regular": BreadSliceButterIconRegular,
  "solid": BreadSliceButterIconSolid,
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
  "light": BridgeIconLight,
  "regular": BridgeIconRegular,
  "solid": BridgeIconSolid,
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
  "light": BridgeCircleCheckIconLight,
  "regular": BridgeCircleCheckIconRegular,
  "solid": BridgeCircleCheckIconSolid,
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
  "light": BridgeCircleExclamationIconLight,
  "regular": BridgeCircleExclamationIconRegular,
  "solid": BridgeCircleExclamationIconSolid,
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
  "light": BridgeCircleXmarkIconLight,
  "regular": BridgeCircleXmarkIconRegular,
  "solid": BridgeCircleXmarkIconSolid,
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
  "light": BridgeLockIconLight,
  "regular": BridgeLockIconRegular,
  "solid": BridgeLockIconSolid,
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
  "light": BridgeSuspensionIconLight,
  "regular": BridgeSuspensionIconRegular,
  "solid": BridgeSuspensionIconSolid,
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
  "light": BridgeWaterIconLight,
  "regular": BridgeWaterIconRegular,
  "solid": BridgeWaterIconSolid,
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
  "light": BriefcaseIconLight,
  "regular": BriefcaseIconRegular,
  "solid": BriefcaseIconSolid,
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
  "light": BriefcaseArrowRightIconLight,
  "regular": BriefcaseArrowRightIconRegular,
  "solid": BriefcaseArrowRightIconSolid,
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
  "light": BriefcaseBlankIconLight,
  "regular": BriefcaseBlankIconRegular,
  "solid": BriefcaseBlankIconSolid,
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
  "light": BriefcaseClockIconLight,
  "regular": BriefcaseClockIconRegular,
  "solid": BriefcaseClockIconSolid,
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
  "light": BriefcaseMedicalIconLight,
  "regular": BriefcaseMedicalIconRegular,
  "solid": BriefcaseMedicalIconSolid,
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
  "light": BriefsIconLight,
  "regular": BriefsIconRegular,
  "solid": BriefsIconSolid,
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
  "light": BrightnessIconLight,
  "regular": BrightnessIconRegular,
  "solid": BrightnessIconSolid,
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
  "light": BrightnessLowIconLight,
  "regular": BrightnessLowIconRegular,
  "solid": BrightnessLowIconSolid,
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
  "light": BringForwardIconLight,
  "regular": BringForwardIconRegular,
  "solid": BringForwardIconSolid,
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
  "light": BringFrontIconLight,
  "regular": BringFrontIconRegular,
  "solid": BringFrontIconSolid,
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
  "light": BroadcastTowerIconLight,
  "regular": BroadcastTowerIconRegular,
  "solid": BroadcastTowerIconSolid,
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
  "light": BroccoliIconLight,
  "regular": BroccoliIconRegular,
  "solid": BroccoliIconSolid,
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
  "light": BroomIconLight,
  "regular": BroomIconRegular,
  "solid": BroomIconSolid,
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
  "light": BroomBallIconLight,
  "regular": BroomBallIconRegular,
  "solid": BroomBallIconSolid,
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
  "light": BroomWideIconLight,
  "regular": BroomWideIconRegular,
  "solid": BroomWideIconSolid,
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
  "light": BrowserIconLight,
  "regular": BrowserIconRegular,
  "solid": BrowserIconSolid,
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
  "light": BrowsersIconLight,
  "regular": BrowsersIconRegular,
  "solid": BrowsersIconSolid,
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
  "light": BrushIconLight,
  "regular": BrushIconRegular,
  "solid": BrushIconSolid,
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
  "light": BucketIconLight,
  "regular": BucketIconRegular,
  "solid": BucketIconSolid,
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
  "light": BugIconLight,
  "regular": BugIconRegular,
  "solid": BugIconSolid,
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
  "light": BugSlashIconLight,
  "regular": BugSlashIconRegular,
  "solid": BugSlashIconSolid,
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
  "light": BugsIconLight,
  "regular": BugsIconRegular,
  "solid": BugsIconSolid,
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
  "light": BuildingIconLight,
  "regular": BuildingIconRegular,
  "solid": BuildingIconSolid,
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
  "light": BuildingCircleArrowRightIconLight,
  "regular": BuildingCircleArrowRightIconRegular,
  "solid": BuildingCircleArrowRightIconSolid,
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
  "light": BuildingCircleCheckIconLight,
  "regular": BuildingCircleCheckIconRegular,
  "solid": BuildingCircleCheckIconSolid,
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
  "light": BuildingCircleExclamationIconLight,
  "regular": BuildingCircleExclamationIconRegular,
  "solid": BuildingCircleExclamationIconSolid,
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
  "light": BuildingCircleXmarkIconLight,
  "regular": BuildingCircleXmarkIconRegular,
  "solid": BuildingCircleXmarkIconSolid,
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
  "light": BuildingFlagIconLight,
  "regular": BuildingFlagIconRegular,
  "solid": BuildingFlagIconSolid,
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
  "light": BuildingLockIconLight,
  "regular": BuildingLockIconRegular,
  "solid": BuildingLockIconSolid,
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
  "light": BuildingMagnifyingGlassIconLight,
  "regular": BuildingMagnifyingGlassIconRegular,
  "solid": BuildingMagnifyingGlassIconSolid,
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
  "light": BuildingMemoIconLight,
  "regular": BuildingMemoIconRegular,
  "solid": BuildingMemoIconSolid,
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
  "light": BuildingNgoIconLight,
  "regular": BuildingNgoIconRegular,
  "solid": BuildingNgoIconSolid,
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
  "light": BuildingShieldIconLight,
  "regular": BuildingShieldIconRegular,
  "solid": BuildingShieldIconSolid,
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
  "light": BuildingUnIconLight,
  "regular": BuildingUnIconRegular,
  "solid": BuildingUnIconSolid,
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
  "light": BuildingUserIconLight,
  "regular": BuildingUserIconRegular,
  "solid": BuildingUserIconSolid,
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
  "light": BuildingWheatIconLight,
  "regular": BuildingWheatIconRegular,
  "solid": BuildingWheatIconSolid,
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
  "light": BuildingsIconLight,
  "regular": BuildingsIconRegular,
  "solid": BuildingsIconSolid,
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
  "light": BulldozerIconLight,
  "regular": BulldozerIconRegular,
  "solid": BulldozerIconSolid,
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
  "light": BullhornIconLight,
  "regular": BullhornIconRegular,
  "solid": BullhornIconSolid,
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
  "light": BullseyeIconLight,
  "regular": BullseyeIconRegular,
  "solid": BullseyeIconSolid,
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
  "light": BullseyeArrowIconLight,
  "regular": BullseyeArrowIconRegular,
  "solid": BullseyeArrowIconSolid,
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
  "light": BullseyePointerIconLight,
  "regular": BullseyePointerIconRegular,
  "solid": BullseyePointerIconSolid,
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
  "light": BuoyIconLight,
  "regular": BuoyIconRegular,
  "solid": BuoyIconSolid,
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
  "light": BuoyMooringIconLight,
  "regular": BuoyMooringIconRegular,
  "solid": BuoyMooringIconSolid,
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
  "light": BurgerIconLight,
  "regular": BurgerIconRegular,
  "solid": BurgerIconSolid,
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
  "light": BurgerCheeseIconLight,
  "regular": BurgerCheeseIconRegular,
  "solid": BurgerCheeseIconSolid,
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
  "light": BurgerFriesIconLight,
  "regular": BurgerFriesIconRegular,
  "solid": BurgerFriesIconSolid,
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
  "light": BurgerGlassIconLight,
  "regular": BurgerGlassIconRegular,
  "solid": BurgerGlassIconSolid,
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
  "light": BurgerLettuceIconLight,
  "regular": BurgerLettuceIconRegular,
  "solid": BurgerLettuceIconSolid,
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
  "light": BurgerSodaIconLight,
  "regular": BurgerSodaIconRegular,
  "solid": BurgerSodaIconSolid,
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
  "light": BurnIconLight,
  "regular": BurnIconRegular,
  "solid": BurnIconSolid,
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
  "light": BurritoIconLight,
  "regular": BurritoIconRegular,
  "solid": BurritoIconSolid,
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
  "light": BurstIconLight,
  "regular": BurstIconRegular,
  "solid": BurstIconSolid,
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
  "light": BurstNewIconLight,
  "regular": BurstNewIconRegular,
  "solid": BurstNewIconSolid,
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
  "light": BusIconLight,
  "regular": BusIconRegular,
  "solid": BusIconSolid,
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
  "light": BusAltIconLight,
  "regular": BusAltIconRegular,
  "solid": BusAltIconSolid,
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
  "light": BusSchoolIconLight,
  "regular": BusSchoolIconRegular,
  "solid": BusSchoolIconSolid,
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
  "light": BusSideIconLight,
  "regular": BusSideIconRegular,
  "solid": BusSideIconSolid,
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
  "light": BusStopIconLight,
  "regular": BusStopIconRegular,
  "solid": BusStopIconSolid,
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
  "light": BusinessFrontIconLight,
  "regular": BusinessFrontIconRegular,
  "solid": BusinessFrontIconSolid,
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
  "light": ButterIconLight,
  "regular": ButterIconRegular,
  "solid": ButterIconSolid,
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
  "solid": ButterflyIconSolid,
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

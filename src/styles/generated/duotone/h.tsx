import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HIconLight,
  HIconRegular,
  HIconThin,
  HSquareIconDefault,
  HSquareIconLight,
  HSquareIconRegular,
  HSquareIconThin,
  H1IconDefault,
  H1IconLight,
  H1IconRegular,
  H1IconThin,
  H2IconDefault,
  H2IconLight,
  H2IconRegular,
  H2IconThin,
  H3IconDefault,
  H3IconLight,
  H3IconRegular,
  H3IconThin,
  H4IconDefault,
  H4IconLight,
  H4IconRegular,
  H4IconThin,
  H5IconDefault,
  H5IconLight,
  H5IconRegular,
  H5IconThin,
  H6IconDefault,
  H6IconLight,
  H6IconRegular,
  H6IconThin,
  HammerIconDefault,
  HammerIconLight,
  HammerIconRegular,
  HammerIconThin,
  HammerBrushIconDefault,
  HammerBrushIconLight,
  HammerBrushIconRegular,
  HammerBrushIconThin,
  HammerCrashIconDefault,
  HammerCrashIconLight,
  HammerCrashIconRegular,
  HammerCrashIconThin,
  HammerWarIconDefault,
  HammerWarIconLight,
  HammerWarIconRegular,
  HammerWarIconThin,
  HamsaIconDefault,
  HamsaIconLight,
  HamsaIconRegular,
  HamsaIconThin,
  HandIconDefault,
  HandIconLight,
  HandIconRegular,
  HandIconThin,
  HandBackFistIconDefault,
  HandBackFistIconLight,
  HandBackFistIconRegular,
  HandBackFistIconThin,
  HandBackPointDownIconLight,
  HandBackPointDownIconRegular,
  HandBackPointDownIconThin,
  HandBackPointLeftIconLight,
  HandBackPointLeftIconRegular,
  HandBackPointLeftIconThin,
  HandBackPointRibbonIconDefault,
  HandBackPointRibbonIconLight,
  HandBackPointRibbonIconRegular,
  HandBackPointRibbonIconThin,
  HandBackPointRightIconLight,
  HandBackPointRightIconRegular,
  HandBackPointRightIconThin,
  HandBackPointUpIconLight,
  HandBackPointUpIconRegular,
  HandBackPointUpIconThin,
  HandFingersCrossedIconDefault,
  HandFingersCrossedIconLight,
  HandFingersCrossedIconRegular,
  HandFingersCrossedIconThin,
  HandHeartIconDefault,
  HandHeartIconLight,
  HandHeartIconRegular,
  HandHeartIconThin,
  HandHoldingIconLight,
  HandHoldingIconRegular,
  HandHoldingIconThin,
  HandHoldingBoxIconDefault,
  HandHoldingBoxIconLight,
  HandHoldingBoxIconRegular,
  HandHoldingBoxIconThin,
  HandHoldingCircleDollarIconDefault,
  HandHoldingCircleDollarIconLight,
  HandHoldingCircleDollarIconRegular,
  HandHoldingCircleDollarIconThin,
  HandHoldingDollarIconDefault,
  HandHoldingDollarIconLight,
  HandHoldingDollarIconRegular,
  HandHoldingDollarIconThin,
  HandHoldingDropletIconDefault,
  HandHoldingDropletIconLight,
  HandHoldingDropletIconRegular,
  HandHoldingDropletIconThin,
  HandHoldingHandIconDefault,
  HandHoldingHandIconLight,
  HandHoldingHandIconRegular,
  HandHoldingHandIconThin,
  HandHoldingHeartIconDefault,
  HandHoldingHeartIconLight,
  HandHoldingHeartIconRegular,
  HandHoldingHeartIconThin,
  HandHoldingMagicIconDefault,
  HandHoldingMagicIconLight,
  HandHoldingMagicIconRegular,
  HandHoldingMagicIconThin,
  HandHoldingMedicalIconDefault,
  HandHoldingMedicalIconLight,
  HandHoldingMedicalIconRegular,
  HandHoldingMedicalIconThin,
  HandHoldingSeedlingIconDefault,
  HandHoldingSeedlingIconLight,
  HandHoldingSeedlingIconRegular,
  HandHoldingSeedlingIconThin,
  HandHoldingSkullIconDefault,
  HandHoldingSkullIconLight,
  HandHoldingSkullIconRegular,
  HandHoldingSkullIconThin,
  HandHoldingStarIconDefault,
  HandHoldingStarIconLight,
  HandHoldingStarIconRegular,
  HandHoldingStarIconThin,
  HandHornsIconDefault,
  HandHornsIconLight,
  HandHornsIconRegular,
  HandHornsIconThin,
  HandLizardIconLight,
  HandLizardIconRegular,
  HandLizardIconThin,
  HandLoveIconDefault,
  HandLoveIconLight,
  HandLoveIconRegular,
  HandLoveIconThin,
  HandMiddleFingerIconLight,
  HandMiddleFingerIconRegular,
  HandMiddleFingerIconThin,
  HandPeaceIconDefault,
  HandPeaceIconLight,
  HandPeaceIconRegular,
  HandPeaceIconThin,
  HandPointDownIconDefault,
  HandPointDownIconLight,
  HandPointDownIconRegular,
  HandPointDownIconThin,
  HandPointLeftIconDefault,
  HandPointLeftIconLight,
  HandPointLeftIconRegular,
  HandPointLeftIconThin,
  HandPointRibbonIconDefault,
  HandPointRibbonIconLight,
  HandPointRibbonIconRegular,
  HandPointRibbonIconThin,
  HandPointRightIconDefault,
  HandPointRightIconLight,
  HandPointRightIconRegular,
  HandPointRightIconThin,
  HandPointUpIconDefault,
  HandPointUpIconLight,
  HandPointUpIconRegular,
  HandPointUpIconThin,
  HandPointerIconDefault,
  HandPointerIconLight,
  HandPointerIconRegular,
  HandPointerIconThin,
  HandReceivingIconDefault,
  HandReceivingIconLight,
  HandReceivingIconRegular,
  HandReceivingIconThin,
  HandScissorsIconLight,
  HandScissorsIconRegular,
  HandScissorsIconThin,
  HandShakaIconDefault,
  HandShakaIconLight,
  HandShakaIconRegular,
  HandShakaIconThin,
  HandSparklesIconDefault,
  HandSparklesIconLight,
  HandSparklesIconRegular,
  HandSparklesIconThin,
  HandSpockIconDefault,
  HandSpockIconLight,
  HandSpockIconRegular,
  HandSpockIconThin,
  HandWaveIconDefault,
  HandWaveIconLight,
  HandWaveIconRegular,
  HandWaveIconThin,
  HandcuffsIconDefault,
  HandcuffsIconLight,
  HandcuffsIconRegular,
  HandcuffsIconThin,
  HandsIconDefault,
  HandsIconLight,
  HandsIconRegular,
  HandsIconThin,
  HandsBoundIconDefault,
  HandsBoundIconLight,
  HandsBoundIconRegular,
  HandsBoundIconThin,
  HandsBubblesIconDefault,
  HandsBubblesIconLight,
  HandsBubblesIconRegular,
  HandsBubblesIconThin,
  HandsClappingIconDefault,
  HandsClappingIconLight,
  HandsClappingIconRegular,
  HandsClappingIconThin,
  HandsHeartIconDefault,
  HandsHeartIconLight,
  HandsHeartIconRegular,
  HandsHeartIconThin,
  HandsHelpingIconDefault,
  HandsHelpingIconLight,
  HandsHelpingIconRegular,
  HandsHelpingIconThin,
  HandsHoldingIconLight,
  HandsHoldingIconRegular,
  HandsHoldingIconThin,
  HandsHoldingChildIconDefault,
  HandsHoldingChildIconLight,
  HandsHoldingChildIconRegular,
  HandsHoldingChildIconThin,
  HandsHoldingCircleIconDefault,
  HandsHoldingCircleIconLight,
  HandsHoldingCircleIconRegular,
  HandsHoldingCircleIconThin,
  HandsHoldingDollarIconDefault,
  HandsHoldingDollarIconLight,
  HandsHoldingDollarIconRegular,
  HandsHoldingDollarIconThin,
  HandsPrayingIconDefault,
  HandsPrayingIconLight,
  HandsPrayingIconRegular,
  HandsPrayingIconThin,
  HandshakeIconDefault,
  HandshakeIconLight,
  HandshakeIconRegular,
  HandshakeIconThin,
  HandshakeAltSlashIconDefault,
  HandshakeAltSlashIconLight,
  HandshakeAltSlashIconRegular,
  HandshakeAltSlashIconThin,
  HanukiahIconDefault,
  HanukiahIconLight,
  HanukiahIconRegular,
  HanukiahIconThin,
  HardDriveIconDefault,
  HardDriveIconLight,
  HardDriveIconRegular,
  HardDriveIconThin,
  HardHatIconDefault,
  HardHatIconLight,
  HardHatIconRegular,
  HardHatIconThin,
  HashtagIconDefault,
  HashtagIconLight,
  HashtagIconRegular,
  HashtagIconThin,
  HashtagLockIconDefault,
  HashtagLockIconLight,
  HashtagLockIconRegular,
  HashtagLockIconThin,
  HatBeachIconDefault,
  HatBeachIconLight,
  HatBeachIconRegular,
  HatBeachIconThin,
  HatChefIconDefault,
  HatChefIconLight,
  HatChefIconRegular,
  HatChefIconThin,
  HatCowboyIconDefault,
  HatCowboyIconLight,
  HatCowboyIconRegular,
  HatCowboyIconThin,
  HatCowboySideIconDefault,
  HatCowboySideIconLight,
  HatCowboySideIconRegular,
  HatCowboySideIconThin,
  HatSantaIconDefault,
  HatSantaIconLight,
  HatSantaIconRegular,
  HatSantaIconThin,
  HatWinterIconDefault,
  HatWinterIconLight,
  HatWinterIconRegular,
  HatWinterIconThin,
  HatWitchIconDefault,
  HatWitchIconLight,
  HatWitchIconRegular,
  HatWitchIconThin,
  HatWizardIconDefault,
  HatWizardIconLight,
  HatWizardIconRegular,
  HatWizardIconThin,
  HeadSideIconDefault,
  HeadSideIconLight,
  HeadSideIconRegular,
  HeadSideIconThin,
  HeadSideBrainIconDefault,
  HeadSideBrainIconLight,
  HeadSideBrainIconRegular,
  HeadSideBrainIconThin,
  HeadSideCircuitIconDefault,
  HeadSideCircuitIconLight,
  HeadSideCircuitIconRegular,
  HeadSideCircuitIconThin,
  HeadSideCoughIconDefault,
  HeadSideCoughIconLight,
  HeadSideCoughIconRegular,
  HeadSideCoughIconThin,
  HeadSideCoughSlashIconDefault,
  HeadSideCoughSlashIconLight,
  HeadSideCoughSlashIconRegular,
  HeadSideCoughSlashIconThin,
  HeadSideGearIconDefault,
  HeadSideGearIconLight,
  HeadSideGearIconRegular,
  HeadSideGearIconThin,
  HeadSideGogglesIconDefault,
  HeadSideGogglesIconLight,
  HeadSideGogglesIconRegular,
  HeadSideGogglesIconThin,
  HeadSideHeadphonesIconDefault,
  HeadSideHeadphonesIconLight,
  HeadSideHeadphonesIconRegular,
  HeadSideHeadphonesIconThin,
  HeadSideHeartIconDefault,
  HeadSideHeartIconLight,
  HeadSideHeartIconRegular,
  HeadSideHeartIconThin,
  HeadSideMaskIconDefault,
  HeadSideMaskIconLight,
  HeadSideMaskIconRegular,
  HeadSideMaskIconThin,
  HeadSideMedicalIconDefault,
  HeadSideMedicalIconLight,
  HeadSideMedicalIconRegular,
  HeadSideMedicalIconThin,
  HeadSideSpeakIconDefault,
  HeadSideSpeakIconLight,
  HeadSideSpeakIconRegular,
  HeadSideSpeakIconThin,
  HeadSideVirusIconDefault,
  HeadSideVirusIconLight,
  HeadSideVirusIconRegular,
  HeadSideVirusIconThin,
  HeaderIconLight,
  HeaderIconRegular,
  HeaderIconThin,
  HeadphonesIconDefault,
  HeadphonesIconLight,
  HeadphonesIconRegular,
  HeadphonesIconThin,
  HeadphonesSlashIconDefault,
  HeadphonesSlashIconLight,
  HeadphonesSlashIconRegular,
  HeadphonesSlashIconThin,
  HeadsetIconDefault,
  HeadsetIconLight,
  HeadsetIconRegular,
  HeadsetIconThin,
  HeartIconLight,
  HeartIconRegular,
  HeartIconThin,
  HeartBrokenIconDefault,
  HeartBrokenIconLight,
  HeartBrokenIconRegular,
  HeartBrokenIconThin,
  HeartCircleBoltIconDefault,
  HeartCircleBoltIconLight,
  HeartCircleBoltIconRegular,
  HeartCircleBoltIconThin,
  HeartCircleCheckIconDefault,
  HeartCircleCheckIconLight,
  HeartCircleCheckIconRegular,
  HeartCircleCheckIconThin,
  HeartCircleExclamationIconDefault,
  HeartCircleExclamationIconLight,
  HeartCircleExclamationIconRegular,
  HeartCircleExclamationIconThin,
  HeartCircleMinusIconDefault,
  HeartCircleMinusIconLight,
  HeartCircleMinusIconRegular,
  HeartCircleMinusIconThin,
  HeartCirclePlusIconDefault,
  HeartCirclePlusIconLight,
  HeartCirclePlusIconRegular,
  HeartCirclePlusIconThin,
  HeartCircleXmarkIconDefault,
  HeartCircleXmarkIconLight,
  HeartCircleXmarkIconRegular,
  HeartCircleXmarkIconThin,
  HeartHalfIconDefault,
  HeartHalfIconLight,
  HeartHalfIconRegular,
  HeartHalfIconThin,
  HeartHalfAltIconDefault,
  HeartHalfAltIconLight,
  HeartHalfAltIconRegular,
  HeartHalfAltIconThin,
  HeartMusicCameraBoltIconDefault,
  HeartMusicCameraBoltIconLight,
  HeartMusicCameraBoltIconRegular,
  HeartMusicCameraBoltIconThin,
  HeartPulseIconDefault,
  HeartPulseIconLight,
  HeartPulseIconRegular,
  HeartPulseIconThin,
  HeartRateIconLight,
  HeartRateIconRegular,
  HeartRateIconThin,
  HeartSlashIconDefault,
  HeartSlashIconLight,
  HeartSlashIconRegular,
  HeartSlashIconThin,
  HeartSquareIconDefault,
  HeartSquareIconLight,
  HeartSquareIconRegular,
  HeartSquareIconThin,
  HeartsIconDefault,
  HeartsIconLight,
  HeartsIconRegular,
  HeartsIconThin,
  HeatIconDefault,
  HeatIconLight,
  HeatIconRegular,
  HeatIconThin,
  HelicopterIconDefault,
  HelicopterIconLight,
  HelicopterIconRegular,
  HelicopterIconThin,
  HelicopterSymbolIconDefault,
  HelicopterSymbolIconLight,
  HelicopterSymbolIconRegular,
  HelicopterSymbolIconThin,
  HelmetBattleIconDefault,
  HelmetBattleIconLight,
  HelmetBattleIconRegular,
  HelmetBattleIconThin,
  HelmetUnIconDefault,
  HelmetUnIconLight,
  HelmetUnIconRegular,
  HelmetUnIconThin,
  HeptagonIconLight,
  HeptagonIconRegular,
  HeptagonIconThin,
  HexagonIconLight,
  HexagonIconRegular,
  HexagonIconThin,
  HexagonCheckIconDefault,
  HexagonCheckIconLight,
  HexagonCheckIconRegular,
  HexagonCheckIconThin,
  HexagonDivideIconDefault,
  HexagonDivideIconLight,
  HexagonDivideIconRegular,
  HexagonDivideIconThin,
  HexagonEqualsIconDefault,
  HexagonEqualsIconLight,
  HexagonEqualsIconRegular,
  HexagonEqualsIconThin,
  HexagonExclamationIconDefault,
  HexagonExclamationIconLight,
  HexagonExclamationIconRegular,
  HexagonExclamationIconThin,
  HexagonImageIconDefault,
  HexagonImageIconLight,
  HexagonImageIconRegular,
  HexagonImageIconThin,
  HexagonMinusIconDefault,
  HexagonMinusIconLight,
  HexagonMinusIconRegular,
  HexagonMinusIconThin,
  HexagonNodesIconDefault,
  HexagonNodesIconLight,
  HexagonNodesIconRegular,
  HexagonNodesIconThin,
  HexagonNodesBoltIconDefault,
  HexagonNodesBoltIconLight,
  HexagonNodesBoltIconRegular,
  HexagonNodesBoltIconThin,
  HexagonPlusIconDefault,
  HexagonPlusIconLight,
  HexagonPlusIconRegular,
  HexagonPlusIconThin,
  HexagonVerticalNftIconDefault,
  HexagonVerticalNftIconLight,
  HexagonVerticalNftIconRegular,
  HexagonVerticalNftIconThin,
  HexagonXmarkIconDefault,
  HexagonXmarkIconLight,
  HexagonXmarkIconRegular,
  HexagonXmarkIconThin,
  HighDefinitionIconDefault,
  HighDefinitionIconLight,
  HighDefinitionIconRegular,
  HighDefinitionIconThin,
  HighlighterIconDefault,
  HighlighterIconLight,
  HighlighterIconRegular,
  HighlighterIconThin,
  HighlighterLineIconDefault,
  HighlighterLineIconLight,
  HighlighterLineIconRegular,
  HighlighterLineIconThin,
  HikingIconDefault,
  HikingIconLight,
  HikingIconRegular,
  HikingIconThin,
  HillAvalancheIconDefault,
  HillAvalancheIconLight,
  HillAvalancheIconRegular,
  HillAvalancheIconThin,
  HillRockslideIconDefault,
  HillRockslideIconLight,
  HillRockslideIconRegular,
  HillRockslideIconThin,
  HippoIconDefault,
  HippoIconLight,
  HippoIconRegular,
  HippoIconThin,
  HockeyMaskIconDefault,
  HockeyMaskIconLight,
  HockeyMaskIconRegular,
  HockeyMaskIconThin,
  HockeyPuckIconDefault,
  HockeyPuckIconLight,
  HockeyPuckIconRegular,
  HockeyPuckIconThin,
  HockeyStickIconDefault,
  HockeyStickIconLight,
  HockeyStickIconRegular,
  HockeyStickIconThin,
  HockeyStickPuckIconDefault,
  HockeyStickPuckIconLight,
  HockeyStickPuckIconRegular,
  HockeyStickPuckIconThin,
  HockeySticksIconDefault,
  HockeySticksIconLight,
  HockeySticksIconRegular,
  HockeySticksIconThin,
  HollyBerryIconDefault,
  HollyBerryIconLight,
  HollyBerryIconRegular,
  HollyBerryIconThin,
  HomeIconDefault,
  HomeIconLight,
  HomeIconRegular,
  HomeIconThin,
  HomeBlankIconDefault,
  HomeBlankIconLight,
  HomeBlankIconRegular,
  HomeBlankIconThin,
  HomeHeartIconDefault,
  HomeHeartIconLight,
  HomeHeartIconRegular,
  HomeHeartIconThin,
  HomeLgIconDefault,
  HomeLgIconLight,
  HomeLgIconRegular,
  HomeLgIconThin,
  HomeUserIconDefault,
  HomeUserIconLight,
  HomeUserIconRegular,
  HomeUserIconThin,
  HoneyPotIconDefault,
  HoneyPotIconLight,
  HoneyPotIconRegular,
  HoneyPotIconThin,
  HoodCloakIconDefault,
  HoodCloakIconLight,
  HoodCloakIconRegular,
  HoodCloakIconThin,
  HorizontalRuleIconLight,
  HorizontalRuleIconRegular,
  HorizontalRuleIconThin,
  HorseIconDefault,
  HorseIconLight,
  HorseIconRegular,
  HorseIconThin,
  HorseHeadIconDefault,
  HorseHeadIconLight,
  HorseHeadIconRegular,
  HorseHeadIconThin,
  HorseSaddleIconDefault,
  HorseSaddleIconLight,
  HorseSaddleIconRegular,
  HorseSaddleIconThin,
  HorseshoeIconDefault,
  HorseshoeIconLight,
  HorseshoeIconRegular,
  HorseshoeIconThin,
  HoseIconDefault,
  HoseIconLight,
  HoseIconRegular,
  HoseIconThin,
  HoseReelIconDefault,
  HoseReelIconLight,
  HoseReelIconRegular,
  HoseReelIconThin,
  HospitalIconDefault,
  HospitalIconLight,
  HospitalIconRegular,
  HospitalIconThin,
  HospitalUserIconDefault,
  HospitalUserIconLight,
  HospitalUserIconRegular,
  HospitalUserIconThin,
  HospitalsIconDefault,
  HospitalsIconLight,
  HospitalsIconRegular,
  HospitalsIconThin,
  HotTubIconDefault,
  HotTubIconLight,
  HotTubIconRegular,
  HotTubIconThin,
  HotdogIconDefault,
  HotdogIconLight,
  HotdogIconRegular,
  HotdogIconThin,
  HotelIconDefault,
  HotelIconLight,
  HotelIconRegular,
  HotelIconThin,
  HourglassIconDefault,
  HourglassIconLight,
  HourglassIconRegular,
  HourglassIconThin,
  Hourglass1IconDefault,
  Hourglass1IconLight,
  Hourglass1IconRegular,
  Hourglass1IconThin,
  Hourglass2IconDefault,
  Hourglass2IconLight,
  Hourglass2IconRegular,
  Hourglass2IconThin,
  Hourglass3IconDefault,
  Hourglass3IconLight,
  Hourglass3IconRegular,
  Hourglass3IconThin,
  HourglassClockIconDefault,
  HourglassClockIconLight,
  HourglassClockIconRegular,
  HourglassClockIconThin,
  HouseBuildingIconDefault,
  HouseBuildingIconLight,
  HouseBuildingIconRegular,
  HouseBuildingIconThin,
  HouseChimneyBlankIconDefault,
  HouseChimneyBlankIconLight,
  HouseChimneyBlankIconRegular,
  HouseChimneyBlankIconThin,
  HouseChimneyCrackIconDefault,
  HouseChimneyCrackIconLight,
  HouseChimneyCrackIconRegular,
  HouseChimneyCrackIconThin,
  HouseChimneyHeartIconDefault,
  HouseChimneyHeartIconLight,
  HouseChimneyHeartIconRegular,
  HouseChimneyHeartIconThin,
  HouseChimneyUserIconDefault,
  HouseChimneyUserIconLight,
  HouseChimneyUserIconRegular,
  HouseChimneyUserIconThin,
  HouseChimneyWindowIconDefault,
  HouseChimneyWindowIconLight,
  HouseChimneyWindowIconRegular,
  HouseChimneyWindowIconThin,
  HouseCircleCheckIconDefault,
  HouseCircleCheckIconLight,
  HouseCircleCheckIconRegular,
  HouseCircleCheckIconThin,
  HouseCircleExclamationIconDefault,
  HouseCircleExclamationIconLight,
  HouseCircleExclamationIconRegular,
  HouseCircleExclamationIconThin,
  HouseCircleXmarkIconDefault,
  HouseCircleXmarkIconLight,
  HouseCircleXmarkIconRegular,
  HouseCircleXmarkIconThin,
  HouseCrackIconDefault,
  HouseCrackIconLight,
  HouseCrackIconRegular,
  HouseCrackIconThin,
  HouseDayIconDefault,
  HouseDayIconLight,
  HouseDayIconRegular,
  HouseDayIconThin,
  HouseFireIconDefault,
  HouseFireIconLight,
  HouseFireIconRegular,
  HouseFireIconThin,
  HouseFlagIconDefault,
  HouseFlagIconLight,
  HouseFlagIconRegular,
  HouseFlagIconThin,
  HouseFloodIconDefault,
  HouseFloodIconLight,
  HouseFloodIconRegular,
  HouseFloodIconThin,
  HouseFloodWaterIconDefault,
  HouseFloodWaterIconLight,
  HouseFloodWaterIconRegular,
  HouseFloodWaterIconThin,
  HouseFloodWaterCircleArrowRightIconDefault,
  HouseFloodWaterCircleArrowRightIconLight,
  HouseFloodWaterCircleArrowRightIconRegular,
  HouseFloodWaterCircleArrowRightIconThin,
  HouseLaptopIconDefault,
  HouseLaptopIconLight,
  HouseLaptopIconRegular,
  HouseLaptopIconThin,
  HouseLeaveIconDefault,
  HouseLeaveIconLight,
  HouseLeaveIconRegular,
  HouseLeaveIconThin,
  HouseLockIconDefault,
  HouseLockIconLight,
  HouseLockIconRegular,
  HouseLockIconThin,
  HouseMedicalIconDefault,
  HouseMedicalIconLight,
  HouseMedicalIconRegular,
  HouseMedicalIconThin,
  HouseMedicalCircleCheckIconDefault,
  HouseMedicalCircleCheckIconLight,
  HouseMedicalCircleCheckIconRegular,
  HouseMedicalCircleCheckIconThin,
  HouseMedicalCircleExclamationIconDefault,
  HouseMedicalCircleExclamationIconLight,
  HouseMedicalCircleExclamationIconRegular,
  HouseMedicalCircleExclamationIconThin,
  HouseMedicalCircleXmarkIconDefault,
  HouseMedicalCircleXmarkIconLight,
  HouseMedicalCircleXmarkIconRegular,
  HouseMedicalCircleXmarkIconThin,
  HouseMedicalFlagIconDefault,
  HouseMedicalFlagIconLight,
  HouseMedicalFlagIconRegular,
  HouseMedicalFlagIconThin,
  HouseNightIconDefault,
  HouseNightIconLight,
  HouseNightIconRegular,
  HouseNightIconThin,
  HousePersonArriveIconDefault,
  HousePersonArriveIconLight,
  HousePersonArriveIconRegular,
  HousePersonArriveIconThin,
  HouseSignalIconDefault,
  HouseSignalIconLight,
  HouseSignalIconRegular,
  HouseSignalIconThin,
  HouseTreeIconDefault,
  HouseTreeIconLight,
  HouseTreeIconRegular,
  HouseTreeIconThin,
  HouseTsunamiIconDefault,
  HouseTsunamiIconLight,
  HouseTsunamiIconRegular,
  HouseTsunamiIconThin,
  HouseTurretIconDefault,
  HouseTurretIconLight,
  HouseTurretIconRegular,
  HouseTurretIconThin,
  HouseUnlockIconDefault,
  HouseUnlockIconLight,
  HouseUnlockIconRegular,
  HouseUnlockIconThin,
  HouseWindowIconDefault,
  HouseWindowIconLight,
  HouseWindowIconRegular,
  HouseWindowIconThin,
  HryvniaIconDefault,
  HryvniaIconLight,
  HryvniaIconRegular,
  HryvniaIconThin,
  HurricaneIconDefault,
  HurricaneIconLight,
  HurricaneIconRegular,
  HurricaneIconThin,
  HydraIconDefault,
  HydraIconLight,
  HydraIconRegular,
  HydraIconThin,
  HyphenIconLight,
  HyphenIconRegular,
  HyphenIconThin,
} from "../../../icons/static/duotone/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HVariants = {
  "light": HIconLight,
  "regular": HIconRegular,
  "thin": HIconThin,
};

export const HIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HVariants[variant as keyof typeof HVariants]
      ?? HVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HIcon instead. */
export { HIcon as H };

const HSquareVariants = {
  "default": HSquareIconDefault,
  "light": HSquareIconLight,
  "regular": HSquareIconRegular,
  "thin": HSquareIconThin,
};

export const HSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HSquareVariants[variant as keyof typeof HSquareVariants]
      ?? HSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HSquareIcon instead. */
export { HSquareIcon as HSquare };

const H1Variants = {
  "default": H1IconDefault,
  "light": H1IconLight,
  "regular": H1IconRegular,
  "thin": H1IconThin,
};

export const H1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H1Variants[variant as keyof typeof H1Variants]
      ?? H1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H1Icon instead. */
export { H1Icon as H1 };

const H2Variants = {
  "default": H2IconDefault,
  "light": H2IconLight,
  "regular": H2IconRegular,
  "thin": H2IconThin,
};

export const H2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H2Variants[variant as keyof typeof H2Variants]
      ?? H2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H2Icon instead. */
export { H2Icon as H2 };

const H3Variants = {
  "default": H3IconDefault,
  "light": H3IconLight,
  "regular": H3IconRegular,
  "thin": H3IconThin,
};

export const H3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H3Variants[variant as keyof typeof H3Variants]
      ?? H3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H3Icon instead. */
export { H3Icon as H3 };

const H4Variants = {
  "default": H4IconDefault,
  "light": H4IconLight,
  "regular": H4IconRegular,
  "thin": H4IconThin,
};

export const H4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H4Variants[variant as keyof typeof H4Variants]
      ?? H4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H4Icon instead. */
export { H4Icon as H4 };

const H5Variants = {
  "default": H5IconDefault,
  "light": H5IconLight,
  "regular": H5IconRegular,
  "thin": H5IconThin,
};

export const H5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H5Variants[variant as keyof typeof H5Variants]
      ?? H5Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H5Icon instead. */
export { H5Icon as H5 };

const H6Variants = {
  "default": H6IconDefault,
  "light": H6IconLight,
  "regular": H6IconRegular,
  "thin": H6IconThin,
};

export const H6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = H6Variants[variant as keyof typeof H6Variants]
      ?? H6Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use H6Icon instead. */
export { H6Icon as H6 };

const HammerVariants = {
  "default": HammerIconDefault,
  "light": HammerIconLight,
  "regular": HammerIconRegular,
  "thin": HammerIconThin,
};

export const HammerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HammerVariants[variant as keyof typeof HammerVariants]
      ?? HammerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HammerIcon instead. */
export { HammerIcon as Hammer };

const HammerBrushVariants = {
  "default": HammerBrushIconDefault,
  "light": HammerBrushIconLight,
  "regular": HammerBrushIconRegular,
  "thin": HammerBrushIconThin,
};

export const HammerBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HammerBrushVariants[variant as keyof typeof HammerBrushVariants]
      ?? HammerBrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HammerBrushIcon instead. */
export { HammerBrushIcon as HammerBrush };

const HammerCrashVariants = {
  "default": HammerCrashIconDefault,
  "light": HammerCrashIconLight,
  "regular": HammerCrashIconRegular,
  "thin": HammerCrashIconThin,
};

export const HammerCrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HammerCrashVariants[variant as keyof typeof HammerCrashVariants]
      ?? HammerCrashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HammerCrashIcon instead. */
export { HammerCrashIcon as HammerCrash };

const HammerWarVariants = {
  "default": HammerWarIconDefault,
  "light": HammerWarIconLight,
  "regular": HammerWarIconRegular,
  "thin": HammerWarIconThin,
};

export const HammerWarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HammerWarVariants[variant as keyof typeof HammerWarVariants]
      ?? HammerWarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HammerWarIcon instead. */
export { HammerWarIcon as HammerWar };

const HamsaVariants = {
  "default": HamsaIconDefault,
  "light": HamsaIconLight,
  "regular": HamsaIconRegular,
  "thin": HamsaIconThin,
};

export const HamsaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HamsaVariants[variant as keyof typeof HamsaVariants]
      ?? HamsaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HamsaIcon instead. */
export { HamsaIcon as Hamsa };

const HandVariants = {
  "default": HandIconDefault,
  "light": HandIconLight,
  "regular": HandIconRegular,
  "thin": HandIconThin,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HandBackFistVariants = {
  "default": HandBackFistIconDefault,
  "light": HandBackFistIconLight,
  "regular": HandBackFistIconRegular,
  "thin": HandBackFistIconThin,
};

export const HandBackFistIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackFistVariants[variant as keyof typeof HandBackFistVariants]
      ?? HandBackFistVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackFistIcon instead. */
export { HandBackFistIcon as HandBackFist };

const HandBackPointDownVariants = {
  "light": HandBackPointDownIconLight,
  "regular": HandBackPointDownIconRegular,
  "thin": HandBackPointDownIconThin,
};

export const HandBackPointDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackPointDownVariants[variant as keyof typeof HandBackPointDownVariants]
      ?? HandBackPointDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackPointDownIcon instead. */
export { HandBackPointDownIcon as HandBackPointDown };

const HandBackPointLeftVariants = {
  "light": HandBackPointLeftIconLight,
  "regular": HandBackPointLeftIconRegular,
  "thin": HandBackPointLeftIconThin,
};

export const HandBackPointLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackPointLeftVariants[variant as keyof typeof HandBackPointLeftVariants]
      ?? HandBackPointLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackPointLeftIcon instead. */
export { HandBackPointLeftIcon as HandBackPointLeft };

const HandBackPointRibbonVariants = {
  "default": HandBackPointRibbonIconDefault,
  "light": HandBackPointRibbonIconLight,
  "regular": HandBackPointRibbonIconRegular,
  "thin": HandBackPointRibbonIconThin,
};

export const HandBackPointRibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackPointRibbonVariants[variant as keyof typeof HandBackPointRibbonVariants]
      ?? HandBackPointRibbonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackPointRibbonIcon instead. */
export { HandBackPointRibbonIcon as HandBackPointRibbon };

const HandBackPointRightVariants = {
  "light": HandBackPointRightIconLight,
  "regular": HandBackPointRightIconRegular,
  "thin": HandBackPointRightIconThin,
};

export const HandBackPointRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackPointRightVariants[variant as keyof typeof HandBackPointRightVariants]
      ?? HandBackPointRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackPointRightIcon instead. */
export { HandBackPointRightIcon as HandBackPointRight };

const HandBackPointUpVariants = {
  "light": HandBackPointUpIconLight,
  "regular": HandBackPointUpIconRegular,
  "thin": HandBackPointUpIconThin,
};

export const HandBackPointUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandBackPointUpVariants[variant as keyof typeof HandBackPointUpVariants]
      ?? HandBackPointUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandBackPointUpIcon instead. */
export { HandBackPointUpIcon as HandBackPointUp };

const HandFingersCrossedVariants = {
  "default": HandFingersCrossedIconDefault,
  "light": HandFingersCrossedIconLight,
  "regular": HandFingersCrossedIconRegular,
  "thin": HandFingersCrossedIconThin,
};

export const HandFingersCrossedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandFingersCrossedVariants[variant as keyof typeof HandFingersCrossedVariants]
      ?? HandFingersCrossedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandFingersCrossedIcon instead. */
export { HandFingersCrossedIcon as HandFingersCrossed };

const HandHeartVariants = {
  "default": HandHeartIconDefault,
  "light": HandHeartIconLight,
  "regular": HandHeartIconRegular,
  "thin": HandHeartIconThin,
};

export const HandHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHeartVariants[variant as keyof typeof HandHeartVariants]
      ?? HandHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHeartIcon instead. */
export { HandHeartIcon as HandHeart };

const HandHoldingVariants = {
  "light": HandHoldingIconLight,
  "regular": HandHoldingIconRegular,
  "thin": HandHoldingIconThin,
};

export const HandHoldingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingVariants[variant as keyof typeof HandHoldingVariants]
      ?? HandHoldingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingIcon instead. */
export { HandHoldingIcon as HandHolding };

const HandHoldingBoxVariants = {
  "default": HandHoldingBoxIconDefault,
  "light": HandHoldingBoxIconLight,
  "regular": HandHoldingBoxIconRegular,
  "thin": HandHoldingBoxIconThin,
};

export const HandHoldingBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingBoxVariants[variant as keyof typeof HandHoldingBoxVariants]
      ?? HandHoldingBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingBoxIcon instead. */
export { HandHoldingBoxIcon as HandHoldingBox };

const HandHoldingCircleDollarVariants = {
  "default": HandHoldingCircleDollarIconDefault,
  "light": HandHoldingCircleDollarIconLight,
  "regular": HandHoldingCircleDollarIconRegular,
  "thin": HandHoldingCircleDollarIconThin,
};

export const HandHoldingCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingCircleDollarVariants[variant as keyof typeof HandHoldingCircleDollarVariants]
      ?? HandHoldingCircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingCircleDollarIcon instead. */
export { HandHoldingCircleDollarIcon as HandHoldingCircleDollar };

const HandHoldingDollarVariants = {
  "default": HandHoldingDollarIconDefault,
  "light": HandHoldingDollarIconLight,
  "regular": HandHoldingDollarIconRegular,
  "thin": HandHoldingDollarIconThin,
};

export const HandHoldingDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingDollarVariants[variant as keyof typeof HandHoldingDollarVariants]
      ?? HandHoldingDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingDollarIcon instead. */
export { HandHoldingDollarIcon as HandHoldingDollar };

const HandHoldingDropletVariants = {
  "default": HandHoldingDropletIconDefault,
  "light": HandHoldingDropletIconLight,
  "regular": HandHoldingDropletIconRegular,
  "thin": HandHoldingDropletIconThin,
};

export const HandHoldingDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingDropletVariants[variant as keyof typeof HandHoldingDropletVariants]
      ?? HandHoldingDropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingDropletIcon instead. */
export { HandHoldingDropletIcon as HandHoldingDroplet };

const HandHoldingHandVariants = {
  "default": HandHoldingHandIconDefault,
  "light": HandHoldingHandIconLight,
  "regular": HandHoldingHandIconRegular,
  "thin": HandHoldingHandIconThin,
};

export const HandHoldingHandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingHandVariants[variant as keyof typeof HandHoldingHandVariants]
      ?? HandHoldingHandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingHandIcon instead. */
export { HandHoldingHandIcon as HandHoldingHand };

const HandHoldingHeartVariants = {
  "default": HandHoldingHeartIconDefault,
  "light": HandHoldingHeartIconLight,
  "regular": HandHoldingHeartIconRegular,
  "thin": HandHoldingHeartIconThin,
};

export const HandHoldingHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingHeartVariants[variant as keyof typeof HandHoldingHeartVariants]
      ?? HandHoldingHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingHeartIcon instead. */
export { HandHoldingHeartIcon as HandHoldingHeart };

const HandHoldingMagicVariants = {
  "default": HandHoldingMagicIconDefault,
  "light": HandHoldingMagicIconLight,
  "regular": HandHoldingMagicIconRegular,
  "thin": HandHoldingMagicIconThin,
};

export const HandHoldingMagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingMagicVariants[variant as keyof typeof HandHoldingMagicVariants]
      ?? HandHoldingMagicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingMagicIcon instead. */
export { HandHoldingMagicIcon as HandHoldingMagic };

const HandHoldingMedicalVariants = {
  "default": HandHoldingMedicalIconDefault,
  "light": HandHoldingMedicalIconLight,
  "regular": HandHoldingMedicalIconRegular,
  "thin": HandHoldingMedicalIconThin,
};

export const HandHoldingMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingMedicalVariants[variant as keyof typeof HandHoldingMedicalVariants]
      ?? HandHoldingMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingMedicalIcon instead. */
export { HandHoldingMedicalIcon as HandHoldingMedical };

const HandHoldingSeedlingVariants = {
  "default": HandHoldingSeedlingIconDefault,
  "light": HandHoldingSeedlingIconLight,
  "regular": HandHoldingSeedlingIconRegular,
  "thin": HandHoldingSeedlingIconThin,
};

export const HandHoldingSeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingSeedlingVariants[variant as keyof typeof HandHoldingSeedlingVariants]
      ?? HandHoldingSeedlingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingSeedlingIcon instead. */
export { HandHoldingSeedlingIcon as HandHoldingSeedling };

const HandHoldingSkullVariants = {
  "default": HandHoldingSkullIconDefault,
  "light": HandHoldingSkullIconLight,
  "regular": HandHoldingSkullIconRegular,
  "thin": HandHoldingSkullIconThin,
};

export const HandHoldingSkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingSkullVariants[variant as keyof typeof HandHoldingSkullVariants]
      ?? HandHoldingSkullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingSkullIcon instead. */
export { HandHoldingSkullIcon as HandHoldingSkull };

const HandHoldingStarVariants = {
  "default": HandHoldingStarIconDefault,
  "light": HandHoldingStarIconLight,
  "regular": HandHoldingStarIconRegular,
  "thin": HandHoldingStarIconThin,
};

export const HandHoldingStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHoldingStarVariants[variant as keyof typeof HandHoldingStarVariants]
      ?? HandHoldingStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHoldingStarIcon instead. */
export { HandHoldingStarIcon as HandHoldingStar };

const HandHornsVariants = {
  "default": HandHornsIconDefault,
  "light": HandHornsIconLight,
  "regular": HandHornsIconRegular,
  "thin": HandHornsIconThin,
};

export const HandHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandHornsVariants[variant as keyof typeof HandHornsVariants]
      ?? HandHornsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandHornsIcon instead. */
export { HandHornsIcon as HandHorns };

const HandLizardVariants = {
  "light": HandLizardIconLight,
  "regular": HandLizardIconRegular,
  "thin": HandLizardIconThin,
};

export const HandLizardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandLizardVariants[variant as keyof typeof HandLizardVariants]
      ?? HandLizardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandLizardIcon instead. */
export { HandLizardIcon as HandLizard };

const HandLoveVariants = {
  "default": HandLoveIconDefault,
  "light": HandLoveIconLight,
  "regular": HandLoveIconRegular,
  "thin": HandLoveIconThin,
};

export const HandLoveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandLoveVariants[variant as keyof typeof HandLoveVariants]
      ?? HandLoveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandLoveIcon instead. */
export { HandLoveIcon as HandLove };

const HandMiddleFingerVariants = {
  "light": HandMiddleFingerIconLight,
  "regular": HandMiddleFingerIconRegular,
  "thin": HandMiddleFingerIconThin,
};

export const HandMiddleFingerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandMiddleFingerVariants[variant as keyof typeof HandMiddleFingerVariants]
      ?? HandMiddleFingerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandMiddleFingerIcon instead. */
export { HandMiddleFingerIcon as HandMiddleFinger };

const HandPeaceVariants = {
  "default": HandPeaceIconDefault,
  "light": HandPeaceIconLight,
  "regular": HandPeaceIconRegular,
  "thin": HandPeaceIconThin,
};

export const HandPeaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPeaceVariants[variant as keyof typeof HandPeaceVariants]
      ?? HandPeaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPeaceIcon instead. */
export { HandPeaceIcon as HandPeace };

const HandPointDownVariants = {
  "default": HandPointDownIconDefault,
  "light": HandPointDownIconLight,
  "regular": HandPointDownIconRegular,
  "thin": HandPointDownIconThin,
};

export const HandPointDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointDownVariants[variant as keyof typeof HandPointDownVariants]
      ?? HandPointDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointDownIcon instead. */
export { HandPointDownIcon as HandPointDown };

const HandPointLeftVariants = {
  "default": HandPointLeftIconDefault,
  "light": HandPointLeftIconLight,
  "regular": HandPointLeftIconRegular,
  "thin": HandPointLeftIconThin,
};

export const HandPointLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointLeftVariants[variant as keyof typeof HandPointLeftVariants]
      ?? HandPointLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointLeftIcon instead. */
export { HandPointLeftIcon as HandPointLeft };

const HandPointRibbonVariants = {
  "default": HandPointRibbonIconDefault,
  "light": HandPointRibbonIconLight,
  "regular": HandPointRibbonIconRegular,
  "thin": HandPointRibbonIconThin,
};

export const HandPointRibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointRibbonVariants[variant as keyof typeof HandPointRibbonVariants]
      ?? HandPointRibbonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointRibbonIcon instead. */
export { HandPointRibbonIcon as HandPointRibbon };

const HandPointRightVariants = {
  "default": HandPointRightIconDefault,
  "light": HandPointRightIconLight,
  "regular": HandPointRightIconRegular,
  "thin": HandPointRightIconThin,
};

export const HandPointRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointRightVariants[variant as keyof typeof HandPointRightVariants]
      ?? HandPointRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointRightIcon instead. */
export { HandPointRightIcon as HandPointRight };

const HandPointUpVariants = {
  "default": HandPointUpIconDefault,
  "light": HandPointUpIconLight,
  "regular": HandPointUpIconRegular,
  "thin": HandPointUpIconThin,
};

export const HandPointUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointUpVariants[variant as keyof typeof HandPointUpVariants]
      ?? HandPointUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointUpIcon instead. */
export { HandPointUpIcon as HandPointUp };

const HandPointerVariants = {
  "default": HandPointerIconDefault,
  "light": HandPointerIconLight,
  "regular": HandPointerIconRegular,
  "thin": HandPointerIconThin,
};

export const HandPointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointerVariants[variant as keyof typeof HandPointerVariants]
      ?? HandPointerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointerIcon instead. */
export { HandPointerIcon as HandPointer };

const HandReceivingVariants = {
  "default": HandReceivingIconDefault,
  "light": HandReceivingIconLight,
  "regular": HandReceivingIconRegular,
  "thin": HandReceivingIconThin,
};

export const HandReceivingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandReceivingVariants[variant as keyof typeof HandReceivingVariants]
      ?? HandReceivingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandReceivingIcon instead. */
export { HandReceivingIcon as HandReceiving };

const HandScissorsVariants = {
  "light": HandScissorsIconLight,
  "regular": HandScissorsIconRegular,
  "thin": HandScissorsIconThin,
};

export const HandScissorsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandScissorsVariants[variant as keyof typeof HandScissorsVariants]
      ?? HandScissorsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandScissorsIcon instead. */
export { HandScissorsIcon as HandScissors };

const HandShakaVariants = {
  "default": HandShakaIconDefault,
  "light": HandShakaIconLight,
  "regular": HandShakaIconRegular,
  "thin": HandShakaIconThin,
};

export const HandShakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandShakaVariants[variant as keyof typeof HandShakaVariants]
      ?? HandShakaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandShakaIcon instead. */
export { HandShakaIcon as HandShaka };

const HandSparklesVariants = {
  "default": HandSparklesIconDefault,
  "light": HandSparklesIconLight,
  "regular": HandSparklesIconRegular,
  "thin": HandSparklesIconThin,
};

export const HandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandSparklesVariants[variant as keyof typeof HandSparklesVariants]
      ?? HandSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandSparklesIcon instead. */
export { HandSparklesIcon as HandSparkles };

const HandSpockVariants = {
  "default": HandSpockIconDefault,
  "light": HandSpockIconLight,
  "regular": HandSpockIconRegular,
  "thin": HandSpockIconThin,
};

export const HandSpockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandSpockVariants[variant as keyof typeof HandSpockVariants]
      ?? HandSpockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandSpockIcon instead. */
export { HandSpockIcon as HandSpock };

const HandWaveVariants = {
  "default": HandWaveIconDefault,
  "light": HandWaveIconLight,
  "regular": HandWaveIconRegular,
  "thin": HandWaveIconThin,
};

export const HandWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandWaveVariants[variant as keyof typeof HandWaveVariants]
      ?? HandWaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandWaveIcon instead. */
export { HandWaveIcon as HandWave };

const HandcuffsVariants = {
  "default": HandcuffsIconDefault,
  "light": HandcuffsIconLight,
  "regular": HandcuffsIconRegular,
  "thin": HandcuffsIconThin,
};

export const HandcuffsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandcuffsVariants[variant as keyof typeof HandcuffsVariants]
      ?? HandcuffsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandcuffsIcon instead. */
export { HandcuffsIcon as Handcuffs };

const HandsVariants = {
  "default": HandsIconDefault,
  "light": HandsIconLight,
  "regular": HandsIconRegular,
  "thin": HandsIconThin,
};

export const HandsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsVariants[variant as keyof typeof HandsVariants]
      ?? HandsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsIcon instead. */
export { HandsIcon as Hands };

const HandsBoundVariants = {
  "default": HandsBoundIconDefault,
  "light": HandsBoundIconLight,
  "regular": HandsBoundIconRegular,
  "thin": HandsBoundIconThin,
};

export const HandsBoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsBoundVariants[variant as keyof typeof HandsBoundVariants]
      ?? HandsBoundVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsBoundIcon instead. */
export { HandsBoundIcon as HandsBound };

const HandsBubblesVariants = {
  "default": HandsBubblesIconDefault,
  "light": HandsBubblesIconLight,
  "regular": HandsBubblesIconRegular,
  "thin": HandsBubblesIconThin,
};

export const HandsBubblesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsBubblesVariants[variant as keyof typeof HandsBubblesVariants]
      ?? HandsBubblesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsBubblesIcon instead. */
export { HandsBubblesIcon as HandsBubbles };

const HandsClappingVariants = {
  "default": HandsClappingIconDefault,
  "light": HandsClappingIconLight,
  "regular": HandsClappingIconRegular,
  "thin": HandsClappingIconThin,
};

export const HandsClappingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsClappingVariants[variant as keyof typeof HandsClappingVariants]
      ?? HandsClappingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsClappingIcon instead. */
export { HandsClappingIcon as HandsClapping };

const HandsHeartVariants = {
  "default": HandsHeartIconDefault,
  "light": HandsHeartIconLight,
  "regular": HandsHeartIconRegular,
  "thin": HandsHeartIconThin,
};

export const HandsHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHeartVariants[variant as keyof typeof HandsHeartVariants]
      ?? HandsHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHeartIcon instead. */
export { HandsHeartIcon as HandsHeart };

const HandsHelpingVariants = {
  "default": HandsHelpingIconDefault,
  "light": HandsHelpingIconLight,
  "regular": HandsHelpingIconRegular,
  "thin": HandsHelpingIconThin,
};

export const HandsHelpingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHelpingVariants[variant as keyof typeof HandsHelpingVariants]
      ?? HandsHelpingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHelpingIcon instead. */
export { HandsHelpingIcon as HandsHelping };

const HandsHoldingVariants = {
  "light": HandsHoldingIconLight,
  "regular": HandsHoldingIconRegular,
  "thin": HandsHoldingIconThin,
};

export const HandsHoldingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHoldingVariants[variant as keyof typeof HandsHoldingVariants]
      ?? HandsHoldingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHoldingIcon instead. */
export { HandsHoldingIcon as HandsHolding };

const HandsHoldingChildVariants = {
  "default": HandsHoldingChildIconDefault,
  "light": HandsHoldingChildIconLight,
  "regular": HandsHoldingChildIconRegular,
  "thin": HandsHoldingChildIconThin,
};

export const HandsHoldingChildIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHoldingChildVariants[variant as keyof typeof HandsHoldingChildVariants]
      ?? HandsHoldingChildVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHoldingChildIcon instead. */
export { HandsHoldingChildIcon as HandsHoldingChild };

const HandsHoldingCircleVariants = {
  "default": HandsHoldingCircleIconDefault,
  "light": HandsHoldingCircleIconLight,
  "regular": HandsHoldingCircleIconRegular,
  "thin": HandsHoldingCircleIconThin,
};

export const HandsHoldingCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHoldingCircleVariants[variant as keyof typeof HandsHoldingCircleVariants]
      ?? HandsHoldingCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHoldingCircleIcon instead. */
export { HandsHoldingCircleIcon as HandsHoldingCircle };

const HandsHoldingDollarVariants = {
  "default": HandsHoldingDollarIconDefault,
  "light": HandsHoldingDollarIconLight,
  "regular": HandsHoldingDollarIconRegular,
  "thin": HandsHoldingDollarIconThin,
};

export const HandsHoldingDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsHoldingDollarVariants[variant as keyof typeof HandsHoldingDollarVariants]
      ?? HandsHoldingDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsHoldingDollarIcon instead. */
export { HandsHoldingDollarIcon as HandsHoldingDollar };

const HandsPrayingVariants = {
  "default": HandsPrayingIconDefault,
  "light": HandsPrayingIconLight,
  "regular": HandsPrayingIconRegular,
  "thin": HandsPrayingIconThin,
};

export const HandsPrayingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandsPrayingVariants[variant as keyof typeof HandsPrayingVariants]
      ?? HandsPrayingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandsPrayingIcon instead. */
export { HandsPrayingIcon as HandsPraying };

const HandshakeVariants = {
  "default": HandshakeIconDefault,
  "light": HandshakeIconLight,
  "regular": HandshakeIconRegular,
  "thin": HandshakeIconThin,
};

export const HandshakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandshakeVariants[variant as keyof typeof HandshakeVariants]
      ?? HandshakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandshakeIcon instead. */
export { HandshakeIcon as Handshake };

const HandshakeAltSlashVariants = {
  "default": HandshakeAltSlashIconDefault,
  "light": HandshakeAltSlashIconLight,
  "regular": HandshakeAltSlashIconRegular,
  "thin": HandshakeAltSlashIconThin,
};

export const HandshakeAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandshakeAltSlashVariants[variant as keyof typeof HandshakeAltSlashVariants]
      ?? HandshakeAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandshakeAltSlashIcon instead. */
export { HandshakeAltSlashIcon as HandshakeAltSlash };

const HanukiahVariants = {
  "default": HanukiahIconDefault,
  "light": HanukiahIconLight,
  "regular": HanukiahIconRegular,
  "thin": HanukiahIconThin,
};

export const HanukiahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HanukiahVariants[variant as keyof typeof HanukiahVariants]
      ?? HanukiahVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HanukiahIcon instead. */
export { HanukiahIcon as Hanukiah };

const HardDriveVariants = {
  "default": HardDriveIconDefault,
  "light": HardDriveIconLight,
  "regular": HardDriveIconRegular,
  "thin": HardDriveIconThin,
};

export const HardDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HardDriveVariants[variant as keyof typeof HardDriveVariants]
      ?? HardDriveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HardDriveIcon instead. */
export { HardDriveIcon as HardDrive };

const HardHatVariants = {
  "default": HardHatIconDefault,
  "light": HardHatIconLight,
  "regular": HardHatIconRegular,
  "thin": HardHatIconThin,
};

export const HardHatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HardHatVariants[variant as keyof typeof HardHatVariants]
      ?? HardHatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HardHatIcon instead. */
export { HardHatIcon as HardHat };

const HashtagVariants = {
  "default": HashtagIconDefault,
  "light": HashtagIconLight,
  "regular": HashtagIconRegular,
  "thin": HashtagIconThin,
};

export const HashtagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HashtagVariants[variant as keyof typeof HashtagVariants]
      ?? HashtagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HashtagIcon instead. */
export { HashtagIcon as Hashtag };

const HashtagLockVariants = {
  "default": HashtagLockIconDefault,
  "light": HashtagLockIconLight,
  "regular": HashtagLockIconRegular,
  "thin": HashtagLockIconThin,
};

export const HashtagLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HashtagLockVariants[variant as keyof typeof HashtagLockVariants]
      ?? HashtagLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HashtagLockIcon instead. */
export { HashtagLockIcon as HashtagLock };

const HatBeachVariants = {
  "default": HatBeachIconDefault,
  "light": HatBeachIconLight,
  "regular": HatBeachIconRegular,
  "thin": HatBeachIconThin,
};

export const HatBeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatBeachVariants[variant as keyof typeof HatBeachVariants]
      ?? HatBeachVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatBeachIcon instead. */
export { HatBeachIcon as HatBeach };

const HatChefVariants = {
  "default": HatChefIconDefault,
  "light": HatChefIconLight,
  "regular": HatChefIconRegular,
  "thin": HatChefIconThin,
};

export const HatChefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatChefVariants[variant as keyof typeof HatChefVariants]
      ?? HatChefVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatChefIcon instead. */
export { HatChefIcon as HatChef };

const HatCowboyVariants = {
  "default": HatCowboyIconDefault,
  "light": HatCowboyIconLight,
  "regular": HatCowboyIconRegular,
  "thin": HatCowboyIconThin,
};

export const HatCowboyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatCowboyVariants[variant as keyof typeof HatCowboyVariants]
      ?? HatCowboyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatCowboyIcon instead. */
export { HatCowboyIcon as HatCowboy };

const HatCowboySideVariants = {
  "default": HatCowboySideIconDefault,
  "light": HatCowboySideIconLight,
  "regular": HatCowboySideIconRegular,
  "thin": HatCowboySideIconThin,
};

export const HatCowboySideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatCowboySideVariants[variant as keyof typeof HatCowboySideVariants]
      ?? HatCowboySideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatCowboySideIcon instead. */
export { HatCowboySideIcon as HatCowboySide };

const HatSantaVariants = {
  "default": HatSantaIconDefault,
  "light": HatSantaIconLight,
  "regular": HatSantaIconRegular,
  "thin": HatSantaIconThin,
};

export const HatSantaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatSantaVariants[variant as keyof typeof HatSantaVariants]
      ?? HatSantaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatSantaIcon instead. */
export { HatSantaIcon as HatSanta };

const HatWinterVariants = {
  "default": HatWinterIconDefault,
  "light": HatWinterIconLight,
  "regular": HatWinterIconRegular,
  "thin": HatWinterIconThin,
};

export const HatWinterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatWinterVariants[variant as keyof typeof HatWinterVariants]
      ?? HatWinterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatWinterIcon instead. */
export { HatWinterIcon as HatWinter };

const HatWitchVariants = {
  "default": HatWitchIconDefault,
  "light": HatWitchIconLight,
  "regular": HatWitchIconRegular,
  "thin": HatWitchIconThin,
};

export const HatWitchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatWitchVariants[variant as keyof typeof HatWitchVariants]
      ?? HatWitchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatWitchIcon instead. */
export { HatWitchIcon as HatWitch };

const HatWizardVariants = {
  "default": HatWizardIconDefault,
  "light": HatWizardIconLight,
  "regular": HatWizardIconRegular,
  "thin": HatWizardIconThin,
};

export const HatWizardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatWizardVariants[variant as keyof typeof HatWizardVariants]
      ?? HatWizardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatWizardIcon instead. */
export { HatWizardIcon as HatWizard };

const HeadSideVariants = {
  "default": HeadSideIconDefault,
  "light": HeadSideIconLight,
  "regular": HeadSideIconRegular,
  "thin": HeadSideIconThin,
};

export const HeadSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideVariants[variant as keyof typeof HeadSideVariants]
      ?? HeadSideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideIcon instead. */
export { HeadSideIcon as HeadSide };

const HeadSideBrainVariants = {
  "default": HeadSideBrainIconDefault,
  "light": HeadSideBrainIconLight,
  "regular": HeadSideBrainIconRegular,
  "thin": HeadSideBrainIconThin,
};

export const HeadSideBrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideBrainVariants[variant as keyof typeof HeadSideBrainVariants]
      ?? HeadSideBrainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideBrainIcon instead. */
export { HeadSideBrainIcon as HeadSideBrain };

const HeadSideCircuitVariants = {
  "default": HeadSideCircuitIconDefault,
  "light": HeadSideCircuitIconLight,
  "regular": HeadSideCircuitIconRegular,
  "thin": HeadSideCircuitIconThin,
};

export const HeadSideCircuitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideCircuitVariants[variant as keyof typeof HeadSideCircuitVariants]
      ?? HeadSideCircuitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideCircuitIcon instead. */
export { HeadSideCircuitIcon as HeadSideCircuit };

const HeadSideCoughVariants = {
  "default": HeadSideCoughIconDefault,
  "light": HeadSideCoughIconLight,
  "regular": HeadSideCoughIconRegular,
  "thin": HeadSideCoughIconThin,
};

export const HeadSideCoughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideCoughVariants[variant as keyof typeof HeadSideCoughVariants]
      ?? HeadSideCoughVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideCoughIcon instead. */
export { HeadSideCoughIcon as HeadSideCough };

const HeadSideCoughSlashVariants = {
  "default": HeadSideCoughSlashIconDefault,
  "light": HeadSideCoughSlashIconLight,
  "regular": HeadSideCoughSlashIconRegular,
  "thin": HeadSideCoughSlashIconThin,
};

export const HeadSideCoughSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideCoughSlashVariants[variant as keyof typeof HeadSideCoughSlashVariants]
      ?? HeadSideCoughSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideCoughSlashIcon instead. */
export { HeadSideCoughSlashIcon as HeadSideCoughSlash };

const HeadSideGearVariants = {
  "default": HeadSideGearIconDefault,
  "light": HeadSideGearIconLight,
  "regular": HeadSideGearIconRegular,
  "thin": HeadSideGearIconThin,
};

export const HeadSideGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideGearVariants[variant as keyof typeof HeadSideGearVariants]
      ?? HeadSideGearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideGearIcon instead. */
export { HeadSideGearIcon as HeadSideGear };

const HeadSideGogglesVariants = {
  "default": HeadSideGogglesIconDefault,
  "light": HeadSideGogglesIconLight,
  "regular": HeadSideGogglesIconRegular,
  "thin": HeadSideGogglesIconThin,
};

export const HeadSideGogglesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideGogglesVariants[variant as keyof typeof HeadSideGogglesVariants]
      ?? HeadSideGogglesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideGogglesIcon instead. */
export { HeadSideGogglesIcon as HeadSideGoggles };

const HeadSideHeadphonesVariants = {
  "default": HeadSideHeadphonesIconDefault,
  "light": HeadSideHeadphonesIconLight,
  "regular": HeadSideHeadphonesIconRegular,
  "thin": HeadSideHeadphonesIconThin,
};

export const HeadSideHeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideHeadphonesVariants[variant as keyof typeof HeadSideHeadphonesVariants]
      ?? HeadSideHeadphonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideHeadphonesIcon instead. */
export { HeadSideHeadphonesIcon as HeadSideHeadphones };

const HeadSideHeartVariants = {
  "default": HeadSideHeartIconDefault,
  "light": HeadSideHeartIconLight,
  "regular": HeadSideHeartIconRegular,
  "thin": HeadSideHeartIconThin,
};

export const HeadSideHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideHeartVariants[variant as keyof typeof HeadSideHeartVariants]
      ?? HeadSideHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideHeartIcon instead. */
export { HeadSideHeartIcon as HeadSideHeart };

const HeadSideMaskVariants = {
  "default": HeadSideMaskIconDefault,
  "light": HeadSideMaskIconLight,
  "regular": HeadSideMaskIconRegular,
  "thin": HeadSideMaskIconThin,
};

export const HeadSideMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideMaskVariants[variant as keyof typeof HeadSideMaskVariants]
      ?? HeadSideMaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideMaskIcon instead. */
export { HeadSideMaskIcon as HeadSideMask };

const HeadSideMedicalVariants = {
  "default": HeadSideMedicalIconDefault,
  "light": HeadSideMedicalIconLight,
  "regular": HeadSideMedicalIconRegular,
  "thin": HeadSideMedicalIconThin,
};

export const HeadSideMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideMedicalVariants[variant as keyof typeof HeadSideMedicalVariants]
      ?? HeadSideMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideMedicalIcon instead. */
export { HeadSideMedicalIcon as HeadSideMedical };

const HeadSideSpeakVariants = {
  "default": HeadSideSpeakIconDefault,
  "light": HeadSideSpeakIconLight,
  "regular": HeadSideSpeakIconRegular,
  "thin": HeadSideSpeakIconThin,
};

export const HeadSideSpeakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideSpeakVariants[variant as keyof typeof HeadSideSpeakVariants]
      ?? HeadSideSpeakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideSpeakIcon instead. */
export { HeadSideSpeakIcon as HeadSideSpeak };

const HeadSideVirusVariants = {
  "default": HeadSideVirusIconDefault,
  "light": HeadSideVirusIconLight,
  "regular": HeadSideVirusIconRegular,
  "thin": HeadSideVirusIconThin,
};

export const HeadSideVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadSideVirusVariants[variant as keyof typeof HeadSideVirusVariants]
      ?? HeadSideVirusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadSideVirusIcon instead. */
export { HeadSideVirusIcon as HeadSideVirus };

const HeaderVariants = {
  "light": HeaderIconLight,
  "regular": HeaderIconRegular,
  "thin": HeaderIconThin,
};

export const HeaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeaderVariants[variant as keyof typeof HeaderVariants]
      ?? HeaderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeaderIcon instead. */
export { HeaderIcon as Header };

const HeadphonesVariants = {
  "default": HeadphonesIconDefault,
  "light": HeadphonesIconLight,
  "regular": HeadphonesIconRegular,
  "thin": HeadphonesIconThin,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeadphonesSlashVariants = {
  "default": HeadphonesSlashIconDefault,
  "light": HeadphonesSlashIconLight,
  "regular": HeadphonesSlashIconRegular,
  "thin": HeadphonesSlashIconThin,
};

export const HeadphonesSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesSlashVariants[variant as keyof typeof HeadphonesSlashVariants]
      ?? HeadphonesSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesSlashIcon instead. */
export { HeadphonesSlashIcon as HeadphonesSlash };

const HeadsetVariants = {
  "default": HeadsetIconDefault,
  "light": HeadsetIconLight,
  "regular": HeadsetIconRegular,
  "thin": HeadsetIconThin,
};

export const HeadsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadsetVariants[variant as keyof typeof HeadsetVariants]
      ?? HeadsetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadsetIcon instead. */
export { HeadsetIcon as Headset };

const HeartVariants = {
  "light": HeartIconLight,
  "regular": HeartIconRegular,
  "thin": HeartIconThin,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HeartBrokenVariants = {
  "default": HeartBrokenIconDefault,
  "light": HeartBrokenIconLight,
  "regular": HeartBrokenIconRegular,
  "thin": HeartBrokenIconThin,
};

export const HeartBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartBrokenVariants[variant as keyof typeof HeartBrokenVariants]
      ?? HeartBrokenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartBrokenIcon instead. */
export { HeartBrokenIcon as HeartBroken };

const HeartCircleBoltVariants = {
  "default": HeartCircleBoltIconDefault,
  "light": HeartCircleBoltIconLight,
  "regular": HeartCircleBoltIconRegular,
  "thin": HeartCircleBoltIconThin,
};

export const HeartCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCircleBoltVariants[variant as keyof typeof HeartCircleBoltVariants]
      ?? HeartCircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCircleBoltIcon instead. */
export { HeartCircleBoltIcon as HeartCircleBolt };

const HeartCircleCheckVariants = {
  "default": HeartCircleCheckIconDefault,
  "light": HeartCircleCheckIconLight,
  "regular": HeartCircleCheckIconRegular,
  "thin": HeartCircleCheckIconThin,
};

export const HeartCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCircleCheckVariants[variant as keyof typeof HeartCircleCheckVariants]
      ?? HeartCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCircleCheckIcon instead. */
export { HeartCircleCheckIcon as HeartCircleCheck };

const HeartCircleExclamationVariants = {
  "default": HeartCircleExclamationIconDefault,
  "light": HeartCircleExclamationIconLight,
  "regular": HeartCircleExclamationIconRegular,
  "thin": HeartCircleExclamationIconThin,
};

export const HeartCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCircleExclamationVariants[variant as keyof typeof HeartCircleExclamationVariants]
      ?? HeartCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCircleExclamationIcon instead. */
export { HeartCircleExclamationIcon as HeartCircleExclamation };

const HeartCircleMinusVariants = {
  "default": HeartCircleMinusIconDefault,
  "light": HeartCircleMinusIconLight,
  "regular": HeartCircleMinusIconRegular,
  "thin": HeartCircleMinusIconThin,
};

export const HeartCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCircleMinusVariants[variant as keyof typeof HeartCircleMinusVariants]
      ?? HeartCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCircleMinusIcon instead. */
export { HeartCircleMinusIcon as HeartCircleMinus };

const HeartCirclePlusVariants = {
  "default": HeartCirclePlusIconDefault,
  "light": HeartCirclePlusIconLight,
  "regular": HeartCirclePlusIconRegular,
  "thin": HeartCirclePlusIconThin,
};

export const HeartCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCirclePlusVariants[variant as keyof typeof HeartCirclePlusVariants]
      ?? HeartCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCirclePlusIcon instead. */
export { HeartCirclePlusIcon as HeartCirclePlus };

const HeartCircleXmarkVariants = {
  "default": HeartCircleXmarkIconDefault,
  "light": HeartCircleXmarkIconLight,
  "regular": HeartCircleXmarkIconRegular,
  "thin": HeartCircleXmarkIconThin,
};

export const HeartCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartCircleXmarkVariants[variant as keyof typeof HeartCircleXmarkVariants]
      ?? HeartCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartCircleXmarkIcon instead. */
export { HeartCircleXmarkIcon as HeartCircleXmark };

const HeartHalfVariants = {
  "default": HeartHalfIconDefault,
  "light": HeartHalfIconLight,
  "regular": HeartHalfIconRegular,
  "thin": HeartHalfIconThin,
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfVariants[variant as keyof typeof HeartHalfVariants]
      ?? HeartHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfIcon instead. */
export { HeartHalfIcon as HeartHalf };

const HeartHalfAltVariants = {
  "default": HeartHalfAltIconDefault,
  "light": HeartHalfAltIconLight,
  "regular": HeartHalfAltIconRegular,
  "thin": HeartHalfAltIconThin,
};

export const HeartHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfAltVariants[variant as keyof typeof HeartHalfAltVariants]
      ?? HeartHalfAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfAltIcon instead. */
export { HeartHalfAltIcon as HeartHalfAlt };

const HeartMusicCameraBoltVariants = {
  "default": HeartMusicCameraBoltIconDefault,
  "light": HeartMusicCameraBoltIconLight,
  "regular": HeartMusicCameraBoltIconRegular,
  "thin": HeartMusicCameraBoltIconThin,
};

export const HeartMusicCameraBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartMusicCameraBoltVariants[variant as keyof typeof HeartMusicCameraBoltVariants]
      ?? HeartMusicCameraBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartMusicCameraBoltIcon instead. */
export { HeartMusicCameraBoltIcon as HeartMusicCameraBolt };

const HeartPulseVariants = {
  "default": HeartPulseIconDefault,
  "light": HeartPulseIconLight,
  "regular": HeartPulseIconRegular,
  "thin": HeartPulseIconThin,
};

export const HeartPulseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartPulseVariants[variant as keyof typeof HeartPulseVariants]
      ?? HeartPulseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartPulseIcon instead. */
export { HeartPulseIcon as HeartPulse };

const HeartRateVariants = {
  "light": HeartRateIconLight,
  "regular": HeartRateIconRegular,
  "thin": HeartRateIconThin,
};

export const HeartRateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartRateVariants[variant as keyof typeof HeartRateVariants]
      ?? HeartRateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartRateIcon instead. */
export { HeartRateIcon as HeartRate };

const HeartSlashVariants = {
  "default": HeartSlashIconDefault,
  "light": HeartSlashIconLight,
  "regular": HeartSlashIconRegular,
  "thin": HeartSlashIconThin,
};

export const HeartSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartSlashVariants[variant as keyof typeof HeartSlashVariants]
      ?? HeartSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartSlashIcon instead. */
export { HeartSlashIcon as HeartSlash };

const HeartSquareVariants = {
  "default": HeartSquareIconDefault,
  "light": HeartSquareIconLight,
  "regular": HeartSquareIconRegular,
  "thin": HeartSquareIconThin,
};

export const HeartSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartSquareVariants[variant as keyof typeof HeartSquareVariants]
      ?? HeartSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartSquareIcon instead. */
export { HeartSquareIcon as HeartSquare };

const HeartsVariants = {
  "default": HeartsIconDefault,
  "light": HeartsIconLight,
  "regular": HeartsIconRegular,
  "thin": HeartsIconThin,
};

export const HeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartsVariants[variant as keyof typeof HeartsVariants]
      ?? HeartsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartsIcon instead. */
export { HeartsIcon as Hearts };

const HeatVariants = {
  "default": HeatIconDefault,
  "light": HeatIconLight,
  "regular": HeatIconRegular,
  "thin": HeatIconThin,
};

export const HeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeatVariants[variant as keyof typeof HeatVariants]
      ?? HeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeatIcon instead. */
export { HeatIcon as Heat };

const HelicopterVariants = {
  "default": HelicopterIconDefault,
  "light": HelicopterIconLight,
  "regular": HelicopterIconRegular,
  "thin": HelicopterIconThin,
};

export const HelicopterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HelicopterVariants[variant as keyof typeof HelicopterVariants]
      ?? HelicopterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HelicopterIcon instead. */
export { HelicopterIcon as Helicopter };

const HelicopterSymbolVariants = {
  "default": HelicopterSymbolIconDefault,
  "light": HelicopterSymbolIconLight,
  "regular": HelicopterSymbolIconRegular,
  "thin": HelicopterSymbolIconThin,
};

export const HelicopterSymbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HelicopterSymbolVariants[variant as keyof typeof HelicopterSymbolVariants]
      ?? HelicopterSymbolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HelicopterSymbolIcon instead. */
export { HelicopterSymbolIcon as HelicopterSymbol };

const HelmetBattleVariants = {
  "default": HelmetBattleIconDefault,
  "light": HelmetBattleIconLight,
  "regular": HelmetBattleIconRegular,
  "thin": HelmetBattleIconThin,
};

export const HelmetBattleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HelmetBattleVariants[variant as keyof typeof HelmetBattleVariants]
      ?? HelmetBattleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HelmetBattleIcon instead. */
export { HelmetBattleIcon as HelmetBattle };

const HelmetUnVariants = {
  "default": HelmetUnIconDefault,
  "light": HelmetUnIconLight,
  "regular": HelmetUnIconRegular,
  "thin": HelmetUnIconThin,
};

export const HelmetUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HelmetUnVariants[variant as keyof typeof HelmetUnVariants]
      ?? HelmetUnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HelmetUnIcon instead. */
export { HelmetUnIcon as HelmetUn };

const HeptagonVariants = {
  "light": HeptagonIconLight,
  "regular": HeptagonIconRegular,
  "thin": HeptagonIconThin,
};

export const HeptagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeptagonVariants[variant as keyof typeof HeptagonVariants]
      ?? HeptagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeptagonIcon instead. */
export { HeptagonIcon as Heptagon };

const HexagonVariants = {
  "light": HexagonIconLight,
  "regular": HexagonIconRegular,
  "thin": HexagonIconThin,
};

export const HexagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonVariants[variant as keyof typeof HexagonVariants]
      ?? HexagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonIcon instead. */
export { HexagonIcon as Hexagon };

const HexagonCheckVariants = {
  "default": HexagonCheckIconDefault,
  "light": HexagonCheckIconLight,
  "regular": HexagonCheckIconRegular,
  "thin": HexagonCheckIconThin,
};

export const HexagonCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonCheckVariants[variant as keyof typeof HexagonCheckVariants]
      ?? HexagonCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonCheckIcon instead. */
export { HexagonCheckIcon as HexagonCheck };

const HexagonDivideVariants = {
  "default": HexagonDivideIconDefault,
  "light": HexagonDivideIconLight,
  "regular": HexagonDivideIconRegular,
  "thin": HexagonDivideIconThin,
};

export const HexagonDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonDivideVariants[variant as keyof typeof HexagonDivideVariants]
      ?? HexagonDivideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonDivideIcon instead. */
export { HexagonDivideIcon as HexagonDivide };

const HexagonEqualsVariants = {
  "default": HexagonEqualsIconDefault,
  "light": HexagonEqualsIconLight,
  "regular": HexagonEqualsIconRegular,
  "thin": HexagonEqualsIconThin,
};

export const HexagonEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonEqualsVariants[variant as keyof typeof HexagonEqualsVariants]
      ?? HexagonEqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonEqualsIcon instead. */
export { HexagonEqualsIcon as HexagonEquals };

const HexagonExclamationVariants = {
  "default": HexagonExclamationIconDefault,
  "light": HexagonExclamationIconLight,
  "regular": HexagonExclamationIconRegular,
  "thin": HexagonExclamationIconThin,
};

export const HexagonExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonExclamationVariants[variant as keyof typeof HexagonExclamationVariants]
      ?? HexagonExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonExclamationIcon instead. */
export { HexagonExclamationIcon as HexagonExclamation };

const HexagonImageVariants = {
  "default": HexagonImageIconDefault,
  "light": HexagonImageIconLight,
  "regular": HexagonImageIconRegular,
  "thin": HexagonImageIconThin,
};

export const HexagonImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonImageVariants[variant as keyof typeof HexagonImageVariants]
      ?? HexagonImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonImageIcon instead. */
export { HexagonImageIcon as HexagonImage };

const HexagonMinusVariants = {
  "default": HexagonMinusIconDefault,
  "light": HexagonMinusIconLight,
  "regular": HexagonMinusIconRegular,
  "thin": HexagonMinusIconThin,
};

export const HexagonMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonMinusVariants[variant as keyof typeof HexagonMinusVariants]
      ?? HexagonMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonMinusIcon instead. */
export { HexagonMinusIcon as HexagonMinus };

const HexagonNodesVariants = {
  "default": HexagonNodesIconDefault,
  "light": HexagonNodesIconLight,
  "regular": HexagonNodesIconRegular,
  "thin": HexagonNodesIconThin,
};

export const HexagonNodesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonNodesVariants[variant as keyof typeof HexagonNodesVariants]
      ?? HexagonNodesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonNodesIcon instead. */
export { HexagonNodesIcon as HexagonNodes };

const HexagonNodesBoltVariants = {
  "default": HexagonNodesBoltIconDefault,
  "light": HexagonNodesBoltIconLight,
  "regular": HexagonNodesBoltIconRegular,
  "thin": HexagonNodesBoltIconThin,
};

export const HexagonNodesBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonNodesBoltVariants[variant as keyof typeof HexagonNodesBoltVariants]
      ?? HexagonNodesBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonNodesBoltIcon instead. */
export { HexagonNodesBoltIcon as HexagonNodesBolt };

const HexagonPlusVariants = {
  "default": HexagonPlusIconDefault,
  "light": HexagonPlusIconLight,
  "regular": HexagonPlusIconRegular,
  "thin": HexagonPlusIconThin,
};

export const HexagonPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonPlusVariants[variant as keyof typeof HexagonPlusVariants]
      ?? HexagonPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonPlusIcon instead. */
export { HexagonPlusIcon as HexagonPlus };

const HexagonVerticalNftVariants = {
  "default": HexagonVerticalNftIconDefault,
  "light": HexagonVerticalNftIconLight,
  "regular": HexagonVerticalNftIconRegular,
  "thin": HexagonVerticalNftIconThin,
};

export const HexagonVerticalNftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonVerticalNftVariants[variant as keyof typeof HexagonVerticalNftVariants]
      ?? HexagonVerticalNftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonVerticalNftIcon instead. */
export { HexagonVerticalNftIcon as HexagonVerticalNft };

const HexagonXmarkVariants = {
  "default": HexagonXmarkIconDefault,
  "light": HexagonXmarkIconLight,
  "regular": HexagonXmarkIconRegular,
  "thin": HexagonXmarkIconThin,
};

export const HexagonXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HexagonXmarkVariants[variant as keyof typeof HexagonXmarkVariants]
      ?? HexagonXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HexagonXmarkIcon instead. */
export { HexagonXmarkIcon as HexagonXmark };

const HighDefinitionVariants = {
  "default": HighDefinitionIconDefault,
  "light": HighDefinitionIconLight,
  "regular": HighDefinitionIconRegular,
  "thin": HighDefinitionIconThin,
};

export const HighDefinitionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HighDefinitionVariants[variant as keyof typeof HighDefinitionVariants]
      ?? HighDefinitionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HighDefinitionIcon instead. */
export { HighDefinitionIcon as HighDefinition };

const HighlighterVariants = {
  "default": HighlighterIconDefault,
  "light": HighlighterIconLight,
  "regular": HighlighterIconRegular,
  "thin": HighlighterIconThin,
};

export const HighlighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HighlighterVariants[variant as keyof typeof HighlighterVariants]
      ?? HighlighterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HighlighterIcon instead. */
export { HighlighterIcon as Highlighter };

const HighlighterLineVariants = {
  "default": HighlighterLineIconDefault,
  "light": HighlighterLineIconLight,
  "regular": HighlighterLineIconRegular,
  "thin": HighlighterLineIconThin,
};

export const HighlighterLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HighlighterLineVariants[variant as keyof typeof HighlighterLineVariants]
      ?? HighlighterLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HighlighterLineIcon instead. */
export { HighlighterLineIcon as HighlighterLine };

const HikingVariants = {
  "default": HikingIconDefault,
  "light": HikingIconLight,
  "regular": HikingIconRegular,
  "thin": HikingIconThin,
};

export const HikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HikingVariants[variant as keyof typeof HikingVariants]
      ?? HikingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HikingIcon instead. */
export { HikingIcon as Hiking };

const HillAvalancheVariants = {
  "default": HillAvalancheIconDefault,
  "light": HillAvalancheIconLight,
  "regular": HillAvalancheIconRegular,
  "thin": HillAvalancheIconThin,
};

export const HillAvalancheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HillAvalancheVariants[variant as keyof typeof HillAvalancheVariants]
      ?? HillAvalancheVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HillAvalancheIcon instead. */
export { HillAvalancheIcon as HillAvalanche };

const HillRockslideVariants = {
  "default": HillRockslideIconDefault,
  "light": HillRockslideIconLight,
  "regular": HillRockslideIconRegular,
  "thin": HillRockslideIconThin,
};

export const HillRockslideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HillRockslideVariants[variant as keyof typeof HillRockslideVariants]
      ?? HillRockslideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HillRockslideIcon instead. */
export { HillRockslideIcon as HillRockslide };

const HippoVariants = {
  "default": HippoIconDefault,
  "light": HippoIconLight,
  "regular": HippoIconRegular,
  "thin": HippoIconThin,
};

export const HippoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HippoVariants[variant as keyof typeof HippoVariants]
      ?? HippoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HippoIcon instead. */
export { HippoIcon as Hippo };

const HockeyMaskVariants = {
  "default": HockeyMaskIconDefault,
  "light": HockeyMaskIconLight,
  "regular": HockeyMaskIconRegular,
  "thin": HockeyMaskIconThin,
};

export const HockeyMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HockeyMaskVariants[variant as keyof typeof HockeyMaskVariants]
      ?? HockeyMaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HockeyMaskIcon instead. */
export { HockeyMaskIcon as HockeyMask };

const HockeyPuckVariants = {
  "default": HockeyPuckIconDefault,
  "light": HockeyPuckIconLight,
  "regular": HockeyPuckIconRegular,
  "thin": HockeyPuckIconThin,
};

export const HockeyPuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HockeyPuckVariants[variant as keyof typeof HockeyPuckVariants]
      ?? HockeyPuckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HockeyPuckIcon instead. */
export { HockeyPuckIcon as HockeyPuck };

const HockeyStickVariants = {
  "default": HockeyStickIconDefault,
  "light": HockeyStickIconLight,
  "regular": HockeyStickIconRegular,
  "thin": HockeyStickIconThin,
};

export const HockeyStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HockeyStickVariants[variant as keyof typeof HockeyStickVariants]
      ?? HockeyStickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HockeyStickIcon instead. */
export { HockeyStickIcon as HockeyStick };

const HockeyStickPuckVariants = {
  "default": HockeyStickPuckIconDefault,
  "light": HockeyStickPuckIconLight,
  "regular": HockeyStickPuckIconRegular,
  "thin": HockeyStickPuckIconThin,
};

export const HockeyStickPuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HockeyStickPuckVariants[variant as keyof typeof HockeyStickPuckVariants]
      ?? HockeyStickPuckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HockeyStickPuckIcon instead. */
export { HockeyStickPuckIcon as HockeyStickPuck };

const HockeySticksVariants = {
  "default": HockeySticksIconDefault,
  "light": HockeySticksIconLight,
  "regular": HockeySticksIconRegular,
  "thin": HockeySticksIconThin,
};

export const HockeySticksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HockeySticksVariants[variant as keyof typeof HockeySticksVariants]
      ?? HockeySticksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HockeySticksIcon instead. */
export { HockeySticksIcon as HockeySticks };

const HollyBerryVariants = {
  "default": HollyBerryIconDefault,
  "light": HollyBerryIconLight,
  "regular": HollyBerryIconRegular,
  "thin": HollyBerryIconThin,
};

export const HollyBerryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HollyBerryVariants[variant as keyof typeof HollyBerryVariants]
      ?? HollyBerryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HollyBerryIcon instead. */
export { HollyBerryIcon as HollyBerry };

const HomeVariants = {
  "default": HomeIconDefault,
  "light": HomeIconLight,
  "regular": HomeIconRegular,
  "thin": HomeIconThin,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HomeBlankVariants = {
  "default": HomeBlankIconDefault,
  "light": HomeBlankIconLight,
  "regular": HomeBlankIconRegular,
  "thin": HomeBlankIconThin,
};

export const HomeBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeBlankVariants[variant as keyof typeof HomeBlankVariants]
      ?? HomeBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeBlankIcon instead. */
export { HomeBlankIcon as HomeBlank };

const HomeHeartVariants = {
  "default": HomeHeartIconDefault,
  "light": HomeHeartIconLight,
  "regular": HomeHeartIconRegular,
  "thin": HomeHeartIconThin,
};

export const HomeHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeHeartVariants[variant as keyof typeof HomeHeartVariants]
      ?? HomeHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeHeartIcon instead. */
export { HomeHeartIcon as HomeHeart };

const HomeLgVariants = {
  "default": HomeLgIconDefault,
  "light": HomeLgIconLight,
  "regular": HomeLgIconRegular,
  "thin": HomeLgIconThin,
};

export const HomeLgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeLgVariants[variant as keyof typeof HomeLgVariants]
      ?? HomeLgVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeLgIcon instead. */
export { HomeLgIcon as HomeLg };

const HomeUserVariants = {
  "default": HomeUserIconDefault,
  "light": HomeUserIconLight,
  "regular": HomeUserIconRegular,
  "thin": HomeUserIconThin,
};

export const HomeUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeUserVariants[variant as keyof typeof HomeUserVariants]
      ?? HomeUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeUserIcon instead. */
export { HomeUserIcon as HomeUser };

const HoneyPotVariants = {
  "default": HoneyPotIconDefault,
  "light": HoneyPotIconLight,
  "regular": HoneyPotIconRegular,
  "thin": HoneyPotIconThin,
};

export const HoneyPotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HoneyPotVariants[variant as keyof typeof HoneyPotVariants]
      ?? HoneyPotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HoneyPotIcon instead. */
export { HoneyPotIcon as HoneyPot };

const HoodCloakVariants = {
  "default": HoodCloakIconDefault,
  "light": HoodCloakIconLight,
  "regular": HoodCloakIconRegular,
  "thin": HoodCloakIconThin,
};

export const HoodCloakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HoodCloakVariants[variant as keyof typeof HoodCloakVariants]
      ?? HoodCloakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HoodCloakIcon instead. */
export { HoodCloakIcon as HoodCloak };

const HorizontalRuleVariants = {
  "light": HorizontalRuleIconLight,
  "regular": HorizontalRuleIconRegular,
  "thin": HorizontalRuleIconThin,
};

export const HorizontalRuleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HorizontalRuleVariants[variant as keyof typeof HorizontalRuleVariants]
      ?? HorizontalRuleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HorizontalRuleIcon instead. */
export { HorizontalRuleIcon as HorizontalRule };

const HorseVariants = {
  "default": HorseIconDefault,
  "light": HorseIconLight,
  "regular": HorseIconRegular,
  "thin": HorseIconThin,
};

export const HorseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HorseVariants[variant as keyof typeof HorseVariants]
      ?? HorseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HorseIcon instead. */
export { HorseIcon as Horse };

const HorseHeadVariants = {
  "default": HorseHeadIconDefault,
  "light": HorseHeadIconLight,
  "regular": HorseHeadIconRegular,
  "thin": HorseHeadIconThin,
};

export const HorseHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HorseHeadVariants[variant as keyof typeof HorseHeadVariants]
      ?? HorseHeadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HorseHeadIcon instead. */
export { HorseHeadIcon as HorseHead };

const HorseSaddleVariants = {
  "default": HorseSaddleIconDefault,
  "light": HorseSaddleIconLight,
  "regular": HorseSaddleIconRegular,
  "thin": HorseSaddleIconThin,
};

export const HorseSaddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HorseSaddleVariants[variant as keyof typeof HorseSaddleVariants]
      ?? HorseSaddleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HorseSaddleIcon instead. */
export { HorseSaddleIcon as HorseSaddle };

const HorseshoeVariants = {
  "default": HorseshoeIconDefault,
  "light": HorseshoeIconLight,
  "regular": HorseshoeIconRegular,
  "thin": HorseshoeIconThin,
};

export const HorseshoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HorseshoeVariants[variant as keyof typeof HorseshoeVariants]
      ?? HorseshoeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HorseshoeIcon instead. */
export { HorseshoeIcon as Horseshoe };

const HoseVariants = {
  "default": HoseIconDefault,
  "light": HoseIconLight,
  "regular": HoseIconRegular,
  "thin": HoseIconThin,
};

export const HoseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HoseVariants[variant as keyof typeof HoseVariants]
      ?? HoseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HoseIcon instead. */
export { HoseIcon as Hose };

const HoseReelVariants = {
  "default": HoseReelIconDefault,
  "light": HoseReelIconLight,
  "regular": HoseReelIconRegular,
  "thin": HoseReelIconThin,
};

export const HoseReelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HoseReelVariants[variant as keyof typeof HoseReelVariants]
      ?? HoseReelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HoseReelIcon instead. */
export { HoseReelIcon as HoseReel };

const HospitalVariants = {
  "default": HospitalIconDefault,
  "light": HospitalIconLight,
  "regular": HospitalIconRegular,
  "thin": HospitalIconThin,
};

export const HospitalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HospitalVariants[variant as keyof typeof HospitalVariants]
      ?? HospitalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HospitalIcon instead. */
export { HospitalIcon as Hospital };

const HospitalUserVariants = {
  "default": HospitalUserIconDefault,
  "light": HospitalUserIconLight,
  "regular": HospitalUserIconRegular,
  "thin": HospitalUserIconThin,
};

export const HospitalUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HospitalUserVariants[variant as keyof typeof HospitalUserVariants]
      ?? HospitalUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HospitalUserIcon instead. */
export { HospitalUserIcon as HospitalUser };

const HospitalsVariants = {
  "default": HospitalsIconDefault,
  "light": HospitalsIconLight,
  "regular": HospitalsIconRegular,
  "thin": HospitalsIconThin,
};

export const HospitalsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HospitalsVariants[variant as keyof typeof HospitalsVariants]
      ?? HospitalsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HospitalsIcon instead. */
export { HospitalsIcon as Hospitals };

const HotTubVariants = {
  "default": HotTubIconDefault,
  "light": HotTubIconLight,
  "regular": HotTubIconRegular,
  "thin": HotTubIconThin,
};

export const HotTubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HotTubVariants[variant as keyof typeof HotTubVariants]
      ?? HotTubVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HotTubIcon instead. */
export { HotTubIcon as HotTub };

const HotdogVariants = {
  "default": HotdogIconDefault,
  "light": HotdogIconLight,
  "regular": HotdogIconRegular,
  "thin": HotdogIconThin,
};

export const HotdogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HotdogVariants[variant as keyof typeof HotdogVariants]
      ?? HotdogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HotdogIcon instead. */
export { HotdogIcon as Hotdog };

const HotelVariants = {
  "default": HotelIconDefault,
  "light": HotelIconLight,
  "regular": HotelIconRegular,
  "thin": HotelIconThin,
};

export const HotelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HotelVariants[variant as keyof typeof HotelVariants]
      ?? HotelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HotelIcon instead. */
export { HotelIcon as Hotel };

const HourglassVariants = {
  "default": HourglassIconDefault,
  "light": HourglassIconLight,
  "regular": HourglassIconRegular,
  "thin": HourglassIconThin,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };

const Hourglass1Variants = {
  "default": Hourglass1IconDefault,
  "light": Hourglass1IconLight,
  "regular": Hourglass1IconRegular,
  "thin": Hourglass1IconThin,
};

export const Hourglass1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Hourglass1Variants[variant as keyof typeof Hourglass1Variants]
      ?? Hourglass1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Hourglass1Icon instead. */
export { Hourglass1Icon as Hourglass1 };

const Hourglass2Variants = {
  "default": Hourglass2IconDefault,
  "light": Hourglass2IconLight,
  "regular": Hourglass2IconRegular,
  "thin": Hourglass2IconThin,
};

export const Hourglass2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Hourglass2Variants[variant as keyof typeof Hourglass2Variants]
      ?? Hourglass2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Hourglass2Icon instead. */
export { Hourglass2Icon as Hourglass2 };

const Hourglass3Variants = {
  "default": Hourglass3IconDefault,
  "light": Hourglass3IconLight,
  "regular": Hourglass3IconRegular,
  "thin": Hourglass3IconThin,
};

export const Hourglass3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Hourglass3Variants[variant as keyof typeof Hourglass3Variants]
      ?? Hourglass3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Hourglass3Icon instead. */
export { Hourglass3Icon as Hourglass3 };

const HourglassClockVariants = {
  "default": HourglassClockIconDefault,
  "light": HourglassClockIconLight,
  "regular": HourglassClockIconRegular,
  "thin": HourglassClockIconThin,
};

export const HourglassClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassClockVariants[variant as keyof typeof HourglassClockVariants]
      ?? HourglassClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassClockIcon instead. */
export { HourglassClockIcon as HourglassClock };

const HouseBuildingVariants = {
  "default": HouseBuildingIconDefault,
  "light": HouseBuildingIconLight,
  "regular": HouseBuildingIconRegular,
  "thin": HouseBuildingIconThin,
};

export const HouseBuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseBuildingVariants[variant as keyof typeof HouseBuildingVariants]
      ?? HouseBuildingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseBuildingIcon instead. */
export { HouseBuildingIcon as HouseBuilding };

const HouseChimneyBlankVariants = {
  "default": HouseChimneyBlankIconDefault,
  "light": HouseChimneyBlankIconLight,
  "regular": HouseChimneyBlankIconRegular,
  "thin": HouseChimneyBlankIconThin,
};

export const HouseChimneyBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseChimneyBlankVariants[variant as keyof typeof HouseChimneyBlankVariants]
      ?? HouseChimneyBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseChimneyBlankIcon instead. */
export { HouseChimneyBlankIcon as HouseChimneyBlank };

const HouseChimneyCrackVariants = {
  "default": HouseChimneyCrackIconDefault,
  "light": HouseChimneyCrackIconLight,
  "regular": HouseChimneyCrackIconRegular,
  "thin": HouseChimneyCrackIconThin,
};

export const HouseChimneyCrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseChimneyCrackVariants[variant as keyof typeof HouseChimneyCrackVariants]
      ?? HouseChimneyCrackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseChimneyCrackIcon instead. */
export { HouseChimneyCrackIcon as HouseChimneyCrack };

const HouseChimneyHeartVariants = {
  "default": HouseChimneyHeartIconDefault,
  "light": HouseChimneyHeartIconLight,
  "regular": HouseChimneyHeartIconRegular,
  "thin": HouseChimneyHeartIconThin,
};

export const HouseChimneyHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseChimneyHeartVariants[variant as keyof typeof HouseChimneyHeartVariants]
      ?? HouseChimneyHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseChimneyHeartIcon instead. */
export { HouseChimneyHeartIcon as HouseChimneyHeart };

const HouseChimneyUserVariants = {
  "default": HouseChimneyUserIconDefault,
  "light": HouseChimneyUserIconLight,
  "regular": HouseChimneyUserIconRegular,
  "thin": HouseChimneyUserIconThin,
};

export const HouseChimneyUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseChimneyUserVariants[variant as keyof typeof HouseChimneyUserVariants]
      ?? HouseChimneyUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseChimneyUserIcon instead. */
export { HouseChimneyUserIcon as HouseChimneyUser };

const HouseChimneyWindowVariants = {
  "default": HouseChimneyWindowIconDefault,
  "light": HouseChimneyWindowIconLight,
  "regular": HouseChimneyWindowIconRegular,
  "thin": HouseChimneyWindowIconThin,
};

export const HouseChimneyWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseChimneyWindowVariants[variant as keyof typeof HouseChimneyWindowVariants]
      ?? HouseChimneyWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseChimneyWindowIcon instead. */
export { HouseChimneyWindowIcon as HouseChimneyWindow };

const HouseCircleCheckVariants = {
  "default": HouseCircleCheckIconDefault,
  "light": HouseCircleCheckIconLight,
  "regular": HouseCircleCheckIconRegular,
  "thin": HouseCircleCheckIconThin,
};

export const HouseCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseCircleCheckVariants[variant as keyof typeof HouseCircleCheckVariants]
      ?? HouseCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseCircleCheckIcon instead. */
export { HouseCircleCheckIcon as HouseCircleCheck };

const HouseCircleExclamationVariants = {
  "default": HouseCircleExclamationIconDefault,
  "light": HouseCircleExclamationIconLight,
  "regular": HouseCircleExclamationIconRegular,
  "thin": HouseCircleExclamationIconThin,
};

export const HouseCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseCircleExclamationVariants[variant as keyof typeof HouseCircleExclamationVariants]
      ?? HouseCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseCircleExclamationIcon instead. */
export { HouseCircleExclamationIcon as HouseCircleExclamation };

const HouseCircleXmarkVariants = {
  "default": HouseCircleXmarkIconDefault,
  "light": HouseCircleXmarkIconLight,
  "regular": HouseCircleXmarkIconRegular,
  "thin": HouseCircleXmarkIconThin,
};

export const HouseCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseCircleXmarkVariants[variant as keyof typeof HouseCircleXmarkVariants]
      ?? HouseCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseCircleXmarkIcon instead. */
export { HouseCircleXmarkIcon as HouseCircleXmark };

const HouseCrackVariants = {
  "default": HouseCrackIconDefault,
  "light": HouseCrackIconLight,
  "regular": HouseCrackIconRegular,
  "thin": HouseCrackIconThin,
};

export const HouseCrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseCrackVariants[variant as keyof typeof HouseCrackVariants]
      ?? HouseCrackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseCrackIcon instead. */
export { HouseCrackIcon as HouseCrack };

const HouseDayVariants = {
  "default": HouseDayIconDefault,
  "light": HouseDayIconLight,
  "regular": HouseDayIconRegular,
  "thin": HouseDayIconThin,
};

export const HouseDayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseDayVariants[variant as keyof typeof HouseDayVariants]
      ?? HouseDayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseDayIcon instead. */
export { HouseDayIcon as HouseDay };

const HouseFireVariants = {
  "default": HouseFireIconDefault,
  "light": HouseFireIconLight,
  "regular": HouseFireIconRegular,
  "thin": HouseFireIconThin,
};

export const HouseFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseFireVariants[variant as keyof typeof HouseFireVariants]
      ?? HouseFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseFireIcon instead. */
export { HouseFireIcon as HouseFire };

const HouseFlagVariants = {
  "default": HouseFlagIconDefault,
  "light": HouseFlagIconLight,
  "regular": HouseFlagIconRegular,
  "thin": HouseFlagIconThin,
};

export const HouseFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseFlagVariants[variant as keyof typeof HouseFlagVariants]
      ?? HouseFlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseFlagIcon instead. */
export { HouseFlagIcon as HouseFlag };

const HouseFloodVariants = {
  "default": HouseFloodIconDefault,
  "light": HouseFloodIconLight,
  "regular": HouseFloodIconRegular,
  "thin": HouseFloodIconThin,
};

export const HouseFloodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseFloodVariants[variant as keyof typeof HouseFloodVariants]
      ?? HouseFloodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseFloodIcon instead. */
export { HouseFloodIcon as HouseFlood };

const HouseFloodWaterVariants = {
  "default": HouseFloodWaterIconDefault,
  "light": HouseFloodWaterIconLight,
  "regular": HouseFloodWaterIconRegular,
  "thin": HouseFloodWaterIconThin,
};

export const HouseFloodWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseFloodWaterVariants[variant as keyof typeof HouseFloodWaterVariants]
      ?? HouseFloodWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseFloodWaterIcon instead. */
export { HouseFloodWaterIcon as HouseFloodWater };

const HouseFloodWaterCircleArrowRightVariants = {
  "default": HouseFloodWaterCircleArrowRightIconDefault,
  "light": HouseFloodWaterCircleArrowRightIconLight,
  "regular": HouseFloodWaterCircleArrowRightIconRegular,
  "thin": HouseFloodWaterCircleArrowRightIconThin,
};

export const HouseFloodWaterCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseFloodWaterCircleArrowRightVariants[variant as keyof typeof HouseFloodWaterCircleArrowRightVariants]
      ?? HouseFloodWaterCircleArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseFloodWaterCircleArrowRightIcon instead. */
export { HouseFloodWaterCircleArrowRightIcon as HouseFloodWaterCircleArrowRight };

const HouseLaptopVariants = {
  "default": HouseLaptopIconDefault,
  "light": HouseLaptopIconLight,
  "regular": HouseLaptopIconRegular,
  "thin": HouseLaptopIconThin,
};

export const HouseLaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseLaptopVariants[variant as keyof typeof HouseLaptopVariants]
      ?? HouseLaptopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseLaptopIcon instead. */
export { HouseLaptopIcon as HouseLaptop };

const HouseLeaveVariants = {
  "default": HouseLeaveIconDefault,
  "light": HouseLeaveIconLight,
  "regular": HouseLeaveIconRegular,
  "thin": HouseLeaveIconThin,
};

export const HouseLeaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseLeaveVariants[variant as keyof typeof HouseLeaveVariants]
      ?? HouseLeaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseLeaveIcon instead. */
export { HouseLeaveIcon as HouseLeave };

const HouseLockVariants = {
  "default": HouseLockIconDefault,
  "light": HouseLockIconLight,
  "regular": HouseLockIconRegular,
  "thin": HouseLockIconThin,
};

export const HouseLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseLockVariants[variant as keyof typeof HouseLockVariants]
      ?? HouseLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseLockIcon instead. */
export { HouseLockIcon as HouseLock };

const HouseMedicalVariants = {
  "default": HouseMedicalIconDefault,
  "light": HouseMedicalIconLight,
  "regular": HouseMedicalIconRegular,
  "thin": HouseMedicalIconThin,
};

export const HouseMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseMedicalVariants[variant as keyof typeof HouseMedicalVariants]
      ?? HouseMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseMedicalIcon instead. */
export { HouseMedicalIcon as HouseMedical };

const HouseMedicalCircleCheckVariants = {
  "default": HouseMedicalCircleCheckIconDefault,
  "light": HouseMedicalCircleCheckIconLight,
  "regular": HouseMedicalCircleCheckIconRegular,
  "thin": HouseMedicalCircleCheckIconThin,
};

export const HouseMedicalCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseMedicalCircleCheckVariants[variant as keyof typeof HouseMedicalCircleCheckVariants]
      ?? HouseMedicalCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseMedicalCircleCheckIcon instead. */
export { HouseMedicalCircleCheckIcon as HouseMedicalCircleCheck };

const HouseMedicalCircleExclamationVariants = {
  "default": HouseMedicalCircleExclamationIconDefault,
  "light": HouseMedicalCircleExclamationIconLight,
  "regular": HouseMedicalCircleExclamationIconRegular,
  "thin": HouseMedicalCircleExclamationIconThin,
};

export const HouseMedicalCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseMedicalCircleExclamationVariants[variant as keyof typeof HouseMedicalCircleExclamationVariants]
      ?? HouseMedicalCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseMedicalCircleExclamationIcon instead. */
export { HouseMedicalCircleExclamationIcon as HouseMedicalCircleExclamation };

const HouseMedicalCircleXmarkVariants = {
  "default": HouseMedicalCircleXmarkIconDefault,
  "light": HouseMedicalCircleXmarkIconLight,
  "regular": HouseMedicalCircleXmarkIconRegular,
  "thin": HouseMedicalCircleXmarkIconThin,
};

export const HouseMedicalCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseMedicalCircleXmarkVariants[variant as keyof typeof HouseMedicalCircleXmarkVariants]
      ?? HouseMedicalCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseMedicalCircleXmarkIcon instead. */
export { HouseMedicalCircleXmarkIcon as HouseMedicalCircleXmark };

const HouseMedicalFlagVariants = {
  "default": HouseMedicalFlagIconDefault,
  "light": HouseMedicalFlagIconLight,
  "regular": HouseMedicalFlagIconRegular,
  "thin": HouseMedicalFlagIconThin,
};

export const HouseMedicalFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseMedicalFlagVariants[variant as keyof typeof HouseMedicalFlagVariants]
      ?? HouseMedicalFlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseMedicalFlagIcon instead. */
export { HouseMedicalFlagIcon as HouseMedicalFlag };

const HouseNightVariants = {
  "default": HouseNightIconDefault,
  "light": HouseNightIconLight,
  "regular": HouseNightIconRegular,
  "thin": HouseNightIconThin,
};

export const HouseNightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseNightVariants[variant as keyof typeof HouseNightVariants]
      ?? HouseNightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseNightIcon instead. */
export { HouseNightIcon as HouseNight };

const HousePersonArriveVariants = {
  "default": HousePersonArriveIconDefault,
  "light": HousePersonArriveIconLight,
  "regular": HousePersonArriveIconRegular,
  "thin": HousePersonArriveIconThin,
};

export const HousePersonArriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HousePersonArriveVariants[variant as keyof typeof HousePersonArriveVariants]
      ?? HousePersonArriveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HousePersonArriveIcon instead. */
export { HousePersonArriveIcon as HousePersonArrive };

const HouseSignalVariants = {
  "default": HouseSignalIconDefault,
  "light": HouseSignalIconLight,
  "regular": HouseSignalIconRegular,
  "thin": HouseSignalIconThin,
};

export const HouseSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseSignalVariants[variant as keyof typeof HouseSignalVariants]
      ?? HouseSignalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseSignalIcon instead. */
export { HouseSignalIcon as HouseSignal };

const HouseTreeVariants = {
  "default": HouseTreeIconDefault,
  "light": HouseTreeIconLight,
  "regular": HouseTreeIconRegular,
  "thin": HouseTreeIconThin,
};

export const HouseTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseTreeVariants[variant as keyof typeof HouseTreeVariants]
      ?? HouseTreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseTreeIcon instead. */
export { HouseTreeIcon as HouseTree };

const HouseTsunamiVariants = {
  "default": HouseTsunamiIconDefault,
  "light": HouseTsunamiIconLight,
  "regular": HouseTsunamiIconRegular,
  "thin": HouseTsunamiIconThin,
};

export const HouseTsunamiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseTsunamiVariants[variant as keyof typeof HouseTsunamiVariants]
      ?? HouseTsunamiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseTsunamiIcon instead. */
export { HouseTsunamiIcon as HouseTsunami };

const HouseTurretVariants = {
  "default": HouseTurretIconDefault,
  "light": HouseTurretIconLight,
  "regular": HouseTurretIconRegular,
  "thin": HouseTurretIconThin,
};

export const HouseTurretIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseTurretVariants[variant as keyof typeof HouseTurretVariants]
      ?? HouseTurretVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseTurretIcon instead. */
export { HouseTurretIcon as HouseTurret };

const HouseUnlockVariants = {
  "default": HouseUnlockIconDefault,
  "light": HouseUnlockIconLight,
  "regular": HouseUnlockIconRegular,
  "thin": HouseUnlockIconThin,
};

export const HouseUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseUnlockVariants[variant as keyof typeof HouseUnlockVariants]
      ?? HouseUnlockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseUnlockIcon instead. */
export { HouseUnlockIcon as HouseUnlock };

const HouseWindowVariants = {
  "default": HouseWindowIconDefault,
  "light": HouseWindowIconLight,
  "regular": HouseWindowIconRegular,
  "thin": HouseWindowIconThin,
};

export const HouseWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HouseWindowVariants[variant as keyof typeof HouseWindowVariants]
      ?? HouseWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HouseWindowIcon instead. */
export { HouseWindowIcon as HouseWindow };

const HryvniaVariants = {
  "default": HryvniaIconDefault,
  "light": HryvniaIconLight,
  "regular": HryvniaIconRegular,
  "thin": HryvniaIconThin,
};

export const HryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HryvniaVariants[variant as keyof typeof HryvniaVariants]
      ?? HryvniaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HryvniaIcon instead. */
export { HryvniaIcon as Hryvnia };

const HurricaneVariants = {
  "default": HurricaneIconDefault,
  "light": HurricaneIconLight,
  "regular": HurricaneIconRegular,
  "thin": HurricaneIconThin,
};

export const HurricaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HurricaneVariants[variant as keyof typeof HurricaneVariants]
      ?? HurricaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HurricaneIcon instead. */
export { HurricaneIcon as Hurricane };

const HydraVariants = {
  "default": HydraIconDefault,
  "light": HydraIconLight,
  "regular": HydraIconRegular,
  "thin": HydraIconThin,
};

export const HydraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HydraVariants[variant as keyof typeof HydraVariants]
      ?? HydraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HydraIcon instead. */
export { HydraIcon as Hydra };

const HyphenVariants = {
  "light": HyphenIconLight,
  "regular": HyphenIconRegular,
  "thin": HyphenIconThin,
};

export const HyphenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HyphenVariants[variant as keyof typeof HyphenVariants]
      ?? HyphenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HyphenIcon instead. */
export { HyphenIcon as Hyphen };

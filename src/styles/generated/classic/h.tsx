import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HIconLight,
  HIconRegular,
  HIconSolid,
  HIconThin,
  HSquareIconLight,
  HSquareIconRegular,
  HSquareIconSolid,
  HSquareIconThin,
  H1IconLight,
  H1IconRegular,
  H1IconSolid,
  H1IconThin,
  H2IconLight,
  H2IconRegular,
  H2IconSolid,
  H2IconThin,
  H3IconLight,
  H3IconRegular,
  H3IconSolid,
  H3IconThin,
  H4IconLight,
  H4IconRegular,
  H4IconSolid,
  H4IconThin,
  H5IconLight,
  H5IconRegular,
  H5IconSolid,
  H5IconThin,
  H6IconLight,
  H6IconRegular,
  H6IconSolid,
  H6IconThin,
  HammerIconLight,
  HammerIconRegular,
  HammerIconSolid,
  HammerIconThin,
  HammerBrushIconLight,
  HammerBrushIconRegular,
  HammerBrushIconSolid,
  HammerBrushIconThin,
  HammerCrashIconLight,
  HammerCrashIconRegular,
  HammerCrashIconSolid,
  HammerCrashIconThin,
  HammerWarIconLight,
  HammerWarIconRegular,
  HammerWarIconSolid,
  HammerWarIconThin,
  HamsaIconLight,
  HamsaIconRegular,
  HamsaIconSolid,
  HamsaIconThin,
  HandIconLight,
  HandIconRegular,
  HandIconSolid,
  HandIconThin,
  HandBackFistIconLight,
  HandBackFistIconRegular,
  HandBackFistIconSolid,
  HandBackFistIconThin,
  HandBackPointDownIconLight,
  HandBackPointDownIconRegular,
  HandBackPointDownIconSolid,
  HandBackPointDownIconThin,
  HandBackPointLeftIconLight,
  HandBackPointLeftIconRegular,
  HandBackPointLeftIconSolid,
  HandBackPointLeftIconThin,
  HandBackPointRibbonIconLight,
  HandBackPointRibbonIconRegular,
  HandBackPointRibbonIconSolid,
  HandBackPointRibbonIconThin,
  HandBackPointRightIconLight,
  HandBackPointRightIconRegular,
  HandBackPointRightIconSolid,
  HandBackPointRightIconThin,
  HandBackPointUpIconLight,
  HandBackPointUpIconRegular,
  HandBackPointUpIconSolid,
  HandBackPointUpIconThin,
  HandFingersCrossedIconLight,
  HandFingersCrossedIconRegular,
  HandFingersCrossedIconSolid,
  HandFingersCrossedIconThin,
  HandHeartIconLight,
  HandHeartIconRegular,
  HandHeartIconSolid,
  HandHeartIconThin,
  HandHoldingIconLight,
  HandHoldingIconRegular,
  HandHoldingIconSolid,
  HandHoldingIconThin,
  HandHoldingBoxIconLight,
  HandHoldingBoxIconRegular,
  HandHoldingBoxIconSolid,
  HandHoldingBoxIconThin,
  HandHoldingCircleDollarIconLight,
  HandHoldingCircleDollarIconRegular,
  HandHoldingCircleDollarIconSolid,
  HandHoldingCircleDollarIconThin,
  HandHoldingDollarIconLight,
  HandHoldingDollarIconRegular,
  HandHoldingDollarIconSolid,
  HandHoldingDollarIconThin,
  HandHoldingDropletIconLight,
  HandHoldingDropletIconRegular,
  HandHoldingDropletIconSolid,
  HandHoldingDropletIconThin,
  HandHoldingHandIconLight,
  HandHoldingHandIconRegular,
  HandHoldingHandIconSolid,
  HandHoldingHandIconThin,
  HandHoldingHeartIconLight,
  HandHoldingHeartIconRegular,
  HandHoldingHeartIconSolid,
  HandHoldingHeartIconThin,
  HandHoldingMagicIconLight,
  HandHoldingMagicIconRegular,
  HandHoldingMagicIconSolid,
  HandHoldingMagicIconThin,
  HandHoldingMedicalIconLight,
  HandHoldingMedicalIconRegular,
  HandHoldingMedicalIconSolid,
  HandHoldingMedicalIconThin,
  HandHoldingSeedlingIconLight,
  HandHoldingSeedlingIconRegular,
  HandHoldingSeedlingIconSolid,
  HandHoldingSeedlingIconThin,
  HandHoldingSkullIconLight,
  HandHoldingSkullIconRegular,
  HandHoldingSkullIconSolid,
  HandHoldingSkullIconThin,
  HandHoldingStarIconLight,
  HandHoldingStarIconRegular,
  HandHoldingStarIconSolid,
  HandHoldingStarIconThin,
  HandHornsIconLight,
  HandHornsIconRegular,
  HandHornsIconSolid,
  HandHornsIconThin,
  HandLizardIconLight,
  HandLizardIconRegular,
  HandLizardIconSolid,
  HandLizardIconThin,
  HandLoveIconLight,
  HandLoveIconRegular,
  HandLoveIconSolid,
  HandLoveIconThin,
  HandMiddleFingerIconLight,
  HandMiddleFingerIconRegular,
  HandMiddleFingerIconSolid,
  HandMiddleFingerIconThin,
  HandPeaceIconLight,
  HandPeaceIconRegular,
  HandPeaceIconSolid,
  HandPeaceIconThin,
  HandPointDownIconLight,
  HandPointDownIconRegular,
  HandPointDownIconSolid,
  HandPointDownIconThin,
  HandPointLeftIconLight,
  HandPointLeftIconRegular,
  HandPointLeftIconSolid,
  HandPointLeftIconThin,
  HandPointRibbonIconLight,
  HandPointRibbonIconRegular,
  HandPointRibbonIconSolid,
  HandPointRibbonIconThin,
  HandPointRightIconLight,
  HandPointRightIconRegular,
  HandPointRightIconSolid,
  HandPointRightIconThin,
  HandPointUpIconLight,
  HandPointUpIconRegular,
  HandPointUpIconSolid,
  HandPointUpIconThin,
  HandPointerIconLight,
  HandPointerIconRegular,
  HandPointerIconSolid,
  HandPointerIconThin,
  HandReceivingIconLight,
  HandReceivingIconRegular,
  HandReceivingIconSolid,
  HandReceivingIconThin,
  HandScissorsIconLight,
  HandScissorsIconRegular,
  HandScissorsIconSolid,
  HandScissorsIconThin,
  HandShakaIconLight,
  HandShakaIconRegular,
  HandShakaIconSolid,
  HandShakaIconThin,
  HandSparklesIconLight,
  HandSparklesIconRegular,
  HandSparklesIconSolid,
  HandSparklesIconThin,
  HandSpockIconLight,
  HandSpockIconRegular,
  HandSpockIconSolid,
  HandSpockIconThin,
  HandWaveIconLight,
  HandWaveIconRegular,
  HandWaveIconSolid,
  HandWaveIconThin,
  HandcuffsIconLight,
  HandcuffsIconRegular,
  HandcuffsIconSolid,
  HandcuffsIconThin,
  HandsIconLight,
  HandsIconRegular,
  HandsIconSolid,
  HandsIconThin,
  HandsBoundIconLight,
  HandsBoundIconRegular,
  HandsBoundIconSolid,
  HandsBoundIconThin,
  HandsBubblesIconLight,
  HandsBubblesIconRegular,
  HandsBubblesIconSolid,
  HandsBubblesIconThin,
  HandsClappingIconLight,
  HandsClappingIconRegular,
  HandsClappingIconSolid,
  HandsClappingIconThin,
  HandsHeartIconLight,
  HandsHeartIconRegular,
  HandsHeartIconSolid,
  HandsHeartIconThin,
  HandsHelpingIconLight,
  HandsHelpingIconRegular,
  HandsHelpingIconSolid,
  HandsHelpingIconThin,
  HandsHoldingIconLight,
  HandsHoldingIconRegular,
  HandsHoldingIconSolid,
  HandsHoldingIconThin,
  HandsHoldingChildIconLight,
  HandsHoldingChildIconRegular,
  HandsHoldingChildIconSolid,
  HandsHoldingChildIconThin,
  HandsHoldingCircleIconLight,
  HandsHoldingCircleIconRegular,
  HandsHoldingCircleIconSolid,
  HandsHoldingCircleIconThin,
  HandsHoldingDollarIconLight,
  HandsHoldingDollarIconRegular,
  HandsHoldingDollarIconSolid,
  HandsHoldingDollarIconThin,
  HandsPrayingIconLight,
  HandsPrayingIconRegular,
  HandsPrayingIconSolid,
  HandsPrayingIconThin,
  HandshakeIconLight,
  HandshakeIconRegular,
  HandshakeIconSolid,
  HandshakeIconThin,
  HandshakeAltSlashIconLight,
  HandshakeAltSlashIconRegular,
  HandshakeAltSlashIconSolid,
  HandshakeAltSlashIconThin,
  HanukiahIconLight,
  HanukiahIconRegular,
  HanukiahIconSolid,
  HanukiahIconThin,
  HardDriveIconLight,
  HardDriveIconRegular,
  HardDriveIconSolid,
  HardDriveIconThin,
  HardHatIconLight,
  HardHatIconRegular,
  HardHatIconSolid,
  HardHatIconThin,
  HashtagIconLight,
  HashtagIconRegular,
  HashtagIconSolid,
  HashtagIconThin,
  HashtagLockIconLight,
  HashtagLockIconRegular,
  HashtagLockIconSolid,
  HashtagLockIconThin,
  HatBeachIconLight,
  HatBeachIconRegular,
  HatBeachIconSolid,
  HatBeachIconThin,
  HatChefIconLight,
  HatChefIconRegular,
  HatChefIconSolid,
  HatChefIconThin,
  HatCowboyIconLight,
  HatCowboyIconRegular,
  HatCowboyIconSolid,
  HatCowboyIconThin,
  HatCowboySideIconLight,
  HatCowboySideIconRegular,
  HatCowboySideIconSolid,
  HatCowboySideIconThin,
  HatSantaIconLight,
  HatSantaIconRegular,
  HatSantaIconSolid,
  HatSantaIconThin,
  HatWinterIconLight,
  HatWinterIconRegular,
  HatWinterIconSolid,
  HatWinterIconThin,
  HatWitchIconLight,
  HatWitchIconRegular,
  HatWitchIconSolid,
  HatWitchIconThin,
  HatWizardIconLight,
  HatWizardIconRegular,
  HatWizardIconSolid,
  HatWizardIconThin,
  HeadSideIconLight,
  HeadSideIconRegular,
  HeadSideIconSolid,
  HeadSideIconThin,
  HeadSideBrainIconLight,
  HeadSideBrainIconRegular,
  HeadSideBrainIconSolid,
  HeadSideBrainIconThin,
  HeadSideCircuitIconLight,
  HeadSideCircuitIconRegular,
  HeadSideCircuitIconSolid,
  HeadSideCircuitIconThin,
  HeadSideCoughIconLight,
  HeadSideCoughIconRegular,
  HeadSideCoughIconSolid,
  HeadSideCoughIconThin,
  HeadSideCoughSlashIconLight,
  HeadSideCoughSlashIconRegular,
  HeadSideCoughSlashIconSolid,
  HeadSideCoughSlashIconThin,
  HeadSideGearIconLight,
  HeadSideGearIconRegular,
  HeadSideGearIconSolid,
  HeadSideGearIconThin,
  HeadSideGogglesIconLight,
  HeadSideGogglesIconRegular,
  HeadSideGogglesIconSolid,
  HeadSideGogglesIconThin,
  HeadSideHeadphonesIconLight,
  HeadSideHeadphonesIconRegular,
  HeadSideHeadphonesIconSolid,
  HeadSideHeadphonesIconThin,
  HeadSideHeartIconLight,
  HeadSideHeartIconRegular,
  HeadSideHeartIconSolid,
  HeadSideHeartIconThin,
  HeadSideMaskIconLight,
  HeadSideMaskIconRegular,
  HeadSideMaskIconSolid,
  HeadSideMaskIconThin,
  HeadSideMedicalIconLight,
  HeadSideMedicalIconRegular,
  HeadSideMedicalIconSolid,
  HeadSideMedicalIconThin,
  HeadSideSpeakIconLight,
  HeadSideSpeakIconRegular,
  HeadSideSpeakIconSolid,
  HeadSideSpeakIconThin,
  HeadSideVirusIconLight,
  HeadSideVirusIconRegular,
  HeadSideVirusIconSolid,
  HeadSideVirusIconThin,
  HeaderIconLight,
  HeaderIconRegular,
  HeaderIconSolid,
  HeaderIconThin,
  HeadphonesIconLight,
  HeadphonesIconRegular,
  HeadphonesIconSolid,
  HeadphonesIconThin,
  HeadphonesSlashIconLight,
  HeadphonesSlashIconRegular,
  HeadphonesSlashIconSolid,
  HeadphonesSlashIconThin,
  HeadsetIconLight,
  HeadsetIconRegular,
  HeadsetIconSolid,
  HeadsetIconThin,
  HeartIconLight,
  HeartIconRegular,
  HeartIconSolid,
  HeartIconThin,
  HeartBrokenIconLight,
  HeartBrokenIconRegular,
  HeartBrokenIconSolid,
  HeartBrokenIconThin,
  HeartCircleBoltIconLight,
  HeartCircleBoltIconRegular,
  HeartCircleBoltIconSolid,
  HeartCircleBoltIconThin,
  HeartCircleCheckIconLight,
  HeartCircleCheckIconRegular,
  HeartCircleCheckIconSolid,
  HeartCircleCheckIconThin,
  HeartCircleExclamationIconLight,
  HeartCircleExclamationIconRegular,
  HeartCircleExclamationIconSolid,
  HeartCircleExclamationIconThin,
  HeartCircleMinusIconLight,
  HeartCircleMinusIconRegular,
  HeartCircleMinusIconSolid,
  HeartCircleMinusIconThin,
  HeartCirclePlusIconLight,
  HeartCirclePlusIconRegular,
  HeartCirclePlusIconSolid,
  HeartCirclePlusIconThin,
  HeartCircleXmarkIconLight,
  HeartCircleXmarkIconRegular,
  HeartCircleXmarkIconSolid,
  HeartCircleXmarkIconThin,
  HeartHalfIconLight,
  HeartHalfIconRegular,
  HeartHalfIconSolid,
  HeartHalfIconThin,
  HeartHalfAltIconLight,
  HeartHalfAltIconRegular,
  HeartHalfAltIconSolid,
  HeartHalfAltIconThin,
  HeartMusicCameraBoltIconLight,
  HeartMusicCameraBoltIconRegular,
  HeartMusicCameraBoltIconSolid,
  HeartMusicCameraBoltIconThin,
  HeartPulseIconLight,
  HeartPulseIconRegular,
  HeartPulseIconSolid,
  HeartPulseIconThin,
  HeartRateIconLight,
  HeartRateIconRegular,
  HeartRateIconSolid,
  HeartRateIconThin,
  HeartSlashIconLight,
  HeartSlashIconRegular,
  HeartSlashIconSolid,
  HeartSlashIconThin,
  HeartSquareIconLight,
  HeartSquareIconRegular,
  HeartSquareIconSolid,
  HeartSquareIconThin,
  HeartsIconLight,
  HeartsIconRegular,
  HeartsIconSolid,
  HeartsIconThin,
  HeatIconLight,
  HeatIconRegular,
  HeatIconSolid,
  HeatIconThin,
  HelicopterIconLight,
  HelicopterIconRegular,
  HelicopterIconSolid,
  HelicopterIconThin,
  HelicopterSymbolIconLight,
  HelicopterSymbolIconRegular,
  HelicopterSymbolIconSolid,
  HelicopterSymbolIconThin,
  HelmetBattleIconLight,
  HelmetBattleIconRegular,
  HelmetBattleIconSolid,
  HelmetBattleIconThin,
  HelmetUnIconLight,
  HelmetUnIconRegular,
  HelmetUnIconSolid,
  HelmetUnIconThin,
  HeptagonIconLight,
  HeptagonIconRegular,
  HeptagonIconSolid,
  HeptagonIconThin,
  HexagonIconLight,
  HexagonIconRegular,
  HexagonIconSolid,
  HexagonIconThin,
  HexagonCheckIconLight,
  HexagonCheckIconRegular,
  HexagonCheckIconSolid,
  HexagonCheckIconThin,
  HexagonDivideIconLight,
  HexagonDivideIconRegular,
  HexagonDivideIconSolid,
  HexagonDivideIconThin,
  HexagonEqualsIconLight,
  HexagonEqualsIconRegular,
  HexagonEqualsIconSolid,
  HexagonEqualsIconThin,
  HexagonExclamationIconLight,
  HexagonExclamationIconRegular,
  HexagonExclamationIconSolid,
  HexagonExclamationIconThin,
  HexagonImageIconLight,
  HexagonImageIconRegular,
  HexagonImageIconSolid,
  HexagonImageIconThin,
  HexagonMinusIconLight,
  HexagonMinusIconRegular,
  HexagonMinusIconSolid,
  HexagonMinusIconThin,
  HexagonNodesIconLight,
  HexagonNodesIconRegular,
  HexagonNodesIconSolid,
  HexagonNodesIconThin,
  HexagonNodesBoltIconLight,
  HexagonNodesBoltIconRegular,
  HexagonNodesBoltIconSolid,
  HexagonNodesBoltIconThin,
  HexagonPlusIconLight,
  HexagonPlusIconRegular,
  HexagonPlusIconSolid,
  HexagonPlusIconThin,
  HexagonVerticalNftIconLight,
  HexagonVerticalNftIconRegular,
  HexagonVerticalNftIconSolid,
  HexagonVerticalNftIconThin,
  HexagonXmarkIconLight,
  HexagonXmarkIconRegular,
  HexagonXmarkIconSolid,
  HexagonXmarkIconThin,
  HighDefinitionIconLight,
  HighDefinitionIconRegular,
  HighDefinitionIconSolid,
  HighDefinitionIconThin,
  HighlighterIconLight,
  HighlighterIconRegular,
  HighlighterIconSolid,
  HighlighterIconThin,
  HighlighterLineIconLight,
  HighlighterLineIconRegular,
  HighlighterLineIconSolid,
  HighlighterLineIconThin,
  HikingIconLight,
  HikingIconRegular,
  HikingIconSolid,
  HikingIconThin,
  HillAvalancheIconLight,
  HillAvalancheIconRegular,
  HillAvalancheIconSolid,
  HillAvalancheIconThin,
  HillRockslideIconLight,
  HillRockslideIconRegular,
  HillRockslideIconSolid,
  HillRockslideIconThin,
  HippoIconLight,
  HippoIconRegular,
  HippoIconSolid,
  HippoIconThin,
  HockeyMaskIconLight,
  HockeyMaskIconRegular,
  HockeyMaskIconSolid,
  HockeyMaskIconThin,
  HockeyPuckIconLight,
  HockeyPuckIconRegular,
  HockeyPuckIconSolid,
  HockeyPuckIconThin,
  HockeyStickIconLight,
  HockeyStickIconRegular,
  HockeyStickIconSolid,
  HockeyStickIconThin,
  HockeyStickPuckIconLight,
  HockeyStickPuckIconRegular,
  HockeyStickPuckIconSolid,
  HockeyStickPuckIconThin,
  HockeySticksIconLight,
  HockeySticksIconRegular,
  HockeySticksIconSolid,
  HockeySticksIconThin,
  HollyBerryIconLight,
  HollyBerryIconRegular,
  HollyBerryIconSolid,
  HollyBerryIconThin,
  HomeIconLight,
  HomeIconRegular,
  HomeIconSolid,
  HomeIconThin,
  HomeBlankIconLight,
  HomeBlankIconRegular,
  HomeBlankIconSolid,
  HomeBlankIconThin,
  HomeHeartIconLight,
  HomeHeartIconRegular,
  HomeHeartIconSolid,
  HomeHeartIconThin,
  HomeLgIconLight,
  HomeLgIconRegular,
  HomeLgIconSolid,
  HomeLgIconThin,
  HomeUserIconLight,
  HomeUserIconRegular,
  HomeUserIconSolid,
  HomeUserIconThin,
  HoneyPotIconLight,
  HoneyPotIconRegular,
  HoneyPotIconSolid,
  HoneyPotIconThin,
  HoodCloakIconLight,
  HoodCloakIconRegular,
  HoodCloakIconSolid,
  HoodCloakIconThin,
  HorizontalRuleIconLight,
  HorizontalRuleIconRegular,
  HorizontalRuleIconSolid,
  HorizontalRuleIconThin,
  HorseIconLight,
  HorseIconRegular,
  HorseIconSolid,
  HorseIconThin,
  HorseHeadIconLight,
  HorseHeadIconRegular,
  HorseHeadIconSolid,
  HorseHeadIconThin,
  HorseSaddleIconLight,
  HorseSaddleIconRegular,
  HorseSaddleIconSolid,
  HorseSaddleIconThin,
  HorseshoeIconLight,
  HorseshoeIconRegular,
  HorseshoeIconSolid,
  HorseshoeIconThin,
  HoseIconLight,
  HoseIconRegular,
  HoseIconSolid,
  HoseIconThin,
  HoseReelIconLight,
  HoseReelIconRegular,
  HoseReelIconSolid,
  HoseReelIconThin,
  HospitalIconLight,
  HospitalIconRegular,
  HospitalIconSolid,
  HospitalIconThin,
  HospitalUserIconLight,
  HospitalUserIconRegular,
  HospitalUserIconSolid,
  HospitalUserIconThin,
  HospitalsIconLight,
  HospitalsIconRegular,
  HospitalsIconSolid,
  HospitalsIconThin,
  HotTubIconLight,
  HotTubIconRegular,
  HotTubIconSolid,
  HotTubIconThin,
  HotdogIconLight,
  HotdogIconRegular,
  HotdogIconSolid,
  HotdogIconThin,
  HotelIconLight,
  HotelIconRegular,
  HotelIconSolid,
  HotelIconThin,
  HourglassIconLight,
  HourglassIconRegular,
  HourglassIconSolid,
  HourglassIconThin,
  Hourglass1IconLight,
  Hourglass1IconRegular,
  Hourglass1IconSolid,
  Hourglass1IconThin,
  Hourglass2IconLight,
  Hourglass2IconRegular,
  Hourglass2IconSolid,
  Hourglass2IconThin,
  Hourglass3IconLight,
  Hourglass3IconRegular,
  Hourglass3IconSolid,
  Hourglass3IconThin,
  HourglassClockIconLight,
  HourglassClockIconRegular,
  HourglassClockIconSolid,
  HourglassClockIconThin,
  HouseBuildingIconLight,
  HouseBuildingIconRegular,
  HouseBuildingIconSolid,
  HouseBuildingIconThin,
  HouseChimneyBlankIconLight,
  HouseChimneyBlankIconRegular,
  HouseChimneyBlankIconSolid,
  HouseChimneyBlankIconThin,
  HouseChimneyCrackIconLight,
  HouseChimneyCrackIconRegular,
  HouseChimneyCrackIconSolid,
  HouseChimneyCrackIconThin,
  HouseChimneyHeartIconLight,
  HouseChimneyHeartIconRegular,
  HouseChimneyHeartIconSolid,
  HouseChimneyHeartIconThin,
  HouseChimneyUserIconLight,
  HouseChimneyUserIconRegular,
  HouseChimneyUserIconSolid,
  HouseChimneyUserIconThin,
  HouseChimneyWindowIconLight,
  HouseChimneyWindowIconRegular,
  HouseChimneyWindowIconSolid,
  HouseChimneyWindowIconThin,
  HouseCircleCheckIconLight,
  HouseCircleCheckIconRegular,
  HouseCircleCheckIconSolid,
  HouseCircleCheckIconThin,
  HouseCircleExclamationIconLight,
  HouseCircleExclamationIconRegular,
  HouseCircleExclamationIconSolid,
  HouseCircleExclamationIconThin,
  HouseCircleXmarkIconLight,
  HouseCircleXmarkIconRegular,
  HouseCircleXmarkIconSolid,
  HouseCircleXmarkIconThin,
  HouseCrackIconLight,
  HouseCrackIconRegular,
  HouseCrackIconSolid,
  HouseCrackIconThin,
  HouseDayIconLight,
  HouseDayIconRegular,
  HouseDayIconSolid,
  HouseDayIconThin,
  HouseFireIconLight,
  HouseFireIconRegular,
  HouseFireIconSolid,
  HouseFireIconThin,
  HouseFlagIconLight,
  HouseFlagIconRegular,
  HouseFlagIconSolid,
  HouseFlagIconThin,
  HouseFloodIconLight,
  HouseFloodIconRegular,
  HouseFloodIconSolid,
  HouseFloodIconThin,
  HouseFloodWaterIconLight,
  HouseFloodWaterIconRegular,
  HouseFloodWaterIconSolid,
  HouseFloodWaterIconThin,
  HouseFloodWaterCircleArrowRightIconLight,
  HouseFloodWaterCircleArrowRightIconRegular,
  HouseFloodWaterCircleArrowRightIconSolid,
  HouseFloodWaterCircleArrowRightIconThin,
  HouseLaptopIconLight,
  HouseLaptopIconRegular,
  HouseLaptopIconSolid,
  HouseLaptopIconThin,
  HouseLeaveIconLight,
  HouseLeaveIconRegular,
  HouseLeaveIconSolid,
  HouseLeaveIconThin,
  HouseLockIconLight,
  HouseLockIconRegular,
  HouseLockIconSolid,
  HouseLockIconThin,
  HouseMedicalIconLight,
  HouseMedicalIconRegular,
  HouseMedicalIconSolid,
  HouseMedicalIconThin,
  HouseMedicalCircleCheckIconLight,
  HouseMedicalCircleCheckIconRegular,
  HouseMedicalCircleCheckIconSolid,
  HouseMedicalCircleCheckIconThin,
  HouseMedicalCircleExclamationIconLight,
  HouseMedicalCircleExclamationIconRegular,
  HouseMedicalCircleExclamationIconSolid,
  HouseMedicalCircleExclamationIconThin,
  HouseMedicalCircleXmarkIconLight,
  HouseMedicalCircleXmarkIconRegular,
  HouseMedicalCircleXmarkIconSolid,
  HouseMedicalCircleXmarkIconThin,
  HouseMedicalFlagIconLight,
  HouseMedicalFlagIconRegular,
  HouseMedicalFlagIconSolid,
  HouseMedicalFlagIconThin,
  HouseNightIconLight,
  HouseNightIconRegular,
  HouseNightIconSolid,
  HouseNightIconThin,
  HousePersonArriveIconLight,
  HousePersonArriveIconRegular,
  HousePersonArriveIconSolid,
  HousePersonArriveIconThin,
  HouseSignalIconLight,
  HouseSignalIconRegular,
  HouseSignalIconSolid,
  HouseSignalIconThin,
  HouseTreeIconLight,
  HouseTreeIconRegular,
  HouseTreeIconSolid,
  HouseTreeIconThin,
  HouseTsunamiIconLight,
  HouseTsunamiIconRegular,
  HouseTsunamiIconSolid,
  HouseTsunamiIconThin,
  HouseTurretIconLight,
  HouseTurretIconRegular,
  HouseTurretIconSolid,
  HouseTurretIconThin,
  HouseUnlockIconLight,
  HouseUnlockIconRegular,
  HouseUnlockIconSolid,
  HouseUnlockIconThin,
  HouseWindowIconLight,
  HouseWindowIconRegular,
  HouseWindowIconSolid,
  HouseWindowIconThin,
  HryvniaIconLight,
  HryvniaIconRegular,
  HryvniaIconSolid,
  HryvniaIconThin,
  HurricaneIconLight,
  HurricaneIconRegular,
  HurricaneIconSolid,
  HurricaneIconThin,
  HydraIconLight,
  HydraIconRegular,
  HydraIconSolid,
  HydraIconThin,
  HyphenIconLight,
  HyphenIconRegular,
  HyphenIconSolid,
  HyphenIconThin,
} from "../../../icons/static/classic/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HVariants = {
  "light": HIconLight,
  "regular": HIconRegular,
  "solid": HIconSolid,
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
  "light": HSquareIconLight,
  "regular": HSquareIconRegular,
  "solid": HSquareIconSolid,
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
  "light": H1IconLight,
  "regular": H1IconRegular,
  "solid": H1IconSolid,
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
  "light": H2IconLight,
  "regular": H2IconRegular,
  "solid": H2IconSolid,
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
  "light": H3IconLight,
  "regular": H3IconRegular,
  "solid": H3IconSolid,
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
  "light": H4IconLight,
  "regular": H4IconRegular,
  "solid": H4IconSolid,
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
  "light": H5IconLight,
  "regular": H5IconRegular,
  "solid": H5IconSolid,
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
  "light": H6IconLight,
  "regular": H6IconRegular,
  "solid": H6IconSolid,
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
  "light": HammerIconLight,
  "regular": HammerIconRegular,
  "solid": HammerIconSolid,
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
  "light": HammerBrushIconLight,
  "regular": HammerBrushIconRegular,
  "solid": HammerBrushIconSolid,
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
  "light": HammerCrashIconLight,
  "regular": HammerCrashIconRegular,
  "solid": HammerCrashIconSolid,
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
  "light": HammerWarIconLight,
  "regular": HammerWarIconRegular,
  "solid": HammerWarIconSolid,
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
  "light": HamsaIconLight,
  "regular": HamsaIconRegular,
  "solid": HamsaIconSolid,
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
  "light": HandIconLight,
  "regular": HandIconRegular,
  "solid": HandIconSolid,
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
  "light": HandBackFistIconLight,
  "regular": HandBackFistIconRegular,
  "solid": HandBackFistIconSolid,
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
  "solid": HandBackPointDownIconSolid,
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
  "solid": HandBackPointLeftIconSolid,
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
  "light": HandBackPointRibbonIconLight,
  "regular": HandBackPointRibbonIconRegular,
  "solid": HandBackPointRibbonIconSolid,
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
  "solid": HandBackPointRightIconSolid,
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
  "solid": HandBackPointUpIconSolid,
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
  "light": HandFingersCrossedIconLight,
  "regular": HandFingersCrossedIconRegular,
  "solid": HandFingersCrossedIconSolid,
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
  "light": HandHeartIconLight,
  "regular": HandHeartIconRegular,
  "solid": HandHeartIconSolid,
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
  "solid": HandHoldingIconSolid,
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
  "light": HandHoldingBoxIconLight,
  "regular": HandHoldingBoxIconRegular,
  "solid": HandHoldingBoxIconSolid,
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
  "light": HandHoldingCircleDollarIconLight,
  "regular": HandHoldingCircleDollarIconRegular,
  "solid": HandHoldingCircleDollarIconSolid,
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
  "light": HandHoldingDollarIconLight,
  "regular": HandHoldingDollarIconRegular,
  "solid": HandHoldingDollarIconSolid,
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
  "light": HandHoldingDropletIconLight,
  "regular": HandHoldingDropletIconRegular,
  "solid": HandHoldingDropletIconSolid,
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
  "light": HandHoldingHandIconLight,
  "regular": HandHoldingHandIconRegular,
  "solid": HandHoldingHandIconSolid,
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
  "light": HandHoldingHeartIconLight,
  "regular": HandHoldingHeartIconRegular,
  "solid": HandHoldingHeartIconSolid,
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
  "light": HandHoldingMagicIconLight,
  "regular": HandHoldingMagicIconRegular,
  "solid": HandHoldingMagicIconSolid,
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
  "light": HandHoldingMedicalIconLight,
  "regular": HandHoldingMedicalIconRegular,
  "solid": HandHoldingMedicalIconSolid,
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
  "light": HandHoldingSeedlingIconLight,
  "regular": HandHoldingSeedlingIconRegular,
  "solid": HandHoldingSeedlingIconSolid,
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
  "light": HandHoldingSkullIconLight,
  "regular": HandHoldingSkullIconRegular,
  "solid": HandHoldingSkullIconSolid,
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
  "light": HandHoldingStarIconLight,
  "regular": HandHoldingStarIconRegular,
  "solid": HandHoldingStarIconSolid,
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
  "light": HandHornsIconLight,
  "regular": HandHornsIconRegular,
  "solid": HandHornsIconSolid,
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
  "solid": HandLizardIconSolid,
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
  "light": HandLoveIconLight,
  "regular": HandLoveIconRegular,
  "solid": HandLoveIconSolid,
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
  "solid": HandMiddleFingerIconSolid,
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
  "light": HandPeaceIconLight,
  "regular": HandPeaceIconRegular,
  "solid": HandPeaceIconSolid,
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
  "light": HandPointDownIconLight,
  "regular": HandPointDownIconRegular,
  "solid": HandPointDownIconSolid,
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
  "light": HandPointLeftIconLight,
  "regular": HandPointLeftIconRegular,
  "solid": HandPointLeftIconSolid,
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
  "light": HandPointRibbonIconLight,
  "regular": HandPointRibbonIconRegular,
  "solid": HandPointRibbonIconSolid,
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
  "light": HandPointRightIconLight,
  "regular": HandPointRightIconRegular,
  "solid": HandPointRightIconSolid,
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
  "light": HandPointUpIconLight,
  "regular": HandPointUpIconRegular,
  "solid": HandPointUpIconSolid,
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
  "light": HandPointerIconLight,
  "regular": HandPointerIconRegular,
  "solid": HandPointerIconSolid,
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
  "light": HandReceivingIconLight,
  "regular": HandReceivingIconRegular,
  "solid": HandReceivingIconSolid,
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
  "solid": HandScissorsIconSolid,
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
  "light": HandShakaIconLight,
  "regular": HandShakaIconRegular,
  "solid": HandShakaIconSolid,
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
  "light": HandSparklesIconLight,
  "regular": HandSparklesIconRegular,
  "solid": HandSparklesIconSolid,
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
  "light": HandSpockIconLight,
  "regular": HandSpockIconRegular,
  "solid": HandSpockIconSolid,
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
  "light": HandWaveIconLight,
  "regular": HandWaveIconRegular,
  "solid": HandWaveIconSolid,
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
  "light": HandcuffsIconLight,
  "regular": HandcuffsIconRegular,
  "solid": HandcuffsIconSolid,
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
  "light": HandsIconLight,
  "regular": HandsIconRegular,
  "solid": HandsIconSolid,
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
  "light": HandsBoundIconLight,
  "regular": HandsBoundIconRegular,
  "solid": HandsBoundIconSolid,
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
  "light": HandsBubblesIconLight,
  "regular": HandsBubblesIconRegular,
  "solid": HandsBubblesIconSolid,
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
  "light": HandsClappingIconLight,
  "regular": HandsClappingIconRegular,
  "solid": HandsClappingIconSolid,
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
  "light": HandsHeartIconLight,
  "regular": HandsHeartIconRegular,
  "solid": HandsHeartIconSolid,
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
  "light": HandsHelpingIconLight,
  "regular": HandsHelpingIconRegular,
  "solid": HandsHelpingIconSolid,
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
  "solid": HandsHoldingIconSolid,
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
  "light": HandsHoldingChildIconLight,
  "regular": HandsHoldingChildIconRegular,
  "solid": HandsHoldingChildIconSolid,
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
  "light": HandsHoldingCircleIconLight,
  "regular": HandsHoldingCircleIconRegular,
  "solid": HandsHoldingCircleIconSolid,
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
  "light": HandsHoldingDollarIconLight,
  "regular": HandsHoldingDollarIconRegular,
  "solid": HandsHoldingDollarIconSolid,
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
  "light": HandsPrayingIconLight,
  "regular": HandsPrayingIconRegular,
  "solid": HandsPrayingIconSolid,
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
  "light": HandshakeIconLight,
  "regular": HandshakeIconRegular,
  "solid": HandshakeIconSolid,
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
  "light": HandshakeAltSlashIconLight,
  "regular": HandshakeAltSlashIconRegular,
  "solid": HandshakeAltSlashIconSolid,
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
  "light": HanukiahIconLight,
  "regular": HanukiahIconRegular,
  "solid": HanukiahIconSolid,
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
  "light": HardDriveIconLight,
  "regular": HardDriveIconRegular,
  "solid": HardDriveIconSolid,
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
  "light": HardHatIconLight,
  "regular": HardHatIconRegular,
  "solid": HardHatIconSolid,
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
  "light": HashtagIconLight,
  "regular": HashtagIconRegular,
  "solid": HashtagIconSolid,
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
  "light": HashtagLockIconLight,
  "regular": HashtagLockIconRegular,
  "solid": HashtagLockIconSolid,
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
  "light": HatBeachIconLight,
  "regular": HatBeachIconRegular,
  "solid": HatBeachIconSolid,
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
  "light": HatChefIconLight,
  "regular": HatChefIconRegular,
  "solid": HatChefIconSolid,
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
  "light": HatCowboyIconLight,
  "regular": HatCowboyIconRegular,
  "solid": HatCowboyIconSolid,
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
  "light": HatCowboySideIconLight,
  "regular": HatCowboySideIconRegular,
  "solid": HatCowboySideIconSolid,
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
  "light": HatSantaIconLight,
  "regular": HatSantaIconRegular,
  "solid": HatSantaIconSolid,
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
  "light": HatWinterIconLight,
  "regular": HatWinterIconRegular,
  "solid": HatWinterIconSolid,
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
  "light": HatWitchIconLight,
  "regular": HatWitchIconRegular,
  "solid": HatWitchIconSolid,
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
  "light": HatWizardIconLight,
  "regular": HatWizardIconRegular,
  "solid": HatWizardIconSolid,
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
  "light": HeadSideIconLight,
  "regular": HeadSideIconRegular,
  "solid": HeadSideIconSolid,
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
  "light": HeadSideBrainIconLight,
  "regular": HeadSideBrainIconRegular,
  "solid": HeadSideBrainIconSolid,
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
  "light": HeadSideCircuitIconLight,
  "regular": HeadSideCircuitIconRegular,
  "solid": HeadSideCircuitIconSolid,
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
  "light": HeadSideCoughIconLight,
  "regular": HeadSideCoughIconRegular,
  "solid": HeadSideCoughIconSolid,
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
  "light": HeadSideCoughSlashIconLight,
  "regular": HeadSideCoughSlashIconRegular,
  "solid": HeadSideCoughSlashIconSolid,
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
  "light": HeadSideGearIconLight,
  "regular": HeadSideGearIconRegular,
  "solid": HeadSideGearIconSolid,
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
  "light": HeadSideGogglesIconLight,
  "regular": HeadSideGogglesIconRegular,
  "solid": HeadSideGogglesIconSolid,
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
  "light": HeadSideHeadphonesIconLight,
  "regular": HeadSideHeadphonesIconRegular,
  "solid": HeadSideHeadphonesIconSolid,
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
  "light": HeadSideHeartIconLight,
  "regular": HeadSideHeartIconRegular,
  "solid": HeadSideHeartIconSolid,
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
  "light": HeadSideMaskIconLight,
  "regular": HeadSideMaskIconRegular,
  "solid": HeadSideMaskIconSolid,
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
  "light": HeadSideMedicalIconLight,
  "regular": HeadSideMedicalIconRegular,
  "solid": HeadSideMedicalIconSolid,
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
  "light": HeadSideSpeakIconLight,
  "regular": HeadSideSpeakIconRegular,
  "solid": HeadSideSpeakIconSolid,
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
  "light": HeadSideVirusIconLight,
  "regular": HeadSideVirusIconRegular,
  "solid": HeadSideVirusIconSolid,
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
  "solid": HeaderIconSolid,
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
  "light": HeadphonesIconLight,
  "regular": HeadphonesIconRegular,
  "solid": HeadphonesIconSolid,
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
  "light": HeadphonesSlashIconLight,
  "regular": HeadphonesSlashIconRegular,
  "solid": HeadphonesSlashIconSolid,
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
  "light": HeadsetIconLight,
  "regular": HeadsetIconRegular,
  "solid": HeadsetIconSolid,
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
  "solid": HeartIconSolid,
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
  "light": HeartBrokenIconLight,
  "regular": HeartBrokenIconRegular,
  "solid": HeartBrokenIconSolid,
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
  "light": HeartCircleBoltIconLight,
  "regular": HeartCircleBoltIconRegular,
  "solid": HeartCircleBoltIconSolid,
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
  "light": HeartCircleCheckIconLight,
  "regular": HeartCircleCheckIconRegular,
  "solid": HeartCircleCheckIconSolid,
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
  "light": HeartCircleExclamationIconLight,
  "regular": HeartCircleExclamationIconRegular,
  "solid": HeartCircleExclamationIconSolid,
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
  "light": HeartCircleMinusIconLight,
  "regular": HeartCircleMinusIconRegular,
  "solid": HeartCircleMinusIconSolid,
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
  "light": HeartCirclePlusIconLight,
  "regular": HeartCirclePlusIconRegular,
  "solid": HeartCirclePlusIconSolid,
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
  "light": HeartCircleXmarkIconLight,
  "regular": HeartCircleXmarkIconRegular,
  "solid": HeartCircleXmarkIconSolid,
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
  "light": HeartHalfIconLight,
  "regular": HeartHalfIconRegular,
  "solid": HeartHalfIconSolid,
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
  "light": HeartHalfAltIconLight,
  "regular": HeartHalfAltIconRegular,
  "solid": HeartHalfAltIconSolid,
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
  "light": HeartMusicCameraBoltIconLight,
  "regular": HeartMusicCameraBoltIconRegular,
  "solid": HeartMusicCameraBoltIconSolid,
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
  "light": HeartPulseIconLight,
  "regular": HeartPulseIconRegular,
  "solid": HeartPulseIconSolid,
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
  "solid": HeartRateIconSolid,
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
  "light": HeartSlashIconLight,
  "regular": HeartSlashIconRegular,
  "solid": HeartSlashIconSolid,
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
  "light": HeartSquareIconLight,
  "regular": HeartSquareIconRegular,
  "solid": HeartSquareIconSolid,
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
  "light": HeartsIconLight,
  "regular": HeartsIconRegular,
  "solid": HeartsIconSolid,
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
  "light": HeatIconLight,
  "regular": HeatIconRegular,
  "solid": HeatIconSolid,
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
  "light": HelicopterIconLight,
  "regular": HelicopterIconRegular,
  "solid": HelicopterIconSolid,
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
  "light": HelicopterSymbolIconLight,
  "regular": HelicopterSymbolIconRegular,
  "solid": HelicopterSymbolIconSolid,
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
  "light": HelmetBattleIconLight,
  "regular": HelmetBattleIconRegular,
  "solid": HelmetBattleIconSolid,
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
  "light": HelmetUnIconLight,
  "regular": HelmetUnIconRegular,
  "solid": HelmetUnIconSolid,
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
  "solid": HeptagonIconSolid,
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
  "solid": HexagonIconSolid,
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
  "light": HexagonCheckIconLight,
  "regular": HexagonCheckIconRegular,
  "solid": HexagonCheckIconSolid,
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
  "light": HexagonDivideIconLight,
  "regular": HexagonDivideIconRegular,
  "solid": HexagonDivideIconSolid,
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
  "light": HexagonEqualsIconLight,
  "regular": HexagonEqualsIconRegular,
  "solid": HexagonEqualsIconSolid,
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
  "light": HexagonExclamationIconLight,
  "regular": HexagonExclamationIconRegular,
  "solid": HexagonExclamationIconSolid,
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
  "light": HexagonImageIconLight,
  "regular": HexagonImageIconRegular,
  "solid": HexagonImageIconSolid,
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
  "light": HexagonMinusIconLight,
  "regular": HexagonMinusIconRegular,
  "solid": HexagonMinusIconSolid,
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
  "light": HexagonNodesIconLight,
  "regular": HexagonNodesIconRegular,
  "solid": HexagonNodesIconSolid,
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
  "light": HexagonNodesBoltIconLight,
  "regular": HexagonNodesBoltIconRegular,
  "solid": HexagonNodesBoltIconSolid,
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
  "light": HexagonPlusIconLight,
  "regular": HexagonPlusIconRegular,
  "solid": HexagonPlusIconSolid,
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
  "light": HexagonVerticalNftIconLight,
  "regular": HexagonVerticalNftIconRegular,
  "solid": HexagonVerticalNftIconSolid,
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
  "light": HexagonXmarkIconLight,
  "regular": HexagonXmarkIconRegular,
  "solid": HexagonXmarkIconSolid,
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
  "light": HighDefinitionIconLight,
  "regular": HighDefinitionIconRegular,
  "solid": HighDefinitionIconSolid,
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
  "light": HighlighterIconLight,
  "regular": HighlighterIconRegular,
  "solid": HighlighterIconSolid,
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
  "light": HighlighterLineIconLight,
  "regular": HighlighterLineIconRegular,
  "solid": HighlighterLineIconSolid,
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
  "light": HikingIconLight,
  "regular": HikingIconRegular,
  "solid": HikingIconSolid,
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
  "light": HillAvalancheIconLight,
  "regular": HillAvalancheIconRegular,
  "solid": HillAvalancheIconSolid,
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
  "light": HillRockslideIconLight,
  "regular": HillRockslideIconRegular,
  "solid": HillRockslideIconSolid,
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
  "light": HippoIconLight,
  "regular": HippoIconRegular,
  "solid": HippoIconSolid,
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
  "light": HockeyMaskIconLight,
  "regular": HockeyMaskIconRegular,
  "solid": HockeyMaskIconSolid,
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
  "light": HockeyPuckIconLight,
  "regular": HockeyPuckIconRegular,
  "solid": HockeyPuckIconSolid,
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
  "light": HockeyStickIconLight,
  "regular": HockeyStickIconRegular,
  "solid": HockeyStickIconSolid,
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
  "light": HockeyStickPuckIconLight,
  "regular": HockeyStickPuckIconRegular,
  "solid": HockeyStickPuckIconSolid,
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
  "light": HockeySticksIconLight,
  "regular": HockeySticksIconRegular,
  "solid": HockeySticksIconSolid,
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
  "light": HollyBerryIconLight,
  "regular": HollyBerryIconRegular,
  "solid": HollyBerryIconSolid,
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
  "light": HomeIconLight,
  "regular": HomeIconRegular,
  "solid": HomeIconSolid,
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
  "light": HomeBlankIconLight,
  "regular": HomeBlankIconRegular,
  "solid": HomeBlankIconSolid,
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
  "light": HomeHeartIconLight,
  "regular": HomeHeartIconRegular,
  "solid": HomeHeartIconSolid,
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
  "light": HomeLgIconLight,
  "regular": HomeLgIconRegular,
  "solid": HomeLgIconSolid,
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
  "light": HomeUserIconLight,
  "regular": HomeUserIconRegular,
  "solid": HomeUserIconSolid,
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
  "light": HoneyPotIconLight,
  "regular": HoneyPotIconRegular,
  "solid": HoneyPotIconSolid,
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
  "light": HoodCloakIconLight,
  "regular": HoodCloakIconRegular,
  "solid": HoodCloakIconSolid,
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
  "solid": HorizontalRuleIconSolid,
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
  "light": HorseIconLight,
  "regular": HorseIconRegular,
  "solid": HorseIconSolid,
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
  "light": HorseHeadIconLight,
  "regular": HorseHeadIconRegular,
  "solid": HorseHeadIconSolid,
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
  "light": HorseSaddleIconLight,
  "regular": HorseSaddleIconRegular,
  "solid": HorseSaddleIconSolid,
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
  "light": HorseshoeIconLight,
  "regular": HorseshoeIconRegular,
  "solid": HorseshoeIconSolid,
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
  "light": HoseIconLight,
  "regular": HoseIconRegular,
  "solid": HoseIconSolid,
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
  "light": HoseReelIconLight,
  "regular": HoseReelIconRegular,
  "solid": HoseReelIconSolid,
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
  "light": HospitalIconLight,
  "regular": HospitalIconRegular,
  "solid": HospitalIconSolid,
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
  "light": HospitalUserIconLight,
  "regular": HospitalUserIconRegular,
  "solid": HospitalUserIconSolid,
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
  "light": HospitalsIconLight,
  "regular": HospitalsIconRegular,
  "solid": HospitalsIconSolid,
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
  "light": HotTubIconLight,
  "regular": HotTubIconRegular,
  "solid": HotTubIconSolid,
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
  "light": HotdogIconLight,
  "regular": HotdogIconRegular,
  "solid": HotdogIconSolid,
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
  "light": HotelIconLight,
  "regular": HotelIconRegular,
  "solid": HotelIconSolid,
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
  "light": HourglassIconLight,
  "regular": HourglassIconRegular,
  "solid": HourglassIconSolid,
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
  "light": Hourglass1IconLight,
  "regular": Hourglass1IconRegular,
  "solid": Hourglass1IconSolid,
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
  "light": Hourglass2IconLight,
  "regular": Hourglass2IconRegular,
  "solid": Hourglass2IconSolid,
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
  "light": Hourglass3IconLight,
  "regular": Hourglass3IconRegular,
  "solid": Hourglass3IconSolid,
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
  "light": HourglassClockIconLight,
  "regular": HourglassClockIconRegular,
  "solid": HourglassClockIconSolid,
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
  "light": HouseBuildingIconLight,
  "regular": HouseBuildingIconRegular,
  "solid": HouseBuildingIconSolid,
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
  "light": HouseChimneyBlankIconLight,
  "regular": HouseChimneyBlankIconRegular,
  "solid": HouseChimneyBlankIconSolid,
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
  "light": HouseChimneyCrackIconLight,
  "regular": HouseChimneyCrackIconRegular,
  "solid": HouseChimneyCrackIconSolid,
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
  "light": HouseChimneyHeartIconLight,
  "regular": HouseChimneyHeartIconRegular,
  "solid": HouseChimneyHeartIconSolid,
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
  "light": HouseChimneyUserIconLight,
  "regular": HouseChimneyUserIconRegular,
  "solid": HouseChimneyUserIconSolid,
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
  "light": HouseChimneyWindowIconLight,
  "regular": HouseChimneyWindowIconRegular,
  "solid": HouseChimneyWindowIconSolid,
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
  "light": HouseCircleCheckIconLight,
  "regular": HouseCircleCheckIconRegular,
  "solid": HouseCircleCheckIconSolid,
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
  "light": HouseCircleExclamationIconLight,
  "regular": HouseCircleExclamationIconRegular,
  "solid": HouseCircleExclamationIconSolid,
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
  "light": HouseCircleXmarkIconLight,
  "regular": HouseCircleXmarkIconRegular,
  "solid": HouseCircleXmarkIconSolid,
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
  "light": HouseCrackIconLight,
  "regular": HouseCrackIconRegular,
  "solid": HouseCrackIconSolid,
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
  "light": HouseDayIconLight,
  "regular": HouseDayIconRegular,
  "solid": HouseDayIconSolid,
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
  "light": HouseFireIconLight,
  "regular": HouseFireIconRegular,
  "solid": HouseFireIconSolid,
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
  "light": HouseFlagIconLight,
  "regular": HouseFlagIconRegular,
  "solid": HouseFlagIconSolid,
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
  "light": HouseFloodIconLight,
  "regular": HouseFloodIconRegular,
  "solid": HouseFloodIconSolid,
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
  "light": HouseFloodWaterIconLight,
  "regular": HouseFloodWaterIconRegular,
  "solid": HouseFloodWaterIconSolid,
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
  "light": HouseFloodWaterCircleArrowRightIconLight,
  "regular": HouseFloodWaterCircleArrowRightIconRegular,
  "solid": HouseFloodWaterCircleArrowRightIconSolid,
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
  "light": HouseLaptopIconLight,
  "regular": HouseLaptopIconRegular,
  "solid": HouseLaptopIconSolid,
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
  "light": HouseLeaveIconLight,
  "regular": HouseLeaveIconRegular,
  "solid": HouseLeaveIconSolid,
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
  "light": HouseLockIconLight,
  "regular": HouseLockIconRegular,
  "solid": HouseLockIconSolid,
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
  "light": HouseMedicalIconLight,
  "regular": HouseMedicalIconRegular,
  "solid": HouseMedicalIconSolid,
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
  "light": HouseMedicalCircleCheckIconLight,
  "regular": HouseMedicalCircleCheckIconRegular,
  "solid": HouseMedicalCircleCheckIconSolid,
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
  "light": HouseMedicalCircleExclamationIconLight,
  "regular": HouseMedicalCircleExclamationIconRegular,
  "solid": HouseMedicalCircleExclamationIconSolid,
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
  "light": HouseMedicalCircleXmarkIconLight,
  "regular": HouseMedicalCircleXmarkIconRegular,
  "solid": HouseMedicalCircleXmarkIconSolid,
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
  "light": HouseMedicalFlagIconLight,
  "regular": HouseMedicalFlagIconRegular,
  "solid": HouseMedicalFlagIconSolid,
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
  "light": HouseNightIconLight,
  "regular": HouseNightIconRegular,
  "solid": HouseNightIconSolid,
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
  "light": HousePersonArriveIconLight,
  "regular": HousePersonArriveIconRegular,
  "solid": HousePersonArriveIconSolid,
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
  "light": HouseSignalIconLight,
  "regular": HouseSignalIconRegular,
  "solid": HouseSignalIconSolid,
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
  "light": HouseTreeIconLight,
  "regular": HouseTreeIconRegular,
  "solid": HouseTreeIconSolid,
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
  "light": HouseTsunamiIconLight,
  "regular": HouseTsunamiIconRegular,
  "solid": HouseTsunamiIconSolid,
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
  "light": HouseTurretIconLight,
  "regular": HouseTurretIconRegular,
  "solid": HouseTurretIconSolid,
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
  "light": HouseUnlockIconLight,
  "regular": HouseUnlockIconRegular,
  "solid": HouseUnlockIconSolid,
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
  "light": HouseWindowIconLight,
  "regular": HouseWindowIconRegular,
  "solid": HouseWindowIconSolid,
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
  "light": HryvniaIconLight,
  "regular": HryvniaIconRegular,
  "solid": HryvniaIconSolid,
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
  "light": HurricaneIconLight,
  "regular": HurricaneIconRegular,
  "solid": HurricaneIconSolid,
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
  "light": HydraIconLight,
  "regular": HydraIconRegular,
  "solid": HydraIconSolid,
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
  "solid": HyphenIconSolid,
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

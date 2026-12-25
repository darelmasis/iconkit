import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FIconLight,
  FIconRegular,
  FIconThin,
  FaceAngryHornsIconDefault,
  FaceAngryHornsIconLight,
  FaceAngryHornsIconRegular,
  FaceAngryHornsIconThin,
  FaceAnguishedIconDefault,
  FaceAnguishedIconLight,
  FaceAnguishedIconRegular,
  FaceAnguishedIconThin,
  FaceAnxiousSweatIconDefault,
  FaceAnxiousSweatIconLight,
  FaceAnxiousSweatIconRegular,
  FaceAnxiousSweatIconThin,
  FaceAstonishedIconDefault,
  FaceAstonishedIconLight,
  FaceAstonishedIconRegular,
  FaceAstonishedIconThin,
  FaceAwesomeIconDefault,
  FaceAwesomeIconLight,
  FaceAwesomeIconRegular,
  FaceAwesomeIconThin,
  FaceBeamHandOverMouthIconDefault,
  FaceBeamHandOverMouthIconLight,
  FaceBeamHandOverMouthIconRegular,
  FaceBeamHandOverMouthIconThin,
  FaceCloudsIconDefault,
  FaceCloudsIconLight,
  FaceCloudsIconRegular,
  FaceCloudsIconThin,
  FaceConfoundedIconDefault,
  FaceConfoundedIconLight,
  FaceConfoundedIconRegular,
  FaceConfoundedIconThin,
  FaceConfusedIconDefault,
  FaceConfusedIconLight,
  FaceConfusedIconRegular,
  FaceConfusedIconThin,
  FaceCowboyHatIconDefault,
  FaceCowboyHatIconLight,
  FaceCowboyHatIconRegular,
  FaceCowboyHatIconThin,
  FaceDiagonalMouthIconDefault,
  FaceDiagonalMouthIconLight,
  FaceDiagonalMouthIconRegular,
  FaceDiagonalMouthIconThin,
  FaceDisappointedIconDefault,
  FaceDisappointedIconLight,
  FaceDisappointedIconRegular,
  FaceDisappointedIconThin,
  FaceDisguiseIconDefault,
  FaceDisguiseIconLight,
  FaceDisguiseIconRegular,
  FaceDisguiseIconThin,
  FaceDottedIconDefault,
  FaceDottedIconLight,
  FaceDottedIconRegular,
  FaceDottedIconThin,
  FaceDowncastSweatIconDefault,
  FaceDowncastSweatIconLight,
  FaceDowncastSweatIconRegular,
  FaceDowncastSweatIconThin,
  FaceDroolingIconDefault,
  FaceDroolingIconLight,
  FaceDroolingIconRegular,
  FaceDroolingIconThin,
  FaceExhalingIconDefault,
  FaceExhalingIconLight,
  FaceExhalingIconRegular,
  FaceExhalingIconThin,
  FaceExpressionlessIconDefault,
  FaceExpressionlessIconLight,
  FaceExpressionlessIconRegular,
  FaceExpressionlessIconThin,
  FaceEyesXmarksIconDefault,
  FaceEyesXmarksIconLight,
  FaceEyesXmarksIconRegular,
  FaceEyesXmarksIconThin,
  FaceFearfulIconDefault,
  FaceFearfulIconLight,
  FaceFearfulIconRegular,
  FaceFearfulIconThin,
  FaceFlushedIconDefault,
  FaceFlushedIconLight,
  FaceFlushedIconRegular,
  FaceFlushedIconThin,
  FaceFrownIconDefault,
  FaceFrownIconLight,
  FaceFrownIconRegular,
  FaceFrownIconThin,
  FaceFrownOpenIconDefault,
  FaceFrownOpenIconLight,
  FaceFrownOpenIconRegular,
  FaceFrownOpenIconThin,
  FaceFrownSlightIconDefault,
  FaceFrownSlightIconLight,
  FaceFrownSlightIconRegular,
  FaceFrownSlightIconThin,
  FaceGlassesIconDefault,
  FaceGlassesIconLight,
  FaceGlassesIconRegular,
  FaceGlassesIconThin,
  FaceGrimaceIconDefault,
  FaceGrimaceIconLight,
  FaceGrimaceIconRegular,
  FaceGrimaceIconThin,
  FaceGrinIconDefault,
  FaceGrinIconLight,
  FaceGrinIconRegular,
  FaceGrinIconThin,
  FaceGrinBeamIconDefault,
  FaceGrinBeamIconLight,
  FaceGrinBeamIconRegular,
  FaceGrinBeamIconThin,
  FaceGrinBeamSweatIconDefault,
  FaceGrinBeamSweatIconLight,
  FaceGrinBeamSweatIconRegular,
  FaceGrinBeamSweatIconThin,
  FaceGrinHeartsIconDefault,
  FaceGrinHeartsIconLight,
  FaceGrinHeartsIconRegular,
  FaceGrinHeartsIconThin,
  FaceGrinSquintIconDefault,
  FaceGrinSquintIconLight,
  FaceGrinSquintIconRegular,
  FaceGrinSquintIconThin,
  FaceGrinSquintTearsIconDefault,
  FaceGrinSquintTearsIconLight,
  FaceGrinSquintTearsIconRegular,
  FaceGrinSquintTearsIconThin,
  FaceGrinStarsIconDefault,
  FaceGrinStarsIconLight,
  FaceGrinStarsIconRegular,
  FaceGrinStarsIconThin,
  FaceGrinTearsIconDefault,
  FaceGrinTearsIconLight,
  FaceGrinTearsIconRegular,
  FaceGrinTearsIconThin,
  FaceGrinTongueIconDefault,
  FaceGrinTongueIconLight,
  FaceGrinTongueIconRegular,
  FaceGrinTongueIconThin,
  FaceGrinTongueSquintIconDefault,
  FaceGrinTongueSquintIconLight,
  FaceGrinTongueSquintIconRegular,
  FaceGrinTongueSquintIconThin,
  FaceGrinTongueWinkIconDefault,
  FaceGrinTongueWinkIconLight,
  FaceGrinTongueWinkIconRegular,
  FaceGrinTongueWinkIconThin,
  FaceGrinWideIconDefault,
  FaceGrinWideIconLight,
  FaceGrinWideIconRegular,
  FaceGrinWideIconThin,
  FaceGrinWinkIconDefault,
  FaceGrinWinkIconLight,
  FaceGrinWinkIconRegular,
  FaceGrinWinkIconThin,
  FaceHandOverMouthIconDefault,
  FaceHandOverMouthIconLight,
  FaceHandOverMouthIconRegular,
  FaceHandOverMouthIconThin,
  FaceHandPeekingIconDefault,
  FaceHandPeekingIconLight,
  FaceHandPeekingIconRegular,
  FaceHandPeekingIconThin,
  FaceHandYawnIconDefault,
  FaceHandYawnIconLight,
  FaceHandYawnIconRegular,
  FaceHandYawnIconThin,
  FaceHeadBandageIconDefault,
  FaceHeadBandageIconLight,
  FaceHeadBandageIconRegular,
  FaceHeadBandageIconThin,
  FaceHoldingBackTearsIconDefault,
  FaceHoldingBackTearsIconLight,
  FaceHoldingBackTearsIconRegular,
  FaceHoldingBackTearsIconThin,
  FaceHushedIconDefault,
  FaceHushedIconLight,
  FaceHushedIconRegular,
  FaceHushedIconThin,
  FaceIciclesIconDefault,
  FaceIciclesIconLight,
  FaceIciclesIconRegular,
  FaceIciclesIconThin,
  FaceKissIconDefault,
  FaceKissIconLight,
  FaceKissIconRegular,
  FaceKissIconThin,
  FaceKissBeamIconDefault,
  FaceKissBeamIconLight,
  FaceKissBeamIconRegular,
  FaceKissBeamIconThin,
  FaceKissClosedEyesIconDefault,
  FaceKissClosedEyesIconLight,
  FaceKissClosedEyesIconRegular,
  FaceKissClosedEyesIconThin,
  FaceKissWinkHeartIconDefault,
  FaceKissWinkHeartIconLight,
  FaceKissWinkHeartIconRegular,
  FaceKissWinkHeartIconThin,
  FaceLaughIconDefault,
  FaceLaughIconLight,
  FaceLaughIconRegular,
  FaceLaughIconThin,
  FaceLaughBeamIconDefault,
  FaceLaughBeamIconLight,
  FaceLaughBeamIconRegular,
  FaceLaughBeamIconThin,
  FaceLaughSquintIconDefault,
  FaceLaughSquintIconLight,
  FaceLaughSquintIconRegular,
  FaceLaughSquintIconThin,
  FaceLaughWinkIconDefault,
  FaceLaughWinkIconLight,
  FaceLaughWinkIconRegular,
  FaceLaughWinkIconThin,
  FaceLyingIconDefault,
  FaceLyingIconLight,
  FaceLyingIconRegular,
  FaceLyingIconThin,
  FaceMaskIconDefault,
  FaceMaskIconLight,
  FaceMaskIconRegular,
  FaceMaskIconThin,
  FaceMehIconDefault,
  FaceMehIconLight,
  FaceMehIconRegular,
  FaceMehIconThin,
  FaceMehBlankIconDefault,
  FaceMehBlankIconLight,
  FaceMehBlankIconRegular,
  FaceMehBlankIconThin,
  FaceMeltingIconDefault,
  FaceMeltingIconLight,
  FaceMeltingIconRegular,
  FaceMeltingIconThin,
  FaceMonocleIconDefault,
  FaceMonocleIconLight,
  FaceMonocleIconRegular,
  FaceMonocleIconThin,
  FaceNauseatedIconDefault,
  FaceNauseatedIconLight,
  FaceNauseatedIconRegular,
  FaceNauseatedIconThin,
  FaceNoseSteamIconDefault,
  FaceNoseSteamIconLight,
  FaceNoseSteamIconRegular,
  FaceNoseSteamIconThin,
  FacePartyIconDefault,
  FacePartyIconLight,
  FacePartyIconRegular,
  FacePartyIconThin,
  FacePensiveIconDefault,
  FacePensiveIconLight,
  FacePensiveIconRegular,
  FacePensiveIconThin,
  FacePerseveringIconDefault,
  FacePerseveringIconLight,
  FacePerseveringIconRegular,
  FacePerseveringIconThin,
  FacePleadingIconDefault,
  FacePleadingIconLight,
  FacePleadingIconRegular,
  FacePleadingIconThin,
  FacePoutingIconDefault,
  FacePoutingIconLight,
  FacePoutingIconRegular,
  FacePoutingIconThin,
  FaceRaisedEyebrowIconDefault,
  FaceRaisedEyebrowIconLight,
  FaceRaisedEyebrowIconRegular,
  FaceRaisedEyebrowIconThin,
  FaceRelievedIconDefault,
  FaceRelievedIconLight,
  FaceRelievedIconRegular,
  FaceRelievedIconThin,
  FaceRollingEyesIconDefault,
  FaceRollingEyesIconLight,
  FaceRollingEyesIconRegular,
  FaceRollingEyesIconThin,
  FaceSadCryIconDefault,
  FaceSadCryIconLight,
  FaceSadCryIconRegular,
  FaceSadCryIconThin,
  FaceSadSweatIconDefault,
  FaceSadSweatIconLight,
  FaceSadSweatIconRegular,
  FaceSadSweatIconThin,
  FaceSadTearIconDefault,
  FaceSadTearIconLight,
  FaceSadTearIconRegular,
  FaceSadTearIconThin,
  FaceSalutingIconDefault,
  FaceSalutingIconLight,
  FaceSalutingIconRegular,
  FaceSalutingIconThin,
  FaceScreamIconDefault,
  FaceScreamIconLight,
  FaceScreamIconRegular,
  FaceScreamIconThin,
  FaceShakingIconDefault,
  FaceShakingIconLight,
  FaceShakingIconRegular,
  FaceShakingIconThin,
  FaceShakingHorizontalIconDefault,
  FaceShakingHorizontalIconLight,
  FaceShakingHorizontalIconRegular,
  FaceShakingHorizontalIconThin,
  FaceShakingVerticalIconDefault,
  FaceShakingVerticalIconLight,
  FaceShakingVerticalIconRegular,
  FaceShakingVerticalIconThin,
  FaceShushIconDefault,
  FaceShushIconLight,
  FaceShushIconRegular,
  FaceShushIconThin,
  FaceSleepingIconDefault,
  FaceSleepingIconLight,
  FaceSleepingIconRegular,
  FaceSleepingIconThin,
  FaceSleepyIconDefault,
  FaceSleepyIconLight,
  FaceSleepyIconRegular,
  FaceSleepyIconThin,
  FaceSmileIconDefault,
  FaceSmileIconLight,
  FaceSmileIconRegular,
  FaceSmileIconThin,
  FaceSmileBeamIconDefault,
  FaceSmileBeamIconLight,
  FaceSmileBeamIconRegular,
  FaceSmileBeamIconThin,
  FaceSmileHaloIconDefault,
  FaceSmileHaloIconLight,
  FaceSmileHaloIconRegular,
  FaceSmileHaloIconThin,
  FaceSmileHeartsIconDefault,
  FaceSmileHeartsIconLight,
  FaceSmileHeartsIconRegular,
  FaceSmileHeartsIconThin,
  FaceSmileHornsIconDefault,
  FaceSmileHornsIconLight,
  FaceSmileHornsIconRegular,
  FaceSmileHornsIconThin,
  FaceSmilePlusIconDefault,
  FaceSmilePlusIconLight,
  FaceSmilePlusIconRegular,
  FaceSmilePlusIconThin,
  FaceSmileRelaxedIconDefault,
  FaceSmileRelaxedIconLight,
  FaceSmileRelaxedIconRegular,
  FaceSmileRelaxedIconThin,
  FaceSmileTearIconDefault,
  FaceSmileTearIconLight,
  FaceSmileTearIconRegular,
  FaceSmileTearIconThin,
  FaceSmileTongueIconDefault,
  FaceSmileTongueIconLight,
  FaceSmileTongueIconRegular,
  FaceSmileTongueIconThin,
  FaceSmileUpsideDownIconDefault,
  FaceSmileUpsideDownIconLight,
  FaceSmileUpsideDownIconRegular,
  FaceSmileUpsideDownIconThin,
  FaceSmileWinkIconDefault,
  FaceSmileWinkIconLight,
  FaceSmileWinkIconRegular,
  FaceSmileWinkIconThin,
  FaceSmilingHandsIconDefault,
  FaceSmilingHandsIconLight,
  FaceSmilingHandsIconRegular,
  FaceSmilingHandsIconThin,
  FaceSmirkingIconDefault,
  FaceSmirkingIconLight,
  FaceSmirkingIconRegular,
  FaceSmirkingIconThin,
  FaceSpiralEyesIconDefault,
  FaceSpiralEyesIconLight,
  FaceSpiralEyesIconRegular,
  FaceSpiralEyesIconThin,
  FaceSunglassesIconDefault,
  FaceSunglassesIconLight,
  FaceSunglassesIconRegular,
  FaceSunglassesIconThin,
  FaceSurpriseIconDefault,
  FaceSurpriseIconLight,
  FaceSurpriseIconRegular,
  FaceSurpriseIconThin,
  FaceSwearIconDefault,
  FaceSwearIconLight,
  FaceSwearIconRegular,
  FaceSwearIconThin,
  FaceThermometerIconDefault,
  FaceThermometerIconLight,
  FaceThermometerIconRegular,
  FaceThermometerIconThin,
  FaceThinkingIconDefault,
  FaceThinkingIconLight,
  FaceThinkingIconRegular,
  FaceThinkingIconThin,
  FaceTiredIconDefault,
  FaceTiredIconLight,
  FaceTiredIconRegular,
  FaceTiredIconThin,
  FaceTissueIconDefault,
  FaceTissueIconLight,
  FaceTissueIconRegular,
  FaceTissueIconThin,
  FaceTongueMoneyIconDefault,
  FaceTongueMoneyIconLight,
  FaceTongueMoneyIconRegular,
  FaceTongueMoneyIconThin,
  FaceTongueSweatIconDefault,
  FaceTongueSweatIconLight,
  FaceTongueSweatIconRegular,
  FaceTongueSweatIconThin,
  FaceUnamusedIconDefault,
  FaceUnamusedIconLight,
  FaceUnamusedIconRegular,
  FaceUnamusedIconThin,
  FaceViewfinderIconDefault,
  FaceViewfinderIconLight,
  FaceViewfinderIconRegular,
  FaceViewfinderIconThin,
  FaceVomitIconDefault,
  FaceVomitIconLight,
  FaceVomitIconRegular,
  FaceVomitIconThin,
  FaceWearyIconDefault,
  FaceWearyIconLight,
  FaceWearyIconRegular,
  FaceWearyIconThin,
  FaceWoozyIconDefault,
  FaceWoozyIconLight,
  FaceWoozyIconRegular,
  FaceWoozyIconThin,
  FaceWorriedIconDefault,
  FaceWorriedIconLight,
  FaceWorriedIconRegular,
  FaceWorriedIconThin,
  FaceZanyIconDefault,
  FaceZanyIconLight,
  FaceZanyIconRegular,
  FaceZanyIconThin,
  FaceZipperIconDefault,
  FaceZipperIconLight,
  FaceZipperIconRegular,
  FaceZipperIconThin,
  FalafelIconDefault,
  FalafelIconLight,
  FalafelIconRegular,
  FalafelIconThin,
  FamilyIconDefault,
  FamilyIconLight,
  FamilyIconRegular,
  FamilyIconThin,
  FamilyDressIconDefault,
  FamilyDressIconLight,
  FamilyDressIconRegular,
  FamilyDressIconThin,
  FamilyPantsIconDefault,
  FamilyPantsIconLight,
  FamilyPantsIconRegular,
  FamilyPantsIconThin,
  FanIconDefault,
  FanIconLight,
  FanIconRegular,
  FanIconThin,
  FanTableIconDefault,
  FanTableIconLight,
  FanTableIconRegular,
  FanTableIconThin,
  FastForwardIconDefault,
  FastForwardIconLight,
  FastForwardIconRegular,
  FastForwardIconThin,
  FaucetIconDefault,
  FaucetIconLight,
  FaucetIconRegular,
  FaucetIconThin,
  FaucetDripIconDefault,
  FaucetDripIconLight,
  FaucetDripIconRegular,
  FaucetDripIconThin,
  FaxIconDefault,
  FaxIconLight,
  FaxIconRegular,
  FaxIconThin,
  FeatherIconDefault,
  FeatherIconLight,
  FeatherIconRegular,
  FeatherIconThin,
  FeatherAltIconDefault,
  FeatherAltIconLight,
  FeatherAltIconRegular,
  FeatherAltIconThin,
  FeedIconDefault,
  FeedIconLight,
  FeedIconRegular,
  FeedIconThin,
  FemaleIconDefault,
  FemaleIconLight,
  FemaleIconRegular,
  FemaleIconThin,
  FenceIconDefault,
  FenceIconLight,
  FenceIconRegular,
  FenceIconThin,
  FerrisWheelIconDefault,
  FerrisWheelIconLight,
  FerrisWheelIconRegular,
  FerrisWheelIconThin,
  FerryIconDefault,
  FerryIconLight,
  FerryIconRegular,
  FerryIconThin,
  FieldHockeyIconDefault,
  FieldHockeyIconLight,
  FieldHockeyIconRegular,
  FieldHockeyIconThin,
  FieldHockeyStickIconDefault,
  FieldHockeyStickIconLight,
  FieldHockeyStickIconRegular,
  FieldHockeyStickIconThin,
  FighterJetIconDefault,
  FighterJetIconLight,
  FighterJetIconRegular,
  FighterJetIconThin,
  FileIconDefault,
  FileIconLight,
  FileIconRegular,
  FileIconThin,
  FileAiffIconDefault,
  FileAiffIconLight,
  FileAiffIconRegular,
  FileAiffIconThin,
  FileAltIconDefault,
  FileAltIconLight,
  FileAltIconRegular,
  FileAltIconThin,
  FileArchiveIconDefault,
  FileArchiveIconLight,
  FileArchiveIconRegular,
  FileArchiveIconThin,
  FileArrowDownIconDefault,
  FileArrowDownIconLight,
  FileArrowDownIconRegular,
  FileArrowDownIconThin,
  FileArrowUpIconDefault,
  FileArrowUpIconLight,
  FileArrowUpIconRegular,
  FileArrowUpIconThin,
  FileAudioIconDefault,
  FileAudioIconLight,
  FileAudioIconRegular,
  FileAudioIconThin,
  FileAwardIconDefault,
  FileAwardIconLight,
  FileAwardIconRegular,
  FileAwardIconThin,
  FileBanIconDefault,
  FileBanIconLight,
  FileBanIconRegular,
  FileBanIconThin,
  FileBinaryIconDefault,
  FileBinaryIconLight,
  FileBinaryIconRegular,
  FileBinaryIconThin,
  FileBracketsCurlyIconDefault,
  FileBracketsCurlyIconLight,
  FileBracketsCurlyIconRegular,
  FileBracketsCurlyIconThin,
  FileCadIconDefault,
  FileCadIconLight,
  FileCadIconRegular,
  FileCadIconThin,
  FileCaretDownIconDefault,
  FileCaretDownIconLight,
  FileCaretDownIconRegular,
  FileCaretDownIconThin,
  FileCaretUpIconDefault,
  FileCaretUpIconLight,
  FileCaretUpIconRegular,
  FileCaretUpIconThin,
  FileChartColumnIconDefault,
  FileChartColumnIconLight,
  FileChartColumnIconRegular,
  FileChartColumnIconThin,
  FileChartPieIconDefault,
  FileChartPieIconLight,
  FileChartPieIconRegular,
  FileChartPieIconThin,
  FileCheckIconDefault,
  FileCheckIconLight,
  FileCheckIconRegular,
  FileCheckIconThin,
  FileCircleCheckIconDefault,
  FileCircleCheckIconLight,
  FileCircleCheckIconRegular,
  FileCircleCheckIconThin,
  FileCircleExclamationIconDefault,
  FileCircleExclamationIconLight,
  FileCircleExclamationIconRegular,
  FileCircleExclamationIconThin,
  FileCircleInfoIconDefault,
  FileCircleInfoIconLight,
  FileCircleInfoIconRegular,
  FileCircleInfoIconThin,
  FileCircleMinusIconDefault,
  FileCircleMinusIconLight,
  FileCircleMinusIconRegular,
  FileCircleMinusIconThin,
  FileCirclePlusIconDefault,
  FileCirclePlusIconLight,
  FileCirclePlusIconRegular,
  FileCirclePlusIconThin,
  FileCircleQuestionIconDefault,
  FileCircleQuestionIconLight,
  FileCircleQuestionIconRegular,
  FileCircleQuestionIconThin,
  FileCircleXmarkIconDefault,
  FileCircleXmarkIconLight,
  FileCircleXmarkIconRegular,
  FileCircleXmarkIconThin,
  FileClipboardIconDefault,
  FileClipboardIconLight,
  FileClipboardIconRegular,
  FileClipboardIconThin,
  FileCodeIconDefault,
  FileCodeIconLight,
  FileCodeIconRegular,
  FileCodeIconThin,
  FileContractIconDefault,
  FileContractIconLight,
  FileContractIconRegular,
  FileContractIconThin,
  FileCssIconDefault,
  FileCssIconLight,
  FileCssIconRegular,
  FileCssIconThin,
  FileCsvIconDefault,
  FileCsvIconLight,
  FileCsvIconRegular,
  FileCsvIconThin,
  FileDashedLineIconDefault,
  FileDashedLineIconLight,
  FileDashedLineIconRegular,
  FileDashedLineIconThin,
  FileDocIconDefault,
  FileDocIconLight,
  FileDocIconRegular,
  FileDocIconThin,
  FileEditIconDefault,
  FileEditIconLight,
  FileEditIconRegular,
  FileEditIconThin,
  FileEpsIconDefault,
  FileEpsIconLight,
  FileEpsIconRegular,
  FileEpsIconThin,
  FileExcelIconDefault,
  FileExcelIconLight,
  FileExcelIconRegular,
  FileExcelIconThin,
  FileExclamationIconDefault,
  FileExclamationIconLight,
  FileExclamationIconRegular,
  FileExclamationIconThin,
  FileFragmentIconDefault,
  FileFragmentIconLight,
  FileFragmentIconRegular,
  FileFragmentIconThin,
  FileGifIconDefault,
  FileGifIconLight,
  FileGifIconRegular,
  FileGifIconThin,
  FileHalfDashedIconDefault,
  FileHalfDashedIconLight,
  FileHalfDashedIconRegular,
  FileHalfDashedIconThin,
  FileHeartIconDefault,
  FileHeartIconLight,
  FileHeartIconRegular,
  FileHeartIconThin,
  FileHtmlIconDefault,
  FileHtmlIconLight,
  FileHtmlIconRegular,
  FileHtmlIconThin,
  FileIcnsIconDefault,
  FileIcnsIconLight,
  FileIcnsIconRegular,
  FileIcnsIconThin,
  FileImageIconDefault,
  FileImageIconLight,
  FileImageIconRegular,
  FileImageIconThin,
  FileInvoiceIconDefault,
  FileInvoiceIconLight,
  FileInvoiceIconRegular,
  FileInvoiceIconThin,
  FileInvoiceDollarIconDefault,
  FileInvoiceDollarIconLight,
  FileInvoiceDollarIconRegular,
  FileInvoiceDollarIconThin,
  FileJpgIconDefault,
  FileJpgIconLight,
  FileJpgIconRegular,
  FileJpgIconThin,
  FileJsIconDefault,
  FileJsIconLight,
  FileJsIconRegular,
  FileJsIconThin,
  FileLockIconDefault,
  FileLockIconLight,
  FileLockIconRegular,
  FileLockIconThin,
  FileMagnifyingGlassIconDefault,
  FileMagnifyingGlassIconLight,
  FileMagnifyingGlassIconRegular,
  FileMagnifyingGlassIconThin,
  FileMdIconDefault,
  FileMdIconLight,
  FileMdIconRegular,
  FileMdIconThin,
  FileMedicalIconDefault,
  FileMedicalIconLight,
  FileMedicalIconRegular,
  FileMedicalIconThin,
  FileMedicalAltIconDefault,
  FileMedicalAltIconLight,
  FileMedicalAltIconRegular,
  FileMedicalAltIconThin,
  FileMidiIconDefault,
  FileMidiIconLight,
  FileMidiIconRegular,
  FileMidiIconThin,
  FileMinusIconDefault,
  FileMinusIconLight,
  FileMinusIconRegular,
  FileMinusIconThin,
  FileMovIconDefault,
  FileMovIconLight,
  FileMovIconRegular,
  FileMovIconThin,
  FileMp3IconDefault,
  FileMp3IconLight,
  FileMp3IconRegular,
  FileMp3IconThin,
  FileMp4IconDefault,
  FileMp4IconLight,
  FileMp4IconRegular,
  FileMp4IconThin,
  FileMusicIconDefault,
  FileMusicIconLight,
  FileMusicIconRegular,
  FileMusicIconThin,
  FileOdfIconDefault,
  FileOdfIconLight,
  FileOdfIconRegular,
  FileOdfIconThin,
  FilePdfIconDefault,
  FilePdfIconLight,
  FilePdfIconRegular,
  FilePdfIconThin,
  FilePlusIconDefault,
  FilePlusIconLight,
  FilePlusIconRegular,
  FilePlusIconThin,
  FilePlusMinusIconDefault,
  FilePlusMinusIconLight,
  FilePlusMinusIconRegular,
  FilePlusMinusIconThin,
  FilePngIconDefault,
  FilePngIconLight,
  FilePngIconRegular,
  FilePngIconThin,
  FilePowerpointIconDefault,
  FilePowerpointIconLight,
  FilePowerpointIconRegular,
  FilePowerpointIconThin,
  FilePptIconDefault,
  FilePptIconLight,
  FilePptIconRegular,
  FilePptIconThin,
  FilePrescriptionIconDefault,
  FilePrescriptionIconLight,
  FilePrescriptionIconRegular,
  FilePrescriptionIconThin,
  FileShieldIconDefault,
  FileShieldIconLight,
  FileShieldIconRegular,
  FileShieldIconThin,
  FileSignatureIconDefault,
  FileSignatureIconLight,
  FileSignatureIconRegular,
  FileSignatureIconThin,
  FileSlashIconDefault,
  FileSlashIconLight,
  FileSlashIconRegular,
  FileSlashIconThin,
  FileSpreadsheetIconDefault,
  FileSpreadsheetIconLight,
  FileSpreadsheetIconRegular,
  FileSpreadsheetIconThin,
  FileSvgIconDefault,
  FileSvgIconLight,
  FileSvgIconRegular,
  FileSvgIconThin,
  FileTexIconDefault,
  FileTexIconLight,
  FileTexIconRegular,
  FileTexIconThin,
  FileTimesIconDefault,
  FileTimesIconLight,
  FileTimesIconRegular,
  FileTimesIconThin,
  FileTxtIconDefault,
  FileTxtIconLight,
  FileTxtIconRegular,
  FileTxtIconThin,
  FileUserIconDefault,
  FileUserIconLight,
  FileUserIconRegular,
  FileUserIconThin,
  FileVectorIconDefault,
  FileVectorIconLight,
  FileVectorIconRegular,
  FileVectorIconThin,
  FileVideoIconDefault,
  FileVideoIconLight,
  FileVideoIconRegular,
  FileVideoIconThin,
  FileWavIconDefault,
  FileWavIconLight,
  FileWavIconRegular,
  FileWavIconThin,
  FileWordIconDefault,
  FileWordIconLight,
  FileWordIconRegular,
  FileWordIconThin,
  FileXlsIconDefault,
  FileXlsIconLight,
  FileXlsIconRegular,
  FileXlsIconThin,
  FileXmlIconDefault,
  FileXmlIconLight,
  FileXmlIconRegular,
  FileXmlIconThin,
  FileZipIconDefault,
  FileZipIconLight,
  FileZipIconRegular,
  FileZipIconThin,
  FilesIconDefault,
  FilesIconLight,
  FilesIconRegular,
  FilesIconThin,
  FilesMedicalIconDefault,
  FilesMedicalIconLight,
  FilesMedicalIconRegular,
  FilesMedicalIconThin,
  FillIconDefault,
  FillIconLight,
  FillIconRegular,
  FillIconThin,
  FillDripIconDefault,
  FillDripIconLight,
  FillDripIconRegular,
  FillDripIconThin,
  FilmIconDefault,
  FilmIconLight,
  FilmIconRegular,
  FilmIconThin,
  FilmCanisterIconDefault,
  FilmCanisterIconLight,
  FilmCanisterIconRegular,
  FilmCanisterIconThin,
  FilmMusicIconDefault,
  FilmMusicIconLight,
  FilmMusicIconRegular,
  FilmMusicIconThin,
  FilmSlashIconDefault,
  FilmSlashIconLight,
  FilmSlashIconRegular,
  FilmSlashIconThin,
  FilmStackIconDefault,
  FilmStackIconLight,
  FilmStackIconRegular,
  FilmStackIconThin,
  FilmsIconDefault,
  FilmsIconLight,
  FilmsIconRegular,
  FilmsIconThin,
  FilterIconDefault,
  FilterIconLight,
  FilterIconRegular,
  FilterIconThin,
  FilterCircleDollarIconDefault,
  FilterCircleDollarIconLight,
  FilterCircleDollarIconRegular,
  FilterCircleDollarIconThin,
  FilterCircleXmarkIconDefault,
  FilterCircleXmarkIconLight,
  FilterCircleXmarkIconRegular,
  FilterCircleXmarkIconThin,
  FilterListIconDefault,
  FilterListIconLight,
  FilterListIconRegular,
  FilterListIconThin,
  FilterSlashIconDefault,
  FilterSlashIconLight,
  FilterSlashIconRegular,
  FilterSlashIconThin,
  FiltersIconDefault,
  FiltersIconLight,
  FiltersIconRegular,
  FiltersIconThin,
  FingerprintIconDefault,
  FingerprintIconLight,
  FingerprintIconRegular,
  FingerprintIconThin,
  FireIconDefault,
  FireIconLight,
  FireIconRegular,
  FireIconThin,
  FireAltIconDefault,
  FireAltIconLight,
  FireAltIconRegular,
  FireAltIconThin,
  FireBurnerIconDefault,
  FireBurnerIconLight,
  FireBurnerIconRegular,
  FireBurnerIconThin,
  FireExtinguisherIconDefault,
  FireExtinguisherIconLight,
  FireExtinguisherIconRegular,
  FireExtinguisherIconThin,
  FireFlameIconDefault,
  FireFlameIconLight,
  FireFlameIconRegular,
  FireFlameIconThin,
  FireHydrantIconDefault,
  FireHydrantIconLight,
  FireHydrantIconRegular,
  FireHydrantIconThin,
  FireSmokeIconDefault,
  FireSmokeIconLight,
  FireSmokeIconRegular,
  FireSmokeIconThin,
  FireplaceIconDefault,
  FireplaceIconLight,
  FireplaceIconRegular,
  FireplaceIconThin,
  FirstAidIconDefault,
  FirstAidIconLight,
  FirstAidIconRegular,
  FirstAidIconThin,
  FishIconDefault,
  FishIconLight,
  FishIconRegular,
  FishIconThin,
  FishBonesIconDefault,
  FishBonesIconLight,
  FishBonesIconRegular,
  FishBonesIconThin,
  FishCookedIconDefault,
  FishCookedIconLight,
  FishCookedIconRegular,
  FishCookedIconThin,
  FishFinsIconDefault,
  FishFinsIconLight,
  FishFinsIconRegular,
  FishFinsIconThin,
  FishingRodIconDefault,
  FishingRodIconLight,
  FishingRodIconRegular,
  FishingRodIconThin,
  FistRaisedIconDefault,
  FistRaisedIconLight,
  FistRaisedIconRegular,
  FistRaisedIconThin,
  FlagIconDefault,
  FlagIconLight,
  FlagIconRegular,
  FlagIconThin,
  FlagAltIconDefault,
  FlagAltIconLight,
  FlagAltIconRegular,
  FlagAltIconThin,
  FlagCheckeredIconDefault,
  FlagCheckeredIconLight,
  FlagCheckeredIconRegular,
  FlagCheckeredIconThin,
  FlagPennantIconDefault,
  FlagPennantIconLight,
  FlagPennantIconRegular,
  FlagPennantIconThin,
  FlagUsaIconDefault,
  FlagUsaIconLight,
  FlagUsaIconRegular,
  FlagUsaIconThin,
  FlashlightIconDefault,
  FlashlightIconLight,
  FlashlightIconRegular,
  FlashlightIconThin,
  FlaskIconDefault,
  FlaskIconLight,
  FlaskIconRegular,
  FlaskIconThin,
  FlaskGearIconDefault,
  FlaskGearIconLight,
  FlaskGearIconRegular,
  FlaskGearIconThin,
  FlaskPoisonIconDefault,
  FlaskPoisonIconLight,
  FlaskPoisonIconRegular,
  FlaskPoisonIconThin,
  FlaskPotionIconDefault,
  FlaskPotionIconLight,
  FlaskPotionIconRegular,
  FlaskPotionIconThin,
  FlaskVialIconDefault,
  FlaskVialIconLight,
  FlaskVialIconRegular,
  FlaskVialIconThin,
  FlatbreadIconDefault,
  FlatbreadIconLight,
  FlatbreadIconRegular,
  FlatbreadIconThin,
  FlatbreadStuffedIconDefault,
  FlatbreadStuffedIconLight,
  FlatbreadStuffedIconRegular,
  FlatbreadStuffedIconThin,
  FloppyDiskIconDefault,
  FloppyDiskIconLight,
  FloppyDiskIconRegular,
  FloppyDiskIconThin,
  FloppyDiskCircleArrowRightIconDefault,
  FloppyDiskCircleArrowRightIconLight,
  FloppyDiskCircleArrowRightIconRegular,
  FloppyDiskCircleArrowRightIconThin,
  FloppyDiskCircleXmarkIconDefault,
  FloppyDiskCircleXmarkIconLight,
  FloppyDiskCircleXmarkIconRegular,
  FloppyDiskCircleXmarkIconThin,
  FloppyDiskPenIconDefault,
  FloppyDiskPenIconLight,
  FloppyDiskPenIconRegular,
  FloppyDiskPenIconThin,
  FloppyDisksIconDefault,
  FloppyDisksIconLight,
  FloppyDisksIconRegular,
  FloppyDisksIconThin,
  FlorinSignIconDefault,
  FlorinSignIconLight,
  FlorinSignIconRegular,
  FlorinSignIconThin,
  FlowerIconDefault,
  FlowerIconLight,
  FlowerIconRegular,
  FlowerIconThin,
  FlowerDaffodilIconDefault,
  FlowerDaffodilIconLight,
  FlowerDaffodilIconRegular,
  FlowerDaffodilIconThin,
  FlowerTulipIconDefault,
  FlowerTulipIconLight,
  FlowerTulipIconRegular,
  FlowerTulipIconThin,
  FluteIconDefault,
  FluteIconLight,
  FluteIconRegular,
  FluteIconThin,
  FluxCapacitorIconDefault,
  FluxCapacitorIconLight,
  FluxCapacitorIconRegular,
  FluxCapacitorIconThin,
  FlyingDiscIconDefault,
  FlyingDiscIconLight,
  FlyingDiscIconRegular,
  FlyingDiscIconThin,
  FolderIconLight,
  FolderIconRegular,
  FolderIconThin,
  FolderArrowDownIconDefault,
  FolderArrowDownIconLight,
  FolderArrowDownIconRegular,
  FolderArrowDownIconThin,
  FolderArrowLeftIconDefault,
  FolderArrowLeftIconLight,
  FolderArrowLeftIconRegular,
  FolderArrowLeftIconThin,
  FolderArrowRightIconDefault,
  FolderArrowRightIconLight,
  FolderArrowRightIconRegular,
  FolderArrowRightIconThin,
  FolderArrowUpIconDefault,
  FolderArrowUpIconLight,
  FolderArrowUpIconRegular,
  FolderArrowUpIconThin,
  FolderBookmarkIconDefault,
  FolderBookmarkIconLight,
  FolderBookmarkIconRegular,
  FolderBookmarkIconThin,
  FolderCheckIconDefault,
  FolderCheckIconLight,
  FolderCheckIconRegular,
  FolderCheckIconThin,
  FolderClosedIconDefault,
  FolderClosedIconLight,
  FolderClosedIconRegular,
  FolderClosedIconThin,
  FolderCogIconDefault,
  FolderCogIconLight,
  FolderCogIconRegular,
  FolderCogIconThin,
  FolderGridIconDefault,
  FolderGridIconLight,
  FolderGridIconRegular,
  FolderGridIconThin,
  FolderHeartIconDefault,
  FolderHeartIconLight,
  FolderHeartIconRegular,
  FolderHeartIconThin,
  FolderImageIconDefault,
  FolderImageIconLight,
  FolderImageIconRegular,
  FolderImageIconThin,
  FolderMagnifyingGlassIconDefault,
  FolderMagnifyingGlassIconLight,
  FolderMagnifyingGlassIconRegular,
  FolderMagnifyingGlassIconThin,
  FolderMedicalIconDefault,
  FolderMedicalIconLight,
  FolderMedicalIconRegular,
  FolderMedicalIconThin,
  FolderMinusIconDefault,
  FolderMinusIconLight,
  FolderMinusIconRegular,
  FolderMinusIconThin,
  FolderMusicIconDefault,
  FolderMusicIconLight,
  FolderMusicIconRegular,
  FolderMusicIconThin,
  FolderOpenIconDefault,
  FolderOpenIconLight,
  FolderOpenIconRegular,
  FolderOpenIconThin,
  FolderPlusIconDefault,
  FolderPlusIconLight,
  FolderPlusIconRegular,
  FolderPlusIconThin,
  FolderTimesIconDefault,
  FolderTimesIconLight,
  FolderTimesIconRegular,
  FolderTimesIconThin,
  FolderTreeIconDefault,
  FolderTreeIconLight,
  FolderTreeIconRegular,
  FolderTreeIconThin,
  FolderUserIconDefault,
  FolderUserIconLight,
  FolderUserIconRegular,
  FolderUserIconThin,
  FoldersIconDefault,
  FoldersIconLight,
  FoldersIconRegular,
  FoldersIconThin,
  FonduePotIconDefault,
  FonduePotIconLight,
  FonduePotIconRegular,
  FonduePotIconThin,
  FontIconLight,
  FontIconRegular,
  FontIconThin,
  FontCaseIconDefault,
  FontCaseIconLight,
  FontCaseIconRegular,
  FontCaseIconThin,
  FootWingIconDefault,
  FootWingIconLight,
  FootWingIconRegular,
  FootWingIconThin,
  FootballIconDefault,
  FootballIconLight,
  FootballIconRegular,
  FootballIconThin,
  FootballHelmetIconDefault,
  FootballHelmetIconLight,
  FootballHelmetIconRegular,
  FootballHelmetIconThin,
  ForkIconDefault,
  ForkIconLight,
  ForkIconRegular,
  ForkIconThin,
  ForkKnifeIconDefault,
  ForkKnifeIconLight,
  ForkKnifeIconRegular,
  ForkKnifeIconThin,
  ForkliftIconDefault,
  ForkliftIconLight,
  ForkliftIconRegular,
  ForkliftIconThin,
  FortIconDefault,
  FortIconLight,
  FortIconRegular,
  FortIconThin,
  ForwardIconDefault,
  ForwardIconLight,
  ForwardIconRegular,
  ForwardIconThin,
  ForwardStepIconDefault,
  ForwardStepIconLight,
  ForwardStepIconRegular,
  ForwardStepIconThin,
  FragileIconDefault,
  FragileIconLight,
  FragileIconRegular,
  FragileIconThin,
  FrameIconDefault,
  FrameIconLight,
  FrameIconRegular,
  FrameIconThin,
  FrancSignIconDefault,
  FrancSignIconLight,
  FrancSignIconRegular,
  FrancSignIconThin,
  FrenchFriesIconDefault,
  FrenchFriesIconLight,
  FrenchFriesIconRegular,
  FrenchFriesIconThin,
  FrogIconDefault,
  FrogIconLight,
  FrogIconRegular,
  FrogIconThin,
  FrostyHeadIconDefault,
  FrostyHeadIconLight,
  FrostyHeadIconRegular,
  FrostyHeadIconThin,
  FunctionIconDefault,
  FunctionIconLight,
  FunctionIconRegular,
  FunctionIconThin,
  FutbolIconDefault,
  FutbolIconLight,
  FutbolIconRegular,
  FutbolIconThin,
} from "../../../icons/static/duotone/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FVariants = {
  "light": FIconLight,
  "regular": FIconRegular,
  "thin": FIconThin,
};

export const FIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FVariants[variant as keyof typeof FVariants]
      ?? FVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FIcon instead. */
export { FIcon as F };

const FaceAngryHornsVariants = {
  "default": FaceAngryHornsIconDefault,
  "light": FaceAngryHornsIconLight,
  "regular": FaceAngryHornsIconRegular,
  "thin": FaceAngryHornsIconThin,
};

export const FaceAngryHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceAngryHornsVariants[variant as keyof typeof FaceAngryHornsVariants]
      ?? FaceAngryHornsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceAngryHornsIcon instead. */
export { FaceAngryHornsIcon as FaceAngryHorns };

const FaceAnguishedVariants = {
  "default": FaceAnguishedIconDefault,
  "light": FaceAnguishedIconLight,
  "regular": FaceAnguishedIconRegular,
  "thin": FaceAnguishedIconThin,
};

export const FaceAnguishedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceAnguishedVariants[variant as keyof typeof FaceAnguishedVariants]
      ?? FaceAnguishedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceAnguishedIcon instead. */
export { FaceAnguishedIcon as FaceAnguished };

const FaceAnxiousSweatVariants = {
  "default": FaceAnxiousSweatIconDefault,
  "light": FaceAnxiousSweatIconLight,
  "regular": FaceAnxiousSweatIconRegular,
  "thin": FaceAnxiousSweatIconThin,
};

export const FaceAnxiousSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceAnxiousSweatVariants[variant as keyof typeof FaceAnxiousSweatVariants]
      ?? FaceAnxiousSweatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceAnxiousSweatIcon instead. */
export { FaceAnxiousSweatIcon as FaceAnxiousSweat };

const FaceAstonishedVariants = {
  "default": FaceAstonishedIconDefault,
  "light": FaceAstonishedIconLight,
  "regular": FaceAstonishedIconRegular,
  "thin": FaceAstonishedIconThin,
};

export const FaceAstonishedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceAstonishedVariants[variant as keyof typeof FaceAstonishedVariants]
      ?? FaceAstonishedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceAstonishedIcon instead. */
export { FaceAstonishedIcon as FaceAstonished };

const FaceAwesomeVariants = {
  "default": FaceAwesomeIconDefault,
  "light": FaceAwesomeIconLight,
  "regular": FaceAwesomeIconRegular,
  "thin": FaceAwesomeIconThin,
};

export const FaceAwesomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceAwesomeVariants[variant as keyof typeof FaceAwesomeVariants]
      ?? FaceAwesomeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceAwesomeIcon instead. */
export { FaceAwesomeIcon as FaceAwesome };

const FaceBeamHandOverMouthVariants = {
  "default": FaceBeamHandOverMouthIconDefault,
  "light": FaceBeamHandOverMouthIconLight,
  "regular": FaceBeamHandOverMouthIconRegular,
  "thin": FaceBeamHandOverMouthIconThin,
};

export const FaceBeamHandOverMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceBeamHandOverMouthVariants[variant as keyof typeof FaceBeamHandOverMouthVariants]
      ?? FaceBeamHandOverMouthVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceBeamHandOverMouthIcon instead. */
export { FaceBeamHandOverMouthIcon as FaceBeamHandOverMouth };

const FaceCloudsVariants = {
  "default": FaceCloudsIconDefault,
  "light": FaceCloudsIconLight,
  "regular": FaceCloudsIconRegular,
  "thin": FaceCloudsIconThin,
};

export const FaceCloudsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceCloudsVariants[variant as keyof typeof FaceCloudsVariants]
      ?? FaceCloudsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceCloudsIcon instead. */
export { FaceCloudsIcon as FaceClouds };

const FaceConfoundedVariants = {
  "default": FaceConfoundedIconDefault,
  "light": FaceConfoundedIconLight,
  "regular": FaceConfoundedIconRegular,
  "thin": FaceConfoundedIconThin,
};

export const FaceConfoundedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceConfoundedVariants[variant as keyof typeof FaceConfoundedVariants]
      ?? FaceConfoundedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceConfoundedIcon instead. */
export { FaceConfoundedIcon as FaceConfounded };

const FaceConfusedVariants = {
  "default": FaceConfusedIconDefault,
  "light": FaceConfusedIconLight,
  "regular": FaceConfusedIconRegular,
  "thin": FaceConfusedIconThin,
};

export const FaceConfusedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceConfusedVariants[variant as keyof typeof FaceConfusedVariants]
      ?? FaceConfusedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceConfusedIcon instead. */
export { FaceConfusedIcon as FaceConfused };

const FaceCowboyHatVariants = {
  "default": FaceCowboyHatIconDefault,
  "light": FaceCowboyHatIconLight,
  "regular": FaceCowboyHatIconRegular,
  "thin": FaceCowboyHatIconThin,
};

export const FaceCowboyHatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceCowboyHatVariants[variant as keyof typeof FaceCowboyHatVariants]
      ?? FaceCowboyHatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceCowboyHatIcon instead. */
export { FaceCowboyHatIcon as FaceCowboyHat };

const FaceDiagonalMouthVariants = {
  "default": FaceDiagonalMouthIconDefault,
  "light": FaceDiagonalMouthIconLight,
  "regular": FaceDiagonalMouthIconRegular,
  "thin": FaceDiagonalMouthIconThin,
};

export const FaceDiagonalMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDiagonalMouthVariants[variant as keyof typeof FaceDiagonalMouthVariants]
      ?? FaceDiagonalMouthVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDiagonalMouthIcon instead. */
export { FaceDiagonalMouthIcon as FaceDiagonalMouth };

const FaceDisappointedVariants = {
  "default": FaceDisappointedIconDefault,
  "light": FaceDisappointedIconLight,
  "regular": FaceDisappointedIconRegular,
  "thin": FaceDisappointedIconThin,
};

export const FaceDisappointedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDisappointedVariants[variant as keyof typeof FaceDisappointedVariants]
      ?? FaceDisappointedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDisappointedIcon instead. */
export { FaceDisappointedIcon as FaceDisappointed };

const FaceDisguiseVariants = {
  "default": FaceDisguiseIconDefault,
  "light": FaceDisguiseIconLight,
  "regular": FaceDisguiseIconRegular,
  "thin": FaceDisguiseIconThin,
};

export const FaceDisguiseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDisguiseVariants[variant as keyof typeof FaceDisguiseVariants]
      ?? FaceDisguiseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDisguiseIcon instead. */
export { FaceDisguiseIcon as FaceDisguise };

const FaceDottedVariants = {
  "default": FaceDottedIconDefault,
  "light": FaceDottedIconLight,
  "regular": FaceDottedIconRegular,
  "thin": FaceDottedIconThin,
};

export const FaceDottedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDottedVariants[variant as keyof typeof FaceDottedVariants]
      ?? FaceDottedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDottedIcon instead. */
export { FaceDottedIcon as FaceDotted };

const FaceDowncastSweatVariants = {
  "default": FaceDowncastSweatIconDefault,
  "light": FaceDowncastSweatIconLight,
  "regular": FaceDowncastSweatIconRegular,
  "thin": FaceDowncastSweatIconThin,
};

export const FaceDowncastSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDowncastSweatVariants[variant as keyof typeof FaceDowncastSweatVariants]
      ?? FaceDowncastSweatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDowncastSweatIcon instead. */
export { FaceDowncastSweatIcon as FaceDowncastSweat };

const FaceDroolingVariants = {
  "default": FaceDroolingIconDefault,
  "light": FaceDroolingIconLight,
  "regular": FaceDroolingIconRegular,
  "thin": FaceDroolingIconThin,
};

export const FaceDroolingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceDroolingVariants[variant as keyof typeof FaceDroolingVariants]
      ?? FaceDroolingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceDroolingIcon instead. */
export { FaceDroolingIcon as FaceDrooling };

const FaceExhalingVariants = {
  "default": FaceExhalingIconDefault,
  "light": FaceExhalingIconLight,
  "regular": FaceExhalingIconRegular,
  "thin": FaceExhalingIconThin,
};

export const FaceExhalingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceExhalingVariants[variant as keyof typeof FaceExhalingVariants]
      ?? FaceExhalingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceExhalingIcon instead. */
export { FaceExhalingIcon as FaceExhaling };

const FaceExpressionlessVariants = {
  "default": FaceExpressionlessIconDefault,
  "light": FaceExpressionlessIconLight,
  "regular": FaceExpressionlessIconRegular,
  "thin": FaceExpressionlessIconThin,
};

export const FaceExpressionlessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceExpressionlessVariants[variant as keyof typeof FaceExpressionlessVariants]
      ?? FaceExpressionlessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceExpressionlessIcon instead. */
export { FaceExpressionlessIcon as FaceExpressionless };

const FaceEyesXmarksVariants = {
  "default": FaceEyesXmarksIconDefault,
  "light": FaceEyesXmarksIconLight,
  "regular": FaceEyesXmarksIconRegular,
  "thin": FaceEyesXmarksIconThin,
};

export const FaceEyesXmarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceEyesXmarksVariants[variant as keyof typeof FaceEyesXmarksVariants]
      ?? FaceEyesXmarksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceEyesXmarksIcon instead. */
export { FaceEyesXmarksIcon as FaceEyesXmarks };

const FaceFearfulVariants = {
  "default": FaceFearfulIconDefault,
  "light": FaceFearfulIconLight,
  "regular": FaceFearfulIconRegular,
  "thin": FaceFearfulIconThin,
};

export const FaceFearfulIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFearfulVariants[variant as keyof typeof FaceFearfulVariants]
      ?? FaceFearfulVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFearfulIcon instead. */
export { FaceFearfulIcon as FaceFearful };

const FaceFlushedVariants = {
  "default": FaceFlushedIconDefault,
  "light": FaceFlushedIconLight,
  "regular": FaceFlushedIconRegular,
  "thin": FaceFlushedIconThin,
};

export const FaceFlushedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFlushedVariants[variant as keyof typeof FaceFlushedVariants]
      ?? FaceFlushedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFlushedIcon instead. */
export { FaceFlushedIcon as FaceFlushed };

const FaceFrownVariants = {
  "default": FaceFrownIconDefault,
  "light": FaceFrownIconLight,
  "regular": FaceFrownIconRegular,
  "thin": FaceFrownIconThin,
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownVariants[variant as keyof typeof FaceFrownVariants]
      ?? FaceFrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownIcon instead. */
export { FaceFrownIcon as FaceFrown };

const FaceFrownOpenVariants = {
  "default": FaceFrownOpenIconDefault,
  "light": FaceFrownOpenIconLight,
  "regular": FaceFrownOpenIconRegular,
  "thin": FaceFrownOpenIconThin,
};

export const FaceFrownOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownOpenVariants[variant as keyof typeof FaceFrownOpenVariants]
      ?? FaceFrownOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownOpenIcon instead. */
export { FaceFrownOpenIcon as FaceFrownOpen };

const FaceFrownSlightVariants = {
  "default": FaceFrownSlightIconDefault,
  "light": FaceFrownSlightIconLight,
  "regular": FaceFrownSlightIconRegular,
  "thin": FaceFrownSlightIconThin,
};

export const FaceFrownSlightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownSlightVariants[variant as keyof typeof FaceFrownSlightVariants]
      ?? FaceFrownSlightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownSlightIcon instead. */
export { FaceFrownSlightIcon as FaceFrownSlight };

const FaceGlassesVariants = {
  "default": FaceGlassesIconDefault,
  "light": FaceGlassesIconLight,
  "regular": FaceGlassesIconRegular,
  "thin": FaceGlassesIconThin,
};

export const FaceGlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGlassesVariants[variant as keyof typeof FaceGlassesVariants]
      ?? FaceGlassesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGlassesIcon instead. */
export { FaceGlassesIcon as FaceGlasses };

const FaceGrimaceVariants = {
  "default": FaceGrimaceIconDefault,
  "light": FaceGrimaceIconLight,
  "regular": FaceGrimaceIconRegular,
  "thin": FaceGrimaceIconThin,
};

export const FaceGrimaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrimaceVariants[variant as keyof typeof FaceGrimaceVariants]
      ?? FaceGrimaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrimaceIcon instead. */
export { FaceGrimaceIcon as FaceGrimace };

const FaceGrinVariants = {
  "default": FaceGrinIconDefault,
  "light": FaceGrinIconLight,
  "regular": FaceGrinIconRegular,
  "thin": FaceGrinIconThin,
};

export const FaceGrinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinVariants[variant as keyof typeof FaceGrinVariants]
      ?? FaceGrinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinIcon instead. */
export { FaceGrinIcon as FaceGrin };

const FaceGrinBeamVariants = {
  "default": FaceGrinBeamIconDefault,
  "light": FaceGrinBeamIconLight,
  "regular": FaceGrinBeamIconRegular,
  "thin": FaceGrinBeamIconThin,
};

export const FaceGrinBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinBeamVariants[variant as keyof typeof FaceGrinBeamVariants]
      ?? FaceGrinBeamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinBeamIcon instead. */
export { FaceGrinBeamIcon as FaceGrinBeam };

const FaceGrinBeamSweatVariants = {
  "default": FaceGrinBeamSweatIconDefault,
  "light": FaceGrinBeamSweatIconLight,
  "regular": FaceGrinBeamSweatIconRegular,
  "thin": FaceGrinBeamSweatIconThin,
};

export const FaceGrinBeamSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinBeamSweatVariants[variant as keyof typeof FaceGrinBeamSweatVariants]
      ?? FaceGrinBeamSweatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinBeamSweatIcon instead. */
export { FaceGrinBeamSweatIcon as FaceGrinBeamSweat };

const FaceGrinHeartsVariants = {
  "default": FaceGrinHeartsIconDefault,
  "light": FaceGrinHeartsIconLight,
  "regular": FaceGrinHeartsIconRegular,
  "thin": FaceGrinHeartsIconThin,
};

export const FaceGrinHeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinHeartsVariants[variant as keyof typeof FaceGrinHeartsVariants]
      ?? FaceGrinHeartsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinHeartsIcon instead. */
export { FaceGrinHeartsIcon as FaceGrinHearts };

const FaceGrinSquintVariants = {
  "default": FaceGrinSquintIconDefault,
  "light": FaceGrinSquintIconLight,
  "regular": FaceGrinSquintIconRegular,
  "thin": FaceGrinSquintIconThin,
};

export const FaceGrinSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinSquintVariants[variant as keyof typeof FaceGrinSquintVariants]
      ?? FaceGrinSquintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinSquintIcon instead. */
export { FaceGrinSquintIcon as FaceGrinSquint };

const FaceGrinSquintTearsVariants = {
  "default": FaceGrinSquintTearsIconDefault,
  "light": FaceGrinSquintTearsIconLight,
  "regular": FaceGrinSquintTearsIconRegular,
  "thin": FaceGrinSquintTearsIconThin,
};

export const FaceGrinSquintTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinSquintTearsVariants[variant as keyof typeof FaceGrinSquintTearsVariants]
      ?? FaceGrinSquintTearsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinSquintTearsIcon instead. */
export { FaceGrinSquintTearsIcon as FaceGrinSquintTears };

const FaceGrinStarsVariants = {
  "default": FaceGrinStarsIconDefault,
  "light": FaceGrinStarsIconLight,
  "regular": FaceGrinStarsIconRegular,
  "thin": FaceGrinStarsIconThin,
};

export const FaceGrinStarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinStarsVariants[variant as keyof typeof FaceGrinStarsVariants]
      ?? FaceGrinStarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinStarsIcon instead. */
export { FaceGrinStarsIcon as FaceGrinStars };

const FaceGrinTearsVariants = {
  "default": FaceGrinTearsIconDefault,
  "light": FaceGrinTearsIconLight,
  "regular": FaceGrinTearsIconRegular,
  "thin": FaceGrinTearsIconThin,
};

export const FaceGrinTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinTearsVariants[variant as keyof typeof FaceGrinTearsVariants]
      ?? FaceGrinTearsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinTearsIcon instead. */
export { FaceGrinTearsIcon as FaceGrinTears };

const FaceGrinTongueVariants = {
  "default": FaceGrinTongueIconDefault,
  "light": FaceGrinTongueIconLight,
  "regular": FaceGrinTongueIconRegular,
  "thin": FaceGrinTongueIconThin,
};

export const FaceGrinTongueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinTongueVariants[variant as keyof typeof FaceGrinTongueVariants]
      ?? FaceGrinTongueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinTongueIcon instead. */
export { FaceGrinTongueIcon as FaceGrinTongue };

const FaceGrinTongueSquintVariants = {
  "default": FaceGrinTongueSquintIconDefault,
  "light": FaceGrinTongueSquintIconLight,
  "regular": FaceGrinTongueSquintIconRegular,
  "thin": FaceGrinTongueSquintIconThin,
};

export const FaceGrinTongueSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinTongueSquintVariants[variant as keyof typeof FaceGrinTongueSquintVariants]
      ?? FaceGrinTongueSquintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinTongueSquintIcon instead. */
export { FaceGrinTongueSquintIcon as FaceGrinTongueSquint };

const FaceGrinTongueWinkVariants = {
  "default": FaceGrinTongueWinkIconDefault,
  "light": FaceGrinTongueWinkIconLight,
  "regular": FaceGrinTongueWinkIconRegular,
  "thin": FaceGrinTongueWinkIconThin,
};

export const FaceGrinTongueWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinTongueWinkVariants[variant as keyof typeof FaceGrinTongueWinkVariants]
      ?? FaceGrinTongueWinkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinTongueWinkIcon instead. */
export { FaceGrinTongueWinkIcon as FaceGrinTongueWink };

const FaceGrinWideVariants = {
  "default": FaceGrinWideIconDefault,
  "light": FaceGrinWideIconLight,
  "regular": FaceGrinWideIconRegular,
  "thin": FaceGrinWideIconThin,
};

export const FaceGrinWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinWideVariants[variant as keyof typeof FaceGrinWideVariants]
      ?? FaceGrinWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinWideIcon instead. */
export { FaceGrinWideIcon as FaceGrinWide };

const FaceGrinWinkVariants = {
  "default": FaceGrinWinkIconDefault,
  "light": FaceGrinWinkIconLight,
  "regular": FaceGrinWinkIconRegular,
  "thin": FaceGrinWinkIconThin,
};

export const FaceGrinWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinWinkVariants[variant as keyof typeof FaceGrinWinkVariants]
      ?? FaceGrinWinkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinWinkIcon instead. */
export { FaceGrinWinkIcon as FaceGrinWink };

const FaceHandOverMouthVariants = {
  "default": FaceHandOverMouthIconDefault,
  "light": FaceHandOverMouthIconLight,
  "regular": FaceHandOverMouthIconRegular,
  "thin": FaceHandOverMouthIconThin,
};

export const FaceHandOverMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHandOverMouthVariants[variant as keyof typeof FaceHandOverMouthVariants]
      ?? FaceHandOverMouthVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHandOverMouthIcon instead. */
export { FaceHandOverMouthIcon as FaceHandOverMouth };

const FaceHandPeekingVariants = {
  "default": FaceHandPeekingIconDefault,
  "light": FaceHandPeekingIconLight,
  "regular": FaceHandPeekingIconRegular,
  "thin": FaceHandPeekingIconThin,
};

export const FaceHandPeekingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHandPeekingVariants[variant as keyof typeof FaceHandPeekingVariants]
      ?? FaceHandPeekingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHandPeekingIcon instead. */
export { FaceHandPeekingIcon as FaceHandPeeking };

const FaceHandYawnVariants = {
  "default": FaceHandYawnIconDefault,
  "light": FaceHandYawnIconLight,
  "regular": FaceHandYawnIconRegular,
  "thin": FaceHandYawnIconThin,
};

export const FaceHandYawnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHandYawnVariants[variant as keyof typeof FaceHandYawnVariants]
      ?? FaceHandYawnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHandYawnIcon instead. */
export { FaceHandYawnIcon as FaceHandYawn };

const FaceHeadBandageVariants = {
  "default": FaceHeadBandageIconDefault,
  "light": FaceHeadBandageIconLight,
  "regular": FaceHeadBandageIconRegular,
  "thin": FaceHeadBandageIconThin,
};

export const FaceHeadBandageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHeadBandageVariants[variant as keyof typeof FaceHeadBandageVariants]
      ?? FaceHeadBandageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHeadBandageIcon instead. */
export { FaceHeadBandageIcon as FaceHeadBandage };

const FaceHoldingBackTearsVariants = {
  "default": FaceHoldingBackTearsIconDefault,
  "light": FaceHoldingBackTearsIconLight,
  "regular": FaceHoldingBackTearsIconRegular,
  "thin": FaceHoldingBackTearsIconThin,
};

export const FaceHoldingBackTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHoldingBackTearsVariants[variant as keyof typeof FaceHoldingBackTearsVariants]
      ?? FaceHoldingBackTearsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHoldingBackTearsIcon instead. */
export { FaceHoldingBackTearsIcon as FaceHoldingBackTears };

const FaceHushedVariants = {
  "default": FaceHushedIconDefault,
  "light": FaceHushedIconLight,
  "regular": FaceHushedIconRegular,
  "thin": FaceHushedIconThin,
};

export const FaceHushedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceHushedVariants[variant as keyof typeof FaceHushedVariants]
      ?? FaceHushedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceHushedIcon instead. */
export { FaceHushedIcon as FaceHushed };

const FaceIciclesVariants = {
  "default": FaceIciclesIconDefault,
  "light": FaceIciclesIconLight,
  "regular": FaceIciclesIconRegular,
  "thin": FaceIciclesIconThin,
};

export const FaceIciclesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceIciclesVariants[variant as keyof typeof FaceIciclesVariants]
      ?? FaceIciclesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceIciclesIcon instead. */
export { FaceIciclesIcon as FaceIcicles };

const FaceKissVariants = {
  "default": FaceKissIconDefault,
  "light": FaceKissIconLight,
  "regular": FaceKissIconRegular,
  "thin": FaceKissIconThin,
};

export const FaceKissIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceKissVariants[variant as keyof typeof FaceKissVariants]
      ?? FaceKissVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceKissIcon instead. */
export { FaceKissIcon as FaceKiss };

const FaceKissBeamVariants = {
  "default": FaceKissBeamIconDefault,
  "light": FaceKissBeamIconLight,
  "regular": FaceKissBeamIconRegular,
  "thin": FaceKissBeamIconThin,
};

export const FaceKissBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceKissBeamVariants[variant as keyof typeof FaceKissBeamVariants]
      ?? FaceKissBeamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceKissBeamIcon instead. */
export { FaceKissBeamIcon as FaceKissBeam };

const FaceKissClosedEyesVariants = {
  "default": FaceKissClosedEyesIconDefault,
  "light": FaceKissClosedEyesIconLight,
  "regular": FaceKissClosedEyesIconRegular,
  "thin": FaceKissClosedEyesIconThin,
};

export const FaceKissClosedEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceKissClosedEyesVariants[variant as keyof typeof FaceKissClosedEyesVariants]
      ?? FaceKissClosedEyesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceKissClosedEyesIcon instead. */
export { FaceKissClosedEyesIcon as FaceKissClosedEyes };

const FaceKissWinkHeartVariants = {
  "default": FaceKissWinkHeartIconDefault,
  "light": FaceKissWinkHeartIconLight,
  "regular": FaceKissWinkHeartIconRegular,
  "thin": FaceKissWinkHeartIconThin,
};

export const FaceKissWinkHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceKissWinkHeartVariants[variant as keyof typeof FaceKissWinkHeartVariants]
      ?? FaceKissWinkHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceKissWinkHeartIcon instead. */
export { FaceKissWinkHeartIcon as FaceKissWinkHeart };

const FaceLaughVariants = {
  "default": FaceLaughIconDefault,
  "light": FaceLaughIconLight,
  "regular": FaceLaughIconRegular,
  "thin": FaceLaughIconThin,
};

export const FaceLaughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughVariants[variant as keyof typeof FaceLaughVariants]
      ?? FaceLaughVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughIcon instead. */
export { FaceLaughIcon as FaceLaugh };

const FaceLaughBeamVariants = {
  "default": FaceLaughBeamIconDefault,
  "light": FaceLaughBeamIconLight,
  "regular": FaceLaughBeamIconRegular,
  "thin": FaceLaughBeamIconThin,
};

export const FaceLaughBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughBeamVariants[variant as keyof typeof FaceLaughBeamVariants]
      ?? FaceLaughBeamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughBeamIcon instead. */
export { FaceLaughBeamIcon as FaceLaughBeam };

const FaceLaughSquintVariants = {
  "default": FaceLaughSquintIconDefault,
  "light": FaceLaughSquintIconLight,
  "regular": FaceLaughSquintIconRegular,
  "thin": FaceLaughSquintIconThin,
};

export const FaceLaughSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughSquintVariants[variant as keyof typeof FaceLaughSquintVariants]
      ?? FaceLaughSquintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughSquintIcon instead. */
export { FaceLaughSquintIcon as FaceLaughSquint };

const FaceLaughWinkVariants = {
  "default": FaceLaughWinkIconDefault,
  "light": FaceLaughWinkIconLight,
  "regular": FaceLaughWinkIconRegular,
  "thin": FaceLaughWinkIconThin,
};

export const FaceLaughWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughWinkVariants[variant as keyof typeof FaceLaughWinkVariants]
      ?? FaceLaughWinkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughWinkIcon instead. */
export { FaceLaughWinkIcon as FaceLaughWink };

const FaceLyingVariants = {
  "default": FaceLyingIconDefault,
  "light": FaceLyingIconLight,
  "regular": FaceLyingIconRegular,
  "thin": FaceLyingIconThin,
};

export const FaceLyingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLyingVariants[variant as keyof typeof FaceLyingVariants]
      ?? FaceLyingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLyingIcon instead. */
export { FaceLyingIcon as FaceLying };

const FaceMaskVariants = {
  "default": FaceMaskIconDefault,
  "light": FaceMaskIconLight,
  "regular": FaceMaskIconRegular,
  "thin": FaceMaskIconThin,
};

export const FaceMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMaskVariants[variant as keyof typeof FaceMaskVariants]
      ?? FaceMaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMaskIcon instead. */
export { FaceMaskIcon as FaceMask };

const FaceMehVariants = {
  "default": FaceMehIconDefault,
  "light": FaceMehIconLight,
  "regular": FaceMehIconRegular,
  "thin": FaceMehIconThin,
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehVariants[variant as keyof typeof FaceMehVariants]
      ?? FaceMehVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehIcon instead. */
export { FaceMehIcon as FaceMeh };

const FaceMehBlankVariants = {
  "default": FaceMehBlankIconDefault,
  "light": FaceMehBlankIconLight,
  "regular": FaceMehBlankIconRegular,
  "thin": FaceMehBlankIconThin,
};

export const FaceMehBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehBlankVariants[variant as keyof typeof FaceMehBlankVariants]
      ?? FaceMehBlankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehBlankIcon instead. */
export { FaceMehBlankIcon as FaceMehBlank };

const FaceMeltingVariants = {
  "default": FaceMeltingIconDefault,
  "light": FaceMeltingIconLight,
  "regular": FaceMeltingIconRegular,
  "thin": FaceMeltingIconThin,
};

export const FaceMeltingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMeltingVariants[variant as keyof typeof FaceMeltingVariants]
      ?? FaceMeltingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMeltingIcon instead. */
export { FaceMeltingIcon as FaceMelting };

const FaceMonocleVariants = {
  "default": FaceMonocleIconDefault,
  "light": FaceMonocleIconLight,
  "regular": FaceMonocleIconRegular,
  "thin": FaceMonocleIconThin,
};

export const FaceMonocleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMonocleVariants[variant as keyof typeof FaceMonocleVariants]
      ?? FaceMonocleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMonocleIcon instead. */
export { FaceMonocleIcon as FaceMonocle };

const FaceNauseatedVariants = {
  "default": FaceNauseatedIconDefault,
  "light": FaceNauseatedIconLight,
  "regular": FaceNauseatedIconRegular,
  "thin": FaceNauseatedIconThin,
};

export const FaceNauseatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceNauseatedVariants[variant as keyof typeof FaceNauseatedVariants]
      ?? FaceNauseatedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceNauseatedIcon instead. */
export { FaceNauseatedIcon as FaceNauseated };

const FaceNoseSteamVariants = {
  "default": FaceNoseSteamIconDefault,
  "light": FaceNoseSteamIconLight,
  "regular": FaceNoseSteamIconRegular,
  "thin": FaceNoseSteamIconThin,
};

export const FaceNoseSteamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceNoseSteamVariants[variant as keyof typeof FaceNoseSteamVariants]
      ?? FaceNoseSteamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceNoseSteamIcon instead. */
export { FaceNoseSteamIcon as FaceNoseSteam };

const FacePartyVariants = {
  "default": FacePartyIconDefault,
  "light": FacePartyIconLight,
  "regular": FacePartyIconRegular,
  "thin": FacePartyIconThin,
};

export const FacePartyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FacePartyVariants[variant as keyof typeof FacePartyVariants]
      ?? FacePartyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FacePartyIcon instead. */
export { FacePartyIcon as FaceParty };

const FacePensiveVariants = {
  "default": FacePensiveIconDefault,
  "light": FacePensiveIconLight,
  "regular": FacePensiveIconRegular,
  "thin": FacePensiveIconThin,
};

export const FacePensiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FacePensiveVariants[variant as keyof typeof FacePensiveVariants]
      ?? FacePensiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FacePensiveIcon instead. */
export { FacePensiveIcon as FacePensive };

const FacePerseveringVariants = {
  "default": FacePerseveringIconDefault,
  "light": FacePerseveringIconLight,
  "regular": FacePerseveringIconRegular,
  "thin": FacePerseveringIconThin,
};

export const FacePerseveringIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FacePerseveringVariants[variant as keyof typeof FacePerseveringVariants]
      ?? FacePerseveringVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FacePerseveringIcon instead. */
export { FacePerseveringIcon as FacePersevering };

const FacePleadingVariants = {
  "default": FacePleadingIconDefault,
  "light": FacePleadingIconLight,
  "regular": FacePleadingIconRegular,
  "thin": FacePleadingIconThin,
};

export const FacePleadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FacePleadingVariants[variant as keyof typeof FacePleadingVariants]
      ?? FacePleadingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FacePleadingIcon instead. */
export { FacePleadingIcon as FacePleading };

const FacePoutingVariants = {
  "default": FacePoutingIconDefault,
  "light": FacePoutingIconLight,
  "regular": FacePoutingIconRegular,
  "thin": FacePoutingIconThin,
};

export const FacePoutingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FacePoutingVariants[variant as keyof typeof FacePoutingVariants]
      ?? FacePoutingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FacePoutingIcon instead. */
export { FacePoutingIcon as FacePouting };

const FaceRaisedEyebrowVariants = {
  "default": FaceRaisedEyebrowIconDefault,
  "light": FaceRaisedEyebrowIconLight,
  "regular": FaceRaisedEyebrowIconRegular,
  "thin": FaceRaisedEyebrowIconThin,
};

export const FaceRaisedEyebrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceRaisedEyebrowVariants[variant as keyof typeof FaceRaisedEyebrowVariants]
      ?? FaceRaisedEyebrowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceRaisedEyebrowIcon instead. */
export { FaceRaisedEyebrowIcon as FaceRaisedEyebrow };

const FaceRelievedVariants = {
  "default": FaceRelievedIconDefault,
  "light": FaceRelievedIconLight,
  "regular": FaceRelievedIconRegular,
  "thin": FaceRelievedIconThin,
};

export const FaceRelievedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceRelievedVariants[variant as keyof typeof FaceRelievedVariants]
      ?? FaceRelievedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceRelievedIcon instead. */
export { FaceRelievedIcon as FaceRelieved };

const FaceRollingEyesVariants = {
  "default": FaceRollingEyesIconDefault,
  "light": FaceRollingEyesIconLight,
  "regular": FaceRollingEyesIconRegular,
  "thin": FaceRollingEyesIconThin,
};

export const FaceRollingEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceRollingEyesVariants[variant as keyof typeof FaceRollingEyesVariants]
      ?? FaceRollingEyesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceRollingEyesIcon instead. */
export { FaceRollingEyesIcon as FaceRollingEyes };

const FaceSadCryVariants = {
  "default": FaceSadCryIconDefault,
  "light": FaceSadCryIconLight,
  "regular": FaceSadCryIconRegular,
  "thin": FaceSadCryIconThin,
};

export const FaceSadCryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSadCryVariants[variant as keyof typeof FaceSadCryVariants]
      ?? FaceSadCryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSadCryIcon instead. */
export { FaceSadCryIcon as FaceSadCry };

const FaceSadSweatVariants = {
  "default": FaceSadSweatIconDefault,
  "light": FaceSadSweatIconLight,
  "regular": FaceSadSweatIconRegular,
  "thin": FaceSadSweatIconThin,
};

export const FaceSadSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSadSweatVariants[variant as keyof typeof FaceSadSweatVariants]
      ?? FaceSadSweatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSadSweatIcon instead. */
export { FaceSadSweatIcon as FaceSadSweat };

const FaceSadTearVariants = {
  "default": FaceSadTearIconDefault,
  "light": FaceSadTearIconLight,
  "regular": FaceSadTearIconRegular,
  "thin": FaceSadTearIconThin,
};

export const FaceSadTearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSadTearVariants[variant as keyof typeof FaceSadTearVariants]
      ?? FaceSadTearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSadTearIcon instead. */
export { FaceSadTearIcon as FaceSadTear };

const FaceSalutingVariants = {
  "default": FaceSalutingIconDefault,
  "light": FaceSalutingIconLight,
  "regular": FaceSalutingIconRegular,
  "thin": FaceSalutingIconThin,
};

export const FaceSalutingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSalutingVariants[variant as keyof typeof FaceSalutingVariants]
      ?? FaceSalutingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSalutingIcon instead. */
export { FaceSalutingIcon as FaceSaluting };

const FaceScreamVariants = {
  "default": FaceScreamIconDefault,
  "light": FaceScreamIconLight,
  "regular": FaceScreamIconRegular,
  "thin": FaceScreamIconThin,
};

export const FaceScreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceScreamVariants[variant as keyof typeof FaceScreamVariants]
      ?? FaceScreamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceScreamIcon instead. */
export { FaceScreamIcon as FaceScream };

const FaceShakingVariants = {
  "default": FaceShakingIconDefault,
  "light": FaceShakingIconLight,
  "regular": FaceShakingIconRegular,
  "thin": FaceShakingIconThin,
};

export const FaceShakingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceShakingVariants[variant as keyof typeof FaceShakingVariants]
      ?? FaceShakingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceShakingIcon instead. */
export { FaceShakingIcon as FaceShaking };

const FaceShakingHorizontalVariants = {
  "default": FaceShakingHorizontalIconDefault,
  "light": FaceShakingHorizontalIconLight,
  "regular": FaceShakingHorizontalIconRegular,
  "thin": FaceShakingHorizontalIconThin,
};

export const FaceShakingHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceShakingHorizontalVariants[variant as keyof typeof FaceShakingHorizontalVariants]
      ?? FaceShakingHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceShakingHorizontalIcon instead. */
export { FaceShakingHorizontalIcon as FaceShakingHorizontal };

const FaceShakingVerticalVariants = {
  "default": FaceShakingVerticalIconDefault,
  "light": FaceShakingVerticalIconLight,
  "regular": FaceShakingVerticalIconRegular,
  "thin": FaceShakingVerticalIconThin,
};

export const FaceShakingVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceShakingVerticalVariants[variant as keyof typeof FaceShakingVerticalVariants]
      ?? FaceShakingVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceShakingVerticalIcon instead. */
export { FaceShakingVerticalIcon as FaceShakingVertical };

const FaceShushVariants = {
  "default": FaceShushIconDefault,
  "light": FaceShushIconLight,
  "regular": FaceShushIconRegular,
  "thin": FaceShushIconThin,
};

export const FaceShushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceShushVariants[variant as keyof typeof FaceShushVariants]
      ?? FaceShushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceShushIcon instead. */
export { FaceShushIcon as FaceShush };

const FaceSleepingVariants = {
  "default": FaceSleepingIconDefault,
  "light": FaceSleepingIconLight,
  "regular": FaceSleepingIconRegular,
  "thin": FaceSleepingIconThin,
};

export const FaceSleepingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSleepingVariants[variant as keyof typeof FaceSleepingVariants]
      ?? FaceSleepingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSleepingIcon instead. */
export { FaceSleepingIcon as FaceSleeping };

const FaceSleepyVariants = {
  "default": FaceSleepyIconDefault,
  "light": FaceSleepyIconLight,
  "regular": FaceSleepyIconRegular,
  "thin": FaceSleepyIconThin,
};

export const FaceSleepyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSleepyVariants[variant as keyof typeof FaceSleepyVariants]
      ?? FaceSleepyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSleepyIcon instead. */
export { FaceSleepyIcon as FaceSleepy };

const FaceSmileVariants = {
  "default": FaceSmileIconDefault,
  "light": FaceSmileIconLight,
  "regular": FaceSmileIconRegular,
  "thin": FaceSmileIconThin,
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileVariants[variant as keyof typeof FaceSmileVariants]
      ?? FaceSmileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileIcon instead. */
export { FaceSmileIcon as FaceSmile };

const FaceSmileBeamVariants = {
  "default": FaceSmileBeamIconDefault,
  "light": FaceSmileBeamIconLight,
  "regular": FaceSmileBeamIconRegular,
  "thin": FaceSmileBeamIconThin,
};

export const FaceSmileBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileBeamVariants[variant as keyof typeof FaceSmileBeamVariants]
      ?? FaceSmileBeamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileBeamIcon instead. */
export { FaceSmileBeamIcon as FaceSmileBeam };

const FaceSmileHaloVariants = {
  "default": FaceSmileHaloIconDefault,
  "light": FaceSmileHaloIconLight,
  "regular": FaceSmileHaloIconRegular,
  "thin": FaceSmileHaloIconThin,
};

export const FaceSmileHaloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileHaloVariants[variant as keyof typeof FaceSmileHaloVariants]
      ?? FaceSmileHaloVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileHaloIcon instead. */
export { FaceSmileHaloIcon as FaceSmileHalo };

const FaceSmileHeartsVariants = {
  "default": FaceSmileHeartsIconDefault,
  "light": FaceSmileHeartsIconLight,
  "regular": FaceSmileHeartsIconRegular,
  "thin": FaceSmileHeartsIconThin,
};

export const FaceSmileHeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileHeartsVariants[variant as keyof typeof FaceSmileHeartsVariants]
      ?? FaceSmileHeartsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileHeartsIcon instead. */
export { FaceSmileHeartsIcon as FaceSmileHearts };

const FaceSmileHornsVariants = {
  "default": FaceSmileHornsIconDefault,
  "light": FaceSmileHornsIconLight,
  "regular": FaceSmileHornsIconRegular,
  "thin": FaceSmileHornsIconThin,
};

export const FaceSmileHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileHornsVariants[variant as keyof typeof FaceSmileHornsVariants]
      ?? FaceSmileHornsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileHornsIcon instead. */
export { FaceSmileHornsIcon as FaceSmileHorns };

const FaceSmilePlusVariants = {
  "default": FaceSmilePlusIconDefault,
  "light": FaceSmilePlusIconLight,
  "regular": FaceSmilePlusIconRegular,
  "thin": FaceSmilePlusIconThin,
};

export const FaceSmilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmilePlusVariants[variant as keyof typeof FaceSmilePlusVariants]
      ?? FaceSmilePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmilePlusIcon instead. */
export { FaceSmilePlusIcon as FaceSmilePlus };

const FaceSmileRelaxedVariants = {
  "default": FaceSmileRelaxedIconDefault,
  "light": FaceSmileRelaxedIconLight,
  "regular": FaceSmileRelaxedIconRegular,
  "thin": FaceSmileRelaxedIconThin,
};

export const FaceSmileRelaxedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileRelaxedVariants[variant as keyof typeof FaceSmileRelaxedVariants]
      ?? FaceSmileRelaxedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileRelaxedIcon instead. */
export { FaceSmileRelaxedIcon as FaceSmileRelaxed };

const FaceSmileTearVariants = {
  "default": FaceSmileTearIconDefault,
  "light": FaceSmileTearIconLight,
  "regular": FaceSmileTearIconRegular,
  "thin": FaceSmileTearIconThin,
};

export const FaceSmileTearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileTearVariants[variant as keyof typeof FaceSmileTearVariants]
      ?? FaceSmileTearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileTearIcon instead. */
export { FaceSmileTearIcon as FaceSmileTear };

const FaceSmileTongueVariants = {
  "default": FaceSmileTongueIconDefault,
  "light": FaceSmileTongueIconLight,
  "regular": FaceSmileTongueIconRegular,
  "thin": FaceSmileTongueIconThin,
};

export const FaceSmileTongueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileTongueVariants[variant as keyof typeof FaceSmileTongueVariants]
      ?? FaceSmileTongueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileTongueIcon instead. */
export { FaceSmileTongueIcon as FaceSmileTongue };

const FaceSmileUpsideDownVariants = {
  "default": FaceSmileUpsideDownIconDefault,
  "light": FaceSmileUpsideDownIconLight,
  "regular": FaceSmileUpsideDownIconRegular,
  "thin": FaceSmileUpsideDownIconThin,
};

export const FaceSmileUpsideDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileUpsideDownVariants[variant as keyof typeof FaceSmileUpsideDownVariants]
      ?? FaceSmileUpsideDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileUpsideDownIcon instead. */
export { FaceSmileUpsideDownIcon as FaceSmileUpsideDown };

const FaceSmileWinkVariants = {
  "default": FaceSmileWinkIconDefault,
  "light": FaceSmileWinkIconLight,
  "regular": FaceSmileWinkIconRegular,
  "thin": FaceSmileWinkIconThin,
};

export const FaceSmileWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileWinkVariants[variant as keyof typeof FaceSmileWinkVariants]
      ?? FaceSmileWinkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileWinkIcon instead. */
export { FaceSmileWinkIcon as FaceSmileWink };

const FaceSmilingHandsVariants = {
  "default": FaceSmilingHandsIconDefault,
  "light": FaceSmilingHandsIconLight,
  "regular": FaceSmilingHandsIconRegular,
  "thin": FaceSmilingHandsIconThin,
};

export const FaceSmilingHandsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmilingHandsVariants[variant as keyof typeof FaceSmilingHandsVariants]
      ?? FaceSmilingHandsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmilingHandsIcon instead. */
export { FaceSmilingHandsIcon as FaceSmilingHands };

const FaceSmirkingVariants = {
  "default": FaceSmirkingIconDefault,
  "light": FaceSmirkingIconLight,
  "regular": FaceSmirkingIconRegular,
  "thin": FaceSmirkingIconThin,
};

export const FaceSmirkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmirkingVariants[variant as keyof typeof FaceSmirkingVariants]
      ?? FaceSmirkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmirkingIcon instead. */
export { FaceSmirkingIcon as FaceSmirking };

const FaceSpiralEyesVariants = {
  "default": FaceSpiralEyesIconDefault,
  "light": FaceSpiralEyesIconLight,
  "regular": FaceSpiralEyesIconRegular,
  "thin": FaceSpiralEyesIconThin,
};

export const FaceSpiralEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSpiralEyesVariants[variant as keyof typeof FaceSpiralEyesVariants]
      ?? FaceSpiralEyesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSpiralEyesIcon instead. */
export { FaceSpiralEyesIcon as FaceSpiralEyes };

const FaceSunglassesVariants = {
  "default": FaceSunglassesIconDefault,
  "light": FaceSunglassesIconLight,
  "regular": FaceSunglassesIconRegular,
  "thin": FaceSunglassesIconThin,
};

export const FaceSunglassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSunglassesVariants[variant as keyof typeof FaceSunglassesVariants]
      ?? FaceSunglassesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSunglassesIcon instead. */
export { FaceSunglassesIcon as FaceSunglasses };

const FaceSurpriseVariants = {
  "default": FaceSurpriseIconDefault,
  "light": FaceSurpriseIconLight,
  "regular": FaceSurpriseIconRegular,
  "thin": FaceSurpriseIconThin,
};

export const FaceSurpriseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSurpriseVariants[variant as keyof typeof FaceSurpriseVariants]
      ?? FaceSurpriseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSurpriseIcon instead. */
export { FaceSurpriseIcon as FaceSurprise };

const FaceSwearVariants = {
  "default": FaceSwearIconDefault,
  "light": FaceSwearIconLight,
  "regular": FaceSwearIconRegular,
  "thin": FaceSwearIconThin,
};

export const FaceSwearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSwearVariants[variant as keyof typeof FaceSwearVariants]
      ?? FaceSwearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSwearIcon instead. */
export { FaceSwearIcon as FaceSwear };

const FaceThermometerVariants = {
  "default": FaceThermometerIconDefault,
  "light": FaceThermometerIconLight,
  "regular": FaceThermometerIconRegular,
  "thin": FaceThermometerIconThin,
};

export const FaceThermometerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceThermometerVariants[variant as keyof typeof FaceThermometerVariants]
      ?? FaceThermometerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceThermometerIcon instead. */
export { FaceThermometerIcon as FaceThermometer };

const FaceThinkingVariants = {
  "default": FaceThinkingIconDefault,
  "light": FaceThinkingIconLight,
  "regular": FaceThinkingIconRegular,
  "thin": FaceThinkingIconThin,
};

export const FaceThinkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceThinkingVariants[variant as keyof typeof FaceThinkingVariants]
      ?? FaceThinkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceThinkingIcon instead. */
export { FaceThinkingIcon as FaceThinking };

const FaceTiredVariants = {
  "default": FaceTiredIconDefault,
  "light": FaceTiredIconLight,
  "regular": FaceTiredIconRegular,
  "thin": FaceTiredIconThin,
};

export const FaceTiredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceTiredVariants[variant as keyof typeof FaceTiredVariants]
      ?? FaceTiredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceTiredIcon instead. */
export { FaceTiredIcon as FaceTired };

const FaceTissueVariants = {
  "default": FaceTissueIconDefault,
  "light": FaceTissueIconLight,
  "regular": FaceTissueIconRegular,
  "thin": FaceTissueIconThin,
};

export const FaceTissueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceTissueVariants[variant as keyof typeof FaceTissueVariants]
      ?? FaceTissueVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceTissueIcon instead. */
export { FaceTissueIcon as FaceTissue };

const FaceTongueMoneyVariants = {
  "default": FaceTongueMoneyIconDefault,
  "light": FaceTongueMoneyIconLight,
  "regular": FaceTongueMoneyIconRegular,
  "thin": FaceTongueMoneyIconThin,
};

export const FaceTongueMoneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceTongueMoneyVariants[variant as keyof typeof FaceTongueMoneyVariants]
      ?? FaceTongueMoneyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceTongueMoneyIcon instead. */
export { FaceTongueMoneyIcon as FaceTongueMoney };

const FaceTongueSweatVariants = {
  "default": FaceTongueSweatIconDefault,
  "light": FaceTongueSweatIconLight,
  "regular": FaceTongueSweatIconRegular,
  "thin": FaceTongueSweatIconThin,
};

export const FaceTongueSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceTongueSweatVariants[variant as keyof typeof FaceTongueSweatVariants]
      ?? FaceTongueSweatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceTongueSweatIcon instead. */
export { FaceTongueSweatIcon as FaceTongueSweat };

const FaceUnamusedVariants = {
  "default": FaceUnamusedIconDefault,
  "light": FaceUnamusedIconLight,
  "regular": FaceUnamusedIconRegular,
  "thin": FaceUnamusedIconThin,
};

export const FaceUnamusedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceUnamusedVariants[variant as keyof typeof FaceUnamusedVariants]
      ?? FaceUnamusedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceUnamusedIcon instead. */
export { FaceUnamusedIcon as FaceUnamused };

const FaceViewfinderVariants = {
  "default": FaceViewfinderIconDefault,
  "light": FaceViewfinderIconLight,
  "regular": FaceViewfinderIconRegular,
  "thin": FaceViewfinderIconThin,
};

export const FaceViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceViewfinderVariants[variant as keyof typeof FaceViewfinderVariants]
      ?? FaceViewfinderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceViewfinderIcon instead. */
export { FaceViewfinderIcon as FaceViewfinder };

const FaceVomitVariants = {
  "default": FaceVomitIconDefault,
  "light": FaceVomitIconLight,
  "regular": FaceVomitIconRegular,
  "thin": FaceVomitIconThin,
};

export const FaceVomitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceVomitVariants[variant as keyof typeof FaceVomitVariants]
      ?? FaceVomitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceVomitIcon instead. */
export { FaceVomitIcon as FaceVomit };

const FaceWearyVariants = {
  "default": FaceWearyIconDefault,
  "light": FaceWearyIconLight,
  "regular": FaceWearyIconRegular,
  "thin": FaceWearyIconThin,
};

export const FaceWearyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceWearyVariants[variant as keyof typeof FaceWearyVariants]
      ?? FaceWearyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceWearyIcon instead. */
export { FaceWearyIcon as FaceWeary };

const FaceWoozyVariants = {
  "default": FaceWoozyIconDefault,
  "light": FaceWoozyIconLight,
  "regular": FaceWoozyIconRegular,
  "thin": FaceWoozyIconThin,
};

export const FaceWoozyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceWoozyVariants[variant as keyof typeof FaceWoozyVariants]
      ?? FaceWoozyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceWoozyIcon instead. */
export { FaceWoozyIcon as FaceWoozy };

const FaceWorriedVariants = {
  "default": FaceWorriedIconDefault,
  "light": FaceWorriedIconLight,
  "regular": FaceWorriedIconRegular,
  "thin": FaceWorriedIconThin,
};

export const FaceWorriedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceWorriedVariants[variant as keyof typeof FaceWorriedVariants]
      ?? FaceWorriedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceWorriedIcon instead. */
export { FaceWorriedIcon as FaceWorried };

const FaceZanyVariants = {
  "default": FaceZanyIconDefault,
  "light": FaceZanyIconLight,
  "regular": FaceZanyIconRegular,
  "thin": FaceZanyIconThin,
};

export const FaceZanyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceZanyVariants[variant as keyof typeof FaceZanyVariants]
      ?? FaceZanyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceZanyIcon instead. */
export { FaceZanyIcon as FaceZany };

const FaceZipperVariants = {
  "default": FaceZipperIconDefault,
  "light": FaceZipperIconLight,
  "regular": FaceZipperIconRegular,
  "thin": FaceZipperIconThin,
};

export const FaceZipperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceZipperVariants[variant as keyof typeof FaceZipperVariants]
      ?? FaceZipperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceZipperIcon instead. */
export { FaceZipperIcon as FaceZipper };

const FalafelVariants = {
  "default": FalafelIconDefault,
  "light": FalafelIconLight,
  "regular": FalafelIconRegular,
  "thin": FalafelIconThin,
};

export const FalafelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FalafelVariants[variant as keyof typeof FalafelVariants]
      ?? FalafelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FalafelIcon instead. */
export { FalafelIcon as Falafel };

const FamilyVariants = {
  "default": FamilyIconDefault,
  "light": FamilyIconLight,
  "regular": FamilyIconRegular,
  "thin": FamilyIconThin,
};

export const FamilyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FamilyVariants[variant as keyof typeof FamilyVariants]
      ?? FamilyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FamilyIcon instead. */
export { FamilyIcon as Family };

const FamilyDressVariants = {
  "default": FamilyDressIconDefault,
  "light": FamilyDressIconLight,
  "regular": FamilyDressIconRegular,
  "thin": FamilyDressIconThin,
};

export const FamilyDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FamilyDressVariants[variant as keyof typeof FamilyDressVariants]
      ?? FamilyDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FamilyDressIcon instead. */
export { FamilyDressIcon as FamilyDress };

const FamilyPantsVariants = {
  "default": FamilyPantsIconDefault,
  "light": FamilyPantsIconLight,
  "regular": FamilyPantsIconRegular,
  "thin": FamilyPantsIconThin,
};

export const FamilyPantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FamilyPantsVariants[variant as keyof typeof FamilyPantsVariants]
      ?? FamilyPantsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FamilyPantsIcon instead. */
export { FamilyPantsIcon as FamilyPants };

const FanVariants = {
  "default": FanIconDefault,
  "light": FanIconLight,
  "regular": FanIconRegular,
  "thin": FanIconThin,
};

export const FanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FanVariants[variant as keyof typeof FanVariants]
      ?? FanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FanIcon instead. */
export { FanIcon as Fan };

const FanTableVariants = {
  "default": FanTableIconDefault,
  "light": FanTableIconLight,
  "regular": FanTableIconRegular,
  "thin": FanTableIconThin,
};

export const FanTableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FanTableVariants[variant as keyof typeof FanTableVariants]
      ?? FanTableVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FanTableIcon instead. */
export { FanTableIcon as FanTable };

const FastForwardVariants = {
  "default": FastForwardIconDefault,
  "light": FastForwardIconLight,
  "regular": FastForwardIconRegular,
  "thin": FastForwardIconThin,
};

export const FastForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FastForwardVariants[variant as keyof typeof FastForwardVariants]
      ?? FastForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FastForwardIcon instead. */
export { FastForwardIcon as FastForward };

const FaucetVariants = {
  "default": FaucetIconDefault,
  "light": FaucetIconLight,
  "regular": FaucetIconRegular,
  "thin": FaucetIconThin,
};

export const FaucetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaucetVariants[variant as keyof typeof FaucetVariants]
      ?? FaucetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaucetIcon instead. */
export { FaucetIcon as Faucet };

const FaucetDripVariants = {
  "default": FaucetDripIconDefault,
  "light": FaucetDripIconLight,
  "regular": FaucetDripIconRegular,
  "thin": FaucetDripIconThin,
};

export const FaucetDripIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaucetDripVariants[variant as keyof typeof FaucetDripVariants]
      ?? FaucetDripVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaucetDripIcon instead. */
export { FaucetDripIcon as FaucetDrip };

const FaxVariants = {
  "default": FaxIconDefault,
  "light": FaxIconLight,
  "regular": FaxIconRegular,
  "thin": FaxIconThin,
};

export const FaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaxVariants[variant as keyof typeof FaxVariants]
      ?? FaxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaxIcon instead. */
export { FaxIcon as Fax };

const FeatherVariants = {
  "default": FeatherIconDefault,
  "light": FeatherIconLight,
  "regular": FeatherIconRegular,
  "thin": FeatherIconThin,
};

export const FeatherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FeatherVariants[variant as keyof typeof FeatherVariants]
      ?? FeatherVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FeatherIcon instead. */
export { FeatherIcon as Feather };

const FeatherAltVariants = {
  "default": FeatherAltIconDefault,
  "light": FeatherAltIconLight,
  "regular": FeatherAltIconRegular,
  "thin": FeatherAltIconThin,
};

export const FeatherAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FeatherAltVariants[variant as keyof typeof FeatherAltVariants]
      ?? FeatherAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FeatherAltIcon instead. */
export { FeatherAltIcon as FeatherAlt };

const FeedVariants = {
  "default": FeedIconDefault,
  "light": FeedIconLight,
  "regular": FeedIconRegular,
  "thin": FeedIconThin,
};

export const FeedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FeedVariants[variant as keyof typeof FeedVariants]
      ?? FeedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FeedIcon instead. */
export { FeedIcon as Feed };

const FemaleVariants = {
  "default": FemaleIconDefault,
  "light": FemaleIconLight,
  "regular": FemaleIconRegular,
  "thin": FemaleIconThin,
};

export const FemaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FemaleVariants[variant as keyof typeof FemaleVariants]
      ?? FemaleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FemaleIcon instead. */
export { FemaleIcon as Female };

const FenceVariants = {
  "default": FenceIconDefault,
  "light": FenceIconLight,
  "regular": FenceIconRegular,
  "thin": FenceIconThin,
};

export const FenceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FenceVariants[variant as keyof typeof FenceVariants]
      ?? FenceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FenceIcon instead. */
export { FenceIcon as Fence };

const FerrisWheelVariants = {
  "default": FerrisWheelIconDefault,
  "light": FerrisWheelIconLight,
  "regular": FerrisWheelIconRegular,
  "thin": FerrisWheelIconThin,
};

export const FerrisWheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FerrisWheelVariants[variant as keyof typeof FerrisWheelVariants]
      ?? FerrisWheelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FerrisWheelIcon instead. */
export { FerrisWheelIcon as FerrisWheel };

const FerryVariants = {
  "default": FerryIconDefault,
  "light": FerryIconLight,
  "regular": FerryIconRegular,
  "thin": FerryIconThin,
};

export const FerryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FerryVariants[variant as keyof typeof FerryVariants]
      ?? FerryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FerryIcon instead. */
export { FerryIcon as Ferry };

const FieldHockeyVariants = {
  "default": FieldHockeyIconDefault,
  "light": FieldHockeyIconLight,
  "regular": FieldHockeyIconRegular,
  "thin": FieldHockeyIconThin,
};

export const FieldHockeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FieldHockeyVariants[variant as keyof typeof FieldHockeyVariants]
      ?? FieldHockeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FieldHockeyIcon instead. */
export { FieldHockeyIcon as FieldHockey };

const FieldHockeyStickVariants = {
  "default": FieldHockeyStickIconDefault,
  "light": FieldHockeyStickIconLight,
  "regular": FieldHockeyStickIconRegular,
  "thin": FieldHockeyStickIconThin,
};

export const FieldHockeyStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FieldHockeyStickVariants[variant as keyof typeof FieldHockeyStickVariants]
      ?? FieldHockeyStickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FieldHockeyStickIcon instead. */
export { FieldHockeyStickIcon as FieldHockeyStick };

const FighterJetVariants = {
  "default": FighterJetIconDefault,
  "light": FighterJetIconLight,
  "regular": FighterJetIconRegular,
  "thin": FighterJetIconThin,
};

export const FighterJetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FighterJetVariants[variant as keyof typeof FighterJetVariants]
      ?? FighterJetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FighterJetIcon instead. */
export { FighterJetIcon as FighterJet };

const FileVariants = {
  "default": FileIconDefault,
  "light": FileIconLight,
  "regular": FileIconRegular,
  "thin": FileIconThin,
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVariants[variant as keyof typeof FileVariants]
      ?? FileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcon instead. */
export { FileIcon as File };

const FileAiffVariants = {
  "default": FileAiffIconDefault,
  "light": FileAiffIconLight,
  "regular": FileAiffIconRegular,
  "thin": FileAiffIconThin,
};

export const FileAiffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileAiffVariants[variant as keyof typeof FileAiffVariants]
      ?? FileAiffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileAiffIcon instead. */
export { FileAiffIcon as FileAiff };

const FileAltVariants = {
  "default": FileAltIconDefault,
  "light": FileAltIconLight,
  "regular": FileAltIconRegular,
  "thin": FileAltIconThin,
};

export const FileAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileAltVariants[variant as keyof typeof FileAltVariants]
      ?? FileAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileAltIcon instead. */
export { FileAltIcon as FileAlt };

const FileArchiveVariants = {
  "default": FileArchiveIconDefault,
  "light": FileArchiveIconLight,
  "regular": FileArchiveIconRegular,
  "thin": FileArchiveIconThin,
};

export const FileArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileArchiveVariants[variant as keyof typeof FileArchiveVariants]
      ?? FileArchiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileArchiveIcon instead. */
export { FileArchiveIcon as FileArchive };

const FileArrowDownVariants = {
  "default": FileArrowDownIconDefault,
  "light": FileArrowDownIconLight,
  "regular": FileArrowDownIconRegular,
  "thin": FileArrowDownIconThin,
};

export const FileArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileArrowDownVariants[variant as keyof typeof FileArrowDownVariants]
      ?? FileArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileArrowDownIcon instead. */
export { FileArrowDownIcon as FileArrowDown };

const FileArrowUpVariants = {
  "default": FileArrowUpIconDefault,
  "light": FileArrowUpIconLight,
  "regular": FileArrowUpIconRegular,
  "thin": FileArrowUpIconThin,
};

export const FileArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileArrowUpVariants[variant as keyof typeof FileArrowUpVariants]
      ?? FileArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileArrowUpIcon instead. */
export { FileArrowUpIcon as FileArrowUp };

const FileAudioVariants = {
  "default": FileAudioIconDefault,
  "light": FileAudioIconLight,
  "regular": FileAudioIconRegular,
  "thin": FileAudioIconThin,
};

export const FileAudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileAudioVariants[variant as keyof typeof FileAudioVariants]
      ?? FileAudioVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileAudioIcon instead. */
export { FileAudioIcon as FileAudio };

const FileAwardVariants = {
  "default": FileAwardIconDefault,
  "light": FileAwardIconLight,
  "regular": FileAwardIconRegular,
  "thin": FileAwardIconThin,
};

export const FileAwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileAwardVariants[variant as keyof typeof FileAwardVariants]
      ?? FileAwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileAwardIcon instead. */
export { FileAwardIcon as FileAward };

const FileBanVariants = {
  "default": FileBanIconDefault,
  "light": FileBanIconLight,
  "regular": FileBanIconRegular,
  "thin": FileBanIconThin,
};

export const FileBanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileBanVariants[variant as keyof typeof FileBanVariants]
      ?? FileBanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileBanIcon instead. */
export { FileBanIcon as FileBan };

const FileBinaryVariants = {
  "default": FileBinaryIconDefault,
  "light": FileBinaryIconLight,
  "regular": FileBinaryIconRegular,
  "thin": FileBinaryIconThin,
};

export const FileBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileBinaryVariants[variant as keyof typeof FileBinaryVariants]
      ?? FileBinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileBinaryIcon instead. */
export { FileBinaryIcon as FileBinary };

const FileBracketsCurlyVariants = {
  "default": FileBracketsCurlyIconDefault,
  "light": FileBracketsCurlyIconLight,
  "regular": FileBracketsCurlyIconRegular,
  "thin": FileBracketsCurlyIconThin,
};

export const FileBracketsCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileBracketsCurlyVariants[variant as keyof typeof FileBracketsCurlyVariants]
      ?? FileBracketsCurlyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileBracketsCurlyIcon instead. */
export { FileBracketsCurlyIcon as FileBracketsCurly };

const FileCadVariants = {
  "default": FileCadIconDefault,
  "light": FileCadIconLight,
  "regular": FileCadIconRegular,
  "thin": FileCadIconThin,
};

export const FileCadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCadVariants[variant as keyof typeof FileCadVariants]
      ?? FileCadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCadIcon instead. */
export { FileCadIcon as FileCad };

const FileCaretDownVariants = {
  "default": FileCaretDownIconDefault,
  "light": FileCaretDownIconLight,
  "regular": FileCaretDownIconRegular,
  "thin": FileCaretDownIconThin,
};

export const FileCaretDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCaretDownVariants[variant as keyof typeof FileCaretDownVariants]
      ?? FileCaretDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCaretDownIcon instead. */
export { FileCaretDownIcon as FileCaretDown };

const FileCaretUpVariants = {
  "default": FileCaretUpIconDefault,
  "light": FileCaretUpIconLight,
  "regular": FileCaretUpIconRegular,
  "thin": FileCaretUpIconThin,
};

export const FileCaretUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCaretUpVariants[variant as keyof typeof FileCaretUpVariants]
      ?? FileCaretUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCaretUpIcon instead. */
export { FileCaretUpIcon as FileCaretUp };

const FileChartColumnVariants = {
  "default": FileChartColumnIconDefault,
  "light": FileChartColumnIconLight,
  "regular": FileChartColumnIconRegular,
  "thin": FileChartColumnIconThin,
};

export const FileChartColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileChartColumnVariants[variant as keyof typeof FileChartColumnVariants]
      ?? FileChartColumnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileChartColumnIcon instead. */
export { FileChartColumnIcon as FileChartColumn };

const FileChartPieVariants = {
  "default": FileChartPieIconDefault,
  "light": FileChartPieIconLight,
  "regular": FileChartPieIconRegular,
  "thin": FileChartPieIconThin,
};

export const FileChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileChartPieVariants[variant as keyof typeof FileChartPieVariants]
      ?? FileChartPieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileChartPieIcon instead. */
export { FileChartPieIcon as FileChartPie };

const FileCheckVariants = {
  "default": FileCheckIconDefault,
  "light": FileCheckIconLight,
  "regular": FileCheckIconRegular,
  "thin": FileCheckIconThin,
};

export const FileCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCheckVariants[variant as keyof typeof FileCheckVariants]
      ?? FileCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCheckIcon instead. */
export { FileCheckIcon as FileCheck };

const FileCircleCheckVariants = {
  "default": FileCircleCheckIconDefault,
  "light": FileCircleCheckIconLight,
  "regular": FileCircleCheckIconRegular,
  "thin": FileCircleCheckIconThin,
};

export const FileCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleCheckVariants[variant as keyof typeof FileCircleCheckVariants]
      ?? FileCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleCheckIcon instead. */
export { FileCircleCheckIcon as FileCircleCheck };

const FileCircleExclamationVariants = {
  "default": FileCircleExclamationIconDefault,
  "light": FileCircleExclamationIconLight,
  "regular": FileCircleExclamationIconRegular,
  "thin": FileCircleExclamationIconThin,
};

export const FileCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleExclamationVariants[variant as keyof typeof FileCircleExclamationVariants]
      ?? FileCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleExclamationIcon instead. */
export { FileCircleExclamationIcon as FileCircleExclamation };

const FileCircleInfoVariants = {
  "default": FileCircleInfoIconDefault,
  "light": FileCircleInfoIconLight,
  "regular": FileCircleInfoIconRegular,
  "thin": FileCircleInfoIconThin,
};

export const FileCircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleInfoVariants[variant as keyof typeof FileCircleInfoVariants]
      ?? FileCircleInfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleInfoIcon instead. */
export { FileCircleInfoIcon as FileCircleInfo };

const FileCircleMinusVariants = {
  "default": FileCircleMinusIconDefault,
  "light": FileCircleMinusIconLight,
  "regular": FileCircleMinusIconRegular,
  "thin": FileCircleMinusIconThin,
};

export const FileCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleMinusVariants[variant as keyof typeof FileCircleMinusVariants]
      ?? FileCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleMinusIcon instead. */
export { FileCircleMinusIcon as FileCircleMinus };

const FileCirclePlusVariants = {
  "default": FileCirclePlusIconDefault,
  "light": FileCirclePlusIconLight,
  "regular": FileCirclePlusIconRegular,
  "thin": FileCirclePlusIconThin,
};

export const FileCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCirclePlusVariants[variant as keyof typeof FileCirclePlusVariants]
      ?? FileCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCirclePlusIcon instead. */
export { FileCirclePlusIcon as FileCirclePlus };

const FileCircleQuestionVariants = {
  "default": FileCircleQuestionIconDefault,
  "light": FileCircleQuestionIconLight,
  "regular": FileCircleQuestionIconRegular,
  "thin": FileCircleQuestionIconThin,
};

export const FileCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleQuestionVariants[variant as keyof typeof FileCircleQuestionVariants]
      ?? FileCircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleQuestionIcon instead. */
export { FileCircleQuestionIcon as FileCircleQuestion };

const FileCircleXmarkVariants = {
  "default": FileCircleXmarkIconDefault,
  "light": FileCircleXmarkIconLight,
  "regular": FileCircleXmarkIconRegular,
  "thin": FileCircleXmarkIconThin,
};

export const FileCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCircleXmarkVariants[variant as keyof typeof FileCircleXmarkVariants]
      ?? FileCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCircleXmarkIcon instead. */
export { FileCircleXmarkIcon as FileCircleXmark };

const FileClipboardVariants = {
  "default": FileClipboardIconDefault,
  "light": FileClipboardIconLight,
  "regular": FileClipboardIconRegular,
  "thin": FileClipboardIconThin,
};

export const FileClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileClipboardVariants[variant as keyof typeof FileClipboardVariants]
      ?? FileClipboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileClipboardIcon instead. */
export { FileClipboardIcon as FileClipboard };

const FileCodeVariants = {
  "default": FileCodeIconDefault,
  "light": FileCodeIconLight,
  "regular": FileCodeIconRegular,
  "thin": FileCodeIconThin,
};

export const FileCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCodeVariants[variant as keyof typeof FileCodeVariants]
      ?? FileCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCodeIcon instead. */
export { FileCodeIcon as FileCode };

const FileContractVariants = {
  "default": FileContractIconDefault,
  "light": FileContractIconLight,
  "regular": FileContractIconRegular,
  "thin": FileContractIconThin,
};

export const FileContractIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileContractVariants[variant as keyof typeof FileContractVariants]
      ?? FileContractVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileContractIcon instead. */
export { FileContractIcon as FileContract };

const FileCssVariants = {
  "default": FileCssIconDefault,
  "light": FileCssIconLight,
  "regular": FileCssIconRegular,
  "thin": FileCssIconThin,
};

export const FileCssIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCssVariants[variant as keyof typeof FileCssVariants]
      ?? FileCssVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCssIcon instead. */
export { FileCssIcon as FileCss };

const FileCsvVariants = {
  "default": FileCsvIconDefault,
  "light": FileCsvIconLight,
  "regular": FileCsvIconRegular,
  "thin": FileCsvIconThin,
};

export const FileCsvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCsvVariants[variant as keyof typeof FileCsvVariants]
      ?? FileCsvVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCsvIcon instead. */
export { FileCsvIcon as FileCsv };

const FileDashedLineVariants = {
  "default": FileDashedLineIconDefault,
  "light": FileDashedLineIconLight,
  "regular": FileDashedLineIconRegular,
  "thin": FileDashedLineIconThin,
};

export const FileDashedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileDashedLineVariants[variant as keyof typeof FileDashedLineVariants]
      ?? FileDashedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileDashedLineIcon instead. */
export { FileDashedLineIcon as FileDashedLine };

const FileDocVariants = {
  "default": FileDocIconDefault,
  "light": FileDocIconLight,
  "regular": FileDocIconRegular,
  "thin": FileDocIconThin,
};

export const FileDocIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileDocVariants[variant as keyof typeof FileDocVariants]
      ?? FileDocVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileDocIcon instead. */
export { FileDocIcon as FileDoc };

const FileEditVariants = {
  "default": FileEditIconDefault,
  "light": FileEditIconLight,
  "regular": FileEditIconRegular,
  "thin": FileEditIconThin,
};

export const FileEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileEditVariants[variant as keyof typeof FileEditVariants]
      ?? FileEditVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileEditIcon instead. */
export { FileEditIcon as FileEdit };

const FileEpsVariants = {
  "default": FileEpsIconDefault,
  "light": FileEpsIconLight,
  "regular": FileEpsIconRegular,
  "thin": FileEpsIconThin,
};

export const FileEpsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileEpsVariants[variant as keyof typeof FileEpsVariants]
      ?? FileEpsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileEpsIcon instead. */
export { FileEpsIcon as FileEps };

const FileExcelVariants = {
  "default": FileExcelIconDefault,
  "light": FileExcelIconLight,
  "regular": FileExcelIconRegular,
  "thin": FileExcelIconThin,
};

export const FileExcelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileExcelVariants[variant as keyof typeof FileExcelVariants]
      ?? FileExcelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileExcelIcon instead. */
export { FileExcelIcon as FileExcel };

const FileExclamationVariants = {
  "default": FileExclamationIconDefault,
  "light": FileExclamationIconLight,
  "regular": FileExclamationIconRegular,
  "thin": FileExclamationIconThin,
};

export const FileExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileExclamationVariants[variant as keyof typeof FileExclamationVariants]
      ?? FileExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileExclamationIcon instead. */
export { FileExclamationIcon as FileExclamation };

const FileFragmentVariants = {
  "default": FileFragmentIconDefault,
  "light": FileFragmentIconLight,
  "regular": FileFragmentIconRegular,
  "thin": FileFragmentIconThin,
};

export const FileFragmentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileFragmentVariants[variant as keyof typeof FileFragmentVariants]
      ?? FileFragmentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileFragmentIcon instead. */
export { FileFragmentIcon as FileFragment };

const FileGifVariants = {
  "default": FileGifIconDefault,
  "light": FileGifIconLight,
  "regular": FileGifIconRegular,
  "thin": FileGifIconThin,
};

export const FileGifIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileGifVariants[variant as keyof typeof FileGifVariants]
      ?? FileGifVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileGifIcon instead. */
export { FileGifIcon as FileGif };

const FileHalfDashedVariants = {
  "default": FileHalfDashedIconDefault,
  "light": FileHalfDashedIconLight,
  "regular": FileHalfDashedIconRegular,
  "thin": FileHalfDashedIconThin,
};

export const FileHalfDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileHalfDashedVariants[variant as keyof typeof FileHalfDashedVariants]
      ?? FileHalfDashedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileHalfDashedIcon instead. */
export { FileHalfDashedIcon as FileHalfDashed };

const FileHeartVariants = {
  "default": FileHeartIconDefault,
  "light": FileHeartIconLight,
  "regular": FileHeartIconRegular,
  "thin": FileHeartIconThin,
};

export const FileHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileHeartVariants[variant as keyof typeof FileHeartVariants]
      ?? FileHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileHeartIcon instead. */
export { FileHeartIcon as FileHeart };

const FileHtmlVariants = {
  "default": FileHtmlIconDefault,
  "light": FileHtmlIconLight,
  "regular": FileHtmlIconRegular,
  "thin": FileHtmlIconThin,
};

export const FileHtmlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileHtmlVariants[variant as keyof typeof FileHtmlVariants]
      ?? FileHtmlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileHtmlIcon instead. */
export { FileHtmlIcon as FileHtml };

const FileIcnsVariants = {
  "default": FileIcnsIconDefault,
  "light": FileIcnsIconLight,
  "regular": FileIcnsIconRegular,
  "thin": FileIcnsIconThin,
};

export const FileIcnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileIcnsVariants[variant as keyof typeof FileIcnsVariants]
      ?? FileIcnsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcnsIcon instead. */
export { FileIcnsIcon as FileIcns };

const FileImageVariants = {
  "default": FileImageIconDefault,
  "light": FileImageIconLight,
  "regular": FileImageIconRegular,
  "thin": FileImageIconThin,
};

export const FileImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileImageVariants[variant as keyof typeof FileImageVariants]
      ?? FileImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileImageIcon instead. */
export { FileImageIcon as FileImage };

const FileInvoiceVariants = {
  "default": FileInvoiceIconDefault,
  "light": FileInvoiceIconLight,
  "regular": FileInvoiceIconRegular,
  "thin": FileInvoiceIconThin,
};

export const FileInvoiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileInvoiceVariants[variant as keyof typeof FileInvoiceVariants]
      ?? FileInvoiceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileInvoiceIcon instead. */
export { FileInvoiceIcon as FileInvoice };

const FileInvoiceDollarVariants = {
  "default": FileInvoiceDollarIconDefault,
  "light": FileInvoiceDollarIconLight,
  "regular": FileInvoiceDollarIconRegular,
  "thin": FileInvoiceDollarIconThin,
};

export const FileInvoiceDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileInvoiceDollarVariants[variant as keyof typeof FileInvoiceDollarVariants]
      ?? FileInvoiceDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileInvoiceDollarIcon instead. */
export { FileInvoiceDollarIcon as FileInvoiceDollar };

const FileJpgVariants = {
  "default": FileJpgIconDefault,
  "light": FileJpgIconLight,
  "regular": FileJpgIconRegular,
  "thin": FileJpgIconThin,
};

export const FileJpgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileJpgVariants[variant as keyof typeof FileJpgVariants]
      ?? FileJpgVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileJpgIcon instead. */
export { FileJpgIcon as FileJpg };

const FileJsVariants = {
  "default": FileJsIconDefault,
  "light": FileJsIconLight,
  "regular": FileJsIconRegular,
  "thin": FileJsIconThin,
};

export const FileJsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileJsVariants[variant as keyof typeof FileJsVariants]
      ?? FileJsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileJsIcon instead. */
export { FileJsIcon as FileJs };

const FileLockVariants = {
  "default": FileLockIconDefault,
  "light": FileLockIconLight,
  "regular": FileLockIconRegular,
  "thin": FileLockIconThin,
};

export const FileLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileLockVariants[variant as keyof typeof FileLockVariants]
      ?? FileLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileLockIcon instead. */
export { FileLockIcon as FileLock };

const FileMagnifyingGlassVariants = {
  "default": FileMagnifyingGlassIconDefault,
  "light": FileMagnifyingGlassIconLight,
  "regular": FileMagnifyingGlassIconRegular,
  "thin": FileMagnifyingGlassIconThin,
};

export const FileMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMagnifyingGlassVariants[variant as keyof typeof FileMagnifyingGlassVariants]
      ?? FileMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMagnifyingGlassIcon instead. */
export { FileMagnifyingGlassIcon as FileMagnifyingGlass };

const FileMdVariants = {
  "default": FileMdIconDefault,
  "light": FileMdIconLight,
  "regular": FileMdIconRegular,
  "thin": FileMdIconThin,
};

export const FileMdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMdVariants[variant as keyof typeof FileMdVariants]
      ?? FileMdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMdIcon instead. */
export { FileMdIcon as FileMd };

const FileMedicalVariants = {
  "default": FileMedicalIconDefault,
  "light": FileMedicalIconLight,
  "regular": FileMedicalIconRegular,
  "thin": FileMedicalIconThin,
};

export const FileMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMedicalVariants[variant as keyof typeof FileMedicalVariants]
      ?? FileMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMedicalIcon instead. */
export { FileMedicalIcon as FileMedical };

const FileMedicalAltVariants = {
  "default": FileMedicalAltIconDefault,
  "light": FileMedicalAltIconLight,
  "regular": FileMedicalAltIconRegular,
  "thin": FileMedicalAltIconThin,
};

export const FileMedicalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMedicalAltVariants[variant as keyof typeof FileMedicalAltVariants]
      ?? FileMedicalAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMedicalAltIcon instead. */
export { FileMedicalAltIcon as FileMedicalAlt };

const FileMidiVariants = {
  "default": FileMidiIconDefault,
  "light": FileMidiIconLight,
  "regular": FileMidiIconRegular,
  "thin": FileMidiIconThin,
};

export const FileMidiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMidiVariants[variant as keyof typeof FileMidiVariants]
      ?? FileMidiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMidiIcon instead. */
export { FileMidiIcon as FileMidi };

const FileMinusVariants = {
  "default": FileMinusIconDefault,
  "light": FileMinusIconLight,
  "regular": FileMinusIconRegular,
  "thin": FileMinusIconThin,
};

export const FileMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMinusVariants[variant as keyof typeof FileMinusVariants]
      ?? FileMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMinusIcon instead. */
export { FileMinusIcon as FileMinus };

const FileMovVariants = {
  "default": FileMovIconDefault,
  "light": FileMovIconLight,
  "regular": FileMovIconRegular,
  "thin": FileMovIconThin,
};

export const FileMovIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMovVariants[variant as keyof typeof FileMovVariants]
      ?? FileMovVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMovIcon instead. */
export { FileMovIcon as FileMov };

const FileMp3Variants = {
  "default": FileMp3IconDefault,
  "light": FileMp3IconLight,
  "regular": FileMp3IconRegular,
  "thin": FileMp3IconThin,
};

export const FileMp3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMp3Variants[variant as keyof typeof FileMp3Variants]
      ?? FileMp3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMp3Icon instead. */
export { FileMp3Icon as FileMp3 };

const FileMp4Variants = {
  "default": FileMp4IconDefault,
  "light": FileMp4IconLight,
  "regular": FileMp4IconRegular,
  "thin": FileMp4IconThin,
};

export const FileMp4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMp4Variants[variant as keyof typeof FileMp4Variants]
      ?? FileMp4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMp4Icon instead. */
export { FileMp4Icon as FileMp4 };

const FileMusicVariants = {
  "default": FileMusicIconDefault,
  "light": FileMusicIconLight,
  "regular": FileMusicIconRegular,
  "thin": FileMusicIconThin,
};

export const FileMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMusicVariants[variant as keyof typeof FileMusicVariants]
      ?? FileMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMusicIcon instead. */
export { FileMusicIcon as FileMusic };

const FileOdfVariants = {
  "default": FileOdfIconDefault,
  "light": FileOdfIconLight,
  "regular": FileOdfIconRegular,
  "thin": FileOdfIconThin,
};

export const FileOdfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileOdfVariants[variant as keyof typeof FileOdfVariants]
      ?? FileOdfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileOdfIcon instead. */
export { FileOdfIcon as FileOdf };

const FilePdfVariants = {
  "default": FilePdfIconDefault,
  "light": FilePdfIconLight,
  "regular": FilePdfIconRegular,
  "thin": FilePdfIconThin,
};

export const FilePdfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePdfVariants[variant as keyof typeof FilePdfVariants]
      ?? FilePdfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePdfIcon instead. */
export { FilePdfIcon as FilePdf };

const FilePlusVariants = {
  "default": FilePlusIconDefault,
  "light": FilePlusIconLight,
  "regular": FilePlusIconRegular,
  "thin": FilePlusIconThin,
};

export const FilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePlusVariants[variant as keyof typeof FilePlusVariants]
      ?? FilePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePlusIcon instead. */
export { FilePlusIcon as FilePlus };

const FilePlusMinusVariants = {
  "default": FilePlusMinusIconDefault,
  "light": FilePlusMinusIconLight,
  "regular": FilePlusMinusIconRegular,
  "thin": FilePlusMinusIconThin,
};

export const FilePlusMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePlusMinusVariants[variant as keyof typeof FilePlusMinusVariants]
      ?? FilePlusMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePlusMinusIcon instead. */
export { FilePlusMinusIcon as FilePlusMinus };

const FilePngVariants = {
  "default": FilePngIconDefault,
  "light": FilePngIconLight,
  "regular": FilePngIconRegular,
  "thin": FilePngIconThin,
};

export const FilePngIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePngVariants[variant as keyof typeof FilePngVariants]
      ?? FilePngVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePngIcon instead. */
export { FilePngIcon as FilePng };

const FilePowerpointVariants = {
  "default": FilePowerpointIconDefault,
  "light": FilePowerpointIconLight,
  "regular": FilePowerpointIconRegular,
  "thin": FilePowerpointIconThin,
};

export const FilePowerpointIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePowerpointVariants[variant as keyof typeof FilePowerpointVariants]
      ?? FilePowerpointVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePowerpointIcon instead. */
export { FilePowerpointIcon as FilePowerpoint };

const FilePptVariants = {
  "default": FilePptIconDefault,
  "light": FilePptIconLight,
  "regular": FilePptIconRegular,
  "thin": FilePptIconThin,
};

export const FilePptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePptVariants[variant as keyof typeof FilePptVariants]
      ?? FilePptVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePptIcon instead. */
export { FilePptIcon as FilePpt };

const FilePrescriptionVariants = {
  "default": FilePrescriptionIconDefault,
  "light": FilePrescriptionIconLight,
  "regular": FilePrescriptionIconRegular,
  "thin": FilePrescriptionIconThin,
};

export const FilePrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePrescriptionVariants[variant as keyof typeof FilePrescriptionVariants]
      ?? FilePrescriptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePrescriptionIcon instead. */
export { FilePrescriptionIcon as FilePrescription };

const FileShieldVariants = {
  "default": FileShieldIconDefault,
  "light": FileShieldIconLight,
  "regular": FileShieldIconRegular,
  "thin": FileShieldIconThin,
};

export const FileShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileShieldVariants[variant as keyof typeof FileShieldVariants]
      ?? FileShieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileShieldIcon instead. */
export { FileShieldIcon as FileShield };

const FileSignatureVariants = {
  "default": FileSignatureIconDefault,
  "light": FileSignatureIconLight,
  "regular": FileSignatureIconRegular,
  "thin": FileSignatureIconThin,
};

export const FileSignatureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileSignatureVariants[variant as keyof typeof FileSignatureVariants]
      ?? FileSignatureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileSignatureIcon instead. */
export { FileSignatureIcon as FileSignature };

const FileSlashVariants = {
  "default": FileSlashIconDefault,
  "light": FileSlashIconLight,
  "regular": FileSlashIconRegular,
  "thin": FileSlashIconThin,
};

export const FileSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileSlashVariants[variant as keyof typeof FileSlashVariants]
      ?? FileSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileSlashIcon instead. */
export { FileSlashIcon as FileSlash };

const FileSpreadsheetVariants = {
  "default": FileSpreadsheetIconDefault,
  "light": FileSpreadsheetIconLight,
  "regular": FileSpreadsheetIconRegular,
  "thin": FileSpreadsheetIconThin,
};

export const FileSpreadsheetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileSpreadsheetVariants[variant as keyof typeof FileSpreadsheetVariants]
      ?? FileSpreadsheetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileSpreadsheetIcon instead. */
export { FileSpreadsheetIcon as FileSpreadsheet };

const FileSvgVariants = {
  "default": FileSvgIconDefault,
  "light": FileSvgIconLight,
  "regular": FileSvgIconRegular,
  "thin": FileSvgIconThin,
};

export const FileSvgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileSvgVariants[variant as keyof typeof FileSvgVariants]
      ?? FileSvgVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileSvgIcon instead. */
export { FileSvgIcon as FileSvg };

const FileTexVariants = {
  "default": FileTexIconDefault,
  "light": FileTexIconLight,
  "regular": FileTexIconRegular,
  "thin": FileTexIconThin,
};

export const FileTexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileTexVariants[variant as keyof typeof FileTexVariants]
      ?? FileTexVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileTexIcon instead. */
export { FileTexIcon as FileTex };

const FileTimesVariants = {
  "default": FileTimesIconDefault,
  "light": FileTimesIconLight,
  "regular": FileTimesIconRegular,
  "thin": FileTimesIconThin,
};

export const FileTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileTimesVariants[variant as keyof typeof FileTimesVariants]
      ?? FileTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileTimesIcon instead. */
export { FileTimesIcon as FileTimes };

const FileTxtVariants = {
  "default": FileTxtIconDefault,
  "light": FileTxtIconLight,
  "regular": FileTxtIconRegular,
  "thin": FileTxtIconThin,
};

export const FileTxtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileTxtVariants[variant as keyof typeof FileTxtVariants]
      ?? FileTxtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileTxtIcon instead. */
export { FileTxtIcon as FileTxt };

const FileUserVariants = {
  "default": FileUserIconDefault,
  "light": FileUserIconLight,
  "regular": FileUserIconRegular,
  "thin": FileUserIconThin,
};

export const FileUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileUserVariants[variant as keyof typeof FileUserVariants]
      ?? FileUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileUserIcon instead. */
export { FileUserIcon as FileUser };

const FileVectorVariants = {
  "default": FileVectorIconDefault,
  "light": FileVectorIconLight,
  "regular": FileVectorIconRegular,
  "thin": FileVectorIconThin,
};

export const FileVectorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVectorVariants[variant as keyof typeof FileVectorVariants]
      ?? FileVectorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileVectorIcon instead. */
export { FileVectorIcon as FileVector };

const FileVideoVariants = {
  "default": FileVideoIconDefault,
  "light": FileVideoIconLight,
  "regular": FileVideoIconRegular,
  "thin": FileVideoIconThin,
};

export const FileVideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVideoVariants[variant as keyof typeof FileVideoVariants]
      ?? FileVideoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileVideoIcon instead. */
export { FileVideoIcon as FileVideo };

const FileWavVariants = {
  "default": FileWavIconDefault,
  "light": FileWavIconLight,
  "regular": FileWavIconRegular,
  "thin": FileWavIconThin,
};

export const FileWavIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileWavVariants[variant as keyof typeof FileWavVariants]
      ?? FileWavVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileWavIcon instead. */
export { FileWavIcon as FileWav };

const FileWordVariants = {
  "default": FileWordIconDefault,
  "light": FileWordIconLight,
  "regular": FileWordIconRegular,
  "thin": FileWordIconThin,
};

export const FileWordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileWordVariants[variant as keyof typeof FileWordVariants]
      ?? FileWordVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileWordIcon instead. */
export { FileWordIcon as FileWord };

const FileXlsVariants = {
  "default": FileXlsIconDefault,
  "light": FileXlsIconLight,
  "regular": FileXlsIconRegular,
  "thin": FileXlsIconThin,
};

export const FileXlsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileXlsVariants[variant as keyof typeof FileXlsVariants]
      ?? FileXlsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileXlsIcon instead. */
export { FileXlsIcon as FileXls };

const FileXmlVariants = {
  "default": FileXmlIconDefault,
  "light": FileXmlIconLight,
  "regular": FileXmlIconRegular,
  "thin": FileXmlIconThin,
};

export const FileXmlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileXmlVariants[variant as keyof typeof FileXmlVariants]
      ?? FileXmlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileXmlIcon instead. */
export { FileXmlIcon as FileXml };

const FileZipVariants = {
  "default": FileZipIconDefault,
  "light": FileZipIconLight,
  "regular": FileZipIconRegular,
  "thin": FileZipIconThin,
};

export const FileZipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileZipVariants[variant as keyof typeof FileZipVariants]
      ?? FileZipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileZipIcon instead. */
export { FileZipIcon as FileZip };

const FilesVariants = {
  "default": FilesIconDefault,
  "light": FilesIconLight,
  "regular": FilesIconRegular,
  "thin": FilesIconThin,
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesVariants[variant as keyof typeof FilesVariants]
      ?? FilesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesIcon instead. */
export { FilesIcon as Files };

const FilesMedicalVariants = {
  "default": FilesMedicalIconDefault,
  "light": FilesMedicalIconLight,
  "regular": FilesMedicalIconRegular,
  "thin": FilesMedicalIconThin,
};

export const FilesMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesMedicalVariants[variant as keyof typeof FilesMedicalVariants]
      ?? FilesMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesMedicalIcon instead. */
export { FilesMedicalIcon as FilesMedical };

const FillVariants = {
  "default": FillIconDefault,
  "light": FillIconLight,
  "regular": FillIconRegular,
  "thin": FillIconThin,
};

export const FillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FillVariants[variant as keyof typeof FillVariants]
      ?? FillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FillIcon instead. */
export { FillIcon as Fill };

const FillDripVariants = {
  "default": FillDripIconDefault,
  "light": FillDripIconLight,
  "regular": FillDripIconRegular,
  "thin": FillDripIconThin,
};

export const FillDripIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FillDripVariants[variant as keyof typeof FillDripVariants]
      ?? FillDripVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FillDripIcon instead. */
export { FillDripIcon as FillDrip };

const FilmVariants = {
  "default": FilmIconDefault,
  "light": FilmIconLight,
  "regular": FilmIconRegular,
  "thin": FilmIconThin,
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmVariants[variant as keyof typeof FilmVariants]
      ?? FilmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmIcon instead. */
export { FilmIcon as Film };

const FilmCanisterVariants = {
  "default": FilmCanisterIconDefault,
  "light": FilmCanisterIconLight,
  "regular": FilmCanisterIconRegular,
  "thin": FilmCanisterIconThin,
};

export const FilmCanisterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmCanisterVariants[variant as keyof typeof FilmCanisterVariants]
      ?? FilmCanisterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmCanisterIcon instead. */
export { FilmCanisterIcon as FilmCanister };

const FilmMusicVariants = {
  "default": FilmMusicIconDefault,
  "light": FilmMusicIconLight,
  "regular": FilmMusicIconRegular,
  "thin": FilmMusicIconThin,
};

export const FilmMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmMusicVariants[variant as keyof typeof FilmMusicVariants]
      ?? FilmMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmMusicIcon instead. */
export { FilmMusicIcon as FilmMusic };

const FilmSlashVariants = {
  "default": FilmSlashIconDefault,
  "light": FilmSlashIconLight,
  "regular": FilmSlashIconRegular,
  "thin": FilmSlashIconThin,
};

export const FilmSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmSlashVariants[variant as keyof typeof FilmSlashVariants]
      ?? FilmSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmSlashIcon instead. */
export { FilmSlashIcon as FilmSlash };

const FilmStackVariants = {
  "default": FilmStackIconDefault,
  "light": FilmStackIconLight,
  "regular": FilmStackIconRegular,
  "thin": FilmStackIconThin,
};

export const FilmStackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmStackVariants[variant as keyof typeof FilmStackVariants]
      ?? FilmStackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmStackIcon instead. */
export { FilmStackIcon as FilmStack };

const FilmsVariants = {
  "default": FilmsIconDefault,
  "light": FilmsIconLight,
  "regular": FilmsIconRegular,
  "thin": FilmsIconThin,
};

export const FilmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmsVariants[variant as keyof typeof FilmsVariants]
      ?? FilmsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmsIcon instead. */
export { FilmsIcon as Films };

const FilterVariants = {
  "default": FilterIconDefault,
  "light": FilterIconLight,
  "regular": FilterIconRegular,
  "thin": FilterIconThin,
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterVariants[variant as keyof typeof FilterVariants]
      ?? FilterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterIcon instead. */
export { FilterIcon as Filter };

const FilterCircleDollarVariants = {
  "default": FilterCircleDollarIconDefault,
  "light": FilterCircleDollarIconLight,
  "regular": FilterCircleDollarIconRegular,
  "thin": FilterCircleDollarIconThin,
};

export const FilterCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterCircleDollarVariants[variant as keyof typeof FilterCircleDollarVariants]
      ?? FilterCircleDollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterCircleDollarIcon instead. */
export { FilterCircleDollarIcon as FilterCircleDollar };

const FilterCircleXmarkVariants = {
  "default": FilterCircleXmarkIconDefault,
  "light": FilterCircleXmarkIconLight,
  "regular": FilterCircleXmarkIconRegular,
  "thin": FilterCircleXmarkIconThin,
};

export const FilterCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterCircleXmarkVariants[variant as keyof typeof FilterCircleXmarkVariants]
      ?? FilterCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterCircleXmarkIcon instead. */
export { FilterCircleXmarkIcon as FilterCircleXmark };

const FilterListVariants = {
  "default": FilterListIconDefault,
  "light": FilterListIconLight,
  "regular": FilterListIconRegular,
  "thin": FilterListIconThin,
};

export const FilterListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterListVariants[variant as keyof typeof FilterListVariants]
      ?? FilterListVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterListIcon instead. */
export { FilterListIcon as FilterList };

const FilterSlashVariants = {
  "default": FilterSlashIconDefault,
  "light": FilterSlashIconLight,
  "regular": FilterSlashIconRegular,
  "thin": FilterSlashIconThin,
};

export const FilterSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterSlashVariants[variant as keyof typeof FilterSlashVariants]
      ?? FilterSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterSlashIcon instead. */
export { FilterSlashIcon as FilterSlash };

const FiltersVariants = {
  "default": FiltersIconDefault,
  "light": FiltersIconLight,
  "regular": FiltersIconRegular,
  "thin": FiltersIconThin,
};

export const FiltersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FiltersVariants[variant as keyof typeof FiltersVariants]
      ?? FiltersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FiltersIcon instead. */
export { FiltersIcon as Filters };

const FingerprintVariants = {
  "default": FingerprintIconDefault,
  "light": FingerprintIconLight,
  "regular": FingerprintIconRegular,
  "thin": FingerprintIconThin,
};

export const FingerprintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FingerprintVariants[variant as keyof typeof FingerprintVariants]
      ?? FingerprintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FingerprintIcon instead. */
export { FingerprintIcon as Fingerprint };

const FireVariants = {
  "default": FireIconDefault,
  "light": FireIconLight,
  "regular": FireIconRegular,
  "thin": FireIconThin,
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireVariants[variant as keyof typeof FireVariants]
      ?? FireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireIcon instead. */
export { FireIcon as Fire };

const FireAltVariants = {
  "default": FireAltIconDefault,
  "light": FireAltIconLight,
  "regular": FireAltIconRegular,
  "thin": FireAltIconThin,
};

export const FireAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireAltVariants[variant as keyof typeof FireAltVariants]
      ?? FireAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireAltIcon instead. */
export { FireAltIcon as FireAlt };

const FireBurnerVariants = {
  "default": FireBurnerIconDefault,
  "light": FireBurnerIconLight,
  "regular": FireBurnerIconRegular,
  "thin": FireBurnerIconThin,
};

export const FireBurnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireBurnerVariants[variant as keyof typeof FireBurnerVariants]
      ?? FireBurnerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireBurnerIcon instead. */
export { FireBurnerIcon as FireBurner };

const FireExtinguisherVariants = {
  "default": FireExtinguisherIconDefault,
  "light": FireExtinguisherIconLight,
  "regular": FireExtinguisherIconRegular,
  "thin": FireExtinguisherIconThin,
};

export const FireExtinguisherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireExtinguisherVariants[variant as keyof typeof FireExtinguisherVariants]
      ?? FireExtinguisherVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireExtinguisherIcon instead. */
export { FireExtinguisherIcon as FireExtinguisher };

const FireFlameVariants = {
  "default": FireFlameIconDefault,
  "light": FireFlameIconLight,
  "regular": FireFlameIconRegular,
  "thin": FireFlameIconThin,
};

export const FireFlameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireFlameVariants[variant as keyof typeof FireFlameVariants]
      ?? FireFlameVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireFlameIcon instead. */
export { FireFlameIcon as FireFlame };

const FireHydrantVariants = {
  "default": FireHydrantIconDefault,
  "light": FireHydrantIconLight,
  "regular": FireHydrantIconRegular,
  "thin": FireHydrantIconThin,
};

export const FireHydrantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireHydrantVariants[variant as keyof typeof FireHydrantVariants]
      ?? FireHydrantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireHydrantIcon instead. */
export { FireHydrantIcon as FireHydrant };

const FireSmokeVariants = {
  "default": FireSmokeIconDefault,
  "light": FireSmokeIconLight,
  "regular": FireSmokeIconRegular,
  "thin": FireSmokeIconThin,
};

export const FireSmokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireSmokeVariants[variant as keyof typeof FireSmokeVariants]
      ?? FireSmokeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireSmokeIcon instead. */
export { FireSmokeIcon as FireSmoke };

const FireplaceVariants = {
  "default": FireplaceIconDefault,
  "light": FireplaceIconLight,
  "regular": FireplaceIconRegular,
  "thin": FireplaceIconThin,
};

export const FireplaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireplaceVariants[variant as keyof typeof FireplaceVariants]
      ?? FireplaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireplaceIcon instead. */
export { FireplaceIcon as Fireplace };

const FirstAidVariants = {
  "default": FirstAidIconDefault,
  "light": FirstAidIconLight,
  "regular": FirstAidIconRegular,
  "thin": FirstAidIconThin,
};

export const FirstAidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FirstAidVariants[variant as keyof typeof FirstAidVariants]
      ?? FirstAidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FirstAidIcon instead. */
export { FirstAidIcon as FirstAid };

const FishVariants = {
  "default": FishIconDefault,
  "light": FishIconLight,
  "regular": FishIconRegular,
  "thin": FishIconThin,
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishVariants[variant as keyof typeof FishVariants]
      ?? FishVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishIcon instead. */
export { FishIcon as Fish };

const FishBonesVariants = {
  "default": FishBonesIconDefault,
  "light": FishBonesIconLight,
  "regular": FishBonesIconRegular,
  "thin": FishBonesIconThin,
};

export const FishBonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishBonesVariants[variant as keyof typeof FishBonesVariants]
      ?? FishBonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishBonesIcon instead. */
export { FishBonesIcon as FishBones };

const FishCookedVariants = {
  "default": FishCookedIconDefault,
  "light": FishCookedIconLight,
  "regular": FishCookedIconRegular,
  "thin": FishCookedIconThin,
};

export const FishCookedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishCookedVariants[variant as keyof typeof FishCookedVariants]
      ?? FishCookedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishCookedIcon instead. */
export { FishCookedIcon as FishCooked };

const FishFinsVariants = {
  "default": FishFinsIconDefault,
  "light": FishFinsIconLight,
  "regular": FishFinsIconRegular,
  "thin": FishFinsIconThin,
};

export const FishFinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishFinsVariants[variant as keyof typeof FishFinsVariants]
      ?? FishFinsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishFinsIcon instead. */
export { FishFinsIcon as FishFins };

const FishingRodVariants = {
  "default": FishingRodIconDefault,
  "light": FishingRodIconLight,
  "regular": FishingRodIconRegular,
  "thin": FishingRodIconThin,
};

export const FishingRodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishingRodVariants[variant as keyof typeof FishingRodVariants]
      ?? FishingRodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishingRodIcon instead. */
export { FishingRodIcon as FishingRod };

const FistRaisedVariants = {
  "default": FistRaisedIconDefault,
  "light": FistRaisedIconLight,
  "regular": FistRaisedIconRegular,
  "thin": FistRaisedIconThin,
};

export const FistRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FistRaisedVariants[variant as keyof typeof FistRaisedVariants]
      ?? FistRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FistRaisedIcon instead. */
export { FistRaisedIcon as FistRaised };

const FlagVariants = {
  "default": FlagIconDefault,
  "light": FlagIconLight,
  "regular": FlagIconRegular,
  "thin": FlagIconThin,
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagVariants[variant as keyof typeof FlagVariants]
      ?? FlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagIcon instead. */
export { FlagIcon as Flag };

const FlagAltVariants = {
  "default": FlagAltIconDefault,
  "light": FlagAltIconLight,
  "regular": FlagAltIconRegular,
  "thin": FlagAltIconThin,
};

export const FlagAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagAltVariants[variant as keyof typeof FlagAltVariants]
      ?? FlagAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagAltIcon instead. */
export { FlagAltIcon as FlagAlt };

const FlagCheckeredVariants = {
  "default": FlagCheckeredIconDefault,
  "light": FlagCheckeredIconLight,
  "regular": FlagCheckeredIconRegular,
  "thin": FlagCheckeredIconThin,
};

export const FlagCheckeredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagCheckeredVariants[variant as keyof typeof FlagCheckeredVariants]
      ?? FlagCheckeredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagCheckeredIcon instead. */
export { FlagCheckeredIcon as FlagCheckered };

const FlagPennantVariants = {
  "default": FlagPennantIconDefault,
  "light": FlagPennantIconLight,
  "regular": FlagPennantIconRegular,
  "thin": FlagPennantIconThin,
};

export const FlagPennantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagPennantVariants[variant as keyof typeof FlagPennantVariants]
      ?? FlagPennantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagPennantIcon instead. */
export { FlagPennantIcon as FlagPennant };

const FlagUsaVariants = {
  "default": FlagUsaIconDefault,
  "light": FlagUsaIconLight,
  "regular": FlagUsaIconRegular,
  "thin": FlagUsaIconThin,
};

export const FlagUsaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagUsaVariants[variant as keyof typeof FlagUsaVariants]
      ?? FlagUsaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagUsaIcon instead. */
export { FlagUsaIcon as FlagUsa };

const FlashlightVariants = {
  "default": FlashlightIconDefault,
  "light": FlashlightIconLight,
  "regular": FlashlightIconRegular,
  "thin": FlashlightIconThin,
};

export const FlashlightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlashlightVariants[variant as keyof typeof FlashlightVariants]
      ?? FlashlightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlashlightIcon instead. */
export { FlashlightIcon as Flashlight };

const FlaskVariants = {
  "default": FlaskIconDefault,
  "light": FlaskIconLight,
  "regular": FlaskIconRegular,
  "thin": FlaskIconThin,
};

export const FlaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlaskVariants[variant as keyof typeof FlaskVariants]
      ?? FlaskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlaskIcon instead. */
export { FlaskIcon as Flask };

const FlaskGearVariants = {
  "default": FlaskGearIconDefault,
  "light": FlaskGearIconLight,
  "regular": FlaskGearIconRegular,
  "thin": FlaskGearIconThin,
};

export const FlaskGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlaskGearVariants[variant as keyof typeof FlaskGearVariants]
      ?? FlaskGearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlaskGearIcon instead. */
export { FlaskGearIcon as FlaskGear };

const FlaskPoisonVariants = {
  "default": FlaskPoisonIconDefault,
  "light": FlaskPoisonIconLight,
  "regular": FlaskPoisonIconRegular,
  "thin": FlaskPoisonIconThin,
};

export const FlaskPoisonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlaskPoisonVariants[variant as keyof typeof FlaskPoisonVariants]
      ?? FlaskPoisonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlaskPoisonIcon instead. */
export { FlaskPoisonIcon as FlaskPoison };

const FlaskPotionVariants = {
  "default": FlaskPotionIconDefault,
  "light": FlaskPotionIconLight,
  "regular": FlaskPotionIconRegular,
  "thin": FlaskPotionIconThin,
};

export const FlaskPotionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlaskPotionVariants[variant as keyof typeof FlaskPotionVariants]
      ?? FlaskPotionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlaskPotionIcon instead. */
export { FlaskPotionIcon as FlaskPotion };

const FlaskVialVariants = {
  "default": FlaskVialIconDefault,
  "light": FlaskVialIconLight,
  "regular": FlaskVialIconRegular,
  "thin": FlaskVialIconThin,
};

export const FlaskVialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlaskVialVariants[variant as keyof typeof FlaskVialVariants]
      ?? FlaskVialVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlaskVialIcon instead. */
export { FlaskVialIcon as FlaskVial };

const FlatbreadVariants = {
  "default": FlatbreadIconDefault,
  "light": FlatbreadIconLight,
  "regular": FlatbreadIconRegular,
  "thin": FlatbreadIconThin,
};

export const FlatbreadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlatbreadVariants[variant as keyof typeof FlatbreadVariants]
      ?? FlatbreadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlatbreadIcon instead. */
export { FlatbreadIcon as Flatbread };

const FlatbreadStuffedVariants = {
  "default": FlatbreadStuffedIconDefault,
  "light": FlatbreadStuffedIconLight,
  "regular": FlatbreadStuffedIconRegular,
  "thin": FlatbreadStuffedIconThin,
};

export const FlatbreadStuffedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlatbreadStuffedVariants[variant as keyof typeof FlatbreadStuffedVariants]
      ?? FlatbreadStuffedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlatbreadStuffedIcon instead. */
export { FlatbreadStuffedIcon as FlatbreadStuffed };

const FloppyDiskVariants = {
  "default": FloppyDiskIconDefault,
  "light": FloppyDiskIconLight,
  "regular": FloppyDiskIconRegular,
  "thin": FloppyDiskIconThin,
};

export const FloppyDiskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskVariants[variant as keyof typeof FloppyDiskVariants]
      ?? FloppyDiskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskIcon instead. */
export { FloppyDiskIcon as FloppyDisk };

const FloppyDiskCircleArrowRightVariants = {
  "default": FloppyDiskCircleArrowRightIconDefault,
  "light": FloppyDiskCircleArrowRightIconLight,
  "regular": FloppyDiskCircleArrowRightIconRegular,
  "thin": FloppyDiskCircleArrowRightIconThin,
};

export const FloppyDiskCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskCircleArrowRightVariants[variant as keyof typeof FloppyDiskCircleArrowRightVariants]
      ?? FloppyDiskCircleArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskCircleArrowRightIcon instead. */
export { FloppyDiskCircleArrowRightIcon as FloppyDiskCircleArrowRight };

const FloppyDiskCircleXmarkVariants = {
  "default": FloppyDiskCircleXmarkIconDefault,
  "light": FloppyDiskCircleXmarkIconLight,
  "regular": FloppyDiskCircleXmarkIconRegular,
  "thin": FloppyDiskCircleXmarkIconThin,
};

export const FloppyDiskCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskCircleXmarkVariants[variant as keyof typeof FloppyDiskCircleXmarkVariants]
      ?? FloppyDiskCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskCircleXmarkIcon instead. */
export { FloppyDiskCircleXmarkIcon as FloppyDiskCircleXmark };

const FloppyDiskPenVariants = {
  "default": FloppyDiskPenIconDefault,
  "light": FloppyDiskPenIconLight,
  "regular": FloppyDiskPenIconRegular,
  "thin": FloppyDiskPenIconThin,
};

export const FloppyDiskPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskPenVariants[variant as keyof typeof FloppyDiskPenVariants]
      ?? FloppyDiskPenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskPenIcon instead. */
export { FloppyDiskPenIcon as FloppyDiskPen };

const FloppyDisksVariants = {
  "default": FloppyDisksIconDefault,
  "light": FloppyDisksIconLight,
  "regular": FloppyDisksIconRegular,
  "thin": FloppyDisksIconThin,
};

export const FloppyDisksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDisksVariants[variant as keyof typeof FloppyDisksVariants]
      ?? FloppyDisksVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDisksIcon instead. */
export { FloppyDisksIcon as FloppyDisks };

const FlorinSignVariants = {
  "default": FlorinSignIconDefault,
  "light": FlorinSignIconLight,
  "regular": FlorinSignIconRegular,
  "thin": FlorinSignIconThin,
};

export const FlorinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlorinSignVariants[variant as keyof typeof FlorinSignVariants]
      ?? FlorinSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlorinSignIcon instead. */
export { FlorinSignIcon as FlorinSign };

const FlowerVariants = {
  "default": FlowerIconDefault,
  "light": FlowerIconLight,
  "regular": FlowerIconRegular,
  "thin": FlowerIconThin,
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerVariants[variant as keyof typeof FlowerVariants]
      ?? FlowerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerIcon instead. */
export { FlowerIcon as Flower };

const FlowerDaffodilVariants = {
  "default": FlowerDaffodilIconDefault,
  "light": FlowerDaffodilIconLight,
  "regular": FlowerDaffodilIconRegular,
  "thin": FlowerDaffodilIconThin,
};

export const FlowerDaffodilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerDaffodilVariants[variant as keyof typeof FlowerDaffodilVariants]
      ?? FlowerDaffodilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerDaffodilIcon instead. */
export { FlowerDaffodilIcon as FlowerDaffodil };

const FlowerTulipVariants = {
  "default": FlowerTulipIconDefault,
  "light": FlowerTulipIconLight,
  "regular": FlowerTulipIconRegular,
  "thin": FlowerTulipIconThin,
};

export const FlowerTulipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerTulipVariants[variant as keyof typeof FlowerTulipVariants]
      ?? FlowerTulipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerTulipIcon instead. */
export { FlowerTulipIcon as FlowerTulip };

const FluteVariants = {
  "default": FluteIconDefault,
  "light": FluteIconLight,
  "regular": FluteIconRegular,
  "thin": FluteIconThin,
};

export const FluteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FluteVariants[variant as keyof typeof FluteVariants]
      ?? FluteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FluteIcon instead. */
export { FluteIcon as Flute };

const FluxCapacitorVariants = {
  "default": FluxCapacitorIconDefault,
  "light": FluxCapacitorIconLight,
  "regular": FluxCapacitorIconRegular,
  "thin": FluxCapacitorIconThin,
};

export const FluxCapacitorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FluxCapacitorVariants[variant as keyof typeof FluxCapacitorVariants]
      ?? FluxCapacitorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FluxCapacitorIcon instead. */
export { FluxCapacitorIcon as FluxCapacitor };

const FlyingDiscVariants = {
  "default": FlyingDiscIconDefault,
  "light": FlyingDiscIconLight,
  "regular": FlyingDiscIconRegular,
  "thin": FlyingDiscIconThin,
};

export const FlyingDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlyingDiscVariants[variant as keyof typeof FlyingDiscVariants]
      ?? FlyingDiscVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlyingDiscIcon instead. */
export { FlyingDiscIcon as FlyingDisc };

const FolderVariants = {
  "light": FolderIconLight,
  "regular": FolderIconRegular,
  "thin": FolderIconThin,
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderVariants[variant as keyof typeof FolderVariants]
      ?? FolderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderIcon instead. */
export { FolderIcon as Folder };

const FolderArrowDownVariants = {
  "default": FolderArrowDownIconDefault,
  "light": FolderArrowDownIconLight,
  "regular": FolderArrowDownIconRegular,
  "thin": FolderArrowDownIconThin,
};

export const FolderArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderArrowDownVariants[variant as keyof typeof FolderArrowDownVariants]
      ?? FolderArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderArrowDownIcon instead. */
export { FolderArrowDownIcon as FolderArrowDown };

const FolderArrowLeftVariants = {
  "default": FolderArrowLeftIconDefault,
  "light": FolderArrowLeftIconLight,
  "regular": FolderArrowLeftIconRegular,
  "thin": FolderArrowLeftIconThin,
};

export const FolderArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderArrowLeftVariants[variant as keyof typeof FolderArrowLeftVariants]
      ?? FolderArrowLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderArrowLeftIcon instead. */
export { FolderArrowLeftIcon as FolderArrowLeft };

const FolderArrowRightVariants = {
  "default": FolderArrowRightIconDefault,
  "light": FolderArrowRightIconLight,
  "regular": FolderArrowRightIconRegular,
  "thin": FolderArrowRightIconThin,
};

export const FolderArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderArrowRightVariants[variant as keyof typeof FolderArrowRightVariants]
      ?? FolderArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderArrowRightIcon instead. */
export { FolderArrowRightIcon as FolderArrowRight };

const FolderArrowUpVariants = {
  "default": FolderArrowUpIconDefault,
  "light": FolderArrowUpIconLight,
  "regular": FolderArrowUpIconRegular,
  "thin": FolderArrowUpIconThin,
};

export const FolderArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderArrowUpVariants[variant as keyof typeof FolderArrowUpVariants]
      ?? FolderArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderArrowUpIcon instead. */
export { FolderArrowUpIcon as FolderArrowUp };

const FolderBookmarkVariants = {
  "default": FolderBookmarkIconDefault,
  "light": FolderBookmarkIconLight,
  "regular": FolderBookmarkIconRegular,
  "thin": FolderBookmarkIconThin,
};

export const FolderBookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderBookmarkVariants[variant as keyof typeof FolderBookmarkVariants]
      ?? FolderBookmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderBookmarkIcon instead. */
export { FolderBookmarkIcon as FolderBookmark };

const FolderCheckVariants = {
  "default": FolderCheckIconDefault,
  "light": FolderCheckIconLight,
  "regular": FolderCheckIconRegular,
  "thin": FolderCheckIconThin,
};

export const FolderCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderCheckVariants[variant as keyof typeof FolderCheckVariants]
      ?? FolderCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderCheckIcon instead. */
export { FolderCheckIcon as FolderCheck };

const FolderClosedVariants = {
  "default": FolderClosedIconDefault,
  "light": FolderClosedIconLight,
  "regular": FolderClosedIconRegular,
  "thin": FolderClosedIconThin,
};

export const FolderClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderClosedVariants[variant as keyof typeof FolderClosedVariants]
      ?? FolderClosedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderClosedIcon instead. */
export { FolderClosedIcon as FolderClosed };

const FolderCogVariants = {
  "default": FolderCogIconDefault,
  "light": FolderCogIconLight,
  "regular": FolderCogIconRegular,
  "thin": FolderCogIconThin,
};

export const FolderCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderCogVariants[variant as keyof typeof FolderCogVariants]
      ?? FolderCogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderCogIcon instead. */
export { FolderCogIcon as FolderCog };

const FolderGridVariants = {
  "default": FolderGridIconDefault,
  "light": FolderGridIconLight,
  "regular": FolderGridIconRegular,
  "thin": FolderGridIconThin,
};

export const FolderGridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderGridVariants[variant as keyof typeof FolderGridVariants]
      ?? FolderGridVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderGridIcon instead. */
export { FolderGridIcon as FolderGrid };

const FolderHeartVariants = {
  "default": FolderHeartIconDefault,
  "light": FolderHeartIconLight,
  "regular": FolderHeartIconRegular,
  "thin": FolderHeartIconThin,
};

export const FolderHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderHeartVariants[variant as keyof typeof FolderHeartVariants]
      ?? FolderHeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderHeartIcon instead. */
export { FolderHeartIcon as FolderHeart };

const FolderImageVariants = {
  "default": FolderImageIconDefault,
  "light": FolderImageIconLight,
  "regular": FolderImageIconRegular,
  "thin": FolderImageIconThin,
};

export const FolderImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderImageVariants[variant as keyof typeof FolderImageVariants]
      ?? FolderImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderImageIcon instead. */
export { FolderImageIcon as FolderImage };

const FolderMagnifyingGlassVariants = {
  "default": FolderMagnifyingGlassIconDefault,
  "light": FolderMagnifyingGlassIconLight,
  "regular": FolderMagnifyingGlassIconRegular,
  "thin": FolderMagnifyingGlassIconThin,
};

export const FolderMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMagnifyingGlassVariants[variant as keyof typeof FolderMagnifyingGlassVariants]
      ?? FolderMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMagnifyingGlassIcon instead. */
export { FolderMagnifyingGlassIcon as FolderMagnifyingGlass };

const FolderMedicalVariants = {
  "default": FolderMedicalIconDefault,
  "light": FolderMedicalIconLight,
  "regular": FolderMedicalIconRegular,
  "thin": FolderMedicalIconThin,
};

export const FolderMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMedicalVariants[variant as keyof typeof FolderMedicalVariants]
      ?? FolderMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMedicalIcon instead. */
export { FolderMedicalIcon as FolderMedical };

const FolderMinusVariants = {
  "default": FolderMinusIconDefault,
  "light": FolderMinusIconLight,
  "regular": FolderMinusIconRegular,
  "thin": FolderMinusIconThin,
};

export const FolderMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMinusVariants[variant as keyof typeof FolderMinusVariants]
      ?? FolderMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMinusIcon instead. */
export { FolderMinusIcon as FolderMinus };

const FolderMusicVariants = {
  "default": FolderMusicIconDefault,
  "light": FolderMusicIconLight,
  "regular": FolderMusicIconRegular,
  "thin": FolderMusicIconThin,
};

export const FolderMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMusicVariants[variant as keyof typeof FolderMusicVariants]
      ?? FolderMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMusicIcon instead. */
export { FolderMusicIcon as FolderMusic };

const FolderOpenVariants = {
  "default": FolderOpenIconDefault,
  "light": FolderOpenIconLight,
  "regular": FolderOpenIconRegular,
  "thin": FolderOpenIconThin,
};

export const FolderOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderOpenVariants[variant as keyof typeof FolderOpenVariants]
      ?? FolderOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderOpenIcon instead. */
export { FolderOpenIcon as FolderOpen };

const FolderPlusVariants = {
  "default": FolderPlusIconDefault,
  "light": FolderPlusIconLight,
  "regular": FolderPlusIconRegular,
  "thin": FolderPlusIconThin,
};

export const FolderPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderPlusVariants[variant as keyof typeof FolderPlusVariants]
      ?? FolderPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderPlusIcon instead. */
export { FolderPlusIcon as FolderPlus };

const FolderTimesVariants = {
  "default": FolderTimesIconDefault,
  "light": FolderTimesIconLight,
  "regular": FolderTimesIconRegular,
  "thin": FolderTimesIconThin,
};

export const FolderTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderTimesVariants[variant as keyof typeof FolderTimesVariants]
      ?? FolderTimesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderTimesIcon instead. */
export { FolderTimesIcon as FolderTimes };

const FolderTreeVariants = {
  "default": FolderTreeIconDefault,
  "light": FolderTreeIconLight,
  "regular": FolderTreeIconRegular,
  "thin": FolderTreeIconThin,
};

export const FolderTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderTreeVariants[variant as keyof typeof FolderTreeVariants]
      ?? FolderTreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderTreeIcon instead. */
export { FolderTreeIcon as FolderTree };

const FolderUserVariants = {
  "default": FolderUserIconDefault,
  "light": FolderUserIconLight,
  "regular": FolderUserIconRegular,
  "thin": FolderUserIconThin,
};

export const FolderUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderUserVariants[variant as keyof typeof FolderUserVariants]
      ?? FolderUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderUserIcon instead. */
export { FolderUserIcon as FolderUser };

const FoldersVariants = {
  "default": FoldersIconDefault,
  "light": FoldersIconLight,
  "regular": FoldersIconRegular,
  "thin": FoldersIconThin,
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FoldersVariants[variant as keyof typeof FoldersVariants]
      ?? FoldersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FoldersIcon instead. */
export { FoldersIcon as Folders };

const FonduePotVariants = {
  "default": FonduePotIconDefault,
  "light": FonduePotIconLight,
  "regular": FonduePotIconRegular,
  "thin": FonduePotIconThin,
};

export const FonduePotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FonduePotVariants[variant as keyof typeof FonduePotVariants]
      ?? FonduePotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FonduePotIcon instead. */
export { FonduePotIcon as FonduePot };

const FontVariants = {
  "light": FontIconLight,
  "regular": FontIconRegular,
  "thin": FontIconThin,
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontVariants[variant as keyof typeof FontVariants]
      ?? FontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontIcon instead. */
export { FontIcon as Font };

const FontCaseVariants = {
  "default": FontCaseIconDefault,
  "light": FontCaseIconLight,
  "regular": FontCaseIconRegular,
  "thin": FontCaseIconThin,
};

export const FontCaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontCaseVariants[variant as keyof typeof FontCaseVariants]
      ?? FontCaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontCaseIcon instead. */
export { FontCaseIcon as FontCase };

const FootWingVariants = {
  "default": FootWingIconDefault,
  "light": FootWingIconLight,
  "regular": FootWingIconRegular,
  "thin": FootWingIconThin,
};

export const FootWingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FootWingVariants[variant as keyof typeof FootWingVariants]
      ?? FootWingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FootWingIcon instead. */
export { FootWingIcon as FootWing };

const FootballVariants = {
  "default": FootballIconDefault,
  "light": FootballIconLight,
  "regular": FootballIconRegular,
  "thin": FootballIconThin,
};

export const FootballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FootballVariants[variant as keyof typeof FootballVariants]
      ?? FootballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FootballIcon instead. */
export { FootballIcon as Football };

const FootballHelmetVariants = {
  "default": FootballHelmetIconDefault,
  "light": FootballHelmetIconLight,
  "regular": FootballHelmetIconRegular,
  "thin": FootballHelmetIconThin,
};

export const FootballHelmetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FootballHelmetVariants[variant as keyof typeof FootballHelmetVariants]
      ?? FootballHelmetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FootballHelmetIcon instead. */
export { FootballHelmetIcon as FootballHelmet };

const ForkVariants = {
  "default": ForkIconDefault,
  "light": ForkIconLight,
  "regular": ForkIconRegular,
  "thin": ForkIconThin,
};

export const ForkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForkVariants[variant as keyof typeof ForkVariants]
      ?? ForkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForkIcon instead. */
export { ForkIcon as Fork };

const ForkKnifeVariants = {
  "default": ForkKnifeIconDefault,
  "light": ForkKnifeIconLight,
  "regular": ForkKnifeIconRegular,
  "thin": ForkKnifeIconThin,
};

export const ForkKnifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForkKnifeVariants[variant as keyof typeof ForkKnifeVariants]
      ?? ForkKnifeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForkKnifeIcon instead. */
export { ForkKnifeIcon as ForkKnife };

const ForkliftVariants = {
  "default": ForkliftIconDefault,
  "light": ForkliftIconLight,
  "regular": ForkliftIconRegular,
  "thin": ForkliftIconThin,
};

export const ForkliftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForkliftVariants[variant as keyof typeof ForkliftVariants]
      ?? ForkliftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForkliftIcon instead. */
export { ForkliftIcon as Forklift };

const FortVariants = {
  "default": FortIconDefault,
  "light": FortIconLight,
  "regular": FortIconRegular,
  "thin": FortIconThin,
};

export const FortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FortVariants[variant as keyof typeof FortVariants]
      ?? FortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FortIcon instead. */
export { FortIcon as Fort };

const ForwardVariants = {
  "default": ForwardIconDefault,
  "light": ForwardIconLight,
  "regular": ForwardIconRegular,
  "thin": ForwardIconThin,
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardVariants[variant as keyof typeof ForwardVariants]
      ?? ForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardIcon instead. */
export { ForwardIcon as Forward };

const ForwardStepVariants = {
  "default": ForwardStepIconDefault,
  "light": ForwardStepIconLight,
  "regular": ForwardStepIconRegular,
  "thin": ForwardStepIconThin,
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardStepVariants[variant as keyof typeof ForwardStepVariants]
      ?? ForwardStepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardStepIcon instead. */
export { ForwardStepIcon as ForwardStep };

const FragileVariants = {
  "default": FragileIconDefault,
  "light": FragileIconLight,
  "regular": FragileIconRegular,
  "thin": FragileIconThin,
};

export const FragileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FragileVariants[variant as keyof typeof FragileVariants]
      ?? FragileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FragileIcon instead. */
export { FragileIcon as Fragile };

const FrameVariants = {
  "default": FrameIconDefault,
  "light": FrameIconLight,
  "regular": FrameIconRegular,
  "thin": FrameIconThin,
};

export const FrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrameVariants[variant as keyof typeof FrameVariants]
      ?? FrameVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrameIcon instead. */
export { FrameIcon as Frame };

const FrancSignVariants = {
  "default": FrancSignIconDefault,
  "light": FrancSignIconLight,
  "regular": FrancSignIconRegular,
  "thin": FrancSignIconThin,
};

export const FrancSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrancSignVariants[variant as keyof typeof FrancSignVariants]
      ?? FrancSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrancSignIcon instead. */
export { FrancSignIcon as FrancSign };

const FrenchFriesVariants = {
  "default": FrenchFriesIconDefault,
  "light": FrenchFriesIconLight,
  "regular": FrenchFriesIconRegular,
  "thin": FrenchFriesIconThin,
};

export const FrenchFriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrenchFriesVariants[variant as keyof typeof FrenchFriesVariants]
      ?? FrenchFriesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrenchFriesIcon instead. */
export { FrenchFriesIcon as FrenchFries };

const FrogVariants = {
  "default": FrogIconDefault,
  "light": FrogIconLight,
  "regular": FrogIconRegular,
  "thin": FrogIconThin,
};

export const FrogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrogVariants[variant as keyof typeof FrogVariants]
      ?? FrogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrogIcon instead. */
export { FrogIcon as Frog };

const FrostyHeadVariants = {
  "default": FrostyHeadIconDefault,
  "light": FrostyHeadIconLight,
  "regular": FrostyHeadIconRegular,
  "thin": FrostyHeadIconThin,
};

export const FrostyHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrostyHeadVariants[variant as keyof typeof FrostyHeadVariants]
      ?? FrostyHeadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrostyHeadIcon instead. */
export { FrostyHeadIcon as FrostyHead };

const FunctionVariants = {
  "default": FunctionIconDefault,
  "light": FunctionIconLight,
  "regular": FunctionIconRegular,
  "thin": FunctionIconThin,
};

export const FunctionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FunctionVariants[variant as keyof typeof FunctionVariants]
      ?? FunctionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FunctionIcon instead. */
export { FunctionIcon as Function };

const FutbolVariants = {
  "default": FutbolIconDefault,
  "light": FutbolIconLight,
  "regular": FutbolIconRegular,
  "thin": FutbolIconThin,
};

export const FutbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FutbolVariants[variant as keyof typeof FutbolVariants]
      ?? FutbolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FutbolIcon instead. */
export { FutbolIcon as Futbol };

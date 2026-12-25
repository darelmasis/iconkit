import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FIconLight,
  FIconRegular,
  FIconSolid,
  FIconThin,
  FaceAngryHornsIconLight,
  FaceAngryHornsIconRegular,
  FaceAngryHornsIconSolid,
  FaceAngryHornsIconThin,
  FaceAnguishedIconLight,
  FaceAnguishedIconRegular,
  FaceAnguishedIconSolid,
  FaceAnguishedIconThin,
  FaceAnxiousSweatIconLight,
  FaceAnxiousSweatIconRegular,
  FaceAnxiousSweatIconSolid,
  FaceAnxiousSweatIconThin,
  FaceAstonishedIconLight,
  FaceAstonishedIconRegular,
  FaceAstonishedIconSolid,
  FaceAstonishedIconThin,
  FaceAwesomeIconLight,
  FaceAwesomeIconRegular,
  FaceAwesomeIconSolid,
  FaceAwesomeIconThin,
  FaceBeamHandOverMouthIconLight,
  FaceBeamHandOverMouthIconRegular,
  FaceBeamHandOverMouthIconSolid,
  FaceBeamHandOverMouthIconThin,
  FaceCloudsIconLight,
  FaceCloudsIconRegular,
  FaceCloudsIconSolid,
  FaceCloudsIconThin,
  FaceConfoundedIconLight,
  FaceConfoundedIconRegular,
  FaceConfoundedIconSolid,
  FaceConfoundedIconThin,
  FaceConfusedIconLight,
  FaceConfusedIconRegular,
  FaceConfusedIconSolid,
  FaceConfusedIconThin,
  FaceCowboyHatIconLight,
  FaceCowboyHatIconRegular,
  FaceCowboyHatIconSolid,
  FaceCowboyHatIconThin,
  FaceDiagonalMouthIconLight,
  FaceDiagonalMouthIconRegular,
  FaceDiagonalMouthIconSolid,
  FaceDiagonalMouthIconThin,
  FaceDisappointedIconLight,
  FaceDisappointedIconRegular,
  FaceDisappointedIconSolid,
  FaceDisappointedIconThin,
  FaceDisguiseIconLight,
  FaceDisguiseIconRegular,
  FaceDisguiseIconSolid,
  FaceDisguiseIconThin,
  FaceDottedIconLight,
  FaceDottedIconRegular,
  FaceDottedIconSolid,
  FaceDottedIconThin,
  FaceDowncastSweatIconLight,
  FaceDowncastSweatIconRegular,
  FaceDowncastSweatIconSolid,
  FaceDowncastSweatIconThin,
  FaceDroolingIconLight,
  FaceDroolingIconRegular,
  FaceDroolingIconSolid,
  FaceDroolingIconThin,
  FaceExhalingIconLight,
  FaceExhalingIconRegular,
  FaceExhalingIconSolid,
  FaceExhalingIconThin,
  FaceExpressionlessIconLight,
  FaceExpressionlessIconRegular,
  FaceExpressionlessIconSolid,
  FaceExpressionlessIconThin,
  FaceEyesXmarksIconLight,
  FaceEyesXmarksIconRegular,
  FaceEyesXmarksIconSolid,
  FaceEyesXmarksIconThin,
  FaceFearfulIconLight,
  FaceFearfulIconRegular,
  FaceFearfulIconSolid,
  FaceFearfulIconThin,
  FaceFlushedIconLight,
  FaceFlushedIconRegular,
  FaceFlushedIconSolid,
  FaceFlushedIconThin,
  FaceFrownIconLight,
  FaceFrownIconRegular,
  FaceFrownIconSolid,
  FaceFrownIconThin,
  FaceFrownOpenIconLight,
  FaceFrownOpenIconRegular,
  FaceFrownOpenIconSolid,
  FaceFrownOpenIconThin,
  FaceFrownSlightIconLight,
  FaceFrownSlightIconRegular,
  FaceFrownSlightIconSolid,
  FaceFrownSlightIconThin,
  FaceGlassesIconLight,
  FaceGlassesIconRegular,
  FaceGlassesIconSolid,
  FaceGlassesIconThin,
  FaceGrimaceIconLight,
  FaceGrimaceIconRegular,
  FaceGrimaceIconSolid,
  FaceGrimaceIconThin,
  FaceGrinIconLight,
  FaceGrinIconRegular,
  FaceGrinIconSolid,
  FaceGrinIconThin,
  FaceGrinBeamIconLight,
  FaceGrinBeamIconRegular,
  FaceGrinBeamIconSolid,
  FaceGrinBeamIconThin,
  FaceGrinBeamSweatIconLight,
  FaceGrinBeamSweatIconRegular,
  FaceGrinBeamSweatIconSolid,
  FaceGrinBeamSweatIconThin,
  FaceGrinHeartsIconLight,
  FaceGrinHeartsIconRegular,
  FaceGrinHeartsIconSolid,
  FaceGrinHeartsIconThin,
  FaceGrinSquintIconLight,
  FaceGrinSquintIconRegular,
  FaceGrinSquintIconSolid,
  FaceGrinSquintIconThin,
  FaceGrinSquintTearsIconLight,
  FaceGrinSquintTearsIconRegular,
  FaceGrinSquintTearsIconSolid,
  FaceGrinSquintTearsIconThin,
  FaceGrinStarsIconLight,
  FaceGrinStarsIconRegular,
  FaceGrinStarsIconSolid,
  FaceGrinStarsIconThin,
  FaceGrinTearsIconLight,
  FaceGrinTearsIconRegular,
  FaceGrinTearsIconSolid,
  FaceGrinTearsIconThin,
  FaceGrinTongueIconLight,
  FaceGrinTongueIconRegular,
  FaceGrinTongueIconSolid,
  FaceGrinTongueIconThin,
  FaceGrinTongueSquintIconLight,
  FaceGrinTongueSquintIconRegular,
  FaceGrinTongueSquintIconSolid,
  FaceGrinTongueSquintIconThin,
  FaceGrinTongueWinkIconLight,
  FaceGrinTongueWinkIconRegular,
  FaceGrinTongueWinkIconSolid,
  FaceGrinTongueWinkIconThin,
  FaceGrinWideIconLight,
  FaceGrinWideIconRegular,
  FaceGrinWideIconSolid,
  FaceGrinWideIconThin,
  FaceGrinWinkIconLight,
  FaceGrinWinkIconRegular,
  FaceGrinWinkIconSolid,
  FaceGrinWinkIconThin,
  FaceHandOverMouthIconLight,
  FaceHandOverMouthIconRegular,
  FaceHandOverMouthIconSolid,
  FaceHandOverMouthIconThin,
  FaceHandPeekingIconLight,
  FaceHandPeekingIconRegular,
  FaceHandPeekingIconSolid,
  FaceHandPeekingIconThin,
  FaceHandYawnIconLight,
  FaceHandYawnIconRegular,
  FaceHandYawnIconSolid,
  FaceHandYawnIconThin,
  FaceHeadBandageIconLight,
  FaceHeadBandageIconRegular,
  FaceHeadBandageIconSolid,
  FaceHeadBandageIconThin,
  FaceHoldingBackTearsIconLight,
  FaceHoldingBackTearsIconRegular,
  FaceHoldingBackTearsIconSolid,
  FaceHoldingBackTearsIconThin,
  FaceHushedIconLight,
  FaceHushedIconRegular,
  FaceHushedIconSolid,
  FaceHushedIconThin,
  FaceIciclesIconLight,
  FaceIciclesIconRegular,
  FaceIciclesIconSolid,
  FaceIciclesIconThin,
  FaceKissIconLight,
  FaceKissIconRegular,
  FaceKissIconSolid,
  FaceKissIconThin,
  FaceKissBeamIconLight,
  FaceKissBeamIconRegular,
  FaceKissBeamIconSolid,
  FaceKissBeamIconThin,
  FaceKissClosedEyesIconLight,
  FaceKissClosedEyesIconRegular,
  FaceKissClosedEyesIconSolid,
  FaceKissClosedEyesIconThin,
  FaceKissWinkHeartIconLight,
  FaceKissWinkHeartIconRegular,
  FaceKissWinkHeartIconSolid,
  FaceKissWinkHeartIconThin,
  FaceLaughIconLight,
  FaceLaughIconRegular,
  FaceLaughIconSolid,
  FaceLaughIconThin,
  FaceLaughBeamIconLight,
  FaceLaughBeamIconRegular,
  FaceLaughBeamIconSolid,
  FaceLaughBeamIconThin,
  FaceLaughSquintIconLight,
  FaceLaughSquintIconRegular,
  FaceLaughSquintIconSolid,
  FaceLaughSquintIconThin,
  FaceLaughWinkIconLight,
  FaceLaughWinkIconRegular,
  FaceLaughWinkIconSolid,
  FaceLaughWinkIconThin,
  FaceLyingIconLight,
  FaceLyingIconRegular,
  FaceLyingIconSolid,
  FaceLyingIconThin,
  FaceMaskIconLight,
  FaceMaskIconRegular,
  FaceMaskIconSolid,
  FaceMaskIconThin,
  FaceMehIconLight,
  FaceMehIconRegular,
  FaceMehIconSolid,
  FaceMehIconThin,
  FaceMehBlankIconLight,
  FaceMehBlankIconRegular,
  FaceMehBlankIconSolid,
  FaceMehBlankIconThin,
  FaceMeltingIconLight,
  FaceMeltingIconRegular,
  FaceMeltingIconSolid,
  FaceMeltingIconThin,
  FaceMonocleIconLight,
  FaceMonocleIconRegular,
  FaceMonocleIconSolid,
  FaceMonocleIconThin,
  FaceNauseatedIconLight,
  FaceNauseatedIconRegular,
  FaceNauseatedIconSolid,
  FaceNauseatedIconThin,
  FaceNoseSteamIconLight,
  FaceNoseSteamIconRegular,
  FaceNoseSteamIconSolid,
  FaceNoseSteamIconThin,
  FacePartyIconLight,
  FacePartyIconRegular,
  FacePartyIconSolid,
  FacePartyIconThin,
  FacePensiveIconLight,
  FacePensiveIconRegular,
  FacePensiveIconSolid,
  FacePensiveIconThin,
  FacePerseveringIconLight,
  FacePerseveringIconRegular,
  FacePerseveringIconSolid,
  FacePerseveringIconThin,
  FacePleadingIconLight,
  FacePleadingIconRegular,
  FacePleadingIconSolid,
  FacePleadingIconThin,
  FacePoutingIconLight,
  FacePoutingIconRegular,
  FacePoutingIconSolid,
  FacePoutingIconThin,
  FaceRaisedEyebrowIconLight,
  FaceRaisedEyebrowIconRegular,
  FaceRaisedEyebrowIconSolid,
  FaceRaisedEyebrowIconThin,
  FaceRelievedIconLight,
  FaceRelievedIconRegular,
  FaceRelievedIconSolid,
  FaceRelievedIconThin,
  FaceRollingEyesIconLight,
  FaceRollingEyesIconRegular,
  FaceRollingEyesIconSolid,
  FaceRollingEyesIconThin,
  FaceSadCryIconLight,
  FaceSadCryIconRegular,
  FaceSadCryIconSolid,
  FaceSadCryIconThin,
  FaceSadSweatIconLight,
  FaceSadSweatIconRegular,
  FaceSadSweatIconSolid,
  FaceSadSweatIconThin,
  FaceSadTearIconLight,
  FaceSadTearIconRegular,
  FaceSadTearIconSolid,
  FaceSadTearIconThin,
  FaceSalutingIconLight,
  FaceSalutingIconRegular,
  FaceSalutingIconSolid,
  FaceSalutingIconThin,
  FaceScreamIconLight,
  FaceScreamIconRegular,
  FaceScreamIconSolid,
  FaceScreamIconThin,
  FaceShakingIconLight,
  FaceShakingIconRegular,
  FaceShakingIconSolid,
  FaceShakingIconThin,
  FaceShakingHorizontalIconLight,
  FaceShakingHorizontalIconRegular,
  FaceShakingHorizontalIconSolid,
  FaceShakingHorizontalIconThin,
  FaceShakingVerticalIconLight,
  FaceShakingVerticalIconRegular,
  FaceShakingVerticalIconSolid,
  FaceShakingVerticalIconThin,
  FaceShushIconLight,
  FaceShushIconRegular,
  FaceShushIconSolid,
  FaceShushIconThin,
  FaceSleepingIconLight,
  FaceSleepingIconRegular,
  FaceSleepingIconSolid,
  FaceSleepingIconThin,
  FaceSleepyIconLight,
  FaceSleepyIconRegular,
  FaceSleepyIconSolid,
  FaceSleepyIconThin,
  FaceSmileIconLight,
  FaceSmileIconRegular,
  FaceSmileIconSolid,
  FaceSmileIconThin,
  FaceSmileBeamIconLight,
  FaceSmileBeamIconRegular,
  FaceSmileBeamIconSolid,
  FaceSmileBeamIconThin,
  FaceSmileHaloIconLight,
  FaceSmileHaloIconRegular,
  FaceSmileHaloIconSolid,
  FaceSmileHaloIconThin,
  FaceSmileHeartsIconLight,
  FaceSmileHeartsIconRegular,
  FaceSmileHeartsIconSolid,
  FaceSmileHeartsIconThin,
  FaceSmileHornsIconLight,
  FaceSmileHornsIconRegular,
  FaceSmileHornsIconSolid,
  FaceSmileHornsIconThin,
  FaceSmilePlusIconLight,
  FaceSmilePlusIconRegular,
  FaceSmilePlusIconSolid,
  FaceSmilePlusIconThin,
  FaceSmileRelaxedIconLight,
  FaceSmileRelaxedIconRegular,
  FaceSmileRelaxedIconSolid,
  FaceSmileRelaxedIconThin,
  FaceSmileTearIconLight,
  FaceSmileTearIconRegular,
  FaceSmileTearIconSolid,
  FaceSmileTearIconThin,
  FaceSmileTongueIconLight,
  FaceSmileTongueIconRegular,
  FaceSmileTongueIconSolid,
  FaceSmileTongueIconThin,
  FaceSmileUpsideDownIconLight,
  FaceSmileUpsideDownIconRegular,
  FaceSmileUpsideDownIconSolid,
  FaceSmileUpsideDownIconThin,
  FaceSmileWinkIconLight,
  FaceSmileWinkIconRegular,
  FaceSmileWinkIconSolid,
  FaceSmileWinkIconThin,
  FaceSmilingHandsIconLight,
  FaceSmilingHandsIconRegular,
  FaceSmilingHandsIconSolid,
  FaceSmilingHandsIconThin,
  FaceSmirkingIconLight,
  FaceSmirkingIconRegular,
  FaceSmirkingIconSolid,
  FaceSmirkingIconThin,
  FaceSpiralEyesIconLight,
  FaceSpiralEyesIconRegular,
  FaceSpiralEyesIconSolid,
  FaceSpiralEyesIconThin,
  FaceSunglassesIconLight,
  FaceSunglassesIconRegular,
  FaceSunglassesIconSolid,
  FaceSunglassesIconThin,
  FaceSurpriseIconLight,
  FaceSurpriseIconRegular,
  FaceSurpriseIconSolid,
  FaceSurpriseIconThin,
  FaceSwearIconLight,
  FaceSwearIconRegular,
  FaceSwearIconSolid,
  FaceSwearIconThin,
  FaceThermometerIconLight,
  FaceThermometerIconRegular,
  FaceThermometerIconSolid,
  FaceThermometerIconThin,
  FaceThinkingIconLight,
  FaceThinkingIconRegular,
  FaceThinkingIconSolid,
  FaceThinkingIconThin,
  FaceTiredIconLight,
  FaceTiredIconRegular,
  FaceTiredIconSolid,
  FaceTiredIconThin,
  FaceTissueIconLight,
  FaceTissueIconRegular,
  FaceTissueIconSolid,
  FaceTissueIconThin,
  FaceTongueMoneyIconLight,
  FaceTongueMoneyIconRegular,
  FaceTongueMoneyIconSolid,
  FaceTongueMoneyIconThin,
  FaceTongueSweatIconLight,
  FaceTongueSweatIconRegular,
  FaceTongueSweatIconSolid,
  FaceTongueSweatIconThin,
  FaceUnamusedIconLight,
  FaceUnamusedIconRegular,
  FaceUnamusedIconSolid,
  FaceUnamusedIconThin,
  FaceViewfinderIconLight,
  FaceViewfinderIconRegular,
  FaceViewfinderIconSolid,
  FaceViewfinderIconThin,
  FaceVomitIconLight,
  FaceVomitIconRegular,
  FaceVomitIconSolid,
  FaceVomitIconThin,
  FaceWearyIconLight,
  FaceWearyIconRegular,
  FaceWearyIconSolid,
  FaceWearyIconThin,
  FaceWoozyIconLight,
  FaceWoozyIconRegular,
  FaceWoozyIconSolid,
  FaceWoozyIconThin,
  FaceWorriedIconLight,
  FaceWorriedIconRegular,
  FaceWorriedIconSolid,
  FaceWorriedIconThin,
  FaceZanyIconLight,
  FaceZanyIconRegular,
  FaceZanyIconSolid,
  FaceZanyIconThin,
  FaceZipperIconLight,
  FaceZipperIconRegular,
  FaceZipperIconSolid,
  FaceZipperIconThin,
  FalafelIconLight,
  FalafelIconRegular,
  FalafelIconSolid,
  FalafelIconThin,
  FamilyIconLight,
  FamilyIconRegular,
  FamilyIconSolid,
  FamilyIconThin,
  FamilyDressIconLight,
  FamilyDressIconRegular,
  FamilyDressIconSolid,
  FamilyDressIconThin,
  FamilyPantsIconLight,
  FamilyPantsIconRegular,
  FamilyPantsIconSolid,
  FamilyPantsIconThin,
  FanIconLight,
  FanIconRegular,
  FanIconSolid,
  FanIconThin,
  FanTableIconLight,
  FanTableIconRegular,
  FanTableIconSolid,
  FanTableIconThin,
  FastForwardIconLight,
  FastForwardIconRegular,
  FastForwardIconSolid,
  FastForwardIconThin,
  FaucetIconLight,
  FaucetIconRegular,
  FaucetIconSolid,
  FaucetIconThin,
  FaucetDripIconLight,
  FaucetDripIconRegular,
  FaucetDripIconSolid,
  FaucetDripIconThin,
  FaxIconLight,
  FaxIconRegular,
  FaxIconSolid,
  FaxIconThin,
  FeatherIconLight,
  FeatherIconRegular,
  FeatherIconSolid,
  FeatherIconThin,
  FeatherAltIconLight,
  FeatherAltIconRegular,
  FeatherAltIconSolid,
  FeatherAltIconThin,
  FeedIconLight,
  FeedIconRegular,
  FeedIconSolid,
  FeedIconThin,
  FemaleIconLight,
  FemaleIconRegular,
  FemaleIconSolid,
  FemaleIconThin,
  FenceIconLight,
  FenceIconRegular,
  FenceIconSolid,
  FenceIconThin,
  FerrisWheelIconLight,
  FerrisWheelIconRegular,
  FerrisWheelIconSolid,
  FerrisWheelIconThin,
  FerryIconLight,
  FerryIconRegular,
  FerryIconSolid,
  FerryIconThin,
  FieldHockeyIconLight,
  FieldHockeyIconRegular,
  FieldHockeyIconSolid,
  FieldHockeyIconThin,
  FieldHockeyStickIconLight,
  FieldHockeyStickIconRegular,
  FieldHockeyStickIconSolid,
  FieldHockeyStickIconThin,
  FighterJetIconLight,
  FighterJetIconRegular,
  FighterJetIconSolid,
  FighterJetIconThin,
  FileIconLight,
  FileIconRegular,
  FileIconSolid,
  FileIconThin,
  FileAiffIconLight,
  FileAiffIconRegular,
  FileAiffIconSolid,
  FileAiffIconThin,
  FileAltIconLight,
  FileAltIconRegular,
  FileAltIconSolid,
  FileAltIconThin,
  FileArchiveIconLight,
  FileArchiveIconRegular,
  FileArchiveIconSolid,
  FileArchiveIconThin,
  FileArrowDownIconLight,
  FileArrowDownIconRegular,
  FileArrowDownIconSolid,
  FileArrowDownIconThin,
  FileArrowUpIconLight,
  FileArrowUpIconRegular,
  FileArrowUpIconSolid,
  FileArrowUpIconThin,
  FileAudioIconLight,
  FileAudioIconRegular,
  FileAudioIconSolid,
  FileAudioIconThin,
  FileAwardIconLight,
  FileAwardIconRegular,
  FileAwardIconSolid,
  FileAwardIconThin,
  FileBanIconLight,
  FileBanIconRegular,
  FileBanIconSolid,
  FileBanIconThin,
  FileBinaryIconLight,
  FileBinaryIconRegular,
  FileBinaryIconSolid,
  FileBinaryIconThin,
  FileBracketsCurlyIconLight,
  FileBracketsCurlyIconRegular,
  FileBracketsCurlyIconSolid,
  FileBracketsCurlyIconThin,
  FileCadIconLight,
  FileCadIconRegular,
  FileCadIconSolid,
  FileCadIconThin,
  FileCaretDownIconLight,
  FileCaretDownIconRegular,
  FileCaretDownIconSolid,
  FileCaretDownIconThin,
  FileCaretUpIconLight,
  FileCaretUpIconRegular,
  FileCaretUpIconSolid,
  FileCaretUpIconThin,
  FileChartColumnIconLight,
  FileChartColumnIconRegular,
  FileChartColumnIconSolid,
  FileChartColumnIconThin,
  FileChartPieIconLight,
  FileChartPieIconRegular,
  FileChartPieIconSolid,
  FileChartPieIconThin,
  FileCheckIconLight,
  FileCheckIconRegular,
  FileCheckIconSolid,
  FileCheckIconThin,
  FileCircleCheckIconLight,
  FileCircleCheckIconRegular,
  FileCircleCheckIconSolid,
  FileCircleCheckIconThin,
  FileCircleExclamationIconLight,
  FileCircleExclamationIconRegular,
  FileCircleExclamationIconSolid,
  FileCircleExclamationIconThin,
  FileCircleInfoIconLight,
  FileCircleInfoIconRegular,
  FileCircleInfoIconSolid,
  FileCircleInfoIconThin,
  FileCircleMinusIconLight,
  FileCircleMinusIconRegular,
  FileCircleMinusIconSolid,
  FileCircleMinusIconThin,
  FileCirclePlusIconLight,
  FileCirclePlusIconRegular,
  FileCirclePlusIconSolid,
  FileCirclePlusIconThin,
  FileCircleQuestionIconLight,
  FileCircleQuestionIconRegular,
  FileCircleQuestionIconSolid,
  FileCircleQuestionIconThin,
  FileCircleXmarkIconLight,
  FileCircleXmarkIconRegular,
  FileCircleXmarkIconSolid,
  FileCircleXmarkIconThin,
  FileClipboardIconLight,
  FileClipboardIconRegular,
  FileClipboardIconSolid,
  FileClipboardIconThin,
  FileCodeIconLight,
  FileCodeIconRegular,
  FileCodeIconSolid,
  FileCodeIconThin,
  FileContractIconLight,
  FileContractIconRegular,
  FileContractIconSolid,
  FileContractIconThin,
  FileCssIconLight,
  FileCssIconRegular,
  FileCssIconSolid,
  FileCssIconThin,
  FileCsvIconLight,
  FileCsvIconRegular,
  FileCsvIconSolid,
  FileCsvIconThin,
  FileDashedLineIconLight,
  FileDashedLineIconRegular,
  FileDashedLineIconSolid,
  FileDashedLineIconThin,
  FileDocIconLight,
  FileDocIconRegular,
  FileDocIconSolid,
  FileDocIconThin,
  FileEditIconLight,
  FileEditIconRegular,
  FileEditIconSolid,
  FileEditIconThin,
  FileEpsIconLight,
  FileEpsIconRegular,
  FileEpsIconSolid,
  FileEpsIconThin,
  FileExcelIconLight,
  FileExcelIconRegular,
  FileExcelIconSolid,
  FileExcelIconThin,
  FileExclamationIconLight,
  FileExclamationIconRegular,
  FileExclamationIconSolid,
  FileExclamationIconThin,
  FileFragmentIconLight,
  FileFragmentIconRegular,
  FileFragmentIconSolid,
  FileFragmentIconThin,
  FileGifIconLight,
  FileGifIconRegular,
  FileGifIconSolid,
  FileGifIconThin,
  FileHalfDashedIconLight,
  FileHalfDashedIconRegular,
  FileHalfDashedIconSolid,
  FileHalfDashedIconThin,
  FileHeartIconLight,
  FileHeartIconRegular,
  FileHeartIconSolid,
  FileHeartIconThin,
  FileHtmlIconLight,
  FileHtmlIconRegular,
  FileHtmlIconSolid,
  FileHtmlIconThin,
  FileIcnsIconLight,
  FileIcnsIconRegular,
  FileIcnsIconSolid,
  FileIcnsIconThin,
  FileImageIconLight,
  FileImageIconRegular,
  FileImageIconSolid,
  FileImageIconThin,
  FileInvoiceIconLight,
  FileInvoiceIconRegular,
  FileInvoiceIconSolid,
  FileInvoiceIconThin,
  FileInvoiceDollarIconLight,
  FileInvoiceDollarIconRegular,
  FileInvoiceDollarIconSolid,
  FileInvoiceDollarIconThin,
  FileJpgIconLight,
  FileJpgIconRegular,
  FileJpgIconSolid,
  FileJpgIconThin,
  FileJsIconLight,
  FileJsIconRegular,
  FileJsIconSolid,
  FileJsIconThin,
  FileLockIconLight,
  FileLockIconRegular,
  FileLockIconSolid,
  FileLockIconThin,
  FileMagnifyingGlassIconLight,
  FileMagnifyingGlassIconRegular,
  FileMagnifyingGlassIconSolid,
  FileMagnifyingGlassIconThin,
  FileMdIconLight,
  FileMdIconRegular,
  FileMdIconSolid,
  FileMdIconThin,
  FileMedicalIconLight,
  FileMedicalIconRegular,
  FileMedicalIconSolid,
  FileMedicalIconThin,
  FileMedicalAltIconLight,
  FileMedicalAltIconRegular,
  FileMedicalAltIconSolid,
  FileMedicalAltIconThin,
  FileMidiIconLight,
  FileMidiIconRegular,
  FileMidiIconSolid,
  FileMidiIconThin,
  FileMinusIconLight,
  FileMinusIconRegular,
  FileMinusIconSolid,
  FileMinusIconThin,
  FileMovIconLight,
  FileMovIconRegular,
  FileMovIconSolid,
  FileMovIconThin,
  FileMp3IconLight,
  FileMp3IconRegular,
  FileMp3IconSolid,
  FileMp3IconThin,
  FileMp4IconLight,
  FileMp4IconRegular,
  FileMp4IconSolid,
  FileMp4IconThin,
  FileMusicIconLight,
  FileMusicIconRegular,
  FileMusicIconSolid,
  FileMusicIconThin,
  FileOdfIconLight,
  FileOdfIconRegular,
  FileOdfIconSolid,
  FileOdfIconThin,
  FilePdfIconLight,
  FilePdfIconRegular,
  FilePdfIconSolid,
  FilePdfIconThin,
  FilePlusIconLight,
  FilePlusIconRegular,
  FilePlusIconSolid,
  FilePlusIconThin,
  FilePlusMinusIconLight,
  FilePlusMinusIconRegular,
  FilePlusMinusIconSolid,
  FilePlusMinusIconThin,
  FilePngIconLight,
  FilePngIconRegular,
  FilePngIconSolid,
  FilePngIconThin,
  FilePowerpointIconLight,
  FilePowerpointIconRegular,
  FilePowerpointIconSolid,
  FilePowerpointIconThin,
  FilePptIconLight,
  FilePptIconRegular,
  FilePptIconSolid,
  FilePptIconThin,
  FilePrescriptionIconLight,
  FilePrescriptionIconRegular,
  FilePrescriptionIconSolid,
  FilePrescriptionIconThin,
  FileShieldIconLight,
  FileShieldIconRegular,
  FileShieldIconSolid,
  FileShieldIconThin,
  FileSignatureIconLight,
  FileSignatureIconRegular,
  FileSignatureIconSolid,
  FileSignatureIconThin,
  FileSlashIconLight,
  FileSlashIconRegular,
  FileSlashIconSolid,
  FileSlashIconThin,
  FileSpreadsheetIconLight,
  FileSpreadsheetIconRegular,
  FileSpreadsheetIconSolid,
  FileSpreadsheetIconThin,
  FileSvgIconLight,
  FileSvgIconRegular,
  FileSvgIconSolid,
  FileSvgIconThin,
  FileTexIconLight,
  FileTexIconRegular,
  FileTexIconSolid,
  FileTexIconThin,
  FileTimesIconLight,
  FileTimesIconRegular,
  FileTimesIconSolid,
  FileTimesIconThin,
  FileTxtIconLight,
  FileTxtIconRegular,
  FileTxtIconSolid,
  FileTxtIconThin,
  FileUserIconLight,
  FileUserIconRegular,
  FileUserIconSolid,
  FileUserIconThin,
  FileVectorIconLight,
  FileVectorIconRegular,
  FileVectorIconSolid,
  FileVectorIconThin,
  FileVideoIconLight,
  FileVideoIconRegular,
  FileVideoIconSolid,
  FileVideoIconThin,
  FileWavIconLight,
  FileWavIconRegular,
  FileWavIconSolid,
  FileWavIconThin,
  FileWordIconLight,
  FileWordIconRegular,
  FileWordIconSolid,
  FileWordIconThin,
  FileXlsIconLight,
  FileXlsIconRegular,
  FileXlsIconSolid,
  FileXlsIconThin,
  FileXmlIconLight,
  FileXmlIconRegular,
  FileXmlIconSolid,
  FileXmlIconThin,
  FileZipIconLight,
  FileZipIconRegular,
  FileZipIconSolid,
  FileZipIconThin,
  FilesIconLight,
  FilesIconRegular,
  FilesIconSolid,
  FilesIconThin,
  FilesMedicalIconLight,
  FilesMedicalIconRegular,
  FilesMedicalIconSolid,
  FilesMedicalIconThin,
  FillIconLight,
  FillIconRegular,
  FillIconSolid,
  FillIconThin,
  FillDripIconLight,
  FillDripIconRegular,
  FillDripIconSolid,
  FillDripIconThin,
  FilmIconLight,
  FilmIconRegular,
  FilmIconSolid,
  FilmIconThin,
  FilmCanisterIconLight,
  FilmCanisterIconRegular,
  FilmCanisterIconSolid,
  FilmCanisterIconThin,
  FilmMusicIconLight,
  FilmMusicIconRegular,
  FilmMusicIconSolid,
  FilmMusicIconThin,
  FilmSlashIconLight,
  FilmSlashIconRegular,
  FilmSlashIconSolid,
  FilmSlashIconThin,
  FilmStackIconLight,
  FilmStackIconRegular,
  FilmStackIconSolid,
  FilmStackIconThin,
  FilmsIconLight,
  FilmsIconRegular,
  FilmsIconSolid,
  FilmsIconThin,
  FilterIconLight,
  FilterIconRegular,
  FilterIconSolid,
  FilterIconThin,
  FilterCircleDollarIconLight,
  FilterCircleDollarIconRegular,
  FilterCircleDollarIconSolid,
  FilterCircleDollarIconThin,
  FilterCircleXmarkIconLight,
  FilterCircleXmarkIconRegular,
  FilterCircleXmarkIconSolid,
  FilterCircleXmarkIconThin,
  FilterListIconLight,
  FilterListIconRegular,
  FilterListIconSolid,
  FilterListIconThin,
  FilterSlashIconLight,
  FilterSlashIconRegular,
  FilterSlashIconSolid,
  FilterSlashIconThin,
  FiltersIconLight,
  FiltersIconRegular,
  FiltersIconSolid,
  FiltersIconThin,
  FingerprintIconLight,
  FingerprintIconRegular,
  FingerprintIconSolid,
  FingerprintIconThin,
  FireIconLight,
  FireIconRegular,
  FireIconSolid,
  FireIconThin,
  FireAltIconLight,
  FireAltIconRegular,
  FireAltIconSolid,
  FireAltIconThin,
  FireBurnerIconLight,
  FireBurnerIconRegular,
  FireBurnerIconSolid,
  FireBurnerIconThin,
  FireExtinguisherIconLight,
  FireExtinguisherIconRegular,
  FireExtinguisherIconSolid,
  FireExtinguisherIconThin,
  FireFlameIconLight,
  FireFlameIconRegular,
  FireFlameIconSolid,
  FireFlameIconThin,
  FireHydrantIconLight,
  FireHydrantIconRegular,
  FireHydrantIconSolid,
  FireHydrantIconThin,
  FireSmokeIconLight,
  FireSmokeIconRegular,
  FireSmokeIconSolid,
  FireSmokeIconThin,
  FireplaceIconLight,
  FireplaceIconRegular,
  FireplaceIconSolid,
  FireplaceIconThin,
  FirstAidIconLight,
  FirstAidIconRegular,
  FirstAidIconSolid,
  FirstAidIconThin,
  FishIconLight,
  FishIconRegular,
  FishIconSolid,
  FishIconThin,
  FishBonesIconLight,
  FishBonesIconRegular,
  FishBonesIconSolid,
  FishBonesIconThin,
  FishCookedIconLight,
  FishCookedIconRegular,
  FishCookedIconSolid,
  FishCookedIconThin,
  FishFinsIconLight,
  FishFinsIconRegular,
  FishFinsIconSolid,
  FishFinsIconThin,
  FishingRodIconLight,
  FishingRodIconRegular,
  FishingRodIconSolid,
  FishingRodIconThin,
  FistRaisedIconLight,
  FistRaisedIconRegular,
  FistRaisedIconSolid,
  FistRaisedIconThin,
  FlagIconLight,
  FlagIconRegular,
  FlagIconSolid,
  FlagIconThin,
  FlagAltIconLight,
  FlagAltIconRegular,
  FlagAltIconSolid,
  FlagAltIconThin,
  FlagCheckeredIconLight,
  FlagCheckeredIconRegular,
  FlagCheckeredIconSolid,
  FlagCheckeredIconThin,
  FlagPennantIconLight,
  FlagPennantIconRegular,
  FlagPennantIconSolid,
  FlagPennantIconThin,
  FlagUsaIconLight,
  FlagUsaIconRegular,
  FlagUsaIconSolid,
  FlagUsaIconThin,
  FlashlightIconLight,
  FlashlightIconRegular,
  FlashlightIconSolid,
  FlashlightIconThin,
  FlaskIconLight,
  FlaskIconRegular,
  FlaskIconSolid,
  FlaskIconThin,
  FlaskGearIconLight,
  FlaskGearIconRegular,
  FlaskGearIconSolid,
  FlaskGearIconThin,
  FlaskPoisonIconLight,
  FlaskPoisonIconRegular,
  FlaskPoisonIconSolid,
  FlaskPoisonIconThin,
  FlaskPotionIconLight,
  FlaskPotionIconRegular,
  FlaskPotionIconSolid,
  FlaskPotionIconThin,
  FlaskVialIconLight,
  FlaskVialIconRegular,
  FlaskVialIconSolid,
  FlaskVialIconThin,
  FlatbreadIconLight,
  FlatbreadIconRegular,
  FlatbreadIconSolid,
  FlatbreadIconThin,
  FlatbreadStuffedIconLight,
  FlatbreadStuffedIconRegular,
  FlatbreadStuffedIconSolid,
  FlatbreadStuffedIconThin,
  FloppyDiskIconLight,
  FloppyDiskIconRegular,
  FloppyDiskIconSolid,
  FloppyDiskIconThin,
  FloppyDiskCircleArrowRightIconLight,
  FloppyDiskCircleArrowRightIconRegular,
  FloppyDiskCircleArrowRightIconSolid,
  FloppyDiskCircleArrowRightIconThin,
  FloppyDiskCircleXmarkIconLight,
  FloppyDiskCircleXmarkIconRegular,
  FloppyDiskCircleXmarkIconSolid,
  FloppyDiskCircleXmarkIconThin,
  FloppyDiskPenIconLight,
  FloppyDiskPenIconRegular,
  FloppyDiskPenIconSolid,
  FloppyDiskPenIconThin,
  FloppyDisksIconLight,
  FloppyDisksIconRegular,
  FloppyDisksIconSolid,
  FloppyDisksIconThin,
  FlorinSignIconLight,
  FlorinSignIconRegular,
  FlorinSignIconSolid,
  FlorinSignIconThin,
  FlowerIconLight,
  FlowerIconRegular,
  FlowerIconSolid,
  FlowerIconThin,
  FlowerDaffodilIconLight,
  FlowerDaffodilIconRegular,
  FlowerDaffodilIconSolid,
  FlowerDaffodilIconThin,
  FlowerTulipIconLight,
  FlowerTulipIconRegular,
  FlowerTulipIconSolid,
  FlowerTulipIconThin,
  FluteIconLight,
  FluteIconRegular,
  FluteIconSolid,
  FluteIconThin,
  FluxCapacitorIconLight,
  FluxCapacitorIconRegular,
  FluxCapacitorIconSolid,
  FluxCapacitorIconThin,
  FlyingDiscIconLight,
  FlyingDiscIconRegular,
  FlyingDiscIconSolid,
  FlyingDiscIconThin,
  FolderIconLight,
  FolderIconRegular,
  FolderIconSolid,
  FolderIconThin,
  FolderArrowDownIconLight,
  FolderArrowDownIconRegular,
  FolderArrowDownIconSolid,
  FolderArrowDownIconThin,
  FolderArrowLeftIconLight,
  FolderArrowLeftIconRegular,
  FolderArrowLeftIconSolid,
  FolderArrowLeftIconThin,
  FolderArrowRightIconLight,
  FolderArrowRightIconRegular,
  FolderArrowRightIconSolid,
  FolderArrowRightIconThin,
  FolderArrowUpIconLight,
  FolderArrowUpIconRegular,
  FolderArrowUpIconSolid,
  FolderArrowUpIconThin,
  FolderBookmarkIconLight,
  FolderBookmarkIconRegular,
  FolderBookmarkIconSolid,
  FolderBookmarkIconThin,
  FolderCheckIconLight,
  FolderCheckIconRegular,
  FolderCheckIconSolid,
  FolderCheckIconThin,
  FolderClosedIconLight,
  FolderClosedIconRegular,
  FolderClosedIconSolid,
  FolderClosedIconThin,
  FolderCogIconLight,
  FolderCogIconRegular,
  FolderCogIconSolid,
  FolderCogIconThin,
  FolderGridIconLight,
  FolderGridIconRegular,
  FolderGridIconSolid,
  FolderGridIconThin,
  FolderHeartIconLight,
  FolderHeartIconRegular,
  FolderHeartIconSolid,
  FolderHeartIconThin,
  FolderImageIconLight,
  FolderImageIconRegular,
  FolderImageIconSolid,
  FolderImageIconThin,
  FolderMagnifyingGlassIconLight,
  FolderMagnifyingGlassIconRegular,
  FolderMagnifyingGlassIconSolid,
  FolderMagnifyingGlassIconThin,
  FolderMedicalIconLight,
  FolderMedicalIconRegular,
  FolderMedicalIconSolid,
  FolderMedicalIconThin,
  FolderMinusIconLight,
  FolderMinusIconRegular,
  FolderMinusIconSolid,
  FolderMinusIconThin,
  FolderMusicIconLight,
  FolderMusicIconRegular,
  FolderMusicIconSolid,
  FolderMusicIconThin,
  FolderOpenIconLight,
  FolderOpenIconRegular,
  FolderOpenIconSolid,
  FolderOpenIconThin,
  FolderPlusIconLight,
  FolderPlusIconRegular,
  FolderPlusIconSolid,
  FolderPlusIconThin,
  FolderTimesIconLight,
  FolderTimesIconRegular,
  FolderTimesIconSolid,
  FolderTimesIconThin,
  FolderTreeIconLight,
  FolderTreeIconRegular,
  FolderTreeIconSolid,
  FolderTreeIconThin,
  FolderUserIconLight,
  FolderUserIconRegular,
  FolderUserIconSolid,
  FolderUserIconThin,
  FoldersIconLight,
  FoldersIconRegular,
  FoldersIconSolid,
  FoldersIconThin,
  FonduePotIconLight,
  FonduePotIconRegular,
  FonduePotIconSolid,
  FonduePotIconThin,
  FontIconLight,
  FontIconRegular,
  FontIconSolid,
  FontIconThin,
  FontCaseIconLight,
  FontCaseIconRegular,
  FontCaseIconSolid,
  FontCaseIconThin,
  FootWingIconLight,
  FootWingIconRegular,
  FootWingIconSolid,
  FootWingIconThin,
  FootballIconLight,
  FootballIconRegular,
  FootballIconSolid,
  FootballIconThin,
  FootballHelmetIconLight,
  FootballHelmetIconRegular,
  FootballHelmetIconSolid,
  FootballHelmetIconThin,
  ForkIconLight,
  ForkIconRegular,
  ForkIconSolid,
  ForkIconThin,
  ForkKnifeIconLight,
  ForkKnifeIconRegular,
  ForkKnifeIconSolid,
  ForkKnifeIconThin,
  ForkliftIconLight,
  ForkliftIconRegular,
  ForkliftIconSolid,
  ForkliftIconThin,
  FortIconLight,
  FortIconRegular,
  FortIconSolid,
  FortIconThin,
  ForwardIconLight,
  ForwardIconRegular,
  ForwardIconSolid,
  ForwardIconThin,
  ForwardStepIconLight,
  ForwardStepIconRegular,
  ForwardStepIconSolid,
  ForwardStepIconThin,
  FragileIconLight,
  FragileIconRegular,
  FragileIconSolid,
  FragileIconThin,
  FrameIconLight,
  FrameIconRegular,
  FrameIconSolid,
  FrameIconThin,
  FrancSignIconLight,
  FrancSignIconRegular,
  FrancSignIconSolid,
  FrancSignIconThin,
  FrenchFriesIconLight,
  FrenchFriesIconRegular,
  FrenchFriesIconSolid,
  FrenchFriesIconThin,
  FrogIconLight,
  FrogIconRegular,
  FrogIconSolid,
  FrogIconThin,
  FrostyHeadIconLight,
  FrostyHeadIconRegular,
  FrostyHeadIconSolid,
  FrostyHeadIconThin,
  FunctionIconLight,
  FunctionIconRegular,
  FunctionIconSolid,
  FunctionIconThin,
  FutbolIconLight,
  FutbolIconRegular,
  FutbolIconSolid,
  FutbolIconThin,
} from "../../../icons/static/classic/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FVariants = {
  "light": FIconLight,
  "regular": FIconRegular,
  "solid": FIconSolid,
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
  "light": FaceAngryHornsIconLight,
  "regular": FaceAngryHornsIconRegular,
  "solid": FaceAngryHornsIconSolid,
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
  "light": FaceAnguishedIconLight,
  "regular": FaceAnguishedIconRegular,
  "solid": FaceAnguishedIconSolid,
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
  "light": FaceAnxiousSweatIconLight,
  "regular": FaceAnxiousSweatIconRegular,
  "solid": FaceAnxiousSweatIconSolid,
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
  "light": FaceAstonishedIconLight,
  "regular": FaceAstonishedIconRegular,
  "solid": FaceAstonishedIconSolid,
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
  "light": FaceAwesomeIconLight,
  "regular": FaceAwesomeIconRegular,
  "solid": FaceAwesomeIconSolid,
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
  "light": FaceBeamHandOverMouthIconLight,
  "regular": FaceBeamHandOverMouthIconRegular,
  "solid": FaceBeamHandOverMouthIconSolid,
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
  "light": FaceCloudsIconLight,
  "regular": FaceCloudsIconRegular,
  "solid": FaceCloudsIconSolid,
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
  "light": FaceConfoundedIconLight,
  "regular": FaceConfoundedIconRegular,
  "solid": FaceConfoundedIconSolid,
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
  "light": FaceConfusedIconLight,
  "regular": FaceConfusedIconRegular,
  "solid": FaceConfusedIconSolid,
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
  "light": FaceCowboyHatIconLight,
  "regular": FaceCowboyHatIconRegular,
  "solid": FaceCowboyHatIconSolid,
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
  "light": FaceDiagonalMouthIconLight,
  "regular": FaceDiagonalMouthIconRegular,
  "solid": FaceDiagonalMouthIconSolid,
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
  "light": FaceDisappointedIconLight,
  "regular": FaceDisappointedIconRegular,
  "solid": FaceDisappointedIconSolid,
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
  "light": FaceDisguiseIconLight,
  "regular": FaceDisguiseIconRegular,
  "solid": FaceDisguiseIconSolid,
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
  "light": FaceDottedIconLight,
  "regular": FaceDottedIconRegular,
  "solid": FaceDottedIconSolid,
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
  "light": FaceDowncastSweatIconLight,
  "regular": FaceDowncastSweatIconRegular,
  "solid": FaceDowncastSweatIconSolid,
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
  "light": FaceDroolingIconLight,
  "regular": FaceDroolingIconRegular,
  "solid": FaceDroolingIconSolid,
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
  "light": FaceExhalingIconLight,
  "regular": FaceExhalingIconRegular,
  "solid": FaceExhalingIconSolid,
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
  "light": FaceExpressionlessIconLight,
  "regular": FaceExpressionlessIconRegular,
  "solid": FaceExpressionlessIconSolid,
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
  "light": FaceEyesXmarksIconLight,
  "regular": FaceEyesXmarksIconRegular,
  "solid": FaceEyesXmarksIconSolid,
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
  "light": FaceFearfulIconLight,
  "regular": FaceFearfulIconRegular,
  "solid": FaceFearfulIconSolid,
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
  "light": FaceFlushedIconLight,
  "regular": FaceFlushedIconRegular,
  "solid": FaceFlushedIconSolid,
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
  "light": FaceFrownIconLight,
  "regular": FaceFrownIconRegular,
  "solid": FaceFrownIconSolid,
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
  "light": FaceFrownOpenIconLight,
  "regular": FaceFrownOpenIconRegular,
  "solid": FaceFrownOpenIconSolid,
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
  "light": FaceFrownSlightIconLight,
  "regular": FaceFrownSlightIconRegular,
  "solid": FaceFrownSlightIconSolid,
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
  "light": FaceGlassesIconLight,
  "regular": FaceGlassesIconRegular,
  "solid": FaceGlassesIconSolid,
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
  "light": FaceGrimaceIconLight,
  "regular": FaceGrimaceIconRegular,
  "solid": FaceGrimaceIconSolid,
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
  "light": FaceGrinIconLight,
  "regular": FaceGrinIconRegular,
  "solid": FaceGrinIconSolid,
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
  "light": FaceGrinBeamIconLight,
  "regular": FaceGrinBeamIconRegular,
  "solid": FaceGrinBeamIconSolid,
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
  "light": FaceGrinBeamSweatIconLight,
  "regular": FaceGrinBeamSweatIconRegular,
  "solid": FaceGrinBeamSweatIconSolid,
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
  "light": FaceGrinHeartsIconLight,
  "regular": FaceGrinHeartsIconRegular,
  "solid": FaceGrinHeartsIconSolid,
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
  "light": FaceGrinSquintIconLight,
  "regular": FaceGrinSquintIconRegular,
  "solid": FaceGrinSquintIconSolid,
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
  "light": FaceGrinSquintTearsIconLight,
  "regular": FaceGrinSquintTearsIconRegular,
  "solid": FaceGrinSquintTearsIconSolid,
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
  "light": FaceGrinStarsIconLight,
  "regular": FaceGrinStarsIconRegular,
  "solid": FaceGrinStarsIconSolid,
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
  "light": FaceGrinTearsIconLight,
  "regular": FaceGrinTearsIconRegular,
  "solid": FaceGrinTearsIconSolid,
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
  "light": FaceGrinTongueIconLight,
  "regular": FaceGrinTongueIconRegular,
  "solid": FaceGrinTongueIconSolid,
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
  "light": FaceGrinTongueSquintIconLight,
  "regular": FaceGrinTongueSquintIconRegular,
  "solid": FaceGrinTongueSquintIconSolid,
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
  "light": FaceGrinTongueWinkIconLight,
  "regular": FaceGrinTongueWinkIconRegular,
  "solid": FaceGrinTongueWinkIconSolid,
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
  "light": FaceGrinWideIconLight,
  "regular": FaceGrinWideIconRegular,
  "solid": FaceGrinWideIconSolid,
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
  "light": FaceGrinWinkIconLight,
  "regular": FaceGrinWinkIconRegular,
  "solid": FaceGrinWinkIconSolid,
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
  "light": FaceHandOverMouthIconLight,
  "regular": FaceHandOverMouthIconRegular,
  "solid": FaceHandOverMouthIconSolid,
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
  "light": FaceHandPeekingIconLight,
  "regular": FaceHandPeekingIconRegular,
  "solid": FaceHandPeekingIconSolid,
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
  "light": FaceHandYawnIconLight,
  "regular": FaceHandYawnIconRegular,
  "solid": FaceHandYawnIconSolid,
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
  "light": FaceHeadBandageIconLight,
  "regular": FaceHeadBandageIconRegular,
  "solid": FaceHeadBandageIconSolid,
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
  "light": FaceHoldingBackTearsIconLight,
  "regular": FaceHoldingBackTearsIconRegular,
  "solid": FaceHoldingBackTearsIconSolid,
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
  "light": FaceHushedIconLight,
  "regular": FaceHushedIconRegular,
  "solid": FaceHushedIconSolid,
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
  "light": FaceIciclesIconLight,
  "regular": FaceIciclesIconRegular,
  "solid": FaceIciclesIconSolid,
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
  "light": FaceKissIconLight,
  "regular": FaceKissIconRegular,
  "solid": FaceKissIconSolid,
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
  "light": FaceKissBeamIconLight,
  "regular": FaceKissBeamIconRegular,
  "solid": FaceKissBeamIconSolid,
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
  "light": FaceKissClosedEyesIconLight,
  "regular": FaceKissClosedEyesIconRegular,
  "solid": FaceKissClosedEyesIconSolid,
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
  "light": FaceKissWinkHeartIconLight,
  "regular": FaceKissWinkHeartIconRegular,
  "solid": FaceKissWinkHeartIconSolid,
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
  "light": FaceLaughIconLight,
  "regular": FaceLaughIconRegular,
  "solid": FaceLaughIconSolid,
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
  "light": FaceLaughBeamIconLight,
  "regular": FaceLaughBeamIconRegular,
  "solid": FaceLaughBeamIconSolid,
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
  "light": FaceLaughSquintIconLight,
  "regular": FaceLaughSquintIconRegular,
  "solid": FaceLaughSquintIconSolid,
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
  "light": FaceLaughWinkIconLight,
  "regular": FaceLaughWinkIconRegular,
  "solid": FaceLaughWinkIconSolid,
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
  "light": FaceLyingIconLight,
  "regular": FaceLyingIconRegular,
  "solid": FaceLyingIconSolid,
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
  "light": FaceMaskIconLight,
  "regular": FaceMaskIconRegular,
  "solid": FaceMaskIconSolid,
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
  "light": FaceMehIconLight,
  "regular": FaceMehIconRegular,
  "solid": FaceMehIconSolid,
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
  "light": FaceMehBlankIconLight,
  "regular": FaceMehBlankIconRegular,
  "solid": FaceMehBlankIconSolid,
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
  "light": FaceMeltingIconLight,
  "regular": FaceMeltingIconRegular,
  "solid": FaceMeltingIconSolid,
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
  "light": FaceMonocleIconLight,
  "regular": FaceMonocleIconRegular,
  "solid": FaceMonocleIconSolid,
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
  "light": FaceNauseatedIconLight,
  "regular": FaceNauseatedIconRegular,
  "solid": FaceNauseatedIconSolid,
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
  "light": FaceNoseSteamIconLight,
  "regular": FaceNoseSteamIconRegular,
  "solid": FaceNoseSteamIconSolid,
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
  "light": FacePartyIconLight,
  "regular": FacePartyIconRegular,
  "solid": FacePartyIconSolid,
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
  "light": FacePensiveIconLight,
  "regular": FacePensiveIconRegular,
  "solid": FacePensiveIconSolid,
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
  "light": FacePerseveringIconLight,
  "regular": FacePerseveringIconRegular,
  "solid": FacePerseveringIconSolid,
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
  "light": FacePleadingIconLight,
  "regular": FacePleadingIconRegular,
  "solid": FacePleadingIconSolid,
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
  "light": FacePoutingIconLight,
  "regular": FacePoutingIconRegular,
  "solid": FacePoutingIconSolid,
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
  "light": FaceRaisedEyebrowIconLight,
  "regular": FaceRaisedEyebrowIconRegular,
  "solid": FaceRaisedEyebrowIconSolid,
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
  "light": FaceRelievedIconLight,
  "regular": FaceRelievedIconRegular,
  "solid": FaceRelievedIconSolid,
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
  "light": FaceRollingEyesIconLight,
  "regular": FaceRollingEyesIconRegular,
  "solid": FaceRollingEyesIconSolid,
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
  "light": FaceSadCryIconLight,
  "regular": FaceSadCryIconRegular,
  "solid": FaceSadCryIconSolid,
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
  "light": FaceSadSweatIconLight,
  "regular": FaceSadSweatIconRegular,
  "solid": FaceSadSweatIconSolid,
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
  "light": FaceSadTearIconLight,
  "regular": FaceSadTearIconRegular,
  "solid": FaceSadTearIconSolid,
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
  "light": FaceSalutingIconLight,
  "regular": FaceSalutingIconRegular,
  "solid": FaceSalutingIconSolid,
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
  "light": FaceScreamIconLight,
  "regular": FaceScreamIconRegular,
  "solid": FaceScreamIconSolid,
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
  "light": FaceShakingIconLight,
  "regular": FaceShakingIconRegular,
  "solid": FaceShakingIconSolid,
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
  "light": FaceShakingHorizontalIconLight,
  "regular": FaceShakingHorizontalIconRegular,
  "solid": FaceShakingHorizontalIconSolid,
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
  "light": FaceShakingVerticalIconLight,
  "regular": FaceShakingVerticalIconRegular,
  "solid": FaceShakingVerticalIconSolid,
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
  "light": FaceShushIconLight,
  "regular": FaceShushIconRegular,
  "solid": FaceShushIconSolid,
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
  "light": FaceSleepingIconLight,
  "regular": FaceSleepingIconRegular,
  "solid": FaceSleepingIconSolid,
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
  "light": FaceSleepyIconLight,
  "regular": FaceSleepyIconRegular,
  "solid": FaceSleepyIconSolid,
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
  "light": FaceSmileIconLight,
  "regular": FaceSmileIconRegular,
  "solid": FaceSmileIconSolid,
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
  "light": FaceSmileBeamIconLight,
  "regular": FaceSmileBeamIconRegular,
  "solid": FaceSmileBeamIconSolid,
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
  "light": FaceSmileHaloIconLight,
  "regular": FaceSmileHaloIconRegular,
  "solid": FaceSmileHaloIconSolid,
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
  "light": FaceSmileHeartsIconLight,
  "regular": FaceSmileHeartsIconRegular,
  "solid": FaceSmileHeartsIconSolid,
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
  "light": FaceSmileHornsIconLight,
  "regular": FaceSmileHornsIconRegular,
  "solid": FaceSmileHornsIconSolid,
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
  "light": FaceSmilePlusIconLight,
  "regular": FaceSmilePlusIconRegular,
  "solid": FaceSmilePlusIconSolid,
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
  "light": FaceSmileRelaxedIconLight,
  "regular": FaceSmileRelaxedIconRegular,
  "solid": FaceSmileRelaxedIconSolid,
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
  "light": FaceSmileTearIconLight,
  "regular": FaceSmileTearIconRegular,
  "solid": FaceSmileTearIconSolid,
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
  "light": FaceSmileTongueIconLight,
  "regular": FaceSmileTongueIconRegular,
  "solid": FaceSmileTongueIconSolid,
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
  "light": FaceSmileUpsideDownIconLight,
  "regular": FaceSmileUpsideDownIconRegular,
  "solid": FaceSmileUpsideDownIconSolid,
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
  "light": FaceSmileWinkIconLight,
  "regular": FaceSmileWinkIconRegular,
  "solid": FaceSmileWinkIconSolid,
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
  "light": FaceSmilingHandsIconLight,
  "regular": FaceSmilingHandsIconRegular,
  "solid": FaceSmilingHandsIconSolid,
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
  "light": FaceSmirkingIconLight,
  "regular": FaceSmirkingIconRegular,
  "solid": FaceSmirkingIconSolid,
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
  "light": FaceSpiralEyesIconLight,
  "regular": FaceSpiralEyesIconRegular,
  "solid": FaceSpiralEyesIconSolid,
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
  "light": FaceSunglassesIconLight,
  "regular": FaceSunglassesIconRegular,
  "solid": FaceSunglassesIconSolid,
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
  "light": FaceSurpriseIconLight,
  "regular": FaceSurpriseIconRegular,
  "solid": FaceSurpriseIconSolid,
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
  "light": FaceSwearIconLight,
  "regular": FaceSwearIconRegular,
  "solid": FaceSwearIconSolid,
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
  "light": FaceThermometerIconLight,
  "regular": FaceThermometerIconRegular,
  "solid": FaceThermometerIconSolid,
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
  "light": FaceThinkingIconLight,
  "regular": FaceThinkingIconRegular,
  "solid": FaceThinkingIconSolid,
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
  "light": FaceTiredIconLight,
  "regular": FaceTiredIconRegular,
  "solid": FaceTiredIconSolid,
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
  "light": FaceTissueIconLight,
  "regular": FaceTissueIconRegular,
  "solid": FaceTissueIconSolid,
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
  "light": FaceTongueMoneyIconLight,
  "regular": FaceTongueMoneyIconRegular,
  "solid": FaceTongueMoneyIconSolid,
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
  "light": FaceTongueSweatIconLight,
  "regular": FaceTongueSweatIconRegular,
  "solid": FaceTongueSweatIconSolid,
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
  "light": FaceUnamusedIconLight,
  "regular": FaceUnamusedIconRegular,
  "solid": FaceUnamusedIconSolid,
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
  "light": FaceViewfinderIconLight,
  "regular": FaceViewfinderIconRegular,
  "solid": FaceViewfinderIconSolid,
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
  "light": FaceVomitIconLight,
  "regular": FaceVomitIconRegular,
  "solid": FaceVomitIconSolid,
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
  "light": FaceWearyIconLight,
  "regular": FaceWearyIconRegular,
  "solid": FaceWearyIconSolid,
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
  "light": FaceWoozyIconLight,
  "regular": FaceWoozyIconRegular,
  "solid": FaceWoozyIconSolid,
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
  "light": FaceWorriedIconLight,
  "regular": FaceWorriedIconRegular,
  "solid": FaceWorriedIconSolid,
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
  "light": FaceZanyIconLight,
  "regular": FaceZanyIconRegular,
  "solid": FaceZanyIconSolid,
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
  "light": FaceZipperIconLight,
  "regular": FaceZipperIconRegular,
  "solid": FaceZipperIconSolid,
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
  "light": FalafelIconLight,
  "regular": FalafelIconRegular,
  "solid": FalafelIconSolid,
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
  "light": FamilyIconLight,
  "regular": FamilyIconRegular,
  "solid": FamilyIconSolid,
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
  "light": FamilyDressIconLight,
  "regular": FamilyDressIconRegular,
  "solid": FamilyDressIconSolid,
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
  "light": FamilyPantsIconLight,
  "regular": FamilyPantsIconRegular,
  "solid": FamilyPantsIconSolid,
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
  "light": FanIconLight,
  "regular": FanIconRegular,
  "solid": FanIconSolid,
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
  "light": FanTableIconLight,
  "regular": FanTableIconRegular,
  "solid": FanTableIconSolid,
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
  "light": FastForwardIconLight,
  "regular": FastForwardIconRegular,
  "solid": FastForwardIconSolid,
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
  "light": FaucetIconLight,
  "regular": FaucetIconRegular,
  "solid": FaucetIconSolid,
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
  "light": FaucetDripIconLight,
  "regular": FaucetDripIconRegular,
  "solid": FaucetDripIconSolid,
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
  "light": FaxIconLight,
  "regular": FaxIconRegular,
  "solid": FaxIconSolid,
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
  "light": FeatherIconLight,
  "regular": FeatherIconRegular,
  "solid": FeatherIconSolid,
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
  "light": FeatherAltIconLight,
  "regular": FeatherAltIconRegular,
  "solid": FeatherAltIconSolid,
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
  "light": FeedIconLight,
  "regular": FeedIconRegular,
  "solid": FeedIconSolid,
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
  "light": FemaleIconLight,
  "regular": FemaleIconRegular,
  "solid": FemaleIconSolid,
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
  "light": FenceIconLight,
  "regular": FenceIconRegular,
  "solid": FenceIconSolid,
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
  "light": FerrisWheelIconLight,
  "regular": FerrisWheelIconRegular,
  "solid": FerrisWheelIconSolid,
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
  "light": FerryIconLight,
  "regular": FerryIconRegular,
  "solid": FerryIconSolid,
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
  "light": FieldHockeyIconLight,
  "regular": FieldHockeyIconRegular,
  "solid": FieldHockeyIconSolid,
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
  "light": FieldHockeyStickIconLight,
  "regular": FieldHockeyStickIconRegular,
  "solid": FieldHockeyStickIconSolid,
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
  "light": FighterJetIconLight,
  "regular": FighterJetIconRegular,
  "solid": FighterJetIconSolid,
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
  "light": FileIconLight,
  "regular": FileIconRegular,
  "solid": FileIconSolid,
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
  "light": FileAiffIconLight,
  "regular": FileAiffIconRegular,
  "solid": FileAiffIconSolid,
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
  "light": FileAltIconLight,
  "regular": FileAltIconRegular,
  "solid": FileAltIconSolid,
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
  "light": FileArchiveIconLight,
  "regular": FileArchiveIconRegular,
  "solid": FileArchiveIconSolid,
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
  "light": FileArrowDownIconLight,
  "regular": FileArrowDownIconRegular,
  "solid": FileArrowDownIconSolid,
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
  "light": FileArrowUpIconLight,
  "regular": FileArrowUpIconRegular,
  "solid": FileArrowUpIconSolid,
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
  "light": FileAudioIconLight,
  "regular": FileAudioIconRegular,
  "solid": FileAudioIconSolid,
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
  "light": FileAwardIconLight,
  "regular": FileAwardIconRegular,
  "solid": FileAwardIconSolid,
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
  "light": FileBanIconLight,
  "regular": FileBanIconRegular,
  "solid": FileBanIconSolid,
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
  "light": FileBinaryIconLight,
  "regular": FileBinaryIconRegular,
  "solid": FileBinaryIconSolid,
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
  "light": FileBracketsCurlyIconLight,
  "regular": FileBracketsCurlyIconRegular,
  "solid": FileBracketsCurlyIconSolid,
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
  "light": FileCadIconLight,
  "regular": FileCadIconRegular,
  "solid": FileCadIconSolid,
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
  "light": FileCaretDownIconLight,
  "regular": FileCaretDownIconRegular,
  "solid": FileCaretDownIconSolid,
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
  "light": FileCaretUpIconLight,
  "regular": FileCaretUpIconRegular,
  "solid": FileCaretUpIconSolid,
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
  "light": FileChartColumnIconLight,
  "regular": FileChartColumnIconRegular,
  "solid": FileChartColumnIconSolid,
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
  "light": FileChartPieIconLight,
  "regular": FileChartPieIconRegular,
  "solid": FileChartPieIconSolid,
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
  "light": FileCheckIconLight,
  "regular": FileCheckIconRegular,
  "solid": FileCheckIconSolid,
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
  "light": FileCircleCheckIconLight,
  "regular": FileCircleCheckIconRegular,
  "solid": FileCircleCheckIconSolid,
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
  "light": FileCircleExclamationIconLight,
  "regular": FileCircleExclamationIconRegular,
  "solid": FileCircleExclamationIconSolid,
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
  "light": FileCircleInfoIconLight,
  "regular": FileCircleInfoIconRegular,
  "solid": FileCircleInfoIconSolid,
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
  "light": FileCircleMinusIconLight,
  "regular": FileCircleMinusIconRegular,
  "solid": FileCircleMinusIconSolid,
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
  "light": FileCirclePlusIconLight,
  "regular": FileCirclePlusIconRegular,
  "solid": FileCirclePlusIconSolid,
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
  "light": FileCircleQuestionIconLight,
  "regular": FileCircleQuestionIconRegular,
  "solid": FileCircleQuestionIconSolid,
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
  "light": FileCircleXmarkIconLight,
  "regular": FileCircleXmarkIconRegular,
  "solid": FileCircleXmarkIconSolid,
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
  "light": FileClipboardIconLight,
  "regular": FileClipboardIconRegular,
  "solid": FileClipboardIconSolid,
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
  "light": FileCodeIconLight,
  "regular": FileCodeIconRegular,
  "solid": FileCodeIconSolid,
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
  "light": FileContractIconLight,
  "regular": FileContractIconRegular,
  "solid": FileContractIconSolid,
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
  "light": FileCssIconLight,
  "regular": FileCssIconRegular,
  "solid": FileCssIconSolid,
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
  "light": FileCsvIconLight,
  "regular": FileCsvIconRegular,
  "solid": FileCsvIconSolid,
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
  "light": FileDashedLineIconLight,
  "regular": FileDashedLineIconRegular,
  "solid": FileDashedLineIconSolid,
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
  "light": FileDocIconLight,
  "regular": FileDocIconRegular,
  "solid": FileDocIconSolid,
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
  "light": FileEditIconLight,
  "regular": FileEditIconRegular,
  "solid": FileEditIconSolid,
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
  "light": FileEpsIconLight,
  "regular": FileEpsIconRegular,
  "solid": FileEpsIconSolid,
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
  "light": FileExcelIconLight,
  "regular": FileExcelIconRegular,
  "solid": FileExcelIconSolid,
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
  "light": FileExclamationIconLight,
  "regular": FileExclamationIconRegular,
  "solid": FileExclamationIconSolid,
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
  "light": FileFragmentIconLight,
  "regular": FileFragmentIconRegular,
  "solid": FileFragmentIconSolid,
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
  "light": FileGifIconLight,
  "regular": FileGifIconRegular,
  "solid": FileGifIconSolid,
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
  "light": FileHalfDashedIconLight,
  "regular": FileHalfDashedIconRegular,
  "solid": FileHalfDashedIconSolid,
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
  "light": FileHeartIconLight,
  "regular": FileHeartIconRegular,
  "solid": FileHeartIconSolid,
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
  "light": FileHtmlIconLight,
  "regular": FileHtmlIconRegular,
  "solid": FileHtmlIconSolid,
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
  "light": FileIcnsIconLight,
  "regular": FileIcnsIconRegular,
  "solid": FileIcnsIconSolid,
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
  "light": FileImageIconLight,
  "regular": FileImageIconRegular,
  "solid": FileImageIconSolid,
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
  "light": FileInvoiceIconLight,
  "regular": FileInvoiceIconRegular,
  "solid": FileInvoiceIconSolid,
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
  "light": FileInvoiceDollarIconLight,
  "regular": FileInvoiceDollarIconRegular,
  "solid": FileInvoiceDollarIconSolid,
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
  "light": FileJpgIconLight,
  "regular": FileJpgIconRegular,
  "solid": FileJpgIconSolid,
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
  "light": FileJsIconLight,
  "regular": FileJsIconRegular,
  "solid": FileJsIconSolid,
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
  "light": FileLockIconLight,
  "regular": FileLockIconRegular,
  "solid": FileLockIconSolid,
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
  "light": FileMagnifyingGlassIconLight,
  "regular": FileMagnifyingGlassIconRegular,
  "solid": FileMagnifyingGlassIconSolid,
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
  "light": FileMdIconLight,
  "regular": FileMdIconRegular,
  "solid": FileMdIconSolid,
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
  "light": FileMedicalIconLight,
  "regular": FileMedicalIconRegular,
  "solid": FileMedicalIconSolid,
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
  "light": FileMedicalAltIconLight,
  "regular": FileMedicalAltIconRegular,
  "solid": FileMedicalAltIconSolid,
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
  "light": FileMidiIconLight,
  "regular": FileMidiIconRegular,
  "solid": FileMidiIconSolid,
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
  "light": FileMinusIconLight,
  "regular": FileMinusIconRegular,
  "solid": FileMinusIconSolid,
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
  "light": FileMovIconLight,
  "regular": FileMovIconRegular,
  "solid": FileMovIconSolid,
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
  "light": FileMp3IconLight,
  "regular": FileMp3IconRegular,
  "solid": FileMp3IconSolid,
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
  "light": FileMp4IconLight,
  "regular": FileMp4IconRegular,
  "solid": FileMp4IconSolid,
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
  "light": FileMusicIconLight,
  "regular": FileMusicIconRegular,
  "solid": FileMusicIconSolid,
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
  "light": FileOdfIconLight,
  "regular": FileOdfIconRegular,
  "solid": FileOdfIconSolid,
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
  "light": FilePdfIconLight,
  "regular": FilePdfIconRegular,
  "solid": FilePdfIconSolid,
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
  "light": FilePlusIconLight,
  "regular": FilePlusIconRegular,
  "solid": FilePlusIconSolid,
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
  "light": FilePlusMinusIconLight,
  "regular": FilePlusMinusIconRegular,
  "solid": FilePlusMinusIconSolid,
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
  "light": FilePngIconLight,
  "regular": FilePngIconRegular,
  "solid": FilePngIconSolid,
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
  "light": FilePowerpointIconLight,
  "regular": FilePowerpointIconRegular,
  "solid": FilePowerpointIconSolid,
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
  "light": FilePptIconLight,
  "regular": FilePptIconRegular,
  "solid": FilePptIconSolid,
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
  "light": FilePrescriptionIconLight,
  "regular": FilePrescriptionIconRegular,
  "solid": FilePrescriptionIconSolid,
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
  "light": FileShieldIconLight,
  "regular": FileShieldIconRegular,
  "solid": FileShieldIconSolid,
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
  "light": FileSignatureIconLight,
  "regular": FileSignatureIconRegular,
  "solid": FileSignatureIconSolid,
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
  "light": FileSlashIconLight,
  "regular": FileSlashIconRegular,
  "solid": FileSlashIconSolid,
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
  "light": FileSpreadsheetIconLight,
  "regular": FileSpreadsheetIconRegular,
  "solid": FileSpreadsheetIconSolid,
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
  "light": FileSvgIconLight,
  "regular": FileSvgIconRegular,
  "solid": FileSvgIconSolid,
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
  "light": FileTexIconLight,
  "regular": FileTexIconRegular,
  "solid": FileTexIconSolid,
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
  "light": FileTimesIconLight,
  "regular": FileTimesIconRegular,
  "solid": FileTimesIconSolid,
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
  "light": FileTxtIconLight,
  "regular": FileTxtIconRegular,
  "solid": FileTxtIconSolid,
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
  "light": FileUserIconLight,
  "regular": FileUserIconRegular,
  "solid": FileUserIconSolid,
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
  "light": FileVectorIconLight,
  "regular": FileVectorIconRegular,
  "solid": FileVectorIconSolid,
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
  "light": FileVideoIconLight,
  "regular": FileVideoIconRegular,
  "solid": FileVideoIconSolid,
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
  "light": FileWavIconLight,
  "regular": FileWavIconRegular,
  "solid": FileWavIconSolid,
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
  "light": FileWordIconLight,
  "regular": FileWordIconRegular,
  "solid": FileWordIconSolid,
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
  "light": FileXlsIconLight,
  "regular": FileXlsIconRegular,
  "solid": FileXlsIconSolid,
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
  "light": FileXmlIconLight,
  "regular": FileXmlIconRegular,
  "solid": FileXmlIconSolid,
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
  "light": FileZipIconLight,
  "regular": FileZipIconRegular,
  "solid": FileZipIconSolid,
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
  "light": FilesIconLight,
  "regular": FilesIconRegular,
  "solid": FilesIconSolid,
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
  "light": FilesMedicalIconLight,
  "regular": FilesMedicalIconRegular,
  "solid": FilesMedicalIconSolid,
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
  "light": FillIconLight,
  "regular": FillIconRegular,
  "solid": FillIconSolid,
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
  "light": FillDripIconLight,
  "regular": FillDripIconRegular,
  "solid": FillDripIconSolid,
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
  "light": FilmIconLight,
  "regular": FilmIconRegular,
  "solid": FilmIconSolid,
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
  "light": FilmCanisterIconLight,
  "regular": FilmCanisterIconRegular,
  "solid": FilmCanisterIconSolid,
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
  "light": FilmMusicIconLight,
  "regular": FilmMusicIconRegular,
  "solid": FilmMusicIconSolid,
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
  "light": FilmSlashIconLight,
  "regular": FilmSlashIconRegular,
  "solid": FilmSlashIconSolid,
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
  "light": FilmStackIconLight,
  "regular": FilmStackIconRegular,
  "solid": FilmStackIconSolid,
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
  "light": FilmsIconLight,
  "regular": FilmsIconRegular,
  "solid": FilmsIconSolid,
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
  "light": FilterIconLight,
  "regular": FilterIconRegular,
  "solid": FilterIconSolid,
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
  "light": FilterCircleDollarIconLight,
  "regular": FilterCircleDollarIconRegular,
  "solid": FilterCircleDollarIconSolid,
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
  "light": FilterCircleXmarkIconLight,
  "regular": FilterCircleXmarkIconRegular,
  "solid": FilterCircleXmarkIconSolid,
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
  "light": FilterListIconLight,
  "regular": FilterListIconRegular,
  "solid": FilterListIconSolid,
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
  "light": FilterSlashIconLight,
  "regular": FilterSlashIconRegular,
  "solid": FilterSlashIconSolid,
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
  "light": FiltersIconLight,
  "regular": FiltersIconRegular,
  "solid": FiltersIconSolid,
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
  "light": FingerprintIconLight,
  "regular": FingerprintIconRegular,
  "solid": FingerprintIconSolid,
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
  "light": FireIconLight,
  "regular": FireIconRegular,
  "solid": FireIconSolid,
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
  "light": FireAltIconLight,
  "regular": FireAltIconRegular,
  "solid": FireAltIconSolid,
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
  "light": FireBurnerIconLight,
  "regular": FireBurnerIconRegular,
  "solid": FireBurnerIconSolid,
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
  "light": FireExtinguisherIconLight,
  "regular": FireExtinguisherIconRegular,
  "solid": FireExtinguisherIconSolid,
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
  "light": FireFlameIconLight,
  "regular": FireFlameIconRegular,
  "solid": FireFlameIconSolid,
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
  "light": FireHydrantIconLight,
  "regular": FireHydrantIconRegular,
  "solid": FireHydrantIconSolid,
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
  "light": FireSmokeIconLight,
  "regular": FireSmokeIconRegular,
  "solid": FireSmokeIconSolid,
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
  "light": FireplaceIconLight,
  "regular": FireplaceIconRegular,
  "solid": FireplaceIconSolid,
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
  "light": FirstAidIconLight,
  "regular": FirstAidIconRegular,
  "solid": FirstAidIconSolid,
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
  "light": FishIconLight,
  "regular": FishIconRegular,
  "solid": FishIconSolid,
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
  "light": FishBonesIconLight,
  "regular": FishBonesIconRegular,
  "solid": FishBonesIconSolid,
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
  "light": FishCookedIconLight,
  "regular": FishCookedIconRegular,
  "solid": FishCookedIconSolid,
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
  "light": FishFinsIconLight,
  "regular": FishFinsIconRegular,
  "solid": FishFinsIconSolid,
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
  "light": FishingRodIconLight,
  "regular": FishingRodIconRegular,
  "solid": FishingRodIconSolid,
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
  "light": FistRaisedIconLight,
  "regular": FistRaisedIconRegular,
  "solid": FistRaisedIconSolid,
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
  "light": FlagIconLight,
  "regular": FlagIconRegular,
  "solid": FlagIconSolid,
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
  "light": FlagAltIconLight,
  "regular": FlagAltIconRegular,
  "solid": FlagAltIconSolid,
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
  "light": FlagCheckeredIconLight,
  "regular": FlagCheckeredIconRegular,
  "solid": FlagCheckeredIconSolid,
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
  "light": FlagPennantIconLight,
  "regular": FlagPennantIconRegular,
  "solid": FlagPennantIconSolid,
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
  "light": FlagUsaIconLight,
  "regular": FlagUsaIconRegular,
  "solid": FlagUsaIconSolid,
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
  "light": FlashlightIconLight,
  "regular": FlashlightIconRegular,
  "solid": FlashlightIconSolid,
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
  "light": FlaskIconLight,
  "regular": FlaskIconRegular,
  "solid": FlaskIconSolid,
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
  "light": FlaskGearIconLight,
  "regular": FlaskGearIconRegular,
  "solid": FlaskGearIconSolid,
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
  "light": FlaskPoisonIconLight,
  "regular": FlaskPoisonIconRegular,
  "solid": FlaskPoisonIconSolid,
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
  "light": FlaskPotionIconLight,
  "regular": FlaskPotionIconRegular,
  "solid": FlaskPotionIconSolid,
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
  "light": FlaskVialIconLight,
  "regular": FlaskVialIconRegular,
  "solid": FlaskVialIconSolid,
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
  "light": FlatbreadIconLight,
  "regular": FlatbreadIconRegular,
  "solid": FlatbreadIconSolid,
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
  "light": FlatbreadStuffedIconLight,
  "regular": FlatbreadStuffedIconRegular,
  "solid": FlatbreadStuffedIconSolid,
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
  "light": FloppyDiskIconLight,
  "regular": FloppyDiskIconRegular,
  "solid": FloppyDiskIconSolid,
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
  "light": FloppyDiskCircleArrowRightIconLight,
  "regular": FloppyDiskCircleArrowRightIconRegular,
  "solid": FloppyDiskCircleArrowRightIconSolid,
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
  "light": FloppyDiskCircleXmarkIconLight,
  "regular": FloppyDiskCircleXmarkIconRegular,
  "solid": FloppyDiskCircleXmarkIconSolid,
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
  "light": FloppyDiskPenIconLight,
  "regular": FloppyDiskPenIconRegular,
  "solid": FloppyDiskPenIconSolid,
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
  "light": FloppyDisksIconLight,
  "regular": FloppyDisksIconRegular,
  "solid": FloppyDisksIconSolid,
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
  "light": FlorinSignIconLight,
  "regular": FlorinSignIconRegular,
  "solid": FlorinSignIconSolid,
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
  "light": FlowerIconLight,
  "regular": FlowerIconRegular,
  "solid": FlowerIconSolid,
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
  "light": FlowerDaffodilIconLight,
  "regular": FlowerDaffodilIconRegular,
  "solid": FlowerDaffodilIconSolid,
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
  "light": FlowerTulipIconLight,
  "regular": FlowerTulipIconRegular,
  "solid": FlowerTulipIconSolid,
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
  "light": FluteIconLight,
  "regular": FluteIconRegular,
  "solid": FluteIconSolid,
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
  "light": FluxCapacitorIconLight,
  "regular": FluxCapacitorIconRegular,
  "solid": FluxCapacitorIconSolid,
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
  "light": FlyingDiscIconLight,
  "regular": FlyingDiscIconRegular,
  "solid": FlyingDiscIconSolid,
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
  "solid": FolderIconSolid,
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
  "light": FolderArrowDownIconLight,
  "regular": FolderArrowDownIconRegular,
  "solid": FolderArrowDownIconSolid,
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
  "light": FolderArrowLeftIconLight,
  "regular": FolderArrowLeftIconRegular,
  "solid": FolderArrowLeftIconSolid,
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
  "light": FolderArrowRightIconLight,
  "regular": FolderArrowRightIconRegular,
  "solid": FolderArrowRightIconSolid,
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
  "light": FolderArrowUpIconLight,
  "regular": FolderArrowUpIconRegular,
  "solid": FolderArrowUpIconSolid,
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
  "light": FolderBookmarkIconLight,
  "regular": FolderBookmarkIconRegular,
  "solid": FolderBookmarkIconSolid,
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
  "light": FolderCheckIconLight,
  "regular": FolderCheckIconRegular,
  "solid": FolderCheckIconSolid,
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
  "light": FolderClosedIconLight,
  "regular": FolderClosedIconRegular,
  "solid": FolderClosedIconSolid,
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
  "light": FolderCogIconLight,
  "regular": FolderCogIconRegular,
  "solid": FolderCogIconSolid,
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
  "light": FolderGridIconLight,
  "regular": FolderGridIconRegular,
  "solid": FolderGridIconSolid,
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
  "light": FolderHeartIconLight,
  "regular": FolderHeartIconRegular,
  "solid": FolderHeartIconSolid,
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
  "light": FolderImageIconLight,
  "regular": FolderImageIconRegular,
  "solid": FolderImageIconSolid,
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
  "light": FolderMagnifyingGlassIconLight,
  "regular": FolderMagnifyingGlassIconRegular,
  "solid": FolderMagnifyingGlassIconSolid,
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
  "light": FolderMedicalIconLight,
  "regular": FolderMedicalIconRegular,
  "solid": FolderMedicalIconSolid,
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
  "light": FolderMinusIconLight,
  "regular": FolderMinusIconRegular,
  "solid": FolderMinusIconSolid,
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
  "light": FolderMusicIconLight,
  "regular": FolderMusicIconRegular,
  "solid": FolderMusicIconSolid,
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
  "light": FolderOpenIconLight,
  "regular": FolderOpenIconRegular,
  "solid": FolderOpenIconSolid,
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
  "light": FolderPlusIconLight,
  "regular": FolderPlusIconRegular,
  "solid": FolderPlusIconSolid,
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
  "light": FolderTimesIconLight,
  "regular": FolderTimesIconRegular,
  "solid": FolderTimesIconSolid,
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
  "light": FolderTreeIconLight,
  "regular": FolderTreeIconRegular,
  "solid": FolderTreeIconSolid,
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
  "light": FolderUserIconLight,
  "regular": FolderUserIconRegular,
  "solid": FolderUserIconSolid,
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
  "light": FoldersIconLight,
  "regular": FoldersIconRegular,
  "solid": FoldersIconSolid,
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
  "light": FonduePotIconLight,
  "regular": FonduePotIconRegular,
  "solid": FonduePotIconSolid,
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
  "solid": FontIconSolid,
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
  "light": FontCaseIconLight,
  "regular": FontCaseIconRegular,
  "solid": FontCaseIconSolid,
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
  "light": FootWingIconLight,
  "regular": FootWingIconRegular,
  "solid": FootWingIconSolid,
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
  "light": FootballIconLight,
  "regular": FootballIconRegular,
  "solid": FootballIconSolid,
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
  "light": FootballHelmetIconLight,
  "regular": FootballHelmetIconRegular,
  "solid": FootballHelmetIconSolid,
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
  "light": ForkIconLight,
  "regular": ForkIconRegular,
  "solid": ForkIconSolid,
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
  "light": ForkKnifeIconLight,
  "regular": ForkKnifeIconRegular,
  "solid": ForkKnifeIconSolid,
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
  "light": ForkliftIconLight,
  "regular": ForkliftIconRegular,
  "solid": ForkliftIconSolid,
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
  "light": FortIconLight,
  "regular": FortIconRegular,
  "solid": FortIconSolid,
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
  "light": ForwardIconLight,
  "regular": ForwardIconRegular,
  "solid": ForwardIconSolid,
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
  "light": ForwardStepIconLight,
  "regular": ForwardStepIconRegular,
  "solid": ForwardStepIconSolid,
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
  "light": FragileIconLight,
  "regular": FragileIconRegular,
  "solid": FragileIconSolid,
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
  "light": FrameIconLight,
  "regular": FrameIconRegular,
  "solid": FrameIconSolid,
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
  "light": FrancSignIconLight,
  "regular": FrancSignIconRegular,
  "solid": FrancSignIconSolid,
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
  "light": FrenchFriesIconLight,
  "regular": FrenchFriesIconRegular,
  "solid": FrenchFriesIconSolid,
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
  "light": FrogIconLight,
  "regular": FrogIconRegular,
  "solid": FrogIconSolid,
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
  "light": FrostyHeadIconLight,
  "regular": FrostyHeadIconRegular,
  "solid": FrostyHeadIconSolid,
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
  "light": FunctionIconLight,
  "regular": FunctionIconRegular,
  "solid": FunctionIconSolid,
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
  "light": FutbolIconLight,
  "regular": FutbolIconRegular,
  "solid": FutbolIconSolid,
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

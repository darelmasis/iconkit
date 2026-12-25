import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AIconLight,
  AIconRegular,
  AIconThin,
  AbacusIconDefault,
  AbacusIconLight,
  AbacusIconRegular,
  AbacusIconThin,
  AccentGraveIconLight,
  AccentGraveIconRegular,
  AccentGraveIconThin,
  AcornIconDefault,
  AcornIconLight,
  AcornIconRegular,
  AcornIconThin,
  AdIconDefault,
  AdIconLight,
  AdIconRegular,
  AdIconThin,
  AddIconLight,
  AddIconRegular,
  AddIconThin,
  AddressBookIconDefault,
  AddressBookIconLight,
  AddressBookIconRegular,
  AddressBookIconThin,
  AddressCardIconDefault,
  AddressCardIconLight,
  AddressCardIconRegular,
  AddressCardIconThin,
  AdjustIconDefault,
  AdjustIconLight,
  AdjustIconRegular,
  AdjustIconThin,
  AeropressIconDefault,
  AeropressIconLight,
  AeropressIconRegular,
  AeropressIconThin,
  AirConditionerIconDefault,
  AirConditionerIconLight,
  AirConditionerIconRegular,
  AirConditionerIconThin,
  AirFreshenerIconDefault,
  AirFreshenerIconLight,
  AirFreshenerIconRegular,
  AirFreshenerIconThin,
  AirplayIconDefault,
  AirplayIconLight,
  AirplayIconRegular,
  AirplayIconThin,
  AirplayAudioIconDefault,
  AirplayAudioIconLight,
  AirplayAudioIconRegular,
  AirplayAudioIconThin,
  AlarmClockIconDefault,
  AlarmClockIconLight,
  AlarmClockIconRegular,
  AlarmClockIconThin,
  AlarmExclamationIconDefault,
  AlarmExclamationIconLight,
  AlarmExclamationIconRegular,
  AlarmExclamationIconThin,
  AlarmMinusIconDefault,
  AlarmMinusIconLight,
  AlarmMinusIconRegular,
  AlarmMinusIconThin,
  AlarmPlusIconDefault,
  AlarmPlusIconLight,
  AlarmPlusIconRegular,
  AlarmPlusIconThin,
  AlarmSnoozeIconDefault,
  AlarmSnoozeIconLight,
  AlarmSnoozeIconRegular,
  AlarmSnoozeIconThin,
  AlbumIconDefault,
  AlbumIconLight,
  AlbumIconRegular,
  AlbumIconThin,
  AlbumCirclePlusIconDefault,
  AlbumCirclePlusIconLight,
  AlbumCirclePlusIconRegular,
  AlbumCirclePlusIconThin,
  AlbumCircleUserIconDefault,
  AlbumCircleUserIconLight,
  AlbumCircleUserIconRegular,
  AlbumCircleUserIconThin,
  AlbumCollectionIconDefault,
  AlbumCollectionIconLight,
  AlbumCollectionIconRegular,
  AlbumCollectionIconThin,
  AlbumCollectionCirclePlusIconDefault,
  AlbumCollectionCirclePlusIconLight,
  AlbumCollectionCirclePlusIconRegular,
  AlbumCollectionCirclePlusIconThin,
  AlbumCollectionCircleUserIconDefault,
  AlbumCollectionCircleUserIconLight,
  AlbumCollectionCircleUserIconRegular,
  AlbumCollectionCircleUserIconThin,
  AlicornIconDefault,
  AlicornIconLight,
  AlicornIconRegular,
  AlicornIconThin,
  AlienIconDefault,
  AlienIconLight,
  AlienIconRegular,
  AlienIconThin,
  Alien8bitIconDefault,
  Alien8bitIconLight,
  Alien8bitIconRegular,
  Alien8bitIconThin,
  AlignCenterIconDefault,
  AlignCenterIconLight,
  AlignCenterIconRegular,
  AlignCenterIconThin,
  AlignJustifyIconDefault,
  AlignJustifyIconLight,
  AlignJustifyIconRegular,
  AlignJustifyIconThin,
  AlignLeftIconDefault,
  AlignLeftIconLight,
  AlignLeftIconRegular,
  AlignLeftIconThin,
  AlignRightIconDefault,
  AlignRightIconLight,
  AlignRightIconRegular,
  AlignRightIconThin,
  AlignSlashIconDefault,
  AlignSlashIconLight,
  AlignSlashIconRegular,
  AlignSlashIconThin,
  AllergiesIconDefault,
  AllergiesIconLight,
  AllergiesIconRegular,
  AllergiesIconThin,
  AlmostEqualToIconLight,
  AlmostEqualToIconRegular,
  AlmostEqualToIconThin,
  AltIconDefault,
  AltIconLight,
  AltIconRegular,
  AltIconThin,
  AmbulanceIconDefault,
  AmbulanceIconLight,
  AmbulanceIconRegular,
  AmbulanceIconThin,
  AmericanSignLanguageInterpretingIconDefault,
  AmericanSignLanguageInterpretingIconLight,
  AmericanSignLanguageInterpretingIconRegular,
  AmericanSignLanguageInterpretingIconThin,
  AmpGuitarIconDefault,
  AmpGuitarIconLight,
  AmpGuitarIconRegular,
  AmpGuitarIconThin,
  AmpersandIconLight,
  AmpersandIconRegular,
  AmpersandIconThin,
  AnalyticsIconDefault,
  AnalyticsIconLight,
  AnalyticsIconRegular,
  AnalyticsIconThin,
  AnchorIconDefault,
  AnchorIconLight,
  AnchorIconRegular,
  AnchorIconThin,
  AnchorCircleCheckIconDefault,
  AnchorCircleCheckIconLight,
  AnchorCircleCheckIconRegular,
  AnchorCircleCheckIconThin,
  AnchorCircleExclamationIconDefault,
  AnchorCircleExclamationIconLight,
  AnchorCircleExclamationIconRegular,
  AnchorCircleExclamationIconThin,
  AnchorCircleXmarkIconDefault,
  AnchorCircleXmarkIconLight,
  AnchorCircleXmarkIconRegular,
  AnchorCircleXmarkIconThin,
  AnchorLockIconDefault,
  AnchorLockIconLight,
  AnchorLockIconRegular,
  AnchorLockIconThin,
  AngelIconDefault,
  AngelIconLight,
  AngelIconRegular,
  AngelIconThin,
  AngleIconDefault,
  AngleIconLight,
  AngleIconRegular,
  AngleIconThin,
  Angle90IconDefault,
  Angle90IconLight,
  Angle90IconRegular,
  Angle90IconThin,
  AngleDoubleDownIconDefault,
  AngleDoubleDownIconLight,
  AngleDoubleDownIconRegular,
  AngleDoubleDownIconThin,
  AngleDoubleLeftIconDefault,
  AngleDoubleLeftIconLight,
  AngleDoubleLeftIconRegular,
  AngleDoubleLeftIconThin,
  AngleDoubleRightIconDefault,
  AngleDoubleRightIconLight,
  AngleDoubleRightIconRegular,
  AngleDoubleRightIconThin,
  AngleDoubleUpIconDefault,
  AngleDoubleUpIconLight,
  AngleDoubleUpIconRegular,
  AngleDoubleUpIconThin,
  AngleDownIconLight,
  AngleDownIconRegular,
  AngleDownIconThin,
  AngleLeftIconLight,
  AngleLeftIconRegular,
  AngleLeftIconThin,
  AngleRightIconLight,
  AngleRightIconRegular,
  AngleRightIconThin,
  AngleUpIconLight,
  AngleUpIconRegular,
  AngleUpIconThin,
  AnglesUpDownIconDefault,
  AnglesUpDownIconLight,
  AnglesUpDownIconRegular,
  AnglesUpDownIconThin,
  AngryIconDefault,
  AngryIconLight,
  AngryIconRegular,
  AngryIconThin,
  AnkhIconDefault,
  AnkhIconLight,
  AnkhIconRegular,
  AnkhIconThin,
  AntIconDefault,
  AntIconLight,
  AntIconRegular,
  AntIconThin,
  ApartmentIconDefault,
  ApartmentIconLight,
  ApartmentIconRegular,
  ApartmentIconThin,
  ApertureIconDefault,
  ApertureIconLight,
  ApertureIconRegular,
  ApertureIconThin,
  ApostropheIconLight,
  ApostropheIconRegular,
  ApostropheIconThin,
  AppleAltIconDefault,
  AppleAltIconLight,
  AppleAltIconRegular,
  AppleAltIconThin,
  AppleCoreIconDefault,
  AppleCoreIconLight,
  AppleCoreIconRegular,
  AppleCoreIconThin,
  AquariusIconLight,
  AquariusIconRegular,
  AquariusIconThin,
  ArchiveIconDefault,
  ArchiveIconLight,
  ArchiveIconRegular,
  ArchiveIconThin,
  ArchwayIconDefault,
  ArchwayIconLight,
  ArchwayIconRegular,
  ArchwayIconThin,
  AreaChartIconDefault,
  AreaChartIconLight,
  AreaChartIconRegular,
  AreaChartIconThin,
  AriesIconLight,
  AriesIconRegular,
  AriesIconThin,
  ArrowAltCircleDownIconDefault,
  ArrowAltCircleDownIconLight,
  ArrowAltCircleDownIconRegular,
  ArrowAltCircleDownIconThin,
  ArrowAltCircleLeftIconDefault,
  ArrowAltCircleLeftIconLight,
  ArrowAltCircleLeftIconRegular,
  ArrowAltCircleLeftIconThin,
  ArrowAltCircleRightIconDefault,
  ArrowAltCircleRightIconLight,
  ArrowAltCircleRightIconRegular,
  ArrowAltCircleRightIconThin,
  ArrowAltCircleUpIconDefault,
  ArrowAltCircleUpIconLight,
  ArrowAltCircleUpIconRegular,
  ArrowAltCircleUpIconThin,
  ArrowAltDownIconDefault,
  ArrowAltDownIconLight,
  ArrowAltDownIconRegular,
  ArrowAltDownIconThin,
  ArrowAltFromBottomIconDefault,
  ArrowAltFromBottomIconLight,
  ArrowAltFromBottomIconRegular,
  ArrowAltFromBottomIconThin,
  ArrowAltFromLeftIconDefault,
  ArrowAltFromLeftIconLight,
  ArrowAltFromLeftIconRegular,
  ArrowAltFromLeftIconThin,
  ArrowAltFromRightIconDefault,
  ArrowAltFromRightIconLight,
  ArrowAltFromRightIconRegular,
  ArrowAltFromRightIconThin,
  ArrowAltFromTopIconDefault,
  ArrowAltFromTopIconLight,
  ArrowAltFromTopIconRegular,
  ArrowAltFromTopIconThin,
  ArrowAltLeftIconDefault,
  ArrowAltLeftIconLight,
  ArrowAltLeftIconRegular,
  ArrowAltLeftIconThin,
  ArrowAltRightIconDefault,
  ArrowAltRightIconLight,
  ArrowAltRightIconRegular,
  ArrowAltRightIconThin,
  ArrowAltSquareDownIconDefault,
  ArrowAltSquareDownIconLight,
  ArrowAltSquareDownIconRegular,
  ArrowAltSquareDownIconThin,
  ArrowAltSquareLeftIconDefault,
  ArrowAltSquareLeftIconLight,
  ArrowAltSquareLeftIconRegular,
  ArrowAltSquareLeftIconThin,
  ArrowAltSquareRightIconDefault,
  ArrowAltSquareRightIconLight,
  ArrowAltSquareRightIconRegular,
  ArrowAltSquareRightIconThin,
  ArrowAltSquareUpIconDefault,
  ArrowAltSquareUpIconLight,
  ArrowAltSquareUpIconRegular,
  ArrowAltSquareUpIconThin,
  ArrowAltToBottomIconDefault,
  ArrowAltToBottomIconLight,
  ArrowAltToBottomIconRegular,
  ArrowAltToBottomIconThin,
  ArrowAltToLeftIconDefault,
  ArrowAltToLeftIconLight,
  ArrowAltToLeftIconRegular,
  ArrowAltToLeftIconThin,
  ArrowAltToRightIconDefault,
  ArrowAltToRightIconLight,
  ArrowAltToRightIconRegular,
  ArrowAltToRightIconThin,
  ArrowAltToTopIconDefault,
  ArrowAltToTopIconLight,
  ArrowAltToTopIconRegular,
  ArrowAltToTopIconThin,
  ArrowAltUpIconDefault,
  ArrowAltUpIconLight,
  ArrowAltUpIconRegular,
  ArrowAltUpIconThin,
  ArrowArcheryIconDefault,
  ArrowArcheryIconLight,
  ArrowArcheryIconRegular,
  ArrowArcheryIconThin,
  ArrowCircleDownIconDefault,
  ArrowCircleDownIconLight,
  ArrowCircleDownIconRegular,
  ArrowCircleDownIconThin,
  ArrowCircleLeftIconDefault,
  ArrowCircleLeftIconLight,
  ArrowCircleLeftIconRegular,
  ArrowCircleLeftIconThin,
  ArrowCircleRightIconDefault,
  ArrowCircleRightIconLight,
  ArrowCircleRightIconRegular,
  ArrowCircleRightIconThin,
  ArrowCircleUpIconDefault,
  ArrowCircleUpIconLight,
  ArrowCircleUpIconRegular,
  ArrowCircleUpIconThin,
  ArrowDownIconDefault,
  ArrowDownIconLight,
  ArrowDownIconRegular,
  ArrowDownIconThin,
  ArrowDown19IconDefault,
  ArrowDown19IconLight,
  ArrowDown19IconRegular,
  ArrowDown19IconThin,
  ArrowDown91IconDefault,
  ArrowDown91IconLight,
  ArrowDown91IconRegular,
  ArrowDown91IconThin,
  ArrowDownAZIconDefault,
  ArrowDownAZIconLight,
  ArrowDownAZIconRegular,
  ArrowDownAZIconThin,
  ArrowDownArrowUpIconDefault,
  ArrowDownArrowUpIconLight,
  ArrowDownArrowUpIconRegular,
  ArrowDownArrowUpIconThin,
  ArrowDownBigSmallIconDefault,
  ArrowDownBigSmallIconLight,
  ArrowDownBigSmallIconRegular,
  ArrowDownBigSmallIconThin,
  ArrowDownFromArcIconDefault,
  ArrowDownFromArcIconLight,
  ArrowDownFromArcIconRegular,
  ArrowDownFromArcIconThin,
  ArrowDownFromBracketIconDefault,
  ArrowDownFromBracketIconLight,
  ArrowDownFromBracketIconRegular,
  ArrowDownFromBracketIconThin,
  ArrowDownFromDottedLineIconDefault,
  ArrowDownFromDottedLineIconLight,
  ArrowDownFromDottedLineIconRegular,
  ArrowDownFromDottedLineIconThin,
  ArrowDownFromLineIconDefault,
  ArrowDownFromLineIconLight,
  ArrowDownFromLineIconRegular,
  ArrowDownFromLineIconThin,
  ArrowDownLeftIconDefault,
  ArrowDownLeftIconLight,
  ArrowDownLeftIconRegular,
  ArrowDownLeftIconThin,
  ArrowDownLeftAndArrowUpRightToCenterIconDefault,
  ArrowDownLeftAndArrowUpRightToCenterIconLight,
  ArrowDownLeftAndArrowUpRightToCenterIconRegular,
  ArrowDownLeftAndArrowUpRightToCenterIconThin,
  ArrowDownLongIconDefault,
  ArrowDownLongIconLight,
  ArrowDownLongIconRegular,
  ArrowDownLongIconThin,
  ArrowDownLongToLineIconDefault,
  ArrowDownLongToLineIconLight,
  ArrowDownLongToLineIconRegular,
  ArrowDownLongToLineIconThin,
  ArrowDownRightIconDefault,
  ArrowDownRightIconLight,
  ArrowDownRightIconRegular,
  ArrowDownRightIconThin,
  ArrowDownShortWideIconDefault,
  ArrowDownShortWideIconLight,
  ArrowDownShortWideIconRegular,
  ArrowDownShortWideIconThin,
  ArrowDownSmallBigIconDefault,
  ArrowDownSmallBigIconLight,
  ArrowDownSmallBigIconRegular,
  ArrowDownSmallBigIconThin,
  ArrowDownSquareTriangleIconDefault,
  ArrowDownSquareTriangleIconLight,
  ArrowDownSquareTriangleIconRegular,
  ArrowDownSquareTriangleIconThin,
  ArrowDownToArcIconDefault,
  ArrowDownToArcIconLight,
  ArrowDownToArcIconRegular,
  ArrowDownToArcIconThin,
  ArrowDownToBracketIconDefault,
  ArrowDownToBracketIconLight,
  ArrowDownToBracketIconRegular,
  ArrowDownToBracketIconThin,
  ArrowDownToDottedLineIconDefault,
  ArrowDownToDottedLineIconLight,
  ArrowDownToDottedLineIconRegular,
  ArrowDownToDottedLineIconThin,
  ArrowDownToLineIconDefault,
  ArrowDownToLineIconLight,
  ArrowDownToLineIconRegular,
  ArrowDownToLineIconThin,
  ArrowDownToSquareIconDefault,
  ArrowDownToSquareIconLight,
  ArrowDownToSquareIconRegular,
  ArrowDownToSquareIconThin,
  ArrowDownTriangleSquareIconDefault,
  ArrowDownTriangleSquareIconLight,
  ArrowDownTriangleSquareIconRegular,
  ArrowDownTriangleSquareIconThin,
  ArrowDownUpAcrossLineIconDefault,
  ArrowDownUpAcrossLineIconLight,
  ArrowDownUpAcrossLineIconRegular,
  ArrowDownUpAcrossLineIconThin,
  ArrowDownUpLockIconDefault,
  ArrowDownUpLockIconLight,
  ArrowDownUpLockIconRegular,
  ArrowDownUpLockIconThin,
  ArrowDownWideShortIconDefault,
  ArrowDownWideShortIconLight,
  ArrowDownWideShortIconRegular,
  ArrowDownWideShortIconThin,
  ArrowDownZAIconDefault,
  ArrowDownZAIconLight,
  ArrowDownZAIconRegular,
  ArrowDownZAIconThin,
  ArrowFromBottomIconDefault,
  ArrowFromBottomIconLight,
  ArrowFromBottomIconRegular,
  ArrowFromBottomIconThin,
  ArrowFromLeftIconDefault,
  ArrowFromLeftIconLight,
  ArrowFromLeftIconRegular,
  ArrowFromLeftIconThin,
  ArrowFromRightIconDefault,
  ArrowFromRightIconLight,
  ArrowFromRightIconRegular,
  ArrowFromRightIconThin,
  ArrowLeftIconDefault,
  ArrowLeftIconLight,
  ArrowLeftIconRegular,
  ArrowLeftIconThin,
  ArrowLeftArrowRightIconDefault,
  ArrowLeftArrowRightIconLight,
  ArrowLeftArrowRightIconRegular,
  ArrowLeftArrowRightIconThin,
  ArrowLeftFromArcIconDefault,
  ArrowLeftFromArcIconLight,
  ArrowLeftFromArcIconRegular,
  ArrowLeftFromArcIconThin,
  ArrowLeftFromBracketIconDefault,
  ArrowLeftFromBracketIconLight,
  ArrowLeftFromBracketIconRegular,
  ArrowLeftFromBracketIconThin,
  ArrowLeftFromDottedLineIconDefault,
  ArrowLeftFromDottedLineIconLight,
  ArrowLeftFromDottedLineIconRegular,
  ArrowLeftFromDottedLineIconThin,
  ArrowLeftLongIconDefault,
  ArrowLeftLongIconLight,
  ArrowLeftLongIconRegular,
  ArrowLeftLongIconThin,
  ArrowLeftLongToLineIconDefault,
  ArrowLeftLongToLineIconLight,
  ArrowLeftLongToLineIconRegular,
  ArrowLeftLongToLineIconThin,
  ArrowLeftRotateIconDefault,
  ArrowLeftRotateIconLight,
  ArrowLeftRotateIconRegular,
  ArrowLeftRotateIconThin,
  ArrowLeftToArcIconDefault,
  ArrowLeftToArcIconLight,
  ArrowLeftToArcIconRegular,
  ArrowLeftToArcIconThin,
  ArrowLeftToBracketIconDefault,
  ArrowLeftToBracketIconLight,
  ArrowLeftToBracketIconRegular,
  ArrowLeftToBracketIconThin,
  ArrowLeftToDottedLineIconDefault,
  ArrowLeftToDottedLineIconLight,
  ArrowLeftToDottedLineIconRegular,
  ArrowLeftToDottedLineIconThin,
  ArrowLeftToLineIconDefault,
  ArrowLeftToLineIconLight,
  ArrowLeftToLineIconRegular,
  ArrowLeftToLineIconThin,
  ArrowPointerIconDefault,
  ArrowPointerIconLight,
  ArrowPointerIconRegular,
  ArrowPointerIconThin,
  ArrowProgressIconDefault,
  ArrowProgressIconLight,
  ArrowProgressIconRegular,
  ArrowProgressIconThin,
  ArrowRightIconDefault,
  ArrowRightIconLight,
  ArrowRightIconRegular,
  ArrowRightIconThin,
  ArrowRightArrowLeftIconDefault,
  ArrowRightArrowLeftIconLight,
  ArrowRightArrowLeftIconRegular,
  ArrowRightArrowLeftIconThin,
  ArrowRightFromArcIconDefault,
  ArrowRightFromArcIconLight,
  ArrowRightFromArcIconRegular,
  ArrowRightFromArcIconThin,
  ArrowRightFromBracketIconDefault,
  ArrowRightFromBracketIconLight,
  ArrowRightFromBracketIconRegular,
  ArrowRightFromBracketIconThin,
  ArrowRightFromDottedLineIconDefault,
  ArrowRightFromDottedLineIconLight,
  ArrowRightFromDottedLineIconRegular,
  ArrowRightFromDottedLineIconThin,
  ArrowRightFromFileIconDefault,
  ArrowRightFromFileIconLight,
  ArrowRightFromFileIconRegular,
  ArrowRightFromFileIconThin,
  ArrowRightLongIconDefault,
  ArrowRightLongIconLight,
  ArrowRightLongIconRegular,
  ArrowRightLongIconThin,
  ArrowRightLongToLineIconDefault,
  ArrowRightLongToLineIconLight,
  ArrowRightLongToLineIconRegular,
  ArrowRightLongToLineIconThin,
  ArrowRightRotateIconDefault,
  ArrowRightRotateIconLight,
  ArrowRightRotateIconRegular,
  ArrowRightRotateIconThin,
  ArrowRightToArcIconDefault,
  ArrowRightToArcIconLight,
  ArrowRightToArcIconRegular,
  ArrowRightToArcIconThin,
  ArrowRightToBracketIconDefault,
  ArrowRightToBracketIconLight,
  ArrowRightToBracketIconRegular,
  ArrowRightToBracketIconThin,
  ArrowRightToCityIconDefault,
  ArrowRightToCityIconLight,
  ArrowRightToCityIconRegular,
  ArrowRightToCityIconThin,
  ArrowRightToDottedLineIconDefault,
  ArrowRightToDottedLineIconLight,
  ArrowRightToDottedLineIconRegular,
  ArrowRightToDottedLineIconThin,
  ArrowRightToFileIconDefault,
  ArrowRightToFileIconLight,
  ArrowRightToFileIconRegular,
  ArrowRightToFileIconThin,
  ArrowRightToLineIconDefault,
  ArrowRightToLineIconLight,
  ArrowRightToLineIconRegular,
  ArrowRightToLineIconThin,
  ArrowRotateLeft10IconDefault,
  ArrowRotateLeft10IconLight,
  ArrowRotateLeft10IconRegular,
  ArrowRotateLeft10IconThin,
  ArrowRotateLeft15IconDefault,
  ArrowRotateLeft15IconLight,
  ArrowRotateLeft15IconRegular,
  ArrowRotateLeft15IconThin,
  ArrowRotateLeft30IconDefault,
  ArrowRotateLeft30IconLight,
  ArrowRotateLeft30IconRegular,
  ArrowRotateLeft30IconThin,
  ArrowRotateRight10IconDefault,
  ArrowRotateRight10IconLight,
  ArrowRotateRight10IconRegular,
  ArrowRotateRight10IconThin,
  ArrowRotateRight15IconDefault,
  ArrowRotateRight15IconLight,
  ArrowRotateRight15IconRegular,
  ArrowRotateRight15IconThin,
  ArrowRotateRight30IconDefault,
  ArrowRotateRight30IconLight,
  ArrowRotateRight30IconRegular,
  ArrowRotateRight30IconThin,
  ArrowSquareDownIconDefault,
  ArrowSquareDownIconLight,
  ArrowSquareDownIconRegular,
  ArrowSquareDownIconThin,
  ArrowSquareLeftIconDefault,
  ArrowSquareLeftIconLight,
  ArrowSquareLeftIconRegular,
  ArrowSquareLeftIconThin,
  ArrowSquareRightIconDefault,
  ArrowSquareRightIconLight,
  ArrowSquareRightIconRegular,
  ArrowSquareRightIconThin,
  ArrowSquareUpIconDefault,
  ArrowSquareUpIconLight,
  ArrowSquareUpIconRegular,
  ArrowSquareUpIconThin,
  ArrowToTopIconDefault,
  ArrowToTopIconLight,
  ArrowToTopIconRegular,
  ArrowToTopIconThin,
  ArrowTrendDownIconDefault,
  ArrowTrendDownIconLight,
  ArrowTrendDownIconRegular,
  ArrowTrendDownIconThin,
  ArrowTrendUpIconDefault,
  ArrowTrendUpIconLight,
  ArrowTrendUpIconRegular,
  ArrowTrendUpIconThin,
  ArrowTurnDownIconDefault,
  ArrowTurnDownIconLight,
  ArrowTurnDownIconRegular,
  ArrowTurnDownIconThin,
  ArrowTurnDownLeftIconDefault,
  ArrowTurnDownLeftIconLight,
  ArrowTurnDownLeftIconRegular,
  ArrowTurnDownLeftIconThin,
  ArrowTurnDownRightIconDefault,
  ArrowTurnDownRightIconLight,
  ArrowTurnDownRightIconRegular,
  ArrowTurnDownRightIconThin,
  ArrowTurnLeftIconDefault,
  ArrowTurnLeftIconLight,
  ArrowTurnLeftIconRegular,
  ArrowTurnLeftIconThin,
  ArrowTurnLeftDownIconDefault,
  ArrowTurnLeftDownIconLight,
  ArrowTurnLeftDownIconRegular,
  ArrowTurnLeftDownIconThin,
  ArrowTurnLeftUpIconDefault,
  ArrowTurnLeftUpIconLight,
  ArrowTurnLeftUpIconRegular,
  ArrowTurnLeftUpIconThin,
  ArrowTurnRightIconDefault,
  ArrowTurnRightIconLight,
  ArrowTurnRightIconRegular,
  ArrowTurnRightIconThin,
  ArrowTurnUpIconDefault,
  ArrowTurnUpIconLight,
  ArrowTurnUpIconRegular,
  ArrowTurnUpIconThin,
  ArrowUTurnDownLeftIconDefault,
  ArrowUTurnDownLeftIconLight,
  ArrowUTurnDownLeftIconRegular,
  ArrowUTurnDownLeftIconThin,
  ArrowUTurnDownRightIconDefault,
  ArrowUTurnDownRightIconLight,
  ArrowUTurnDownRightIconRegular,
  ArrowUTurnDownRightIconThin,
  ArrowUTurnLeftDownIconDefault,
  ArrowUTurnLeftDownIconLight,
  ArrowUTurnLeftDownIconRegular,
  ArrowUTurnLeftDownIconThin,
  ArrowUTurnLeftUpIconDefault,
  ArrowUTurnLeftUpIconLight,
  ArrowUTurnLeftUpIconRegular,
  ArrowUTurnLeftUpIconThin,
  ArrowUTurnRightDownIconDefault,
  ArrowUTurnRightDownIconLight,
  ArrowUTurnRightDownIconRegular,
  ArrowUTurnRightDownIconThin,
  ArrowUTurnRightUpIconDefault,
  ArrowUTurnRightUpIconLight,
  ArrowUTurnRightUpIconRegular,
  ArrowUTurnRightUpIconThin,
  ArrowUTurnUpLeftIconDefault,
  ArrowUTurnUpLeftIconLight,
  ArrowUTurnUpLeftIconRegular,
  ArrowUTurnUpLeftIconThin,
  ArrowUTurnUpRightIconDefault,
  ArrowUTurnUpRightIconLight,
  ArrowUTurnUpRightIconRegular,
  ArrowUTurnUpRightIconThin,
  ArrowUpIconDefault,
  ArrowUpIconLight,
  ArrowUpIconRegular,
  ArrowUpIconThin,
  ArrowUp19IconDefault,
  ArrowUp19IconLight,
  ArrowUp19IconRegular,
  ArrowUp19IconThin,
  ArrowUp91IconDefault,
  ArrowUp91IconLight,
  ArrowUp91IconRegular,
  ArrowUp91IconThin,
  ArrowUpAZIconDefault,
  ArrowUpAZIconLight,
  ArrowUpAZIconRegular,
  ArrowUpAZIconThin,
  ArrowUpArrowDownIconDefault,
  ArrowUpArrowDownIconLight,
  ArrowUpArrowDownIconRegular,
  ArrowUpArrowDownIconThin,
  ArrowUpBigSmallIconDefault,
  ArrowUpBigSmallIconLight,
  ArrowUpBigSmallIconRegular,
  ArrowUpBigSmallIconThin,
  ArrowUpFromArcIconDefault,
  ArrowUpFromArcIconLight,
  ArrowUpFromArcIconRegular,
  ArrowUpFromArcIconThin,
  ArrowUpFromBracketIconDefault,
  ArrowUpFromBracketIconLight,
  ArrowUpFromBracketIconRegular,
  ArrowUpFromBracketIconThin,
  ArrowUpFromDottedLineIconDefault,
  ArrowUpFromDottedLineIconLight,
  ArrowUpFromDottedLineIconRegular,
  ArrowUpFromDottedLineIconThin,
  ArrowUpFromGroundWaterIconDefault,
  ArrowUpFromGroundWaterIconLight,
  ArrowUpFromGroundWaterIconRegular,
  ArrowUpFromGroundWaterIconThin,
  ArrowUpFromSquareIconDefault,
  ArrowUpFromSquareIconLight,
  ArrowUpFromSquareIconRegular,
  ArrowUpFromSquareIconThin,
  ArrowUpFromWaterPumpIconDefault,
  ArrowUpFromWaterPumpIconLight,
  ArrowUpFromWaterPumpIconRegular,
  ArrowUpFromWaterPumpIconThin,
  ArrowUpLeftIconDefault,
  ArrowUpLeftIconLight,
  ArrowUpLeftIconRegular,
  ArrowUpLeftIconThin,
  ArrowUpLeftFromCircleIconDefault,
  ArrowUpLeftFromCircleIconLight,
  ArrowUpLeftFromCircleIconRegular,
  ArrowUpLeftFromCircleIconThin,
  ArrowUpLongIconDefault,
  ArrowUpLongIconLight,
  ArrowUpLongIconRegular,
  ArrowUpLongIconThin,
  ArrowUpLongToLineIconDefault,
  ArrowUpLongToLineIconLight,
  ArrowUpLongToLineIconRegular,
  ArrowUpLongToLineIconThin,
  ArrowUpRightIconDefault,
  ArrowUpRightIconLight,
  ArrowUpRightIconRegular,
  ArrowUpRightIconThin,
  ArrowUpRightAndArrowDownLeftFromCenterIconDefault,
  ArrowUpRightAndArrowDownLeftFromCenterIconLight,
  ArrowUpRightAndArrowDownLeftFromCenterIconRegular,
  ArrowUpRightAndArrowDownLeftFromCenterIconThin,
  ArrowUpRightDotsIconDefault,
  ArrowUpRightDotsIconLight,
  ArrowUpRightDotsIconRegular,
  ArrowUpRightDotsIconThin,
  ArrowUpRightFromSquareIconDefault,
  ArrowUpRightFromSquareIconLight,
  ArrowUpRightFromSquareIconRegular,
  ArrowUpRightFromSquareIconThin,
  ArrowUpShortWideIconDefault,
  ArrowUpShortWideIconLight,
  ArrowUpShortWideIconRegular,
  ArrowUpShortWideIconThin,
  ArrowUpSmallBigIconDefault,
  ArrowUpSmallBigIconLight,
  ArrowUpSmallBigIconRegular,
  ArrowUpSmallBigIconThin,
  ArrowUpSquareTriangleIconDefault,
  ArrowUpSquareTriangleIconLight,
  ArrowUpSquareTriangleIconRegular,
  ArrowUpSquareTriangleIconThin,
  ArrowUpToArcIconDefault,
  ArrowUpToArcIconLight,
  ArrowUpToArcIconRegular,
  ArrowUpToArcIconThin,
  ArrowUpToBracketIconDefault,
  ArrowUpToBracketIconLight,
  ArrowUpToBracketIconRegular,
  ArrowUpToBracketIconThin,
  ArrowUpToDottedLineIconDefault,
  ArrowUpToDottedLineIconLight,
  ArrowUpToDottedLineIconRegular,
  ArrowUpToDottedLineIconThin,
  ArrowUpTriangleSquareIconDefault,
  ArrowUpTriangleSquareIconLight,
  ArrowUpTriangleSquareIconRegular,
  ArrowUpTriangleSquareIconThin,
  ArrowUpWideShortIconDefault,
  ArrowUpWideShortIconLight,
  ArrowUpWideShortIconRegular,
  ArrowUpWideShortIconThin,
  ArrowUpZAIconDefault,
  ArrowUpZAIconLight,
  ArrowUpZAIconRegular,
  ArrowUpZAIconThin,
  ArrowsIconDefault,
  ArrowsIconLight,
  ArrowsIconRegular,
  ArrowsIconThin,
  ArrowsAltIconDefault,
  ArrowsAltIconLight,
  ArrowsAltIconRegular,
  ArrowsAltIconThin,
  ArrowsAltHIconDefault,
  ArrowsAltHIconLight,
  ArrowsAltHIconRegular,
  ArrowsAltHIconThin,
  ArrowsAltVIconDefault,
  ArrowsAltVIconLight,
  ArrowsAltVIconRegular,
  ArrowsAltVIconThin,
  ArrowsCrossIconDefault,
  ArrowsCrossIconLight,
  ArrowsCrossIconRegular,
  ArrowsCrossIconThin,
  ArrowsDownToLineIconDefault,
  ArrowsDownToLineIconLight,
  ArrowsDownToLineIconRegular,
  ArrowsDownToLineIconThin,
  ArrowsDownToPeopleIconDefault,
  ArrowsDownToPeopleIconLight,
  ArrowsDownToPeopleIconRegular,
  ArrowsDownToPeopleIconThin,
  ArrowsFromDottedLineIconDefault,
  ArrowsFromDottedLineIconLight,
  ArrowsFromDottedLineIconRegular,
  ArrowsFromDottedLineIconThin,
  ArrowsFromLineIconDefault,
  ArrowsFromLineIconLight,
  ArrowsFromLineIconRegular,
  ArrowsFromLineIconThin,
  ArrowsHIconDefault,
  ArrowsHIconLight,
  ArrowsHIconRegular,
  ArrowsHIconThin,
  ArrowsLeftRightToLineIconDefault,
  ArrowsLeftRightToLineIconLight,
  ArrowsLeftRightToLineIconRegular,
  ArrowsLeftRightToLineIconThin,
  ArrowsMaximizeIconDefault,
  ArrowsMaximizeIconLight,
  ArrowsMaximizeIconRegular,
  ArrowsMaximizeIconThin,
  ArrowsMinimizeIconDefault,
  ArrowsMinimizeIconLight,
  ArrowsMinimizeIconRegular,
  ArrowsMinimizeIconThin,
  ArrowsRepeatIconDefault,
  ArrowsRepeatIconLight,
  ArrowsRepeatIconRegular,
  ArrowsRepeatIconThin,
  ArrowsRepeat1IconDefault,
  ArrowsRepeat1IconLight,
  ArrowsRepeat1IconRegular,
  ArrowsRepeat1IconThin,
  ArrowsRetweetIconDefault,
  ArrowsRetweetIconLight,
  ArrowsRetweetIconRegular,
  ArrowsRetweetIconThin,
  ArrowsRotateIconDefault,
  ArrowsRotateIconLight,
  ArrowsRotateIconRegular,
  ArrowsRotateIconThin,
  ArrowsRotateReverseIconDefault,
  ArrowsRotateReverseIconLight,
  ArrowsRotateReverseIconRegular,
  ArrowsRotateReverseIconThin,
  ArrowsSpinIconDefault,
  ArrowsSpinIconLight,
  ArrowsSpinIconRegular,
  ArrowsSpinIconThin,
  ArrowsSplitUpAndLeftIconDefault,
  ArrowsSplitUpAndLeftIconLight,
  ArrowsSplitUpAndLeftIconRegular,
  ArrowsSplitUpAndLeftIconThin,
  ArrowsToCircleIconDefault,
  ArrowsToCircleIconLight,
  ArrowsToCircleIconRegular,
  ArrowsToCircleIconThin,
  ArrowsToDotIconDefault,
  ArrowsToDotIconLight,
  ArrowsToDotIconRegular,
  ArrowsToDotIconThin,
  ArrowsToDottedLineIconDefault,
  ArrowsToDottedLineIconLight,
  ArrowsToDottedLineIconRegular,
  ArrowsToDottedLineIconThin,
  ArrowsToEyeIconDefault,
  ArrowsToEyeIconLight,
  ArrowsToEyeIconRegular,
  ArrowsToEyeIconThin,
  ArrowsToLineIconDefault,
  ArrowsToLineIconLight,
  ArrowsToLineIconRegular,
  ArrowsToLineIconThin,
  ArrowsTurnRightIconDefault,
  ArrowsTurnRightIconLight,
  ArrowsTurnRightIconRegular,
  ArrowsTurnRightIconThin,
  ArrowsTurnToDotsIconDefault,
  ArrowsTurnToDotsIconLight,
  ArrowsTurnToDotsIconRegular,
  ArrowsTurnToDotsIconThin,
  ArrowsUpDownIconDefault,
  ArrowsUpDownIconLight,
  ArrowsUpDownIconRegular,
  ArrowsUpDownIconThin,
  ArrowsUpToLineIconDefault,
  ArrowsUpToLineIconLight,
  ArrowsUpToLineIconRegular,
  ArrowsUpToLineIconThin,
  AssistiveListeningSystemsIconDefault,
  AssistiveListeningSystemsIconLight,
  AssistiveListeningSystemsIconRegular,
  AssistiveListeningSystemsIconThin,
  AsteriskIconLight,
  AsteriskIconRegular,
  AsteriskIconThin,
  AtIconLight,
  AtIconRegular,
  AtIconThin,
  AtlasIconDefault,
  AtlasIconLight,
  AtlasIconRegular,
  AtlasIconThin,
  AtomIconDefault,
  AtomIconLight,
  AtomIconRegular,
  AtomIconThin,
  AtomAltIconDefault,
  AtomAltIconLight,
  AtomAltIconRegular,
  AtomAltIconThin,
  AudioDescriptionIconDefault,
  AudioDescriptionIconLight,
  AudioDescriptionIconRegular,
  AudioDescriptionIconThin,
  AudioDescriptionSlashIconDefault,
  AudioDescriptionSlashIconLight,
  AudioDescriptionSlashIconRegular,
  AudioDescriptionSlashIconThin,
  AustralSignIconDefault,
  AustralSignIconLight,
  AustralSignIconRegular,
  AustralSignIconThin,
  AustralianDollarSignIconDefault,
  AustralianDollarSignIconLight,
  AustralianDollarSignIconRegular,
  AustralianDollarSignIconThin,
  AutomobileIconDefault,
  AutomobileIconLight,
  AutomobileIconRegular,
  AutomobileIconThin,
  AvocadoIconDefault,
  AvocadoIconLight,
  AvocadoIconRegular,
  AvocadoIconThin,
  AwardIconDefault,
  AwardIconLight,
  AwardIconRegular,
  AwardIconThin,
  AwardSimpleIconDefault,
  AwardSimpleIconLight,
  AwardSimpleIconRegular,
  AwardSimpleIconThin,
  AxeIconDefault,
  AxeIconLight,
  AxeIconRegular,
  AxeIconThin,
  AxeBattleIconDefault,
  AxeBattleIconLight,
  AxeBattleIconRegular,
  AxeBattleIconThin,
} from "../../../icons/static/duotone/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AVariants = {
  "light": AIconLight,
  "regular": AIconRegular,
  "thin": AIconThin,
};

export const AIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AVariants[variant as keyof typeof AVariants]
      ?? AVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AIcon instead. */
export { AIcon as A };

const AbacusVariants = {
  "default": AbacusIconDefault,
  "light": AbacusIconLight,
  "regular": AbacusIconRegular,
  "thin": AbacusIconThin,
};

export const AbacusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AbacusVariants[variant as keyof typeof AbacusVariants]
      ?? AbacusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AbacusIcon instead. */
export { AbacusIcon as Abacus };

const AccentGraveVariants = {
  "light": AccentGraveIconLight,
  "regular": AccentGraveIconRegular,
  "thin": AccentGraveIconThin,
};

export const AccentGraveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AccentGraveVariants[variant as keyof typeof AccentGraveVariants]
      ?? AccentGraveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AccentGraveIcon instead. */
export { AccentGraveIcon as AccentGrave };

const AcornVariants = {
  "default": AcornIconDefault,
  "light": AcornIconLight,
  "regular": AcornIconRegular,
  "thin": AcornIconThin,
};

export const AcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AcornVariants[variant as keyof typeof AcornVariants]
      ?? AcornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AcornIcon instead. */
export { AcornIcon as Acorn };

const AdVariants = {
  "default": AdIconDefault,
  "light": AdIconLight,
  "regular": AdIconRegular,
  "thin": AdIconThin,
};

export const AdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdVariants[variant as keyof typeof AdVariants]
      ?? AdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdIcon instead. */
export { AdIcon as Ad };

const AddVariants = {
  "light": AddIconLight,
  "regular": AddIconRegular,
  "thin": AddIconThin,
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddVariants[variant as keyof typeof AddVariants]
      ?? AddVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddIcon instead. */
export { AddIcon as Add };

const AddressBookVariants = {
  "default": AddressBookIconDefault,
  "light": AddressBookIconLight,
  "regular": AddressBookIconRegular,
  "thin": AddressBookIconThin,
};

export const AddressBookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddressBookVariants[variant as keyof typeof AddressBookVariants]
      ?? AddressBookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddressBookIcon instead. */
export { AddressBookIcon as AddressBook };

const AddressCardVariants = {
  "default": AddressCardIconDefault,
  "light": AddressCardIconLight,
  "regular": AddressCardIconRegular,
  "thin": AddressCardIconThin,
};

export const AddressCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddressCardVariants[variant as keyof typeof AddressCardVariants]
      ?? AddressCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddressCardIcon instead. */
export { AddressCardIcon as AddressCard };

const AdjustVariants = {
  "default": AdjustIconDefault,
  "light": AdjustIconLight,
  "regular": AdjustIconRegular,
  "thin": AdjustIconThin,
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdjustVariants[variant as keyof typeof AdjustVariants]
      ?? AdjustVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdjustIcon instead. */
export { AdjustIcon as Adjust };

const AeropressVariants = {
  "default": AeropressIconDefault,
  "light": AeropressIconLight,
  "regular": AeropressIconRegular,
  "thin": AeropressIconThin,
};

export const AeropressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AeropressVariants[variant as keyof typeof AeropressVariants]
      ?? AeropressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AeropressIcon instead. */
export { AeropressIcon as Aeropress };

const AirConditionerVariants = {
  "default": AirConditionerIconDefault,
  "light": AirConditionerIconLight,
  "regular": AirConditionerIconRegular,
  "thin": AirConditionerIconThin,
};

export const AirConditionerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AirConditionerVariants[variant as keyof typeof AirConditionerVariants]
      ?? AirConditionerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AirConditionerIcon instead. */
export { AirConditionerIcon as AirConditioner };

const AirFreshenerVariants = {
  "default": AirFreshenerIconDefault,
  "light": AirFreshenerIconLight,
  "regular": AirFreshenerIconRegular,
  "thin": AirFreshenerIconThin,
};

export const AirFreshenerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AirFreshenerVariants[variant as keyof typeof AirFreshenerVariants]
      ?? AirFreshenerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AirFreshenerIcon instead. */
export { AirFreshenerIcon as AirFreshener };

const AirplayVariants = {
  "default": AirplayIconDefault,
  "light": AirplayIconLight,
  "regular": AirplayIconRegular,
  "thin": AirplayIconThin,
};

export const AirplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AirplayVariants[variant as keyof typeof AirplayVariants]
      ?? AirplayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AirplayIcon instead. */
export { AirplayIcon as Airplay };

const AirplayAudioVariants = {
  "default": AirplayAudioIconDefault,
  "light": AirplayAudioIconLight,
  "regular": AirplayAudioIconRegular,
  "thin": AirplayAudioIconThin,
};

export const AirplayAudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AirplayAudioVariants[variant as keyof typeof AirplayAudioVariants]
      ?? AirplayAudioVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AirplayAudioIcon instead. */
export { AirplayAudioIcon as AirplayAudio };

const AlarmClockVariants = {
  "default": AlarmClockIconDefault,
  "light": AlarmClockIconLight,
  "regular": AlarmClockIconRegular,
  "thin": AlarmClockIconThin,
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmClockVariants[variant as keyof typeof AlarmClockVariants]
      ?? AlarmClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmClockIcon instead. */
export { AlarmClockIcon as AlarmClock };

const AlarmExclamationVariants = {
  "default": AlarmExclamationIconDefault,
  "light": AlarmExclamationIconLight,
  "regular": AlarmExclamationIconRegular,
  "thin": AlarmExclamationIconThin,
};

export const AlarmExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmExclamationVariants[variant as keyof typeof AlarmExclamationVariants]
      ?? AlarmExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmExclamationIcon instead. */
export { AlarmExclamationIcon as AlarmExclamation };

const AlarmMinusVariants = {
  "default": AlarmMinusIconDefault,
  "light": AlarmMinusIconLight,
  "regular": AlarmMinusIconRegular,
  "thin": AlarmMinusIconThin,
};

export const AlarmMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmMinusVariants[variant as keyof typeof AlarmMinusVariants]
      ?? AlarmMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmMinusIcon instead. */
export { AlarmMinusIcon as AlarmMinus };

const AlarmPlusVariants = {
  "default": AlarmPlusIconDefault,
  "light": AlarmPlusIconLight,
  "regular": AlarmPlusIconRegular,
  "thin": AlarmPlusIconThin,
};

export const AlarmPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmPlusVariants[variant as keyof typeof AlarmPlusVariants]
      ?? AlarmPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmPlusIcon instead. */
export { AlarmPlusIcon as AlarmPlus };

const AlarmSnoozeVariants = {
  "default": AlarmSnoozeIconDefault,
  "light": AlarmSnoozeIconLight,
  "regular": AlarmSnoozeIconRegular,
  "thin": AlarmSnoozeIconThin,
};

export const AlarmSnoozeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmSnoozeVariants[variant as keyof typeof AlarmSnoozeVariants]
      ?? AlarmSnoozeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmSnoozeIcon instead. */
export { AlarmSnoozeIcon as AlarmSnooze };

const AlbumVariants = {
  "default": AlbumIconDefault,
  "light": AlbumIconLight,
  "regular": AlbumIconRegular,
  "thin": AlbumIconThin,
};

export const AlbumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumVariants[variant as keyof typeof AlbumVariants]
      ?? AlbumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumIcon instead. */
export { AlbumIcon as Album };

const AlbumCirclePlusVariants = {
  "default": AlbumCirclePlusIconDefault,
  "light": AlbumCirclePlusIconLight,
  "regular": AlbumCirclePlusIconRegular,
  "thin": AlbumCirclePlusIconThin,
};

export const AlbumCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumCirclePlusVariants[variant as keyof typeof AlbumCirclePlusVariants]
      ?? AlbumCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumCirclePlusIcon instead. */
export { AlbumCirclePlusIcon as AlbumCirclePlus };

const AlbumCircleUserVariants = {
  "default": AlbumCircleUserIconDefault,
  "light": AlbumCircleUserIconLight,
  "regular": AlbumCircleUserIconRegular,
  "thin": AlbumCircleUserIconThin,
};

export const AlbumCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumCircleUserVariants[variant as keyof typeof AlbumCircleUserVariants]
      ?? AlbumCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumCircleUserIcon instead. */
export { AlbumCircleUserIcon as AlbumCircleUser };

const AlbumCollectionVariants = {
  "default": AlbumCollectionIconDefault,
  "light": AlbumCollectionIconLight,
  "regular": AlbumCollectionIconRegular,
  "thin": AlbumCollectionIconThin,
};

export const AlbumCollectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumCollectionVariants[variant as keyof typeof AlbumCollectionVariants]
      ?? AlbumCollectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumCollectionIcon instead. */
export { AlbumCollectionIcon as AlbumCollection };

const AlbumCollectionCirclePlusVariants = {
  "default": AlbumCollectionCirclePlusIconDefault,
  "light": AlbumCollectionCirclePlusIconLight,
  "regular": AlbumCollectionCirclePlusIconRegular,
  "thin": AlbumCollectionCirclePlusIconThin,
};

export const AlbumCollectionCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumCollectionCirclePlusVariants[variant as keyof typeof AlbumCollectionCirclePlusVariants]
      ?? AlbumCollectionCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumCollectionCirclePlusIcon instead. */
export { AlbumCollectionCirclePlusIcon as AlbumCollectionCirclePlus };

const AlbumCollectionCircleUserVariants = {
  "default": AlbumCollectionCircleUserIconDefault,
  "light": AlbumCollectionCircleUserIconLight,
  "regular": AlbumCollectionCircleUserIconRegular,
  "thin": AlbumCollectionCircleUserIconThin,
};

export const AlbumCollectionCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlbumCollectionCircleUserVariants[variant as keyof typeof AlbumCollectionCircleUserVariants]
      ?? AlbumCollectionCircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlbumCollectionCircleUserIcon instead. */
export { AlbumCollectionCircleUserIcon as AlbumCollectionCircleUser };

const AlicornVariants = {
  "default": AlicornIconDefault,
  "light": AlicornIconLight,
  "regular": AlicornIconRegular,
  "thin": AlicornIconThin,
};

export const AlicornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlicornVariants[variant as keyof typeof AlicornVariants]
      ?? AlicornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlicornIcon instead. */
export { AlicornIcon as Alicorn };

const AlienVariants = {
  "default": AlienIconDefault,
  "light": AlienIconLight,
  "regular": AlienIconRegular,
  "thin": AlienIconThin,
};

export const AlienIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlienVariants[variant as keyof typeof AlienVariants]
      ?? AlienVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlienIcon instead. */
export { AlienIcon as Alien };

const Alien8bitVariants = {
  "default": Alien8bitIconDefault,
  "light": Alien8bitIconLight,
  "regular": Alien8bitIconRegular,
  "thin": Alien8bitIconThin,
};

export const Alien8bitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Alien8bitVariants[variant as keyof typeof Alien8bitVariants]
      ?? Alien8bitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Alien8bitIcon instead. */
export { Alien8bitIcon as Alien8bit };

const AlignCenterVariants = {
  "default": AlignCenterIconDefault,
  "light": AlignCenterIconLight,
  "regular": AlignCenterIconRegular,
  "thin": AlignCenterIconThin,
};

export const AlignCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlignCenterVariants[variant as keyof typeof AlignCenterVariants]
      ?? AlignCenterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlignCenterIcon instead. */
export { AlignCenterIcon as AlignCenter };

const AlignJustifyVariants = {
  "default": AlignJustifyIconDefault,
  "light": AlignJustifyIconLight,
  "regular": AlignJustifyIconRegular,
  "thin": AlignJustifyIconThin,
};

export const AlignJustifyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlignJustifyVariants[variant as keyof typeof AlignJustifyVariants]
      ?? AlignJustifyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlignJustifyIcon instead. */
export { AlignJustifyIcon as AlignJustify };

const AlignLeftVariants = {
  "default": AlignLeftIconDefault,
  "light": AlignLeftIconLight,
  "regular": AlignLeftIconRegular,
  "thin": AlignLeftIconThin,
};

export const AlignLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlignLeftVariants[variant as keyof typeof AlignLeftVariants]
      ?? AlignLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlignLeftIcon instead. */
export { AlignLeftIcon as AlignLeft };

const AlignRightVariants = {
  "default": AlignRightIconDefault,
  "light": AlignRightIconLight,
  "regular": AlignRightIconRegular,
  "thin": AlignRightIconThin,
};

export const AlignRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlignRightVariants[variant as keyof typeof AlignRightVariants]
      ?? AlignRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlignRightIcon instead. */
export { AlignRightIcon as AlignRight };

const AlignSlashVariants = {
  "default": AlignSlashIconDefault,
  "light": AlignSlashIconLight,
  "regular": AlignSlashIconRegular,
  "thin": AlignSlashIconThin,
};

export const AlignSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlignSlashVariants[variant as keyof typeof AlignSlashVariants]
      ?? AlignSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlignSlashIcon instead. */
export { AlignSlashIcon as AlignSlash };

const AllergiesVariants = {
  "default": AllergiesIconDefault,
  "light": AllergiesIconLight,
  "regular": AllergiesIconRegular,
  "thin": AllergiesIconThin,
};

export const AllergiesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AllergiesVariants[variant as keyof typeof AllergiesVariants]
      ?? AllergiesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AllergiesIcon instead. */
export { AllergiesIcon as Allergies };

const AlmostEqualToVariants = {
  "light": AlmostEqualToIconLight,
  "regular": AlmostEqualToIconRegular,
  "thin": AlmostEqualToIconThin,
};

export const AlmostEqualToIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlmostEqualToVariants[variant as keyof typeof AlmostEqualToVariants]
      ?? AlmostEqualToVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlmostEqualToIcon instead. */
export { AlmostEqualToIcon as AlmostEqualTo };

const AltVariants = {
  "default": AltIconDefault,
  "light": AltIconLight,
  "regular": AltIconRegular,
  "thin": AltIconThin,
};

export const AltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AltVariants[variant as keyof typeof AltVariants]
      ?? AltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AltIcon instead. */
export { AltIcon as Alt };

const AmbulanceVariants = {
  "default": AmbulanceIconDefault,
  "light": AmbulanceIconLight,
  "regular": AmbulanceIconRegular,
  "thin": AmbulanceIconThin,
};

export const AmbulanceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AmbulanceVariants[variant as keyof typeof AmbulanceVariants]
      ?? AmbulanceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AmbulanceIcon instead. */
export { AmbulanceIcon as Ambulance };

const AmericanSignLanguageInterpretingVariants = {
  "default": AmericanSignLanguageInterpretingIconDefault,
  "light": AmericanSignLanguageInterpretingIconLight,
  "regular": AmericanSignLanguageInterpretingIconRegular,
  "thin": AmericanSignLanguageInterpretingIconThin,
};

export const AmericanSignLanguageInterpretingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AmericanSignLanguageInterpretingVariants[variant as keyof typeof AmericanSignLanguageInterpretingVariants]
      ?? AmericanSignLanguageInterpretingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AmericanSignLanguageInterpretingIcon instead. */
export { AmericanSignLanguageInterpretingIcon as AmericanSignLanguageInterpreting };

const AmpGuitarVariants = {
  "default": AmpGuitarIconDefault,
  "light": AmpGuitarIconLight,
  "regular": AmpGuitarIconRegular,
  "thin": AmpGuitarIconThin,
};

export const AmpGuitarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AmpGuitarVariants[variant as keyof typeof AmpGuitarVariants]
      ?? AmpGuitarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AmpGuitarIcon instead. */
export { AmpGuitarIcon as AmpGuitar };

const AmpersandVariants = {
  "light": AmpersandIconLight,
  "regular": AmpersandIconRegular,
  "thin": AmpersandIconThin,
};

export const AmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AmpersandVariants[variant as keyof typeof AmpersandVariants]
      ?? AmpersandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AmpersandIcon instead. */
export { AmpersandIcon as Ampersand };

const AnalyticsVariants = {
  "default": AnalyticsIconDefault,
  "light": AnalyticsIconLight,
  "regular": AnalyticsIconRegular,
  "thin": AnalyticsIconThin,
};

export const AnalyticsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnalyticsVariants[variant as keyof typeof AnalyticsVariants]
      ?? AnalyticsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnalyticsIcon instead. */
export { AnalyticsIcon as Analytics };

const AnchorVariants = {
  "default": AnchorIconDefault,
  "light": AnchorIconLight,
  "regular": AnchorIconRegular,
  "thin": AnchorIconThin,
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorVariants[variant as keyof typeof AnchorVariants]
      ?? AnchorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorIcon instead. */
export { AnchorIcon as Anchor };

const AnchorCircleCheckVariants = {
  "default": AnchorCircleCheckIconDefault,
  "light": AnchorCircleCheckIconLight,
  "regular": AnchorCircleCheckIconRegular,
  "thin": AnchorCircleCheckIconThin,
};

export const AnchorCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorCircleCheckVariants[variant as keyof typeof AnchorCircleCheckVariants]
      ?? AnchorCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorCircleCheckIcon instead. */
export { AnchorCircleCheckIcon as AnchorCircleCheck };

const AnchorCircleExclamationVariants = {
  "default": AnchorCircleExclamationIconDefault,
  "light": AnchorCircleExclamationIconLight,
  "regular": AnchorCircleExclamationIconRegular,
  "thin": AnchorCircleExclamationIconThin,
};

export const AnchorCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorCircleExclamationVariants[variant as keyof typeof AnchorCircleExclamationVariants]
      ?? AnchorCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorCircleExclamationIcon instead. */
export { AnchorCircleExclamationIcon as AnchorCircleExclamation };

const AnchorCircleXmarkVariants = {
  "default": AnchorCircleXmarkIconDefault,
  "light": AnchorCircleXmarkIconLight,
  "regular": AnchorCircleXmarkIconRegular,
  "thin": AnchorCircleXmarkIconThin,
};

export const AnchorCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorCircleXmarkVariants[variant as keyof typeof AnchorCircleXmarkVariants]
      ?? AnchorCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorCircleXmarkIcon instead. */
export { AnchorCircleXmarkIcon as AnchorCircleXmark };

const AnchorLockVariants = {
  "default": AnchorLockIconDefault,
  "light": AnchorLockIconLight,
  "regular": AnchorLockIconRegular,
  "thin": AnchorLockIconThin,
};

export const AnchorLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorLockVariants[variant as keyof typeof AnchorLockVariants]
      ?? AnchorLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorLockIcon instead. */
export { AnchorLockIcon as AnchorLock };

const AngelVariants = {
  "default": AngelIconDefault,
  "light": AngelIconLight,
  "regular": AngelIconRegular,
  "thin": AngelIconThin,
};

export const AngelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngelVariants[variant as keyof typeof AngelVariants]
      ?? AngelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngelIcon instead. */
export { AngelIcon as Angel };

const AngleVariants = {
  "default": AngleIconDefault,
  "light": AngleIconLight,
  "regular": AngleIconRegular,
  "thin": AngleIconThin,
};

export const AngleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleVariants[variant as keyof typeof AngleVariants]
      ?? AngleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleIcon instead. */
export { AngleIcon as Angle };

const Angle90Variants = {
  "default": Angle90IconDefault,
  "light": Angle90IconLight,
  "regular": Angle90IconRegular,
  "thin": Angle90IconThin,
};

export const Angle90Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Angle90Variants[variant as keyof typeof Angle90Variants]
      ?? Angle90Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Angle90Icon instead. */
export { Angle90Icon as Angle90 };

const AngleDoubleDownVariants = {
  "default": AngleDoubleDownIconDefault,
  "light": AngleDoubleDownIconLight,
  "regular": AngleDoubleDownIconRegular,
  "thin": AngleDoubleDownIconThin,
};

export const AngleDoubleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDoubleDownVariants[variant as keyof typeof AngleDoubleDownVariants]
      ?? AngleDoubleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDoubleDownIcon instead. */
export { AngleDoubleDownIcon as AngleDoubleDown };

const AngleDoubleLeftVariants = {
  "default": AngleDoubleLeftIconDefault,
  "light": AngleDoubleLeftIconLight,
  "regular": AngleDoubleLeftIconRegular,
  "thin": AngleDoubleLeftIconThin,
};

export const AngleDoubleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDoubleLeftVariants[variant as keyof typeof AngleDoubleLeftVariants]
      ?? AngleDoubleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDoubleLeftIcon instead. */
export { AngleDoubleLeftIcon as AngleDoubleLeft };

const AngleDoubleRightVariants = {
  "default": AngleDoubleRightIconDefault,
  "light": AngleDoubleRightIconLight,
  "regular": AngleDoubleRightIconRegular,
  "thin": AngleDoubleRightIconThin,
};

export const AngleDoubleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDoubleRightVariants[variant as keyof typeof AngleDoubleRightVariants]
      ?? AngleDoubleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDoubleRightIcon instead. */
export { AngleDoubleRightIcon as AngleDoubleRight };

const AngleDoubleUpVariants = {
  "default": AngleDoubleUpIconDefault,
  "light": AngleDoubleUpIconLight,
  "regular": AngleDoubleUpIconRegular,
  "thin": AngleDoubleUpIconThin,
};

export const AngleDoubleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDoubleUpVariants[variant as keyof typeof AngleDoubleUpVariants]
      ?? AngleDoubleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDoubleUpIcon instead. */
export { AngleDoubleUpIcon as AngleDoubleUp };

const AngleDownVariants = {
  "light": AngleDownIconLight,
  "regular": AngleDownIconRegular,
  "thin": AngleDownIconThin,
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDownVariants[variant as keyof typeof AngleDownVariants]
      ?? AngleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDownIcon instead. */
export { AngleDownIcon as AngleDown };

const AngleLeftVariants = {
  "light": AngleLeftIconLight,
  "regular": AngleLeftIconRegular,
  "thin": AngleLeftIconThin,
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleLeftVariants[variant as keyof typeof AngleLeftVariants]
      ?? AngleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleLeftIcon instead. */
export { AngleLeftIcon as AngleLeft };

const AngleRightVariants = {
  "light": AngleRightIconLight,
  "regular": AngleRightIconRegular,
  "thin": AngleRightIconThin,
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleRightVariants[variant as keyof typeof AngleRightVariants]
      ?? AngleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleRightIcon instead. */
export { AngleRightIcon as AngleRight };

const AngleUpVariants = {
  "light": AngleUpIconLight,
  "regular": AngleUpIconRegular,
  "thin": AngleUpIconThin,
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleUpVariants[variant as keyof typeof AngleUpVariants]
      ?? AngleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleUpIcon instead. */
export { AngleUpIcon as AngleUp };

const AnglesUpDownVariants = {
  "default": AnglesUpDownIconDefault,
  "light": AnglesUpDownIconLight,
  "regular": AnglesUpDownIconRegular,
  "thin": AnglesUpDownIconThin,
};

export const AnglesUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnglesUpDownVariants[variant as keyof typeof AnglesUpDownVariants]
      ?? AnglesUpDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnglesUpDownIcon instead. */
export { AnglesUpDownIcon as AnglesUpDown };

const AngryVariants = {
  "default": AngryIconDefault,
  "light": AngryIconLight,
  "regular": AngryIconRegular,
  "thin": AngryIconThin,
};

export const AngryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngryVariants[variant as keyof typeof AngryVariants]
      ?? AngryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngryIcon instead. */
export { AngryIcon as Angry };

const AnkhVariants = {
  "default": AnkhIconDefault,
  "light": AnkhIconLight,
  "regular": AnkhIconRegular,
  "thin": AnkhIconThin,
};

export const AnkhIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnkhVariants[variant as keyof typeof AnkhVariants]
      ?? AnkhVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnkhIcon instead. */
export { AnkhIcon as Ankh };

const AntVariants = {
  "default": AntIconDefault,
  "light": AntIconLight,
  "regular": AntIconRegular,
  "thin": AntIconThin,
};

export const AntIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AntVariants[variant as keyof typeof AntVariants]
      ?? AntVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AntIcon instead. */
export { AntIcon as Ant };

const ApartmentVariants = {
  "default": ApartmentIconDefault,
  "light": ApartmentIconLight,
  "regular": ApartmentIconRegular,
  "thin": ApartmentIconThin,
};

export const ApartmentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ApartmentVariants[variant as keyof typeof ApartmentVariants]
      ?? ApartmentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ApartmentIcon instead. */
export { ApartmentIcon as Apartment };

const ApertureVariants = {
  "default": ApertureIconDefault,
  "light": ApertureIconLight,
  "regular": ApertureIconRegular,
  "thin": ApertureIconThin,
};

export const ApertureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ApertureVariants[variant as keyof typeof ApertureVariants]
      ?? ApertureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ApertureIcon instead. */
export { ApertureIcon as Aperture };

const ApostropheVariants = {
  "light": ApostropheIconLight,
  "regular": ApostropheIconRegular,
  "thin": ApostropheIconThin,
};

export const ApostropheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ApostropheVariants[variant as keyof typeof ApostropheVariants]
      ?? ApostropheVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ApostropheIcon instead. */
export { ApostropheIcon as Apostrophe };

const AppleAltVariants = {
  "default": AppleAltIconDefault,
  "light": AppleAltIconLight,
  "regular": AppleAltIconRegular,
  "thin": AppleAltIconThin,
};

export const AppleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AppleAltVariants[variant as keyof typeof AppleAltVariants]
      ?? AppleAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AppleAltIcon instead. */
export { AppleAltIcon as AppleAlt };

const AppleCoreVariants = {
  "default": AppleCoreIconDefault,
  "light": AppleCoreIconLight,
  "regular": AppleCoreIconRegular,
  "thin": AppleCoreIconThin,
};

export const AppleCoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AppleCoreVariants[variant as keyof typeof AppleCoreVariants]
      ?? AppleCoreVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AppleCoreIcon instead. */
export { AppleCoreIcon as AppleCore };

const AquariusVariants = {
  "light": AquariusIconLight,
  "regular": AquariusIconRegular,
  "thin": AquariusIconThin,
};

export const AquariusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AquariusVariants[variant as keyof typeof AquariusVariants]
      ?? AquariusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AquariusIcon instead. */
export { AquariusIcon as Aquarius };

const ArchiveVariants = {
  "default": ArchiveIconDefault,
  "light": ArchiveIconLight,
  "regular": ArchiveIconRegular,
  "thin": ArchiveIconThin,
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchiveVariants[variant as keyof typeof ArchiveVariants]
      ?? ArchiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchiveIcon instead. */
export { ArchiveIcon as Archive };

const ArchwayVariants = {
  "default": ArchwayIconDefault,
  "light": ArchwayIconLight,
  "regular": ArchwayIconRegular,
  "thin": ArchwayIconThin,
};

export const ArchwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchwayVariants[variant as keyof typeof ArchwayVariants]
      ?? ArchwayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchwayIcon instead. */
export { ArchwayIcon as Archway };

const AreaChartVariants = {
  "default": AreaChartIconDefault,
  "light": AreaChartIconLight,
  "regular": AreaChartIconRegular,
  "thin": AreaChartIconThin,
};

export const AreaChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AreaChartVariants[variant as keyof typeof AreaChartVariants]
      ?? AreaChartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AreaChartIcon instead. */
export { AreaChartIcon as AreaChart };

const AriesVariants = {
  "light": AriesIconLight,
  "regular": AriesIconRegular,
  "thin": AriesIconThin,
};

export const AriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AriesVariants[variant as keyof typeof AriesVariants]
      ?? AriesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AriesIcon instead. */
export { AriesIcon as Aries };

const ArrowAltCircleDownVariants = {
  "default": ArrowAltCircleDownIconDefault,
  "light": ArrowAltCircleDownIconLight,
  "regular": ArrowAltCircleDownIconRegular,
  "thin": ArrowAltCircleDownIconThin,
};

export const ArrowAltCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltCircleDownVariants[variant as keyof typeof ArrowAltCircleDownVariants]
      ?? ArrowAltCircleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltCircleDownIcon instead. */
export { ArrowAltCircleDownIcon as ArrowAltCircleDown };

const ArrowAltCircleLeftVariants = {
  "default": ArrowAltCircleLeftIconDefault,
  "light": ArrowAltCircleLeftIconLight,
  "regular": ArrowAltCircleLeftIconRegular,
  "thin": ArrowAltCircleLeftIconThin,
};

export const ArrowAltCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltCircleLeftVariants[variant as keyof typeof ArrowAltCircleLeftVariants]
      ?? ArrowAltCircleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltCircleLeftIcon instead. */
export { ArrowAltCircleLeftIcon as ArrowAltCircleLeft };

const ArrowAltCircleRightVariants = {
  "default": ArrowAltCircleRightIconDefault,
  "light": ArrowAltCircleRightIconLight,
  "regular": ArrowAltCircleRightIconRegular,
  "thin": ArrowAltCircleRightIconThin,
};

export const ArrowAltCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltCircleRightVariants[variant as keyof typeof ArrowAltCircleRightVariants]
      ?? ArrowAltCircleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltCircleRightIcon instead. */
export { ArrowAltCircleRightIcon as ArrowAltCircleRight };

const ArrowAltCircleUpVariants = {
  "default": ArrowAltCircleUpIconDefault,
  "light": ArrowAltCircleUpIconLight,
  "regular": ArrowAltCircleUpIconRegular,
  "thin": ArrowAltCircleUpIconThin,
};

export const ArrowAltCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltCircleUpVariants[variant as keyof typeof ArrowAltCircleUpVariants]
      ?? ArrowAltCircleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltCircleUpIcon instead. */
export { ArrowAltCircleUpIcon as ArrowAltCircleUp };

const ArrowAltDownVariants = {
  "default": ArrowAltDownIconDefault,
  "light": ArrowAltDownIconLight,
  "regular": ArrowAltDownIconRegular,
  "thin": ArrowAltDownIconThin,
};

export const ArrowAltDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltDownVariants[variant as keyof typeof ArrowAltDownVariants]
      ?? ArrowAltDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltDownIcon instead. */
export { ArrowAltDownIcon as ArrowAltDown };

const ArrowAltFromBottomVariants = {
  "default": ArrowAltFromBottomIconDefault,
  "light": ArrowAltFromBottomIconLight,
  "regular": ArrowAltFromBottomIconRegular,
  "thin": ArrowAltFromBottomIconThin,
};

export const ArrowAltFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltFromBottomVariants[variant as keyof typeof ArrowAltFromBottomVariants]
      ?? ArrowAltFromBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltFromBottomIcon instead. */
export { ArrowAltFromBottomIcon as ArrowAltFromBottom };

const ArrowAltFromLeftVariants = {
  "default": ArrowAltFromLeftIconDefault,
  "light": ArrowAltFromLeftIconLight,
  "regular": ArrowAltFromLeftIconRegular,
  "thin": ArrowAltFromLeftIconThin,
};

export const ArrowAltFromLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltFromLeftVariants[variant as keyof typeof ArrowAltFromLeftVariants]
      ?? ArrowAltFromLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltFromLeftIcon instead. */
export { ArrowAltFromLeftIcon as ArrowAltFromLeft };

const ArrowAltFromRightVariants = {
  "default": ArrowAltFromRightIconDefault,
  "light": ArrowAltFromRightIconLight,
  "regular": ArrowAltFromRightIconRegular,
  "thin": ArrowAltFromRightIconThin,
};

export const ArrowAltFromRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltFromRightVariants[variant as keyof typeof ArrowAltFromRightVariants]
      ?? ArrowAltFromRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltFromRightIcon instead. */
export { ArrowAltFromRightIcon as ArrowAltFromRight };

const ArrowAltFromTopVariants = {
  "default": ArrowAltFromTopIconDefault,
  "light": ArrowAltFromTopIconLight,
  "regular": ArrowAltFromTopIconRegular,
  "thin": ArrowAltFromTopIconThin,
};

export const ArrowAltFromTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltFromTopVariants[variant as keyof typeof ArrowAltFromTopVariants]
      ?? ArrowAltFromTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltFromTopIcon instead. */
export { ArrowAltFromTopIcon as ArrowAltFromTop };

const ArrowAltLeftVariants = {
  "default": ArrowAltLeftIconDefault,
  "light": ArrowAltLeftIconLight,
  "regular": ArrowAltLeftIconRegular,
  "thin": ArrowAltLeftIconThin,
};

export const ArrowAltLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltLeftVariants[variant as keyof typeof ArrowAltLeftVariants]
      ?? ArrowAltLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltLeftIcon instead. */
export { ArrowAltLeftIcon as ArrowAltLeft };

const ArrowAltRightVariants = {
  "default": ArrowAltRightIconDefault,
  "light": ArrowAltRightIconLight,
  "regular": ArrowAltRightIconRegular,
  "thin": ArrowAltRightIconThin,
};

export const ArrowAltRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltRightVariants[variant as keyof typeof ArrowAltRightVariants]
      ?? ArrowAltRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltRightIcon instead. */
export { ArrowAltRightIcon as ArrowAltRight };

const ArrowAltSquareDownVariants = {
  "default": ArrowAltSquareDownIconDefault,
  "light": ArrowAltSquareDownIconLight,
  "regular": ArrowAltSquareDownIconRegular,
  "thin": ArrowAltSquareDownIconThin,
};

export const ArrowAltSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltSquareDownVariants[variant as keyof typeof ArrowAltSquareDownVariants]
      ?? ArrowAltSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltSquareDownIcon instead. */
export { ArrowAltSquareDownIcon as ArrowAltSquareDown };

const ArrowAltSquareLeftVariants = {
  "default": ArrowAltSquareLeftIconDefault,
  "light": ArrowAltSquareLeftIconLight,
  "regular": ArrowAltSquareLeftIconRegular,
  "thin": ArrowAltSquareLeftIconThin,
};

export const ArrowAltSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltSquareLeftVariants[variant as keyof typeof ArrowAltSquareLeftVariants]
      ?? ArrowAltSquareLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltSquareLeftIcon instead. */
export { ArrowAltSquareLeftIcon as ArrowAltSquareLeft };

const ArrowAltSquareRightVariants = {
  "default": ArrowAltSquareRightIconDefault,
  "light": ArrowAltSquareRightIconLight,
  "regular": ArrowAltSquareRightIconRegular,
  "thin": ArrowAltSquareRightIconThin,
};

export const ArrowAltSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltSquareRightVariants[variant as keyof typeof ArrowAltSquareRightVariants]
      ?? ArrowAltSquareRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltSquareRightIcon instead. */
export { ArrowAltSquareRightIcon as ArrowAltSquareRight };

const ArrowAltSquareUpVariants = {
  "default": ArrowAltSquareUpIconDefault,
  "light": ArrowAltSquareUpIconLight,
  "regular": ArrowAltSquareUpIconRegular,
  "thin": ArrowAltSquareUpIconThin,
};

export const ArrowAltSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltSquareUpVariants[variant as keyof typeof ArrowAltSquareUpVariants]
      ?? ArrowAltSquareUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltSquareUpIcon instead. */
export { ArrowAltSquareUpIcon as ArrowAltSquareUp };

const ArrowAltToBottomVariants = {
  "default": ArrowAltToBottomIconDefault,
  "light": ArrowAltToBottomIconLight,
  "regular": ArrowAltToBottomIconRegular,
  "thin": ArrowAltToBottomIconThin,
};

export const ArrowAltToBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltToBottomVariants[variant as keyof typeof ArrowAltToBottomVariants]
      ?? ArrowAltToBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltToBottomIcon instead. */
export { ArrowAltToBottomIcon as ArrowAltToBottom };

const ArrowAltToLeftVariants = {
  "default": ArrowAltToLeftIconDefault,
  "light": ArrowAltToLeftIconLight,
  "regular": ArrowAltToLeftIconRegular,
  "thin": ArrowAltToLeftIconThin,
};

export const ArrowAltToLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltToLeftVariants[variant as keyof typeof ArrowAltToLeftVariants]
      ?? ArrowAltToLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltToLeftIcon instead. */
export { ArrowAltToLeftIcon as ArrowAltToLeft };

const ArrowAltToRightVariants = {
  "default": ArrowAltToRightIconDefault,
  "light": ArrowAltToRightIconLight,
  "regular": ArrowAltToRightIconRegular,
  "thin": ArrowAltToRightIconThin,
};

export const ArrowAltToRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltToRightVariants[variant as keyof typeof ArrowAltToRightVariants]
      ?? ArrowAltToRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltToRightIcon instead. */
export { ArrowAltToRightIcon as ArrowAltToRight };

const ArrowAltToTopVariants = {
  "default": ArrowAltToTopIconDefault,
  "light": ArrowAltToTopIconLight,
  "regular": ArrowAltToTopIconRegular,
  "thin": ArrowAltToTopIconThin,
};

export const ArrowAltToTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltToTopVariants[variant as keyof typeof ArrowAltToTopVariants]
      ?? ArrowAltToTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltToTopIcon instead. */
export { ArrowAltToTopIcon as ArrowAltToTop };

const ArrowAltUpVariants = {
  "default": ArrowAltUpIconDefault,
  "light": ArrowAltUpIconLight,
  "regular": ArrowAltUpIconRegular,
  "thin": ArrowAltUpIconThin,
};

export const ArrowAltUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowAltUpVariants[variant as keyof typeof ArrowAltUpVariants]
      ?? ArrowAltUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowAltUpIcon instead. */
export { ArrowAltUpIcon as ArrowAltUp };

const ArrowArcheryVariants = {
  "default": ArrowArcheryIconDefault,
  "light": ArrowArcheryIconLight,
  "regular": ArrowArcheryIconRegular,
  "thin": ArrowArcheryIconThin,
};

export const ArrowArcheryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowArcheryVariants[variant as keyof typeof ArrowArcheryVariants]
      ?? ArrowArcheryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowArcheryIcon instead. */
export { ArrowArcheryIcon as ArrowArchery };

const ArrowCircleDownVariants = {
  "default": ArrowCircleDownIconDefault,
  "light": ArrowCircleDownIconLight,
  "regular": ArrowCircleDownIconRegular,
  "thin": ArrowCircleDownIconThin,
};

export const ArrowCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleDownVariants[variant as keyof typeof ArrowCircleDownVariants]
      ?? ArrowCircleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleDownIcon instead. */
export { ArrowCircleDownIcon as ArrowCircleDown };

const ArrowCircleLeftVariants = {
  "default": ArrowCircleLeftIconDefault,
  "light": ArrowCircleLeftIconLight,
  "regular": ArrowCircleLeftIconRegular,
  "thin": ArrowCircleLeftIconThin,
};

export const ArrowCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleLeftVariants[variant as keyof typeof ArrowCircleLeftVariants]
      ?? ArrowCircleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleLeftIcon instead. */
export { ArrowCircleLeftIcon as ArrowCircleLeft };

const ArrowCircleRightVariants = {
  "default": ArrowCircleRightIconDefault,
  "light": ArrowCircleRightIconLight,
  "regular": ArrowCircleRightIconRegular,
  "thin": ArrowCircleRightIconThin,
};

export const ArrowCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleRightVariants[variant as keyof typeof ArrowCircleRightVariants]
      ?? ArrowCircleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleRightIcon instead. */
export { ArrowCircleRightIcon as ArrowCircleRight };

const ArrowCircleUpVariants = {
  "default": ArrowCircleUpIconDefault,
  "light": ArrowCircleUpIconLight,
  "regular": ArrowCircleUpIconRegular,
  "thin": ArrowCircleUpIconThin,
};

export const ArrowCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleUpVariants[variant as keyof typeof ArrowCircleUpVariants]
      ?? ArrowCircleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleUpIcon instead. */
export { ArrowCircleUpIcon as ArrowCircleUp };

const ArrowDownVariants = {
  "default": ArrowDownIconDefault,
  "light": ArrowDownIconLight,
  "regular": ArrowDownIconRegular,
  "thin": ArrowDownIconThin,
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownVariants[variant as keyof typeof ArrowDownVariants]
      ?? ArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownIcon instead. */
export { ArrowDownIcon as ArrowDown };

const ArrowDown19Variants = {
  "default": ArrowDown19IconDefault,
  "light": ArrowDown19IconLight,
  "regular": ArrowDown19IconRegular,
  "thin": ArrowDown19IconThin,
};

export const ArrowDown19Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDown19Variants[variant as keyof typeof ArrowDown19Variants]
      ?? ArrowDown19Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDown19Icon instead. */
export { ArrowDown19Icon as ArrowDown19 };

const ArrowDown91Variants = {
  "default": ArrowDown91IconDefault,
  "light": ArrowDown91IconLight,
  "regular": ArrowDown91IconRegular,
  "thin": ArrowDown91IconThin,
};

export const ArrowDown91Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDown91Variants[variant as keyof typeof ArrowDown91Variants]
      ?? ArrowDown91Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDown91Icon instead. */
export { ArrowDown91Icon as ArrowDown91 };

const ArrowDownAZVariants = {
  "default": ArrowDownAZIconDefault,
  "light": ArrowDownAZIconLight,
  "regular": ArrowDownAZIconRegular,
  "thin": ArrowDownAZIconThin,
};

export const ArrowDownAZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownAZVariants[variant as keyof typeof ArrowDownAZVariants]
      ?? ArrowDownAZVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownAZIcon instead. */
export { ArrowDownAZIcon as ArrowDownAZ };

const ArrowDownArrowUpVariants = {
  "default": ArrowDownArrowUpIconDefault,
  "light": ArrowDownArrowUpIconLight,
  "regular": ArrowDownArrowUpIconRegular,
  "thin": ArrowDownArrowUpIconThin,
};

export const ArrowDownArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownArrowUpVariants[variant as keyof typeof ArrowDownArrowUpVariants]
      ?? ArrowDownArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownArrowUpIcon instead. */
export { ArrowDownArrowUpIcon as ArrowDownArrowUp };

const ArrowDownBigSmallVariants = {
  "default": ArrowDownBigSmallIconDefault,
  "light": ArrowDownBigSmallIconLight,
  "regular": ArrowDownBigSmallIconRegular,
  "thin": ArrowDownBigSmallIconThin,
};

export const ArrowDownBigSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownBigSmallVariants[variant as keyof typeof ArrowDownBigSmallVariants]
      ?? ArrowDownBigSmallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownBigSmallIcon instead. */
export { ArrowDownBigSmallIcon as ArrowDownBigSmall };

const ArrowDownFromArcVariants = {
  "default": ArrowDownFromArcIconDefault,
  "light": ArrowDownFromArcIconLight,
  "regular": ArrowDownFromArcIconRegular,
  "thin": ArrowDownFromArcIconThin,
};

export const ArrowDownFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownFromArcVariants[variant as keyof typeof ArrowDownFromArcVariants]
      ?? ArrowDownFromArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownFromArcIcon instead. */
export { ArrowDownFromArcIcon as ArrowDownFromArc };

const ArrowDownFromBracketVariants = {
  "default": ArrowDownFromBracketIconDefault,
  "light": ArrowDownFromBracketIconLight,
  "regular": ArrowDownFromBracketIconRegular,
  "thin": ArrowDownFromBracketIconThin,
};

export const ArrowDownFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownFromBracketVariants[variant as keyof typeof ArrowDownFromBracketVariants]
      ?? ArrowDownFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownFromBracketIcon instead. */
export { ArrowDownFromBracketIcon as ArrowDownFromBracket };

const ArrowDownFromDottedLineVariants = {
  "default": ArrowDownFromDottedLineIconDefault,
  "light": ArrowDownFromDottedLineIconLight,
  "regular": ArrowDownFromDottedLineIconRegular,
  "thin": ArrowDownFromDottedLineIconThin,
};

export const ArrowDownFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownFromDottedLineVariants[variant as keyof typeof ArrowDownFromDottedLineVariants]
      ?? ArrowDownFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownFromDottedLineIcon instead. */
export { ArrowDownFromDottedLineIcon as ArrowDownFromDottedLine };

const ArrowDownFromLineVariants = {
  "default": ArrowDownFromLineIconDefault,
  "light": ArrowDownFromLineIconLight,
  "regular": ArrowDownFromLineIconRegular,
  "thin": ArrowDownFromLineIconThin,
};

export const ArrowDownFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownFromLineVariants[variant as keyof typeof ArrowDownFromLineVariants]
      ?? ArrowDownFromLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownFromLineIcon instead. */
export { ArrowDownFromLineIcon as ArrowDownFromLine };

const ArrowDownLeftVariants = {
  "default": ArrowDownLeftIconDefault,
  "light": ArrowDownLeftIconLight,
  "regular": ArrowDownLeftIconRegular,
  "thin": ArrowDownLeftIconThin,
};

export const ArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownLeftVariants[variant as keyof typeof ArrowDownLeftVariants]
      ?? ArrowDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownLeftIcon instead. */
export { ArrowDownLeftIcon as ArrowDownLeft };

const ArrowDownLeftAndArrowUpRightToCenterVariants = {
  "default": ArrowDownLeftAndArrowUpRightToCenterIconDefault,
  "light": ArrowDownLeftAndArrowUpRightToCenterIconLight,
  "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegular,
  "thin": ArrowDownLeftAndArrowUpRightToCenterIconThin,
};

export const ArrowDownLeftAndArrowUpRightToCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownLeftAndArrowUpRightToCenterVariants[variant as keyof typeof ArrowDownLeftAndArrowUpRightToCenterVariants]
      ?? ArrowDownLeftAndArrowUpRightToCenterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownLeftAndArrowUpRightToCenterIcon instead. */
export { ArrowDownLeftAndArrowUpRightToCenterIcon as ArrowDownLeftAndArrowUpRightToCenter };

const ArrowDownLongVariants = {
  "default": ArrowDownLongIconDefault,
  "light": ArrowDownLongIconLight,
  "regular": ArrowDownLongIconRegular,
  "thin": ArrowDownLongIconThin,
};

export const ArrowDownLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownLongVariants[variant as keyof typeof ArrowDownLongVariants]
      ?? ArrowDownLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownLongIcon instead. */
export { ArrowDownLongIcon as ArrowDownLong };

const ArrowDownLongToLineVariants = {
  "default": ArrowDownLongToLineIconDefault,
  "light": ArrowDownLongToLineIconLight,
  "regular": ArrowDownLongToLineIconRegular,
  "thin": ArrowDownLongToLineIconThin,
};

export const ArrowDownLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownLongToLineVariants[variant as keyof typeof ArrowDownLongToLineVariants]
      ?? ArrowDownLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownLongToLineIcon instead. */
export { ArrowDownLongToLineIcon as ArrowDownLongToLine };

const ArrowDownRightVariants = {
  "default": ArrowDownRightIconDefault,
  "light": ArrowDownRightIconLight,
  "regular": ArrowDownRightIconRegular,
  "thin": ArrowDownRightIconThin,
};

export const ArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownRightVariants[variant as keyof typeof ArrowDownRightVariants]
      ?? ArrowDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownRightIcon instead. */
export { ArrowDownRightIcon as ArrowDownRight };

const ArrowDownShortWideVariants = {
  "default": ArrowDownShortWideIconDefault,
  "light": ArrowDownShortWideIconLight,
  "regular": ArrowDownShortWideIconRegular,
  "thin": ArrowDownShortWideIconThin,
};

export const ArrowDownShortWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownShortWideVariants[variant as keyof typeof ArrowDownShortWideVariants]
      ?? ArrowDownShortWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownShortWideIcon instead. */
export { ArrowDownShortWideIcon as ArrowDownShortWide };

const ArrowDownSmallBigVariants = {
  "default": ArrowDownSmallBigIconDefault,
  "light": ArrowDownSmallBigIconLight,
  "regular": ArrowDownSmallBigIconRegular,
  "thin": ArrowDownSmallBigIconThin,
};

export const ArrowDownSmallBigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownSmallBigVariants[variant as keyof typeof ArrowDownSmallBigVariants]
      ?? ArrowDownSmallBigVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownSmallBigIcon instead. */
export { ArrowDownSmallBigIcon as ArrowDownSmallBig };

const ArrowDownSquareTriangleVariants = {
  "default": ArrowDownSquareTriangleIconDefault,
  "light": ArrowDownSquareTriangleIconLight,
  "regular": ArrowDownSquareTriangleIconRegular,
  "thin": ArrowDownSquareTriangleIconThin,
};

export const ArrowDownSquareTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownSquareTriangleVariants[variant as keyof typeof ArrowDownSquareTriangleVariants]
      ?? ArrowDownSquareTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownSquareTriangleIcon instead. */
export { ArrowDownSquareTriangleIcon as ArrowDownSquareTriangle };

const ArrowDownToArcVariants = {
  "default": ArrowDownToArcIconDefault,
  "light": ArrowDownToArcIconLight,
  "regular": ArrowDownToArcIconRegular,
  "thin": ArrowDownToArcIconThin,
};

export const ArrowDownToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToArcVariants[variant as keyof typeof ArrowDownToArcVariants]
      ?? ArrowDownToArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToArcIcon instead. */
export { ArrowDownToArcIcon as ArrowDownToArc };

const ArrowDownToBracketVariants = {
  "default": ArrowDownToBracketIconDefault,
  "light": ArrowDownToBracketIconLight,
  "regular": ArrowDownToBracketIconRegular,
  "thin": ArrowDownToBracketIconThin,
};

export const ArrowDownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToBracketVariants[variant as keyof typeof ArrowDownToBracketVariants]
      ?? ArrowDownToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToBracketIcon instead. */
export { ArrowDownToBracketIcon as ArrowDownToBracket };

const ArrowDownToDottedLineVariants = {
  "default": ArrowDownToDottedLineIconDefault,
  "light": ArrowDownToDottedLineIconLight,
  "regular": ArrowDownToDottedLineIconRegular,
  "thin": ArrowDownToDottedLineIconThin,
};

export const ArrowDownToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToDottedLineVariants[variant as keyof typeof ArrowDownToDottedLineVariants]
      ?? ArrowDownToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToDottedLineIcon instead. */
export { ArrowDownToDottedLineIcon as ArrowDownToDottedLine };

const ArrowDownToLineVariants = {
  "default": ArrowDownToLineIconDefault,
  "light": ArrowDownToLineIconLight,
  "regular": ArrowDownToLineIconRegular,
  "thin": ArrowDownToLineIconThin,
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToLineVariants[variant as keyof typeof ArrowDownToLineVariants]
      ?? ArrowDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToLineIcon instead. */
export { ArrowDownToLineIcon as ArrowDownToLine };

const ArrowDownToSquareVariants = {
  "default": ArrowDownToSquareIconDefault,
  "light": ArrowDownToSquareIconLight,
  "regular": ArrowDownToSquareIconRegular,
  "thin": ArrowDownToSquareIconThin,
};

export const ArrowDownToSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToSquareVariants[variant as keyof typeof ArrowDownToSquareVariants]
      ?? ArrowDownToSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToSquareIcon instead. */
export { ArrowDownToSquareIcon as ArrowDownToSquare };

const ArrowDownTriangleSquareVariants = {
  "default": ArrowDownTriangleSquareIconDefault,
  "light": ArrowDownTriangleSquareIconLight,
  "regular": ArrowDownTriangleSquareIconRegular,
  "thin": ArrowDownTriangleSquareIconThin,
};

export const ArrowDownTriangleSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownTriangleSquareVariants[variant as keyof typeof ArrowDownTriangleSquareVariants]
      ?? ArrowDownTriangleSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownTriangleSquareIcon instead. */
export { ArrowDownTriangleSquareIcon as ArrowDownTriangleSquare };

const ArrowDownUpAcrossLineVariants = {
  "default": ArrowDownUpAcrossLineIconDefault,
  "light": ArrowDownUpAcrossLineIconLight,
  "regular": ArrowDownUpAcrossLineIconRegular,
  "thin": ArrowDownUpAcrossLineIconThin,
};

export const ArrowDownUpAcrossLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownUpAcrossLineVariants[variant as keyof typeof ArrowDownUpAcrossLineVariants]
      ?? ArrowDownUpAcrossLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownUpAcrossLineIcon instead. */
export { ArrowDownUpAcrossLineIcon as ArrowDownUpAcrossLine };

const ArrowDownUpLockVariants = {
  "default": ArrowDownUpLockIconDefault,
  "light": ArrowDownUpLockIconLight,
  "regular": ArrowDownUpLockIconRegular,
  "thin": ArrowDownUpLockIconThin,
};

export const ArrowDownUpLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownUpLockVariants[variant as keyof typeof ArrowDownUpLockVariants]
      ?? ArrowDownUpLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownUpLockIcon instead. */
export { ArrowDownUpLockIcon as ArrowDownUpLock };

const ArrowDownWideShortVariants = {
  "default": ArrowDownWideShortIconDefault,
  "light": ArrowDownWideShortIconLight,
  "regular": ArrowDownWideShortIconRegular,
  "thin": ArrowDownWideShortIconThin,
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownWideShortVariants[variant as keyof typeof ArrowDownWideShortVariants]
      ?? ArrowDownWideShortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownWideShortIcon instead. */
export { ArrowDownWideShortIcon as ArrowDownWideShort };

const ArrowDownZAVariants = {
  "default": ArrowDownZAIconDefault,
  "light": ArrowDownZAIconLight,
  "regular": ArrowDownZAIconRegular,
  "thin": ArrowDownZAIconThin,
};

export const ArrowDownZAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownZAVariants[variant as keyof typeof ArrowDownZAVariants]
      ?? ArrowDownZAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownZAIcon instead. */
export { ArrowDownZAIcon as ArrowDownZA };

const ArrowFromBottomVariants = {
  "default": ArrowFromBottomIconDefault,
  "light": ArrowFromBottomIconLight,
  "regular": ArrowFromBottomIconRegular,
  "thin": ArrowFromBottomIconThin,
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromBottomVariants[variant as keyof typeof ArrowFromBottomVariants]
      ?? ArrowFromBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromBottomIcon instead. */
export { ArrowFromBottomIcon as ArrowFromBottom };

const ArrowFromLeftVariants = {
  "default": ArrowFromLeftIconDefault,
  "light": ArrowFromLeftIconLight,
  "regular": ArrowFromLeftIconRegular,
  "thin": ArrowFromLeftIconThin,
};

export const ArrowFromLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromLeftVariants[variant as keyof typeof ArrowFromLeftVariants]
      ?? ArrowFromLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromLeftIcon instead. */
export { ArrowFromLeftIcon as ArrowFromLeft };

const ArrowFromRightVariants = {
  "default": ArrowFromRightIconDefault,
  "light": ArrowFromRightIconLight,
  "regular": ArrowFromRightIconRegular,
  "thin": ArrowFromRightIconThin,
};

export const ArrowFromRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromRightVariants[variant as keyof typeof ArrowFromRightVariants]
      ?? ArrowFromRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromRightIcon instead. */
export { ArrowFromRightIcon as ArrowFromRight };

const ArrowLeftVariants = {
  "default": ArrowLeftIconDefault,
  "light": ArrowLeftIconLight,
  "regular": ArrowLeftIconRegular,
  "thin": ArrowLeftIconThin,
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftVariants[variant as keyof typeof ArrowLeftVariants]
      ?? ArrowLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftIcon instead. */
export { ArrowLeftIcon as ArrowLeft };

const ArrowLeftArrowRightVariants = {
  "default": ArrowLeftArrowRightIconDefault,
  "light": ArrowLeftArrowRightIconLight,
  "regular": ArrowLeftArrowRightIconRegular,
  "thin": ArrowLeftArrowRightIconThin,
};

export const ArrowLeftArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftArrowRightVariants[variant as keyof typeof ArrowLeftArrowRightVariants]
      ?? ArrowLeftArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftArrowRightIcon instead. */
export { ArrowLeftArrowRightIcon as ArrowLeftArrowRight };

const ArrowLeftFromArcVariants = {
  "default": ArrowLeftFromArcIconDefault,
  "light": ArrowLeftFromArcIconLight,
  "regular": ArrowLeftFromArcIconRegular,
  "thin": ArrowLeftFromArcIconThin,
};

export const ArrowLeftFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftFromArcVariants[variant as keyof typeof ArrowLeftFromArcVariants]
      ?? ArrowLeftFromArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftFromArcIcon instead. */
export { ArrowLeftFromArcIcon as ArrowLeftFromArc };

const ArrowLeftFromBracketVariants = {
  "default": ArrowLeftFromBracketIconDefault,
  "light": ArrowLeftFromBracketIconLight,
  "regular": ArrowLeftFromBracketIconRegular,
  "thin": ArrowLeftFromBracketIconThin,
};

export const ArrowLeftFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftFromBracketVariants[variant as keyof typeof ArrowLeftFromBracketVariants]
      ?? ArrowLeftFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftFromBracketIcon instead. */
export { ArrowLeftFromBracketIcon as ArrowLeftFromBracket };

const ArrowLeftFromDottedLineVariants = {
  "default": ArrowLeftFromDottedLineIconDefault,
  "light": ArrowLeftFromDottedLineIconLight,
  "regular": ArrowLeftFromDottedLineIconRegular,
  "thin": ArrowLeftFromDottedLineIconThin,
};

export const ArrowLeftFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftFromDottedLineVariants[variant as keyof typeof ArrowLeftFromDottedLineVariants]
      ?? ArrowLeftFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftFromDottedLineIcon instead. */
export { ArrowLeftFromDottedLineIcon as ArrowLeftFromDottedLine };

const ArrowLeftLongVariants = {
  "default": ArrowLeftLongIconDefault,
  "light": ArrowLeftLongIconLight,
  "regular": ArrowLeftLongIconRegular,
  "thin": ArrowLeftLongIconThin,
};

export const ArrowLeftLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftLongVariants[variant as keyof typeof ArrowLeftLongVariants]
      ?? ArrowLeftLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftLongIcon instead. */
export { ArrowLeftLongIcon as ArrowLeftLong };

const ArrowLeftLongToLineVariants = {
  "default": ArrowLeftLongToLineIconDefault,
  "light": ArrowLeftLongToLineIconLight,
  "regular": ArrowLeftLongToLineIconRegular,
  "thin": ArrowLeftLongToLineIconThin,
};

export const ArrowLeftLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftLongToLineVariants[variant as keyof typeof ArrowLeftLongToLineVariants]
      ?? ArrowLeftLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftLongToLineIcon instead. */
export { ArrowLeftLongToLineIcon as ArrowLeftLongToLine };

const ArrowLeftRotateVariants = {
  "default": ArrowLeftRotateIconDefault,
  "light": ArrowLeftRotateIconLight,
  "regular": ArrowLeftRotateIconRegular,
  "thin": ArrowLeftRotateIconThin,
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftRotateVariants[variant as keyof typeof ArrowLeftRotateVariants]
      ?? ArrowLeftRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftRotateIcon instead. */
export { ArrowLeftRotateIcon as ArrowLeftRotate };

const ArrowLeftToArcVariants = {
  "default": ArrowLeftToArcIconDefault,
  "light": ArrowLeftToArcIconLight,
  "regular": ArrowLeftToArcIconRegular,
  "thin": ArrowLeftToArcIconThin,
};

export const ArrowLeftToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftToArcVariants[variant as keyof typeof ArrowLeftToArcVariants]
      ?? ArrowLeftToArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftToArcIcon instead. */
export { ArrowLeftToArcIcon as ArrowLeftToArc };

const ArrowLeftToBracketVariants = {
  "default": ArrowLeftToBracketIconDefault,
  "light": ArrowLeftToBracketIconLight,
  "regular": ArrowLeftToBracketIconRegular,
  "thin": ArrowLeftToBracketIconThin,
};

export const ArrowLeftToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftToBracketVariants[variant as keyof typeof ArrowLeftToBracketVariants]
      ?? ArrowLeftToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftToBracketIcon instead. */
export { ArrowLeftToBracketIcon as ArrowLeftToBracket };

const ArrowLeftToDottedLineVariants = {
  "default": ArrowLeftToDottedLineIconDefault,
  "light": ArrowLeftToDottedLineIconLight,
  "regular": ArrowLeftToDottedLineIconRegular,
  "thin": ArrowLeftToDottedLineIconThin,
};

export const ArrowLeftToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftToDottedLineVariants[variant as keyof typeof ArrowLeftToDottedLineVariants]
      ?? ArrowLeftToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftToDottedLineIcon instead. */
export { ArrowLeftToDottedLineIcon as ArrowLeftToDottedLine };

const ArrowLeftToLineVariants = {
  "default": ArrowLeftToLineIconDefault,
  "light": ArrowLeftToLineIconLight,
  "regular": ArrowLeftToLineIconRegular,
  "thin": ArrowLeftToLineIconThin,
};

export const ArrowLeftToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftToLineVariants[variant as keyof typeof ArrowLeftToLineVariants]
      ?? ArrowLeftToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftToLineIcon instead. */
export { ArrowLeftToLineIcon as ArrowLeftToLine };

const ArrowPointerVariants = {
  "default": ArrowPointerIconDefault,
  "light": ArrowPointerIconLight,
  "regular": ArrowPointerIconRegular,
  "thin": ArrowPointerIconThin,
};

export const ArrowPointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowPointerVariants[variant as keyof typeof ArrowPointerVariants]
      ?? ArrowPointerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowPointerIcon instead. */
export { ArrowPointerIcon as ArrowPointer };

const ArrowProgressVariants = {
  "default": ArrowProgressIconDefault,
  "light": ArrowProgressIconLight,
  "regular": ArrowProgressIconRegular,
  "thin": ArrowProgressIconThin,
};

export const ArrowProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowProgressVariants[variant as keyof typeof ArrowProgressVariants]
      ?? ArrowProgressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowProgressIcon instead. */
export { ArrowProgressIcon as ArrowProgress };

const ArrowRightVariants = {
  "default": ArrowRightIconDefault,
  "light": ArrowRightIconLight,
  "regular": ArrowRightIconRegular,
  "thin": ArrowRightIconThin,
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightVariants[variant as keyof typeof ArrowRightVariants]
      ?? ArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightIcon instead. */
export { ArrowRightIcon as ArrowRight };

const ArrowRightArrowLeftVariants = {
  "default": ArrowRightArrowLeftIconDefault,
  "light": ArrowRightArrowLeftIconLight,
  "regular": ArrowRightArrowLeftIconRegular,
  "thin": ArrowRightArrowLeftIconThin,
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightArrowLeftVariants[variant as keyof typeof ArrowRightArrowLeftVariants]
      ?? ArrowRightArrowLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightArrowLeftIcon instead. */
export { ArrowRightArrowLeftIcon as ArrowRightArrowLeft };

const ArrowRightFromArcVariants = {
  "default": ArrowRightFromArcIconDefault,
  "light": ArrowRightFromArcIconLight,
  "regular": ArrowRightFromArcIconRegular,
  "thin": ArrowRightFromArcIconThin,
};

export const ArrowRightFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromArcVariants[variant as keyof typeof ArrowRightFromArcVariants]
      ?? ArrowRightFromArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromArcIcon instead. */
export { ArrowRightFromArcIcon as ArrowRightFromArc };

const ArrowRightFromBracketVariants = {
  "default": ArrowRightFromBracketIconDefault,
  "light": ArrowRightFromBracketIconLight,
  "regular": ArrowRightFromBracketIconRegular,
  "thin": ArrowRightFromBracketIconThin,
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromBracketVariants[variant as keyof typeof ArrowRightFromBracketVariants]
      ?? ArrowRightFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromBracketIcon instead. */
export { ArrowRightFromBracketIcon as ArrowRightFromBracket };

const ArrowRightFromDottedLineVariants = {
  "default": ArrowRightFromDottedLineIconDefault,
  "light": ArrowRightFromDottedLineIconLight,
  "regular": ArrowRightFromDottedLineIconRegular,
  "thin": ArrowRightFromDottedLineIconThin,
};

export const ArrowRightFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromDottedLineVariants[variant as keyof typeof ArrowRightFromDottedLineVariants]
      ?? ArrowRightFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromDottedLineIcon instead. */
export { ArrowRightFromDottedLineIcon as ArrowRightFromDottedLine };

const ArrowRightFromFileVariants = {
  "default": ArrowRightFromFileIconDefault,
  "light": ArrowRightFromFileIconLight,
  "regular": ArrowRightFromFileIconRegular,
  "thin": ArrowRightFromFileIconThin,
};

export const ArrowRightFromFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromFileVariants[variant as keyof typeof ArrowRightFromFileVariants]
      ?? ArrowRightFromFileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromFileIcon instead. */
export { ArrowRightFromFileIcon as ArrowRightFromFile };

const ArrowRightLongVariants = {
  "default": ArrowRightLongIconDefault,
  "light": ArrowRightLongIconLight,
  "regular": ArrowRightLongIconRegular,
  "thin": ArrowRightLongIconThin,
};

export const ArrowRightLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightLongVariants[variant as keyof typeof ArrowRightLongVariants]
      ?? ArrowRightLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightLongIcon instead. */
export { ArrowRightLongIcon as ArrowRightLong };

const ArrowRightLongToLineVariants = {
  "default": ArrowRightLongToLineIconDefault,
  "light": ArrowRightLongToLineIconLight,
  "regular": ArrowRightLongToLineIconRegular,
  "thin": ArrowRightLongToLineIconThin,
};

export const ArrowRightLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightLongToLineVariants[variant as keyof typeof ArrowRightLongToLineVariants]
      ?? ArrowRightLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightLongToLineIcon instead. */
export { ArrowRightLongToLineIcon as ArrowRightLongToLine };

const ArrowRightRotateVariants = {
  "default": ArrowRightRotateIconDefault,
  "light": ArrowRightRotateIconLight,
  "regular": ArrowRightRotateIconRegular,
  "thin": ArrowRightRotateIconThin,
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightRotateVariants[variant as keyof typeof ArrowRightRotateVariants]
      ?? ArrowRightRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightRotateIcon instead. */
export { ArrowRightRotateIcon as ArrowRightRotate };

const ArrowRightToArcVariants = {
  "default": ArrowRightToArcIconDefault,
  "light": ArrowRightToArcIconLight,
  "regular": ArrowRightToArcIconRegular,
  "thin": ArrowRightToArcIconThin,
};

export const ArrowRightToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToArcVariants[variant as keyof typeof ArrowRightToArcVariants]
      ?? ArrowRightToArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToArcIcon instead. */
export { ArrowRightToArcIcon as ArrowRightToArc };

const ArrowRightToBracketVariants = {
  "default": ArrowRightToBracketIconDefault,
  "light": ArrowRightToBracketIconLight,
  "regular": ArrowRightToBracketIconRegular,
  "thin": ArrowRightToBracketIconThin,
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToBracketVariants[variant as keyof typeof ArrowRightToBracketVariants]
      ?? ArrowRightToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToBracketIcon instead. */
export { ArrowRightToBracketIcon as ArrowRightToBracket };

const ArrowRightToCityVariants = {
  "default": ArrowRightToCityIconDefault,
  "light": ArrowRightToCityIconLight,
  "regular": ArrowRightToCityIconRegular,
  "thin": ArrowRightToCityIconThin,
};

export const ArrowRightToCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToCityVariants[variant as keyof typeof ArrowRightToCityVariants]
      ?? ArrowRightToCityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToCityIcon instead. */
export { ArrowRightToCityIcon as ArrowRightToCity };

const ArrowRightToDottedLineVariants = {
  "default": ArrowRightToDottedLineIconDefault,
  "light": ArrowRightToDottedLineIconLight,
  "regular": ArrowRightToDottedLineIconRegular,
  "thin": ArrowRightToDottedLineIconThin,
};

export const ArrowRightToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToDottedLineVariants[variant as keyof typeof ArrowRightToDottedLineVariants]
      ?? ArrowRightToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToDottedLineIcon instead. */
export { ArrowRightToDottedLineIcon as ArrowRightToDottedLine };

const ArrowRightToFileVariants = {
  "default": ArrowRightToFileIconDefault,
  "light": ArrowRightToFileIconLight,
  "regular": ArrowRightToFileIconRegular,
  "thin": ArrowRightToFileIconThin,
};

export const ArrowRightToFileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToFileVariants[variant as keyof typeof ArrowRightToFileVariants]
      ?? ArrowRightToFileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToFileIcon instead. */
export { ArrowRightToFileIcon as ArrowRightToFile };

const ArrowRightToLineVariants = {
  "default": ArrowRightToLineIconDefault,
  "light": ArrowRightToLineIconLight,
  "regular": ArrowRightToLineIconRegular,
  "thin": ArrowRightToLineIconThin,
};

export const ArrowRightToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToLineVariants[variant as keyof typeof ArrowRightToLineVariants]
      ?? ArrowRightToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToLineIcon instead. */
export { ArrowRightToLineIcon as ArrowRightToLine };

const ArrowRotateLeft10Variants = {
  "default": ArrowRotateLeft10IconDefault,
  "light": ArrowRotateLeft10IconLight,
  "regular": ArrowRotateLeft10IconRegular,
  "thin": ArrowRotateLeft10IconThin,
};

export const ArrowRotateLeft10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateLeft10Variants[variant as keyof typeof ArrowRotateLeft10Variants]
      ?? ArrowRotateLeft10Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateLeft10Icon instead. */
export { ArrowRotateLeft10Icon as ArrowRotateLeft10 };

const ArrowRotateLeft15Variants = {
  "default": ArrowRotateLeft15IconDefault,
  "light": ArrowRotateLeft15IconLight,
  "regular": ArrowRotateLeft15IconRegular,
  "thin": ArrowRotateLeft15IconThin,
};

export const ArrowRotateLeft15Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateLeft15Variants[variant as keyof typeof ArrowRotateLeft15Variants]
      ?? ArrowRotateLeft15Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateLeft15Icon instead. */
export { ArrowRotateLeft15Icon as ArrowRotateLeft15 };

const ArrowRotateLeft30Variants = {
  "default": ArrowRotateLeft30IconDefault,
  "light": ArrowRotateLeft30IconLight,
  "regular": ArrowRotateLeft30IconRegular,
  "thin": ArrowRotateLeft30IconThin,
};

export const ArrowRotateLeft30Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateLeft30Variants[variant as keyof typeof ArrowRotateLeft30Variants]
      ?? ArrowRotateLeft30Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateLeft30Icon instead. */
export { ArrowRotateLeft30Icon as ArrowRotateLeft30 };

const ArrowRotateRight10Variants = {
  "default": ArrowRotateRight10IconDefault,
  "light": ArrowRotateRight10IconLight,
  "regular": ArrowRotateRight10IconRegular,
  "thin": ArrowRotateRight10IconThin,
};

export const ArrowRotateRight10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateRight10Variants[variant as keyof typeof ArrowRotateRight10Variants]
      ?? ArrowRotateRight10Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateRight10Icon instead. */
export { ArrowRotateRight10Icon as ArrowRotateRight10 };

const ArrowRotateRight15Variants = {
  "default": ArrowRotateRight15IconDefault,
  "light": ArrowRotateRight15IconLight,
  "regular": ArrowRotateRight15IconRegular,
  "thin": ArrowRotateRight15IconThin,
};

export const ArrowRotateRight15Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateRight15Variants[variant as keyof typeof ArrowRotateRight15Variants]
      ?? ArrowRotateRight15Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateRight15Icon instead. */
export { ArrowRotateRight15Icon as ArrowRotateRight15 };

const ArrowRotateRight30Variants = {
  "default": ArrowRotateRight30IconDefault,
  "light": ArrowRotateRight30IconLight,
  "regular": ArrowRotateRight30IconRegular,
  "thin": ArrowRotateRight30IconThin,
};

export const ArrowRotateRight30Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateRight30Variants[variant as keyof typeof ArrowRotateRight30Variants]
      ?? ArrowRotateRight30Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateRight30Icon instead. */
export { ArrowRotateRight30Icon as ArrowRotateRight30 };

const ArrowSquareDownVariants = {
  "default": ArrowSquareDownIconDefault,
  "light": ArrowSquareDownIconLight,
  "regular": ArrowSquareDownIconRegular,
  "thin": ArrowSquareDownIconThin,
};

export const ArrowSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowSquareDownVariants[variant as keyof typeof ArrowSquareDownVariants]
      ?? ArrowSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowSquareDownIcon instead. */
export { ArrowSquareDownIcon as ArrowSquareDown };

const ArrowSquareLeftVariants = {
  "default": ArrowSquareLeftIconDefault,
  "light": ArrowSquareLeftIconLight,
  "regular": ArrowSquareLeftIconRegular,
  "thin": ArrowSquareLeftIconThin,
};

export const ArrowSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowSquareLeftVariants[variant as keyof typeof ArrowSquareLeftVariants]
      ?? ArrowSquareLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowSquareLeftIcon instead. */
export { ArrowSquareLeftIcon as ArrowSquareLeft };

const ArrowSquareRightVariants = {
  "default": ArrowSquareRightIconDefault,
  "light": ArrowSquareRightIconLight,
  "regular": ArrowSquareRightIconRegular,
  "thin": ArrowSquareRightIconThin,
};

export const ArrowSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowSquareRightVariants[variant as keyof typeof ArrowSquareRightVariants]
      ?? ArrowSquareRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowSquareRightIcon instead. */
export { ArrowSquareRightIcon as ArrowSquareRight };

const ArrowSquareUpVariants = {
  "default": ArrowSquareUpIconDefault,
  "light": ArrowSquareUpIconLight,
  "regular": ArrowSquareUpIconRegular,
  "thin": ArrowSquareUpIconThin,
};

export const ArrowSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowSquareUpVariants[variant as keyof typeof ArrowSquareUpVariants]
      ?? ArrowSquareUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowSquareUpIcon instead. */
export { ArrowSquareUpIcon as ArrowSquareUp };

const ArrowToTopVariants = {
  "default": ArrowToTopIconDefault,
  "light": ArrowToTopIconLight,
  "regular": ArrowToTopIconRegular,
  "thin": ArrowToTopIconThin,
};

export const ArrowToTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowToTopVariants[variant as keyof typeof ArrowToTopVariants]
      ?? ArrowToTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowToTopIcon instead. */
export { ArrowToTopIcon as ArrowToTop };

const ArrowTrendDownVariants = {
  "default": ArrowTrendDownIconDefault,
  "light": ArrowTrendDownIconLight,
  "regular": ArrowTrendDownIconRegular,
  "thin": ArrowTrendDownIconThin,
};

export const ArrowTrendDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTrendDownVariants[variant as keyof typeof ArrowTrendDownVariants]
      ?? ArrowTrendDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTrendDownIcon instead. */
export { ArrowTrendDownIcon as ArrowTrendDown };

const ArrowTrendUpVariants = {
  "default": ArrowTrendUpIconDefault,
  "light": ArrowTrendUpIconLight,
  "regular": ArrowTrendUpIconRegular,
  "thin": ArrowTrendUpIconThin,
};

export const ArrowTrendUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTrendUpVariants[variant as keyof typeof ArrowTrendUpVariants]
      ?? ArrowTrendUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTrendUpIcon instead. */
export { ArrowTrendUpIcon as ArrowTrendUp };

const ArrowTurnDownVariants = {
  "default": ArrowTurnDownIconDefault,
  "light": ArrowTurnDownIconLight,
  "regular": ArrowTurnDownIconRegular,
  "thin": ArrowTurnDownIconThin,
};

export const ArrowTurnDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnDownVariants[variant as keyof typeof ArrowTurnDownVariants]
      ?? ArrowTurnDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnDownIcon instead. */
export { ArrowTurnDownIcon as ArrowTurnDown };

const ArrowTurnDownLeftVariants = {
  "default": ArrowTurnDownLeftIconDefault,
  "light": ArrowTurnDownLeftIconLight,
  "regular": ArrowTurnDownLeftIconRegular,
  "thin": ArrowTurnDownLeftIconThin,
};

export const ArrowTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnDownLeftVariants[variant as keyof typeof ArrowTurnDownLeftVariants]
      ?? ArrowTurnDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnDownLeftIcon instead. */
export { ArrowTurnDownLeftIcon as ArrowTurnDownLeft };

const ArrowTurnDownRightVariants = {
  "default": ArrowTurnDownRightIconDefault,
  "light": ArrowTurnDownRightIconLight,
  "regular": ArrowTurnDownRightIconRegular,
  "thin": ArrowTurnDownRightIconThin,
};

export const ArrowTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnDownRightVariants[variant as keyof typeof ArrowTurnDownRightVariants]
      ?? ArrowTurnDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnDownRightIcon instead. */
export { ArrowTurnDownRightIcon as ArrowTurnDownRight };

const ArrowTurnLeftVariants = {
  "default": ArrowTurnLeftIconDefault,
  "light": ArrowTurnLeftIconLight,
  "regular": ArrowTurnLeftIconRegular,
  "thin": ArrowTurnLeftIconThin,
};

export const ArrowTurnLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnLeftVariants[variant as keyof typeof ArrowTurnLeftVariants]
      ?? ArrowTurnLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnLeftIcon instead. */
export { ArrowTurnLeftIcon as ArrowTurnLeft };

const ArrowTurnLeftDownVariants = {
  "default": ArrowTurnLeftDownIconDefault,
  "light": ArrowTurnLeftDownIconLight,
  "regular": ArrowTurnLeftDownIconRegular,
  "thin": ArrowTurnLeftDownIconThin,
};

export const ArrowTurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnLeftDownVariants[variant as keyof typeof ArrowTurnLeftDownVariants]
      ?? ArrowTurnLeftDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnLeftDownIcon instead. */
export { ArrowTurnLeftDownIcon as ArrowTurnLeftDown };

const ArrowTurnLeftUpVariants = {
  "default": ArrowTurnLeftUpIconDefault,
  "light": ArrowTurnLeftUpIconLight,
  "regular": ArrowTurnLeftUpIconRegular,
  "thin": ArrowTurnLeftUpIconThin,
};

export const ArrowTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnLeftUpVariants[variant as keyof typeof ArrowTurnLeftUpVariants]
      ?? ArrowTurnLeftUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnLeftUpIcon instead. */
export { ArrowTurnLeftUpIcon as ArrowTurnLeftUp };

const ArrowTurnRightVariants = {
  "default": ArrowTurnRightIconDefault,
  "light": ArrowTurnRightIconLight,
  "regular": ArrowTurnRightIconRegular,
  "thin": ArrowTurnRightIconThin,
};

export const ArrowTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnRightVariants[variant as keyof typeof ArrowTurnRightVariants]
      ?? ArrowTurnRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnRightIcon instead. */
export { ArrowTurnRightIcon as ArrowTurnRight };

const ArrowTurnUpVariants = {
  "default": ArrowTurnUpIconDefault,
  "light": ArrowTurnUpIconLight,
  "regular": ArrowTurnUpIconRegular,
  "thin": ArrowTurnUpIconThin,
};

export const ArrowTurnUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowTurnUpVariants[variant as keyof typeof ArrowTurnUpVariants]
      ?? ArrowTurnUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowTurnUpIcon instead. */
export { ArrowTurnUpIcon as ArrowTurnUp };

const ArrowUTurnDownLeftVariants = {
  "default": ArrowUTurnDownLeftIconDefault,
  "light": ArrowUTurnDownLeftIconLight,
  "regular": ArrowUTurnDownLeftIconRegular,
  "thin": ArrowUTurnDownLeftIconThin,
};

export const ArrowUTurnDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnDownLeftVariants[variant as keyof typeof ArrowUTurnDownLeftVariants]
      ?? ArrowUTurnDownLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnDownLeftIcon instead. */
export { ArrowUTurnDownLeftIcon as ArrowUTurnDownLeft };

const ArrowUTurnDownRightVariants = {
  "default": ArrowUTurnDownRightIconDefault,
  "light": ArrowUTurnDownRightIconLight,
  "regular": ArrowUTurnDownRightIconRegular,
  "thin": ArrowUTurnDownRightIconThin,
};

export const ArrowUTurnDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnDownRightVariants[variant as keyof typeof ArrowUTurnDownRightVariants]
      ?? ArrowUTurnDownRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnDownRightIcon instead. */
export { ArrowUTurnDownRightIcon as ArrowUTurnDownRight };

const ArrowUTurnLeftDownVariants = {
  "default": ArrowUTurnLeftDownIconDefault,
  "light": ArrowUTurnLeftDownIconLight,
  "regular": ArrowUTurnLeftDownIconRegular,
  "thin": ArrowUTurnLeftDownIconThin,
};

export const ArrowUTurnLeftDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnLeftDownVariants[variant as keyof typeof ArrowUTurnLeftDownVariants]
      ?? ArrowUTurnLeftDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnLeftDownIcon instead. */
export { ArrowUTurnLeftDownIcon as ArrowUTurnLeftDown };

const ArrowUTurnLeftUpVariants = {
  "default": ArrowUTurnLeftUpIconDefault,
  "light": ArrowUTurnLeftUpIconLight,
  "regular": ArrowUTurnLeftUpIconRegular,
  "thin": ArrowUTurnLeftUpIconThin,
};

export const ArrowUTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnLeftUpVariants[variant as keyof typeof ArrowUTurnLeftUpVariants]
      ?? ArrowUTurnLeftUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnLeftUpIcon instead. */
export { ArrowUTurnLeftUpIcon as ArrowUTurnLeftUp };

const ArrowUTurnRightDownVariants = {
  "default": ArrowUTurnRightDownIconDefault,
  "light": ArrowUTurnRightDownIconLight,
  "regular": ArrowUTurnRightDownIconRegular,
  "thin": ArrowUTurnRightDownIconThin,
};

export const ArrowUTurnRightDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnRightDownVariants[variant as keyof typeof ArrowUTurnRightDownVariants]
      ?? ArrowUTurnRightDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnRightDownIcon instead. */
export { ArrowUTurnRightDownIcon as ArrowUTurnRightDown };

const ArrowUTurnRightUpVariants = {
  "default": ArrowUTurnRightUpIconDefault,
  "light": ArrowUTurnRightUpIconLight,
  "regular": ArrowUTurnRightUpIconRegular,
  "thin": ArrowUTurnRightUpIconThin,
};

export const ArrowUTurnRightUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnRightUpVariants[variant as keyof typeof ArrowUTurnRightUpVariants]
      ?? ArrowUTurnRightUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnRightUpIcon instead. */
export { ArrowUTurnRightUpIcon as ArrowUTurnRightUp };

const ArrowUTurnUpLeftVariants = {
  "default": ArrowUTurnUpLeftIconDefault,
  "light": ArrowUTurnUpLeftIconLight,
  "regular": ArrowUTurnUpLeftIconRegular,
  "thin": ArrowUTurnUpLeftIconThin,
};

export const ArrowUTurnUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnUpLeftVariants[variant as keyof typeof ArrowUTurnUpLeftVariants]
      ?? ArrowUTurnUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnUpLeftIcon instead. */
export { ArrowUTurnUpLeftIcon as ArrowUTurnUpLeft };

const ArrowUTurnUpRightVariants = {
  "default": ArrowUTurnUpRightIconDefault,
  "light": ArrowUTurnUpRightIconLight,
  "regular": ArrowUTurnUpRightIconRegular,
  "thin": ArrowUTurnUpRightIconThin,
};

export const ArrowUTurnUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUTurnUpRightVariants[variant as keyof typeof ArrowUTurnUpRightVariants]
      ?? ArrowUTurnUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUTurnUpRightIcon instead. */
export { ArrowUTurnUpRightIcon as ArrowUTurnUpRight };

const ArrowUpVariants = {
  "default": ArrowUpIconDefault,
  "light": ArrowUpIconLight,
  "regular": ArrowUpIconRegular,
  "thin": ArrowUpIconThin,
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpVariants[variant as keyof typeof ArrowUpVariants]
      ?? ArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpIcon instead. */
export { ArrowUpIcon as ArrowUp };

const ArrowUp19Variants = {
  "default": ArrowUp19IconDefault,
  "light": ArrowUp19IconLight,
  "regular": ArrowUp19IconRegular,
  "thin": ArrowUp19IconThin,
};

export const ArrowUp19Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUp19Variants[variant as keyof typeof ArrowUp19Variants]
      ?? ArrowUp19Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUp19Icon instead. */
export { ArrowUp19Icon as ArrowUp19 };

const ArrowUp91Variants = {
  "default": ArrowUp91IconDefault,
  "light": ArrowUp91IconLight,
  "regular": ArrowUp91IconRegular,
  "thin": ArrowUp91IconThin,
};

export const ArrowUp91Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUp91Variants[variant as keyof typeof ArrowUp91Variants]
      ?? ArrowUp91Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUp91Icon instead. */
export { ArrowUp91Icon as ArrowUp91 };

const ArrowUpAZVariants = {
  "default": ArrowUpAZIconDefault,
  "light": ArrowUpAZIconLight,
  "regular": ArrowUpAZIconRegular,
  "thin": ArrowUpAZIconThin,
};

export const ArrowUpAZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpAZVariants[variant as keyof typeof ArrowUpAZVariants]
      ?? ArrowUpAZVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpAZIcon instead. */
export { ArrowUpAZIcon as ArrowUpAZ };

const ArrowUpArrowDownVariants = {
  "default": ArrowUpArrowDownIconDefault,
  "light": ArrowUpArrowDownIconLight,
  "regular": ArrowUpArrowDownIconRegular,
  "thin": ArrowUpArrowDownIconThin,
};

export const ArrowUpArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpArrowDownVariants[variant as keyof typeof ArrowUpArrowDownVariants]
      ?? ArrowUpArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpArrowDownIcon instead. */
export { ArrowUpArrowDownIcon as ArrowUpArrowDown };

const ArrowUpBigSmallVariants = {
  "default": ArrowUpBigSmallIconDefault,
  "light": ArrowUpBigSmallIconLight,
  "regular": ArrowUpBigSmallIconRegular,
  "thin": ArrowUpBigSmallIconThin,
};

export const ArrowUpBigSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpBigSmallVariants[variant as keyof typeof ArrowUpBigSmallVariants]
      ?? ArrowUpBigSmallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpBigSmallIcon instead. */
export { ArrowUpBigSmallIcon as ArrowUpBigSmall };

const ArrowUpFromArcVariants = {
  "default": ArrowUpFromArcIconDefault,
  "light": ArrowUpFromArcIconLight,
  "regular": ArrowUpFromArcIconRegular,
  "thin": ArrowUpFromArcIconThin,
};

export const ArrowUpFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromArcVariants[variant as keyof typeof ArrowUpFromArcVariants]
      ?? ArrowUpFromArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromArcIcon instead. */
export { ArrowUpFromArcIcon as ArrowUpFromArc };

const ArrowUpFromBracketVariants = {
  "default": ArrowUpFromBracketIconDefault,
  "light": ArrowUpFromBracketIconLight,
  "regular": ArrowUpFromBracketIconRegular,
  "thin": ArrowUpFromBracketIconThin,
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromBracketVariants[variant as keyof typeof ArrowUpFromBracketVariants]
      ?? ArrowUpFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromBracketIcon instead. */
export { ArrowUpFromBracketIcon as ArrowUpFromBracket };

const ArrowUpFromDottedLineVariants = {
  "default": ArrowUpFromDottedLineIconDefault,
  "light": ArrowUpFromDottedLineIconLight,
  "regular": ArrowUpFromDottedLineIconRegular,
  "thin": ArrowUpFromDottedLineIconThin,
};

export const ArrowUpFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromDottedLineVariants[variant as keyof typeof ArrowUpFromDottedLineVariants]
      ?? ArrowUpFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromDottedLineIcon instead. */
export { ArrowUpFromDottedLineIcon as ArrowUpFromDottedLine };

const ArrowUpFromGroundWaterVariants = {
  "default": ArrowUpFromGroundWaterIconDefault,
  "light": ArrowUpFromGroundWaterIconLight,
  "regular": ArrowUpFromGroundWaterIconRegular,
  "thin": ArrowUpFromGroundWaterIconThin,
};

export const ArrowUpFromGroundWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromGroundWaterVariants[variant as keyof typeof ArrowUpFromGroundWaterVariants]
      ?? ArrowUpFromGroundWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromGroundWaterIcon instead. */
export { ArrowUpFromGroundWaterIcon as ArrowUpFromGroundWater };

const ArrowUpFromSquareVariants = {
  "default": ArrowUpFromSquareIconDefault,
  "light": ArrowUpFromSquareIconLight,
  "regular": ArrowUpFromSquareIconRegular,
  "thin": ArrowUpFromSquareIconThin,
};

export const ArrowUpFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromSquareVariants[variant as keyof typeof ArrowUpFromSquareVariants]
      ?? ArrowUpFromSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromSquareIcon instead. */
export { ArrowUpFromSquareIcon as ArrowUpFromSquare };

const ArrowUpFromWaterPumpVariants = {
  "default": ArrowUpFromWaterPumpIconDefault,
  "light": ArrowUpFromWaterPumpIconLight,
  "regular": ArrowUpFromWaterPumpIconRegular,
  "thin": ArrowUpFromWaterPumpIconThin,
};

export const ArrowUpFromWaterPumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromWaterPumpVariants[variant as keyof typeof ArrowUpFromWaterPumpVariants]
      ?? ArrowUpFromWaterPumpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromWaterPumpIcon instead. */
export { ArrowUpFromWaterPumpIcon as ArrowUpFromWaterPump };

const ArrowUpLeftVariants = {
  "default": ArrowUpLeftIconDefault,
  "light": ArrowUpLeftIconLight,
  "regular": ArrowUpLeftIconRegular,
  "thin": ArrowUpLeftIconThin,
};

export const ArrowUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpLeftVariants[variant as keyof typeof ArrowUpLeftVariants]
      ?? ArrowUpLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpLeftIcon instead. */
export { ArrowUpLeftIcon as ArrowUpLeft };

const ArrowUpLeftFromCircleVariants = {
  "default": ArrowUpLeftFromCircleIconDefault,
  "light": ArrowUpLeftFromCircleIconLight,
  "regular": ArrowUpLeftFromCircleIconRegular,
  "thin": ArrowUpLeftFromCircleIconThin,
};

export const ArrowUpLeftFromCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpLeftFromCircleVariants[variant as keyof typeof ArrowUpLeftFromCircleVariants]
      ?? ArrowUpLeftFromCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpLeftFromCircleIcon instead. */
export { ArrowUpLeftFromCircleIcon as ArrowUpLeftFromCircle };

const ArrowUpLongVariants = {
  "default": ArrowUpLongIconDefault,
  "light": ArrowUpLongIconLight,
  "regular": ArrowUpLongIconRegular,
  "thin": ArrowUpLongIconThin,
};

export const ArrowUpLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpLongVariants[variant as keyof typeof ArrowUpLongVariants]
      ?? ArrowUpLongVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpLongIcon instead. */
export { ArrowUpLongIcon as ArrowUpLong };

const ArrowUpLongToLineVariants = {
  "default": ArrowUpLongToLineIconDefault,
  "light": ArrowUpLongToLineIconLight,
  "regular": ArrowUpLongToLineIconRegular,
  "thin": ArrowUpLongToLineIconThin,
};

export const ArrowUpLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpLongToLineVariants[variant as keyof typeof ArrowUpLongToLineVariants]
      ?? ArrowUpLongToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpLongToLineIcon instead. */
export { ArrowUpLongToLineIcon as ArrowUpLongToLine };

const ArrowUpRightVariants = {
  "default": ArrowUpRightIconDefault,
  "light": ArrowUpRightIconLight,
  "regular": ArrowUpRightIconRegular,
  "thin": ArrowUpRightIconThin,
};

export const ArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightVariants[variant as keyof typeof ArrowUpRightVariants]
      ?? ArrowUpRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightIcon instead. */
export { ArrowUpRightIcon as ArrowUpRight };

const ArrowUpRightAndArrowDownLeftFromCenterVariants = {
  "default": ArrowUpRightAndArrowDownLeftFromCenterIconDefault,
  "light": ArrowUpRightAndArrowDownLeftFromCenterIconLight,
  "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegular,
  "thin": ArrowUpRightAndArrowDownLeftFromCenterIconThin,
};

export const ArrowUpRightAndArrowDownLeftFromCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightAndArrowDownLeftFromCenterVariants[variant as keyof typeof ArrowUpRightAndArrowDownLeftFromCenterVariants]
      ?? ArrowUpRightAndArrowDownLeftFromCenterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightAndArrowDownLeftFromCenterIcon instead. */
export { ArrowUpRightAndArrowDownLeftFromCenterIcon as ArrowUpRightAndArrowDownLeftFromCenter };

const ArrowUpRightDotsVariants = {
  "default": ArrowUpRightDotsIconDefault,
  "light": ArrowUpRightDotsIconLight,
  "regular": ArrowUpRightDotsIconRegular,
  "thin": ArrowUpRightDotsIconThin,
};

export const ArrowUpRightDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightDotsVariants[variant as keyof typeof ArrowUpRightDotsVariants]
      ?? ArrowUpRightDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightDotsIcon instead. */
export { ArrowUpRightDotsIcon as ArrowUpRightDots };

const ArrowUpRightFromSquareVariants = {
  "default": ArrowUpRightFromSquareIconDefault,
  "light": ArrowUpRightFromSquareIconLight,
  "regular": ArrowUpRightFromSquareIconRegular,
  "thin": ArrowUpRightFromSquareIconThin,
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightFromSquareVariants[variant as keyof typeof ArrowUpRightFromSquareVariants]
      ?? ArrowUpRightFromSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightFromSquareIcon instead. */
export { ArrowUpRightFromSquareIcon as ArrowUpRightFromSquare };

const ArrowUpShortWideVariants = {
  "default": ArrowUpShortWideIconDefault,
  "light": ArrowUpShortWideIconLight,
  "regular": ArrowUpShortWideIconRegular,
  "thin": ArrowUpShortWideIconThin,
};

export const ArrowUpShortWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpShortWideVariants[variant as keyof typeof ArrowUpShortWideVariants]
      ?? ArrowUpShortWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpShortWideIcon instead. */
export { ArrowUpShortWideIcon as ArrowUpShortWide };

const ArrowUpSmallBigVariants = {
  "default": ArrowUpSmallBigIconDefault,
  "light": ArrowUpSmallBigIconLight,
  "regular": ArrowUpSmallBigIconRegular,
  "thin": ArrowUpSmallBigIconThin,
};

export const ArrowUpSmallBigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpSmallBigVariants[variant as keyof typeof ArrowUpSmallBigVariants]
      ?? ArrowUpSmallBigVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpSmallBigIcon instead. */
export { ArrowUpSmallBigIcon as ArrowUpSmallBig };

const ArrowUpSquareTriangleVariants = {
  "default": ArrowUpSquareTriangleIconDefault,
  "light": ArrowUpSquareTriangleIconLight,
  "regular": ArrowUpSquareTriangleIconRegular,
  "thin": ArrowUpSquareTriangleIconThin,
};

export const ArrowUpSquareTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpSquareTriangleVariants[variant as keyof typeof ArrowUpSquareTriangleVariants]
      ?? ArrowUpSquareTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpSquareTriangleIcon instead. */
export { ArrowUpSquareTriangleIcon as ArrowUpSquareTriangle };

const ArrowUpToArcVariants = {
  "default": ArrowUpToArcIconDefault,
  "light": ArrowUpToArcIconLight,
  "regular": ArrowUpToArcIconRegular,
  "thin": ArrowUpToArcIconThin,
};

export const ArrowUpToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpToArcVariants[variant as keyof typeof ArrowUpToArcVariants]
      ?? ArrowUpToArcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpToArcIcon instead. */
export { ArrowUpToArcIcon as ArrowUpToArc };

const ArrowUpToBracketVariants = {
  "default": ArrowUpToBracketIconDefault,
  "light": ArrowUpToBracketIconLight,
  "regular": ArrowUpToBracketIconRegular,
  "thin": ArrowUpToBracketIconThin,
};

export const ArrowUpToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpToBracketVariants[variant as keyof typeof ArrowUpToBracketVariants]
      ?? ArrowUpToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpToBracketIcon instead. */
export { ArrowUpToBracketIcon as ArrowUpToBracket };

const ArrowUpToDottedLineVariants = {
  "default": ArrowUpToDottedLineIconDefault,
  "light": ArrowUpToDottedLineIconLight,
  "regular": ArrowUpToDottedLineIconRegular,
  "thin": ArrowUpToDottedLineIconThin,
};

export const ArrowUpToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpToDottedLineVariants[variant as keyof typeof ArrowUpToDottedLineVariants]
      ?? ArrowUpToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpToDottedLineIcon instead. */
export { ArrowUpToDottedLineIcon as ArrowUpToDottedLine };

const ArrowUpTriangleSquareVariants = {
  "default": ArrowUpTriangleSquareIconDefault,
  "light": ArrowUpTriangleSquareIconLight,
  "regular": ArrowUpTriangleSquareIconRegular,
  "thin": ArrowUpTriangleSquareIconThin,
};

export const ArrowUpTriangleSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpTriangleSquareVariants[variant as keyof typeof ArrowUpTriangleSquareVariants]
      ?? ArrowUpTriangleSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpTriangleSquareIcon instead. */
export { ArrowUpTriangleSquareIcon as ArrowUpTriangleSquare };

const ArrowUpWideShortVariants = {
  "default": ArrowUpWideShortIconDefault,
  "light": ArrowUpWideShortIconLight,
  "regular": ArrowUpWideShortIconRegular,
  "thin": ArrowUpWideShortIconThin,
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpWideShortVariants[variant as keyof typeof ArrowUpWideShortVariants]
      ?? ArrowUpWideShortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpWideShortIcon instead. */
export { ArrowUpWideShortIcon as ArrowUpWideShort };

const ArrowUpZAVariants = {
  "default": ArrowUpZAIconDefault,
  "light": ArrowUpZAIconLight,
  "regular": ArrowUpZAIconRegular,
  "thin": ArrowUpZAIconThin,
};

export const ArrowUpZAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpZAVariants[variant as keyof typeof ArrowUpZAVariants]
      ?? ArrowUpZAVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpZAIcon instead. */
export { ArrowUpZAIcon as ArrowUpZA };

const ArrowsVariants = {
  "default": ArrowsIconDefault,
  "light": ArrowsIconLight,
  "regular": ArrowsIconRegular,
  "thin": ArrowsIconThin,
};

export const ArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsVariants[variant as keyof typeof ArrowsVariants]
      ?? ArrowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsIcon instead. */
export { ArrowsIcon as Arrows };

const ArrowsAltVariants = {
  "default": ArrowsAltIconDefault,
  "light": ArrowsAltIconLight,
  "regular": ArrowsAltIconRegular,
  "thin": ArrowsAltIconThin,
};

export const ArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsAltVariants[variant as keyof typeof ArrowsAltVariants]
      ?? ArrowsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsAltIcon instead. */
export { ArrowsAltIcon as ArrowsAlt };

const ArrowsAltHVariants = {
  "default": ArrowsAltHIconDefault,
  "light": ArrowsAltHIconLight,
  "regular": ArrowsAltHIconRegular,
  "thin": ArrowsAltHIconThin,
};

export const ArrowsAltHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsAltHVariants[variant as keyof typeof ArrowsAltHVariants]
      ?? ArrowsAltHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsAltHIcon instead. */
export { ArrowsAltHIcon as ArrowsAltH };

const ArrowsAltVVariants = {
  "default": ArrowsAltVIconDefault,
  "light": ArrowsAltVIconLight,
  "regular": ArrowsAltVIconRegular,
  "thin": ArrowsAltVIconThin,
};

export const ArrowsAltVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsAltVVariants[variant as keyof typeof ArrowsAltVVariants]
      ?? ArrowsAltVVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsAltVIcon instead. */
export { ArrowsAltVIcon as ArrowsAltV };

const ArrowsCrossVariants = {
  "default": ArrowsCrossIconDefault,
  "light": ArrowsCrossIconLight,
  "regular": ArrowsCrossIconRegular,
  "thin": ArrowsCrossIconThin,
};

export const ArrowsCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsCrossVariants[variant as keyof typeof ArrowsCrossVariants]
      ?? ArrowsCrossVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsCrossIcon instead. */
export { ArrowsCrossIcon as ArrowsCross };

const ArrowsDownToLineVariants = {
  "default": ArrowsDownToLineIconDefault,
  "light": ArrowsDownToLineIconLight,
  "regular": ArrowsDownToLineIconRegular,
  "thin": ArrowsDownToLineIconThin,
};

export const ArrowsDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsDownToLineVariants[variant as keyof typeof ArrowsDownToLineVariants]
      ?? ArrowsDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsDownToLineIcon instead. */
export { ArrowsDownToLineIcon as ArrowsDownToLine };

const ArrowsDownToPeopleVariants = {
  "default": ArrowsDownToPeopleIconDefault,
  "light": ArrowsDownToPeopleIconLight,
  "regular": ArrowsDownToPeopleIconRegular,
  "thin": ArrowsDownToPeopleIconThin,
};

export const ArrowsDownToPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsDownToPeopleVariants[variant as keyof typeof ArrowsDownToPeopleVariants]
      ?? ArrowsDownToPeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsDownToPeopleIcon instead. */
export { ArrowsDownToPeopleIcon as ArrowsDownToPeople };

const ArrowsFromDottedLineVariants = {
  "default": ArrowsFromDottedLineIconDefault,
  "light": ArrowsFromDottedLineIconLight,
  "regular": ArrowsFromDottedLineIconRegular,
  "thin": ArrowsFromDottedLineIconThin,
};

export const ArrowsFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsFromDottedLineVariants[variant as keyof typeof ArrowsFromDottedLineVariants]
      ?? ArrowsFromDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsFromDottedLineIcon instead. */
export { ArrowsFromDottedLineIcon as ArrowsFromDottedLine };

const ArrowsFromLineVariants = {
  "default": ArrowsFromLineIconDefault,
  "light": ArrowsFromLineIconLight,
  "regular": ArrowsFromLineIconRegular,
  "thin": ArrowsFromLineIconThin,
};

export const ArrowsFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsFromLineVariants[variant as keyof typeof ArrowsFromLineVariants]
      ?? ArrowsFromLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsFromLineIcon instead. */
export { ArrowsFromLineIcon as ArrowsFromLine };

const ArrowsHVariants = {
  "default": ArrowsHIconDefault,
  "light": ArrowsHIconLight,
  "regular": ArrowsHIconRegular,
  "thin": ArrowsHIconThin,
};

export const ArrowsHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsHVariants[variant as keyof typeof ArrowsHVariants]
      ?? ArrowsHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsHIcon instead. */
export { ArrowsHIcon as ArrowsH };

const ArrowsLeftRightToLineVariants = {
  "default": ArrowsLeftRightToLineIconDefault,
  "light": ArrowsLeftRightToLineIconLight,
  "regular": ArrowsLeftRightToLineIconRegular,
  "thin": ArrowsLeftRightToLineIconThin,
};

export const ArrowsLeftRightToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsLeftRightToLineVariants[variant as keyof typeof ArrowsLeftRightToLineVariants]
      ?? ArrowsLeftRightToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsLeftRightToLineIcon instead. */
export { ArrowsLeftRightToLineIcon as ArrowsLeftRightToLine };

const ArrowsMaximizeVariants = {
  "default": ArrowsMaximizeIconDefault,
  "light": ArrowsMaximizeIconLight,
  "regular": ArrowsMaximizeIconRegular,
  "thin": ArrowsMaximizeIconThin,
};

export const ArrowsMaximizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsMaximizeVariants[variant as keyof typeof ArrowsMaximizeVariants]
      ?? ArrowsMaximizeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsMaximizeIcon instead. */
export { ArrowsMaximizeIcon as ArrowsMaximize };

const ArrowsMinimizeVariants = {
  "default": ArrowsMinimizeIconDefault,
  "light": ArrowsMinimizeIconLight,
  "regular": ArrowsMinimizeIconRegular,
  "thin": ArrowsMinimizeIconThin,
};

export const ArrowsMinimizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsMinimizeVariants[variant as keyof typeof ArrowsMinimizeVariants]
      ?? ArrowsMinimizeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsMinimizeIcon instead. */
export { ArrowsMinimizeIcon as ArrowsMinimize };

const ArrowsRepeatVariants = {
  "default": ArrowsRepeatIconDefault,
  "light": ArrowsRepeatIconLight,
  "regular": ArrowsRepeatIconRegular,
  "thin": ArrowsRepeatIconThin,
};

export const ArrowsRepeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRepeatVariants[variant as keyof typeof ArrowsRepeatVariants]
      ?? ArrowsRepeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRepeatIcon instead. */
export { ArrowsRepeatIcon as ArrowsRepeat };

const ArrowsRepeat1Variants = {
  "default": ArrowsRepeat1IconDefault,
  "light": ArrowsRepeat1IconLight,
  "regular": ArrowsRepeat1IconRegular,
  "thin": ArrowsRepeat1IconThin,
};

export const ArrowsRepeat1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRepeat1Variants[variant as keyof typeof ArrowsRepeat1Variants]
      ?? ArrowsRepeat1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRepeat1Icon instead. */
export { ArrowsRepeat1Icon as ArrowsRepeat1 };

const ArrowsRetweetVariants = {
  "default": ArrowsRetweetIconDefault,
  "light": ArrowsRetweetIconLight,
  "regular": ArrowsRetweetIconRegular,
  "thin": ArrowsRetweetIconThin,
};

export const ArrowsRetweetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRetweetVariants[variant as keyof typeof ArrowsRetweetVariants]
      ?? ArrowsRetweetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRetweetIcon instead. */
export { ArrowsRetweetIcon as ArrowsRetweet };

const ArrowsRotateVariants = {
  "default": ArrowsRotateIconDefault,
  "light": ArrowsRotateIconLight,
  "regular": ArrowsRotateIconRegular,
  "thin": ArrowsRotateIconThin,
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateVariants[variant as keyof typeof ArrowsRotateVariants]
      ?? ArrowsRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateIcon instead. */
export { ArrowsRotateIcon as ArrowsRotate };

const ArrowsRotateReverseVariants = {
  "default": ArrowsRotateReverseIconDefault,
  "light": ArrowsRotateReverseIconLight,
  "regular": ArrowsRotateReverseIconRegular,
  "thin": ArrowsRotateReverseIconThin,
};

export const ArrowsRotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateReverseVariants[variant as keyof typeof ArrowsRotateReverseVariants]
      ?? ArrowsRotateReverseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateReverseIcon instead. */
export { ArrowsRotateReverseIcon as ArrowsRotateReverse };

const ArrowsSpinVariants = {
  "default": ArrowsSpinIconDefault,
  "light": ArrowsSpinIconLight,
  "regular": ArrowsSpinIconRegular,
  "thin": ArrowsSpinIconThin,
};

export const ArrowsSpinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsSpinVariants[variant as keyof typeof ArrowsSpinVariants]
      ?? ArrowsSpinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsSpinIcon instead. */
export { ArrowsSpinIcon as ArrowsSpin };

const ArrowsSplitUpAndLeftVariants = {
  "default": ArrowsSplitUpAndLeftIconDefault,
  "light": ArrowsSplitUpAndLeftIconLight,
  "regular": ArrowsSplitUpAndLeftIconRegular,
  "thin": ArrowsSplitUpAndLeftIconThin,
};

export const ArrowsSplitUpAndLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsSplitUpAndLeftVariants[variant as keyof typeof ArrowsSplitUpAndLeftVariants]
      ?? ArrowsSplitUpAndLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsSplitUpAndLeftIcon instead. */
export { ArrowsSplitUpAndLeftIcon as ArrowsSplitUpAndLeft };

const ArrowsToCircleVariants = {
  "default": ArrowsToCircleIconDefault,
  "light": ArrowsToCircleIconLight,
  "regular": ArrowsToCircleIconRegular,
  "thin": ArrowsToCircleIconThin,
};

export const ArrowsToCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsToCircleVariants[variant as keyof typeof ArrowsToCircleVariants]
      ?? ArrowsToCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsToCircleIcon instead. */
export { ArrowsToCircleIcon as ArrowsToCircle };

const ArrowsToDotVariants = {
  "default": ArrowsToDotIconDefault,
  "light": ArrowsToDotIconLight,
  "regular": ArrowsToDotIconRegular,
  "thin": ArrowsToDotIconThin,
};

export const ArrowsToDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsToDotVariants[variant as keyof typeof ArrowsToDotVariants]
      ?? ArrowsToDotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsToDotIcon instead. */
export { ArrowsToDotIcon as ArrowsToDot };

const ArrowsToDottedLineVariants = {
  "default": ArrowsToDottedLineIconDefault,
  "light": ArrowsToDottedLineIconLight,
  "regular": ArrowsToDottedLineIconRegular,
  "thin": ArrowsToDottedLineIconThin,
};

export const ArrowsToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsToDottedLineVariants[variant as keyof typeof ArrowsToDottedLineVariants]
      ?? ArrowsToDottedLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsToDottedLineIcon instead. */
export { ArrowsToDottedLineIcon as ArrowsToDottedLine };

const ArrowsToEyeVariants = {
  "default": ArrowsToEyeIconDefault,
  "light": ArrowsToEyeIconLight,
  "regular": ArrowsToEyeIconRegular,
  "thin": ArrowsToEyeIconThin,
};

export const ArrowsToEyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsToEyeVariants[variant as keyof typeof ArrowsToEyeVariants]
      ?? ArrowsToEyeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsToEyeIcon instead. */
export { ArrowsToEyeIcon as ArrowsToEye };

const ArrowsToLineVariants = {
  "default": ArrowsToLineIconDefault,
  "light": ArrowsToLineIconLight,
  "regular": ArrowsToLineIconRegular,
  "thin": ArrowsToLineIconThin,
};

export const ArrowsToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsToLineVariants[variant as keyof typeof ArrowsToLineVariants]
      ?? ArrowsToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsToLineIcon instead. */
export { ArrowsToLineIcon as ArrowsToLine };

const ArrowsTurnRightVariants = {
  "default": ArrowsTurnRightIconDefault,
  "light": ArrowsTurnRightIconLight,
  "regular": ArrowsTurnRightIconRegular,
  "thin": ArrowsTurnRightIconThin,
};

export const ArrowsTurnRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsTurnRightVariants[variant as keyof typeof ArrowsTurnRightVariants]
      ?? ArrowsTurnRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsTurnRightIcon instead. */
export { ArrowsTurnRightIcon as ArrowsTurnRight };

const ArrowsTurnToDotsVariants = {
  "default": ArrowsTurnToDotsIconDefault,
  "light": ArrowsTurnToDotsIconLight,
  "regular": ArrowsTurnToDotsIconRegular,
  "thin": ArrowsTurnToDotsIconThin,
};

export const ArrowsTurnToDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsTurnToDotsVariants[variant as keyof typeof ArrowsTurnToDotsVariants]
      ?? ArrowsTurnToDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsTurnToDotsIcon instead. */
export { ArrowsTurnToDotsIcon as ArrowsTurnToDots };

const ArrowsUpDownVariants = {
  "default": ArrowsUpDownIconDefault,
  "light": ArrowsUpDownIconLight,
  "regular": ArrowsUpDownIconRegular,
  "thin": ArrowsUpDownIconThin,
};

export const ArrowsUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsUpDownVariants[variant as keyof typeof ArrowsUpDownVariants]
      ?? ArrowsUpDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsUpDownIcon instead. */
export { ArrowsUpDownIcon as ArrowsUpDown };

const ArrowsUpToLineVariants = {
  "default": ArrowsUpToLineIconDefault,
  "light": ArrowsUpToLineIconLight,
  "regular": ArrowsUpToLineIconRegular,
  "thin": ArrowsUpToLineIconThin,
};

export const ArrowsUpToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsUpToLineVariants[variant as keyof typeof ArrowsUpToLineVariants]
      ?? ArrowsUpToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsUpToLineIcon instead. */
export { ArrowsUpToLineIcon as ArrowsUpToLine };

const AssistiveListeningSystemsVariants = {
  "default": AssistiveListeningSystemsIconDefault,
  "light": AssistiveListeningSystemsIconLight,
  "regular": AssistiveListeningSystemsIconRegular,
  "thin": AssistiveListeningSystemsIconThin,
};

export const AssistiveListeningSystemsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AssistiveListeningSystemsVariants[variant as keyof typeof AssistiveListeningSystemsVariants]
      ?? AssistiveListeningSystemsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AssistiveListeningSystemsIcon instead. */
export { AssistiveListeningSystemsIcon as AssistiveListeningSystems };

const AsteriskVariants = {
  "light": AsteriskIconLight,
  "regular": AsteriskIconRegular,
  "thin": AsteriskIconThin,
};

export const AsteriskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AsteriskVariants[variant as keyof typeof AsteriskVariants]
      ?? AsteriskVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AsteriskIcon instead. */
export { AsteriskIcon as Asterisk };

const AtVariants = {
  "light": AtIconLight,
  "regular": AtIconRegular,
  "thin": AtIconThin,
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtVariants[variant as keyof typeof AtVariants]
      ?? AtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtIcon instead. */
export { AtIcon as At };

const AtlasVariants = {
  "default": AtlasIconDefault,
  "light": AtlasIconLight,
  "regular": AtlasIconRegular,
  "thin": AtlasIconThin,
};

export const AtlasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtlasVariants[variant as keyof typeof AtlasVariants]
      ?? AtlasVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtlasIcon instead. */
export { AtlasIcon as Atlas };

const AtomVariants = {
  "default": AtomIconDefault,
  "light": AtomIconLight,
  "regular": AtomIconRegular,
  "thin": AtomIconThin,
};

export const AtomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtomVariants[variant as keyof typeof AtomVariants]
      ?? AtomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtomIcon instead. */
export { AtomIcon as Atom };

const AtomAltVariants = {
  "default": AtomAltIconDefault,
  "light": AtomAltIconLight,
  "regular": AtomAltIconRegular,
  "thin": AtomAltIconThin,
};

export const AtomAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtomAltVariants[variant as keyof typeof AtomAltVariants]
      ?? AtomAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtomAltIcon instead. */
export { AtomAltIcon as AtomAlt };

const AudioDescriptionVariants = {
  "default": AudioDescriptionIconDefault,
  "light": AudioDescriptionIconLight,
  "regular": AudioDescriptionIconRegular,
  "thin": AudioDescriptionIconThin,
};

export const AudioDescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AudioDescriptionVariants[variant as keyof typeof AudioDescriptionVariants]
      ?? AudioDescriptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AudioDescriptionIcon instead. */
export { AudioDescriptionIcon as AudioDescription };

const AudioDescriptionSlashVariants = {
  "default": AudioDescriptionSlashIconDefault,
  "light": AudioDescriptionSlashIconLight,
  "regular": AudioDescriptionSlashIconRegular,
  "thin": AudioDescriptionSlashIconThin,
};

export const AudioDescriptionSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AudioDescriptionSlashVariants[variant as keyof typeof AudioDescriptionSlashVariants]
      ?? AudioDescriptionSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AudioDescriptionSlashIcon instead. */
export { AudioDescriptionSlashIcon as AudioDescriptionSlash };

const AustralSignVariants = {
  "default": AustralSignIconDefault,
  "light": AustralSignIconLight,
  "regular": AustralSignIconRegular,
  "thin": AustralSignIconThin,
};

export const AustralSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AustralSignVariants[variant as keyof typeof AustralSignVariants]
      ?? AustralSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AustralSignIcon instead. */
export { AustralSignIcon as AustralSign };

const AustralianDollarSignVariants = {
  "default": AustralianDollarSignIconDefault,
  "light": AustralianDollarSignIconLight,
  "regular": AustralianDollarSignIconRegular,
  "thin": AustralianDollarSignIconThin,
};

export const AustralianDollarSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AustralianDollarSignVariants[variant as keyof typeof AustralianDollarSignVariants]
      ?? AustralianDollarSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AustralianDollarSignIcon instead. */
export { AustralianDollarSignIcon as AustralianDollarSign };

const AutomobileVariants = {
  "default": AutomobileIconDefault,
  "light": AutomobileIconLight,
  "regular": AutomobileIconRegular,
  "thin": AutomobileIconThin,
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AutomobileVariants[variant as keyof typeof AutomobileVariants]
      ?? AutomobileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AutomobileIcon instead. */
export { AutomobileIcon as Automobile };

const AvocadoVariants = {
  "default": AvocadoIconDefault,
  "light": AvocadoIconLight,
  "regular": AvocadoIconRegular,
  "thin": AvocadoIconThin,
};

export const AvocadoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AvocadoVariants[variant as keyof typeof AvocadoVariants]
      ?? AvocadoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AvocadoIcon instead. */
export { AvocadoIcon as Avocado };

const AwardVariants = {
  "default": AwardIconDefault,
  "light": AwardIconLight,
  "regular": AwardIconRegular,
  "thin": AwardIconThin,
};

export const AwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AwardVariants[variant as keyof typeof AwardVariants]
      ?? AwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AwardIcon instead. */
export { AwardIcon as Award };

const AwardSimpleVariants = {
  "default": AwardSimpleIconDefault,
  "light": AwardSimpleIconLight,
  "regular": AwardSimpleIconRegular,
  "thin": AwardSimpleIconThin,
};

export const AwardSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AwardSimpleVariants[variant as keyof typeof AwardSimpleVariants]
      ?? AwardSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AwardSimpleIcon instead. */
export { AwardSimpleIcon as AwardSimple };

const AxeVariants = {
  "default": AxeIconDefault,
  "light": AxeIconLight,
  "regular": AxeIconRegular,
  "thin": AxeIconThin,
};

export const AxeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AxeVariants[variant as keyof typeof AxeVariants]
      ?? AxeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AxeIcon instead. */
export { AxeIcon as Axe };

const AxeBattleVariants = {
  "default": AxeBattleIconDefault,
  "light": AxeBattleIconLight,
  "regular": AxeBattleIconRegular,
  "thin": AxeBattleIconThin,
};

export const AxeBattleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AxeBattleVariants[variant as keyof typeof AxeBattleVariants]
      ?? AxeBattleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AxeBattleIcon instead. */
export { AxeBattleIcon as AxeBattle };

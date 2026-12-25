import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AIconLight,
  AIconRegular,
  AIconSolid,
  AIconThin,
  AbacusIconLight,
  AbacusIconRegular,
  AbacusIconSolid,
  AbacusIconThin,
  AccentGraveIconLight,
  AccentGraveIconRegular,
  AccentGraveIconSolid,
  AccentGraveIconThin,
  AcornIconLight,
  AcornIconRegular,
  AcornIconSolid,
  AcornIconThin,
  AdIconLight,
  AdIconRegular,
  AdIconSolid,
  AdIconThin,
  AddIconLight,
  AddIconRegular,
  AddIconSolid,
  AddIconThin,
  AddressBookIconLight,
  AddressBookIconRegular,
  AddressBookIconSolid,
  AddressBookIconThin,
  AddressCardIconLight,
  AddressCardIconRegular,
  AddressCardIconSolid,
  AddressCardIconThin,
  AdjustIconLight,
  AdjustIconRegular,
  AdjustIconSolid,
  AdjustIconThin,
  AeropressIconLight,
  AeropressIconRegular,
  AeropressIconSolid,
  AeropressIconThin,
  AirConditionerIconLight,
  AirConditionerIconRegular,
  AirConditionerIconSolid,
  AirConditionerIconThin,
  AirFreshenerIconLight,
  AirFreshenerIconRegular,
  AirFreshenerIconSolid,
  AirFreshenerIconThin,
  AirplayIconLight,
  AirplayIconRegular,
  AirplayIconSolid,
  AirplayIconThin,
  AirplayAudioIconLight,
  AirplayAudioIconRegular,
  AirplayAudioIconSolid,
  AirplayAudioIconThin,
  AlarmClockIconLight,
  AlarmClockIconRegular,
  AlarmClockIconSolid,
  AlarmClockIconThin,
  AlarmExclamationIconLight,
  AlarmExclamationIconRegular,
  AlarmExclamationIconSolid,
  AlarmExclamationIconThin,
  AlarmMinusIconLight,
  AlarmMinusIconRegular,
  AlarmMinusIconSolid,
  AlarmMinusIconThin,
  AlarmPlusIconLight,
  AlarmPlusIconRegular,
  AlarmPlusIconSolid,
  AlarmPlusIconThin,
  AlarmSnoozeIconLight,
  AlarmSnoozeIconRegular,
  AlarmSnoozeIconSolid,
  AlarmSnoozeIconThin,
  AlbumIconLight,
  AlbumIconRegular,
  AlbumIconSolid,
  AlbumIconThin,
  AlbumCirclePlusIconLight,
  AlbumCirclePlusIconRegular,
  AlbumCirclePlusIconSolid,
  AlbumCirclePlusIconThin,
  AlbumCircleUserIconLight,
  AlbumCircleUserIconRegular,
  AlbumCircleUserIconSolid,
  AlbumCircleUserIconThin,
  AlbumCollectionIconLight,
  AlbumCollectionIconRegular,
  AlbumCollectionIconSolid,
  AlbumCollectionIconThin,
  AlbumCollectionCirclePlusIconLight,
  AlbumCollectionCirclePlusIconRegular,
  AlbumCollectionCirclePlusIconSolid,
  AlbumCollectionCirclePlusIconThin,
  AlbumCollectionCircleUserIconLight,
  AlbumCollectionCircleUserIconRegular,
  AlbumCollectionCircleUserIconSolid,
  AlbumCollectionCircleUserIconThin,
  AlicornIconLight,
  AlicornIconRegular,
  AlicornIconSolid,
  AlicornIconThin,
  AlienIconLight,
  AlienIconRegular,
  AlienIconSolid,
  AlienIconThin,
  Alien8bitIconLight,
  Alien8bitIconRegular,
  Alien8bitIconSolid,
  Alien8bitIconThin,
  AlignCenterIconLight,
  AlignCenterIconRegular,
  AlignCenterIconSolid,
  AlignCenterIconThin,
  AlignJustifyIconLight,
  AlignJustifyIconRegular,
  AlignJustifyIconSolid,
  AlignJustifyIconThin,
  AlignLeftIconLight,
  AlignLeftIconRegular,
  AlignLeftIconSolid,
  AlignLeftIconThin,
  AlignRightIconLight,
  AlignRightIconRegular,
  AlignRightIconSolid,
  AlignRightIconThin,
  AlignSlashIconLight,
  AlignSlashIconRegular,
  AlignSlashIconSolid,
  AlignSlashIconThin,
  AllergiesIconLight,
  AllergiesIconRegular,
  AllergiesIconSolid,
  AllergiesIconThin,
  AlmostEqualToIconLight,
  AlmostEqualToIconRegular,
  AlmostEqualToIconSolid,
  AlmostEqualToIconThin,
  AltIconLight,
  AltIconRegular,
  AltIconSolid,
  AltIconThin,
  AmbulanceIconLight,
  AmbulanceIconRegular,
  AmbulanceIconSolid,
  AmbulanceIconThin,
  AmericanSignLanguageInterpretingIconLight,
  AmericanSignLanguageInterpretingIconRegular,
  AmericanSignLanguageInterpretingIconSolid,
  AmericanSignLanguageInterpretingIconThin,
  AmpGuitarIconLight,
  AmpGuitarIconRegular,
  AmpGuitarIconSolid,
  AmpGuitarIconThin,
  AmpersandIconLight,
  AmpersandIconRegular,
  AmpersandIconSolid,
  AmpersandIconThin,
  AnalyticsIconLight,
  AnalyticsIconRegular,
  AnalyticsIconSolid,
  AnalyticsIconThin,
  AnchorIconLight,
  AnchorIconRegular,
  AnchorIconSolid,
  AnchorIconThin,
  AnchorCircleCheckIconLight,
  AnchorCircleCheckIconRegular,
  AnchorCircleCheckIconSolid,
  AnchorCircleCheckIconThin,
  AnchorCircleExclamationIconLight,
  AnchorCircleExclamationIconRegular,
  AnchorCircleExclamationIconSolid,
  AnchorCircleExclamationIconThin,
  AnchorCircleXmarkIconLight,
  AnchorCircleXmarkIconRegular,
  AnchorCircleXmarkIconSolid,
  AnchorCircleXmarkIconThin,
  AnchorLockIconLight,
  AnchorLockIconRegular,
  AnchorLockIconSolid,
  AnchorLockIconThin,
  AngelIconLight,
  AngelIconRegular,
  AngelIconSolid,
  AngelIconThin,
  AngleIconLight,
  AngleIconRegular,
  AngleIconSolid,
  AngleIconThin,
  Angle90IconLight,
  Angle90IconRegular,
  Angle90IconSolid,
  Angle90IconThin,
  AngleDoubleDownIconLight,
  AngleDoubleDownIconRegular,
  AngleDoubleDownIconSolid,
  AngleDoubleDownIconThin,
  AngleDoubleLeftIconLight,
  AngleDoubleLeftIconRegular,
  AngleDoubleLeftIconSolid,
  AngleDoubleLeftIconThin,
  AngleDoubleRightIconLight,
  AngleDoubleRightIconRegular,
  AngleDoubleRightIconSolid,
  AngleDoubleRightIconThin,
  AngleDoubleUpIconLight,
  AngleDoubleUpIconRegular,
  AngleDoubleUpIconSolid,
  AngleDoubleUpIconThin,
  AngleDownIconLight,
  AngleDownIconRegular,
  AngleDownIconSolid,
  AngleDownIconThin,
  AngleLeftIconLight,
  AngleLeftIconRegular,
  AngleLeftIconSolid,
  AngleLeftIconThin,
  AngleRightIconLight,
  AngleRightIconRegular,
  AngleRightIconSolid,
  AngleRightIconThin,
  AngleUpIconLight,
  AngleUpIconRegular,
  AngleUpIconSolid,
  AngleUpIconThin,
  AnglesUpDownIconLight,
  AnglesUpDownIconRegular,
  AnglesUpDownIconSolid,
  AnglesUpDownIconThin,
  AngryIconLight,
  AngryIconRegular,
  AngryIconSolid,
  AngryIconThin,
  AnkhIconLight,
  AnkhIconRegular,
  AnkhIconSolid,
  AnkhIconThin,
  AntIconLight,
  AntIconRegular,
  AntIconSolid,
  AntIconThin,
  ApartmentIconLight,
  ApartmentIconRegular,
  ApartmentIconSolid,
  ApartmentIconThin,
  ApertureIconLight,
  ApertureIconRegular,
  ApertureIconSolid,
  ApertureIconThin,
  ApostropheIconLight,
  ApostropheIconRegular,
  ApostropheIconSolid,
  ApostropheIconThin,
  AppleAltIconLight,
  AppleAltIconRegular,
  AppleAltIconSolid,
  AppleAltIconThin,
  AppleCoreIconLight,
  AppleCoreIconRegular,
  AppleCoreIconSolid,
  AppleCoreIconThin,
  AquariusIconLight,
  AquariusIconRegular,
  AquariusIconSolid,
  AquariusIconThin,
  ArchiveIconLight,
  ArchiveIconRegular,
  ArchiveIconSolid,
  ArchiveIconThin,
  ArchwayIconLight,
  ArchwayIconRegular,
  ArchwayIconSolid,
  ArchwayIconThin,
  AreaChartIconLight,
  AreaChartIconRegular,
  AreaChartIconSolid,
  AreaChartIconThin,
  AriesIconLight,
  AriesIconRegular,
  AriesIconSolid,
  AriesIconThin,
  ArrowAltCircleDownIconLight,
  ArrowAltCircleDownIconRegular,
  ArrowAltCircleDownIconSolid,
  ArrowAltCircleDownIconThin,
  ArrowAltCircleLeftIconLight,
  ArrowAltCircleLeftIconRegular,
  ArrowAltCircleLeftIconSolid,
  ArrowAltCircleLeftIconThin,
  ArrowAltCircleRightIconLight,
  ArrowAltCircleRightIconRegular,
  ArrowAltCircleRightIconSolid,
  ArrowAltCircleRightIconThin,
  ArrowAltCircleUpIconLight,
  ArrowAltCircleUpIconRegular,
  ArrowAltCircleUpIconSolid,
  ArrowAltCircleUpIconThin,
  ArrowAltDownIconLight,
  ArrowAltDownIconRegular,
  ArrowAltDownIconSolid,
  ArrowAltDownIconThin,
  ArrowAltFromBottomIconLight,
  ArrowAltFromBottomIconRegular,
  ArrowAltFromBottomIconSolid,
  ArrowAltFromBottomIconThin,
  ArrowAltFromLeftIconLight,
  ArrowAltFromLeftIconRegular,
  ArrowAltFromLeftIconSolid,
  ArrowAltFromLeftIconThin,
  ArrowAltFromRightIconLight,
  ArrowAltFromRightIconRegular,
  ArrowAltFromRightIconSolid,
  ArrowAltFromRightIconThin,
  ArrowAltFromTopIconLight,
  ArrowAltFromTopIconRegular,
  ArrowAltFromTopIconSolid,
  ArrowAltFromTopIconThin,
  ArrowAltLeftIconLight,
  ArrowAltLeftIconRegular,
  ArrowAltLeftIconSolid,
  ArrowAltLeftIconThin,
  ArrowAltRightIconLight,
  ArrowAltRightIconRegular,
  ArrowAltRightIconSolid,
  ArrowAltRightIconThin,
  ArrowAltSquareDownIconLight,
  ArrowAltSquareDownIconRegular,
  ArrowAltSquareDownIconSolid,
  ArrowAltSquareDownIconThin,
  ArrowAltSquareLeftIconLight,
  ArrowAltSquareLeftIconRegular,
  ArrowAltSquareLeftIconSolid,
  ArrowAltSquareLeftIconThin,
  ArrowAltSquareRightIconLight,
  ArrowAltSquareRightIconRegular,
  ArrowAltSquareRightIconSolid,
  ArrowAltSquareRightIconThin,
  ArrowAltSquareUpIconLight,
  ArrowAltSquareUpIconRegular,
  ArrowAltSquareUpIconSolid,
  ArrowAltSquareUpIconThin,
  ArrowAltToBottomIconLight,
  ArrowAltToBottomIconRegular,
  ArrowAltToBottomIconSolid,
  ArrowAltToBottomIconThin,
  ArrowAltToLeftIconLight,
  ArrowAltToLeftIconRegular,
  ArrowAltToLeftIconSolid,
  ArrowAltToLeftIconThin,
  ArrowAltToRightIconLight,
  ArrowAltToRightIconRegular,
  ArrowAltToRightIconSolid,
  ArrowAltToRightIconThin,
  ArrowAltToTopIconLight,
  ArrowAltToTopIconRegular,
  ArrowAltToTopIconSolid,
  ArrowAltToTopIconThin,
  ArrowAltUpIconLight,
  ArrowAltUpIconRegular,
  ArrowAltUpIconSolid,
  ArrowAltUpIconThin,
  ArrowArcheryIconLight,
  ArrowArcheryIconRegular,
  ArrowArcheryIconSolid,
  ArrowArcheryIconThin,
  ArrowCircleDownIconLight,
  ArrowCircleDownIconRegular,
  ArrowCircleDownIconSolid,
  ArrowCircleDownIconThin,
  ArrowCircleLeftIconLight,
  ArrowCircleLeftIconRegular,
  ArrowCircleLeftIconSolid,
  ArrowCircleLeftIconThin,
  ArrowCircleRightIconLight,
  ArrowCircleRightIconRegular,
  ArrowCircleRightIconSolid,
  ArrowCircleRightIconThin,
  ArrowCircleUpIconLight,
  ArrowCircleUpIconRegular,
  ArrowCircleUpIconSolid,
  ArrowCircleUpIconThin,
  ArrowDownIconLight,
  ArrowDownIconRegular,
  ArrowDownIconSolid,
  ArrowDownIconThin,
  ArrowDown19IconLight,
  ArrowDown19IconRegular,
  ArrowDown19IconSolid,
  ArrowDown19IconThin,
  ArrowDown91IconLight,
  ArrowDown91IconRegular,
  ArrowDown91IconSolid,
  ArrowDown91IconThin,
  ArrowDownAZIconLight,
  ArrowDownAZIconRegular,
  ArrowDownAZIconSolid,
  ArrowDownAZIconThin,
  ArrowDownArrowUpIconLight,
  ArrowDownArrowUpIconRegular,
  ArrowDownArrowUpIconSolid,
  ArrowDownArrowUpIconThin,
  ArrowDownBigSmallIconLight,
  ArrowDownBigSmallIconRegular,
  ArrowDownBigSmallIconSolid,
  ArrowDownBigSmallIconThin,
  ArrowDownFromArcIconLight,
  ArrowDownFromArcIconRegular,
  ArrowDownFromArcIconSolid,
  ArrowDownFromArcIconThin,
  ArrowDownFromBracketIconLight,
  ArrowDownFromBracketIconRegular,
  ArrowDownFromBracketIconSolid,
  ArrowDownFromBracketIconThin,
  ArrowDownFromDottedLineIconLight,
  ArrowDownFromDottedLineIconRegular,
  ArrowDownFromDottedLineIconSolid,
  ArrowDownFromDottedLineIconThin,
  ArrowDownFromLineIconLight,
  ArrowDownFromLineIconRegular,
  ArrowDownFromLineIconSolid,
  ArrowDownFromLineIconThin,
  ArrowDownLeftIconLight,
  ArrowDownLeftIconRegular,
  ArrowDownLeftIconSolid,
  ArrowDownLeftIconThin,
  ArrowDownLeftAndArrowUpRightToCenterIconLight,
  ArrowDownLeftAndArrowUpRightToCenterIconRegular,
  ArrowDownLeftAndArrowUpRightToCenterIconSolid,
  ArrowDownLeftAndArrowUpRightToCenterIconThin,
  ArrowDownLongIconLight,
  ArrowDownLongIconRegular,
  ArrowDownLongIconSolid,
  ArrowDownLongIconThin,
  ArrowDownLongToLineIconLight,
  ArrowDownLongToLineIconRegular,
  ArrowDownLongToLineIconSolid,
  ArrowDownLongToLineIconThin,
  ArrowDownRightIconLight,
  ArrowDownRightIconRegular,
  ArrowDownRightIconSolid,
  ArrowDownRightIconThin,
  ArrowDownShortWideIconLight,
  ArrowDownShortWideIconRegular,
  ArrowDownShortWideIconSolid,
  ArrowDownShortWideIconThin,
  ArrowDownSmallBigIconLight,
  ArrowDownSmallBigIconRegular,
  ArrowDownSmallBigIconSolid,
  ArrowDownSmallBigIconThin,
  ArrowDownSquareTriangleIconLight,
  ArrowDownSquareTriangleIconRegular,
  ArrowDownSquareTriangleIconSolid,
  ArrowDownSquareTriangleIconThin,
  ArrowDownToArcIconLight,
  ArrowDownToArcIconRegular,
  ArrowDownToArcIconSolid,
  ArrowDownToArcIconThin,
  ArrowDownToBracketIconLight,
  ArrowDownToBracketIconRegular,
  ArrowDownToBracketIconSolid,
  ArrowDownToBracketIconThin,
  ArrowDownToDottedLineIconLight,
  ArrowDownToDottedLineIconRegular,
  ArrowDownToDottedLineIconSolid,
  ArrowDownToDottedLineIconThin,
  ArrowDownToLineIconLight,
  ArrowDownToLineIconRegular,
  ArrowDownToLineIconSolid,
  ArrowDownToLineIconThin,
  ArrowDownToSquareIconLight,
  ArrowDownToSquareIconRegular,
  ArrowDownToSquareIconSolid,
  ArrowDownToSquareIconThin,
  ArrowDownTriangleSquareIconLight,
  ArrowDownTriangleSquareIconRegular,
  ArrowDownTriangleSquareIconSolid,
  ArrowDownTriangleSquareIconThin,
  ArrowDownUpAcrossLineIconLight,
  ArrowDownUpAcrossLineIconRegular,
  ArrowDownUpAcrossLineIconSolid,
  ArrowDownUpAcrossLineIconThin,
  ArrowDownUpLockIconLight,
  ArrowDownUpLockIconRegular,
  ArrowDownUpLockIconSolid,
  ArrowDownUpLockIconThin,
  ArrowDownWideShortIconLight,
  ArrowDownWideShortIconRegular,
  ArrowDownWideShortIconSolid,
  ArrowDownWideShortIconThin,
  ArrowDownZAIconLight,
  ArrowDownZAIconRegular,
  ArrowDownZAIconSolid,
  ArrowDownZAIconThin,
  ArrowFromBottomIconLight,
  ArrowFromBottomIconRegular,
  ArrowFromBottomIconSolid,
  ArrowFromBottomIconThin,
  ArrowFromLeftIconLight,
  ArrowFromLeftIconRegular,
  ArrowFromLeftIconSolid,
  ArrowFromLeftIconThin,
  ArrowFromRightIconLight,
  ArrowFromRightIconRegular,
  ArrowFromRightIconSolid,
  ArrowFromRightIconThin,
  ArrowLeftIconLight,
  ArrowLeftIconRegular,
  ArrowLeftIconSolid,
  ArrowLeftIconThin,
  ArrowLeftArrowRightIconLight,
  ArrowLeftArrowRightIconRegular,
  ArrowLeftArrowRightIconSolid,
  ArrowLeftArrowRightIconThin,
  ArrowLeftFromArcIconLight,
  ArrowLeftFromArcIconRegular,
  ArrowLeftFromArcIconSolid,
  ArrowLeftFromArcIconThin,
  ArrowLeftFromBracketIconLight,
  ArrowLeftFromBracketIconRegular,
  ArrowLeftFromBracketIconSolid,
  ArrowLeftFromBracketIconThin,
  ArrowLeftFromDottedLineIconLight,
  ArrowLeftFromDottedLineIconRegular,
  ArrowLeftFromDottedLineIconSolid,
  ArrowLeftFromDottedLineIconThin,
  ArrowLeftLongIconLight,
  ArrowLeftLongIconRegular,
  ArrowLeftLongIconSolid,
  ArrowLeftLongIconThin,
  ArrowLeftLongToLineIconLight,
  ArrowLeftLongToLineIconRegular,
  ArrowLeftLongToLineIconSolid,
  ArrowLeftLongToLineIconThin,
  ArrowLeftRotateIconLight,
  ArrowLeftRotateIconRegular,
  ArrowLeftRotateIconSolid,
  ArrowLeftRotateIconThin,
  ArrowLeftToArcIconLight,
  ArrowLeftToArcIconRegular,
  ArrowLeftToArcIconSolid,
  ArrowLeftToArcIconThin,
  ArrowLeftToBracketIconLight,
  ArrowLeftToBracketIconRegular,
  ArrowLeftToBracketIconSolid,
  ArrowLeftToBracketIconThin,
  ArrowLeftToDottedLineIconLight,
  ArrowLeftToDottedLineIconRegular,
  ArrowLeftToDottedLineIconSolid,
  ArrowLeftToDottedLineIconThin,
  ArrowLeftToLineIconLight,
  ArrowLeftToLineIconRegular,
  ArrowLeftToLineIconSolid,
  ArrowLeftToLineIconThin,
  ArrowPointerIconLight,
  ArrowPointerIconRegular,
  ArrowPointerIconSolid,
  ArrowPointerIconThin,
  ArrowProgressIconLight,
  ArrowProgressIconRegular,
  ArrowProgressIconSolid,
  ArrowProgressIconThin,
  ArrowRightIconLight,
  ArrowRightIconRegular,
  ArrowRightIconSolid,
  ArrowRightIconThin,
  ArrowRightArrowLeftIconLight,
  ArrowRightArrowLeftIconRegular,
  ArrowRightArrowLeftIconSolid,
  ArrowRightArrowLeftIconThin,
  ArrowRightFromArcIconLight,
  ArrowRightFromArcIconRegular,
  ArrowRightFromArcIconSolid,
  ArrowRightFromArcIconThin,
  ArrowRightFromBracketIconLight,
  ArrowRightFromBracketIconRegular,
  ArrowRightFromBracketIconSolid,
  ArrowRightFromBracketIconThin,
  ArrowRightFromDottedLineIconLight,
  ArrowRightFromDottedLineIconRegular,
  ArrowRightFromDottedLineIconSolid,
  ArrowRightFromDottedLineIconThin,
  ArrowRightFromFileIconLight,
  ArrowRightFromFileIconRegular,
  ArrowRightFromFileIconSolid,
  ArrowRightFromFileIconThin,
  ArrowRightLongIconLight,
  ArrowRightLongIconRegular,
  ArrowRightLongIconSolid,
  ArrowRightLongIconThin,
  ArrowRightLongToLineIconLight,
  ArrowRightLongToLineIconRegular,
  ArrowRightLongToLineIconSolid,
  ArrowRightLongToLineIconThin,
  ArrowRightRotateIconLight,
  ArrowRightRotateIconRegular,
  ArrowRightRotateIconSolid,
  ArrowRightRotateIconThin,
  ArrowRightToArcIconLight,
  ArrowRightToArcIconRegular,
  ArrowRightToArcIconSolid,
  ArrowRightToArcIconThin,
  ArrowRightToBracketIconLight,
  ArrowRightToBracketIconRegular,
  ArrowRightToBracketIconSolid,
  ArrowRightToBracketIconThin,
  ArrowRightToCityIconLight,
  ArrowRightToCityIconRegular,
  ArrowRightToCityIconSolid,
  ArrowRightToCityIconThin,
  ArrowRightToDottedLineIconLight,
  ArrowRightToDottedLineIconRegular,
  ArrowRightToDottedLineIconSolid,
  ArrowRightToDottedLineIconThin,
  ArrowRightToFileIconLight,
  ArrowRightToFileIconRegular,
  ArrowRightToFileIconSolid,
  ArrowRightToFileIconThin,
  ArrowRightToLineIconLight,
  ArrowRightToLineIconRegular,
  ArrowRightToLineIconSolid,
  ArrowRightToLineIconThin,
  ArrowRotateLeft10IconLight,
  ArrowRotateLeft10IconRegular,
  ArrowRotateLeft10IconSolid,
  ArrowRotateLeft10IconThin,
  ArrowRotateLeft15IconLight,
  ArrowRotateLeft15IconRegular,
  ArrowRotateLeft15IconSolid,
  ArrowRotateLeft15IconThin,
  ArrowRotateLeft30IconLight,
  ArrowRotateLeft30IconRegular,
  ArrowRotateLeft30IconSolid,
  ArrowRotateLeft30IconThin,
  ArrowRotateRight10IconLight,
  ArrowRotateRight10IconRegular,
  ArrowRotateRight10IconSolid,
  ArrowRotateRight10IconThin,
  ArrowRotateRight15IconLight,
  ArrowRotateRight15IconRegular,
  ArrowRotateRight15IconSolid,
  ArrowRotateRight15IconThin,
  ArrowRotateRight30IconLight,
  ArrowRotateRight30IconRegular,
  ArrowRotateRight30IconSolid,
  ArrowRotateRight30IconThin,
  ArrowSquareDownIconLight,
  ArrowSquareDownIconRegular,
  ArrowSquareDownIconSolid,
  ArrowSquareDownIconThin,
  ArrowSquareLeftIconLight,
  ArrowSquareLeftIconRegular,
  ArrowSquareLeftIconSolid,
  ArrowSquareLeftIconThin,
  ArrowSquareRightIconLight,
  ArrowSquareRightIconRegular,
  ArrowSquareRightIconSolid,
  ArrowSquareRightIconThin,
  ArrowSquareUpIconLight,
  ArrowSquareUpIconRegular,
  ArrowSquareUpIconSolid,
  ArrowSquareUpIconThin,
  ArrowToTopIconLight,
  ArrowToTopIconRegular,
  ArrowToTopIconSolid,
  ArrowToTopIconThin,
  ArrowTrendDownIconLight,
  ArrowTrendDownIconRegular,
  ArrowTrendDownIconSolid,
  ArrowTrendDownIconThin,
  ArrowTrendUpIconLight,
  ArrowTrendUpIconRegular,
  ArrowTrendUpIconSolid,
  ArrowTrendUpIconThin,
  ArrowTurnDownIconLight,
  ArrowTurnDownIconRegular,
  ArrowTurnDownIconSolid,
  ArrowTurnDownIconThin,
  ArrowTurnDownLeftIconLight,
  ArrowTurnDownLeftIconRegular,
  ArrowTurnDownLeftIconSolid,
  ArrowTurnDownLeftIconThin,
  ArrowTurnDownRightIconLight,
  ArrowTurnDownRightIconRegular,
  ArrowTurnDownRightIconSolid,
  ArrowTurnDownRightIconThin,
  ArrowTurnLeftIconLight,
  ArrowTurnLeftIconRegular,
  ArrowTurnLeftIconSolid,
  ArrowTurnLeftIconThin,
  ArrowTurnLeftDownIconLight,
  ArrowTurnLeftDownIconRegular,
  ArrowTurnLeftDownIconSolid,
  ArrowTurnLeftDownIconThin,
  ArrowTurnLeftUpIconLight,
  ArrowTurnLeftUpIconRegular,
  ArrowTurnLeftUpIconSolid,
  ArrowTurnLeftUpIconThin,
  ArrowTurnRightIconLight,
  ArrowTurnRightIconRegular,
  ArrowTurnRightIconSolid,
  ArrowTurnRightIconThin,
  ArrowTurnUpIconLight,
  ArrowTurnUpIconRegular,
  ArrowTurnUpIconSolid,
  ArrowTurnUpIconThin,
  ArrowUTurnDownLeftIconLight,
  ArrowUTurnDownLeftIconRegular,
  ArrowUTurnDownLeftIconSolid,
  ArrowUTurnDownLeftIconThin,
  ArrowUTurnDownRightIconLight,
  ArrowUTurnDownRightIconRegular,
  ArrowUTurnDownRightIconSolid,
  ArrowUTurnDownRightIconThin,
  ArrowUTurnLeftDownIconLight,
  ArrowUTurnLeftDownIconRegular,
  ArrowUTurnLeftDownIconSolid,
  ArrowUTurnLeftDownIconThin,
  ArrowUTurnLeftUpIconLight,
  ArrowUTurnLeftUpIconRegular,
  ArrowUTurnLeftUpIconSolid,
  ArrowUTurnLeftUpIconThin,
  ArrowUTurnRightDownIconLight,
  ArrowUTurnRightDownIconRegular,
  ArrowUTurnRightDownIconSolid,
  ArrowUTurnRightDownIconThin,
  ArrowUTurnRightUpIconLight,
  ArrowUTurnRightUpIconRegular,
  ArrowUTurnRightUpIconSolid,
  ArrowUTurnRightUpIconThin,
  ArrowUTurnUpLeftIconLight,
  ArrowUTurnUpLeftIconRegular,
  ArrowUTurnUpLeftIconSolid,
  ArrowUTurnUpLeftIconThin,
  ArrowUTurnUpRightIconLight,
  ArrowUTurnUpRightIconRegular,
  ArrowUTurnUpRightIconSolid,
  ArrowUTurnUpRightIconThin,
  ArrowUpIconLight,
  ArrowUpIconRegular,
  ArrowUpIconSolid,
  ArrowUpIconThin,
  ArrowUp19IconLight,
  ArrowUp19IconRegular,
  ArrowUp19IconSolid,
  ArrowUp19IconThin,
  ArrowUp91IconLight,
  ArrowUp91IconRegular,
  ArrowUp91IconSolid,
  ArrowUp91IconThin,
  ArrowUpAZIconLight,
  ArrowUpAZIconRegular,
  ArrowUpAZIconSolid,
  ArrowUpAZIconThin,
  ArrowUpArrowDownIconLight,
  ArrowUpArrowDownIconRegular,
  ArrowUpArrowDownIconSolid,
  ArrowUpArrowDownIconThin,
  ArrowUpBigSmallIconLight,
  ArrowUpBigSmallIconRegular,
  ArrowUpBigSmallIconSolid,
  ArrowUpBigSmallIconThin,
  ArrowUpFromArcIconLight,
  ArrowUpFromArcIconRegular,
  ArrowUpFromArcIconSolid,
  ArrowUpFromArcIconThin,
  ArrowUpFromBracketIconLight,
  ArrowUpFromBracketIconRegular,
  ArrowUpFromBracketIconSolid,
  ArrowUpFromBracketIconThin,
  ArrowUpFromDottedLineIconLight,
  ArrowUpFromDottedLineIconRegular,
  ArrowUpFromDottedLineIconSolid,
  ArrowUpFromDottedLineIconThin,
  ArrowUpFromGroundWaterIconLight,
  ArrowUpFromGroundWaterIconRegular,
  ArrowUpFromGroundWaterIconSolid,
  ArrowUpFromGroundWaterIconThin,
  ArrowUpFromSquareIconLight,
  ArrowUpFromSquareIconRegular,
  ArrowUpFromSquareIconSolid,
  ArrowUpFromSquareIconThin,
  ArrowUpFromWaterPumpIconLight,
  ArrowUpFromWaterPumpIconRegular,
  ArrowUpFromWaterPumpIconSolid,
  ArrowUpFromWaterPumpIconThin,
  ArrowUpLeftIconLight,
  ArrowUpLeftIconRegular,
  ArrowUpLeftIconSolid,
  ArrowUpLeftIconThin,
  ArrowUpLeftFromCircleIconLight,
  ArrowUpLeftFromCircleIconRegular,
  ArrowUpLeftFromCircleIconSolid,
  ArrowUpLeftFromCircleIconThin,
  ArrowUpLongIconLight,
  ArrowUpLongIconRegular,
  ArrowUpLongIconSolid,
  ArrowUpLongIconThin,
  ArrowUpLongToLineIconLight,
  ArrowUpLongToLineIconRegular,
  ArrowUpLongToLineIconSolid,
  ArrowUpLongToLineIconThin,
  ArrowUpRightIconLight,
  ArrowUpRightIconRegular,
  ArrowUpRightIconSolid,
  ArrowUpRightIconThin,
  ArrowUpRightAndArrowDownLeftFromCenterIconLight,
  ArrowUpRightAndArrowDownLeftFromCenterIconRegular,
  ArrowUpRightAndArrowDownLeftFromCenterIconSolid,
  ArrowUpRightAndArrowDownLeftFromCenterIconThin,
  ArrowUpRightDotsIconLight,
  ArrowUpRightDotsIconRegular,
  ArrowUpRightDotsIconSolid,
  ArrowUpRightDotsIconThin,
  ArrowUpRightFromSquareIconLight,
  ArrowUpRightFromSquareIconRegular,
  ArrowUpRightFromSquareIconSolid,
  ArrowUpRightFromSquareIconThin,
  ArrowUpShortWideIconLight,
  ArrowUpShortWideIconRegular,
  ArrowUpShortWideIconSolid,
  ArrowUpShortWideIconThin,
  ArrowUpSmallBigIconLight,
  ArrowUpSmallBigIconRegular,
  ArrowUpSmallBigIconSolid,
  ArrowUpSmallBigIconThin,
  ArrowUpSquareTriangleIconLight,
  ArrowUpSquareTriangleIconRegular,
  ArrowUpSquareTriangleIconSolid,
  ArrowUpSquareTriangleIconThin,
  ArrowUpToArcIconLight,
  ArrowUpToArcIconRegular,
  ArrowUpToArcIconSolid,
  ArrowUpToArcIconThin,
  ArrowUpToBracketIconLight,
  ArrowUpToBracketIconRegular,
  ArrowUpToBracketIconSolid,
  ArrowUpToBracketIconThin,
  ArrowUpToDottedLineIconLight,
  ArrowUpToDottedLineIconRegular,
  ArrowUpToDottedLineIconSolid,
  ArrowUpToDottedLineIconThin,
  ArrowUpTriangleSquareIconLight,
  ArrowUpTriangleSquareIconRegular,
  ArrowUpTriangleSquareIconSolid,
  ArrowUpTriangleSquareIconThin,
  ArrowUpWideShortIconLight,
  ArrowUpWideShortIconRegular,
  ArrowUpWideShortIconSolid,
  ArrowUpWideShortIconThin,
  ArrowUpZAIconLight,
  ArrowUpZAIconRegular,
  ArrowUpZAIconSolid,
  ArrowUpZAIconThin,
  ArrowsIconLight,
  ArrowsIconRegular,
  ArrowsIconSolid,
  ArrowsIconThin,
  ArrowsAltIconLight,
  ArrowsAltIconRegular,
  ArrowsAltIconSolid,
  ArrowsAltIconThin,
  ArrowsAltHIconLight,
  ArrowsAltHIconRegular,
  ArrowsAltHIconSolid,
  ArrowsAltHIconThin,
  ArrowsAltVIconLight,
  ArrowsAltVIconRegular,
  ArrowsAltVIconSolid,
  ArrowsAltVIconThin,
  ArrowsCrossIconLight,
  ArrowsCrossIconRegular,
  ArrowsCrossIconSolid,
  ArrowsCrossIconThin,
  ArrowsDownToLineIconLight,
  ArrowsDownToLineIconRegular,
  ArrowsDownToLineIconSolid,
  ArrowsDownToLineIconThin,
  ArrowsDownToPeopleIconLight,
  ArrowsDownToPeopleIconRegular,
  ArrowsDownToPeopleIconSolid,
  ArrowsDownToPeopleIconThin,
  ArrowsFromDottedLineIconLight,
  ArrowsFromDottedLineIconRegular,
  ArrowsFromDottedLineIconSolid,
  ArrowsFromDottedLineIconThin,
  ArrowsFromLineIconLight,
  ArrowsFromLineIconRegular,
  ArrowsFromLineIconSolid,
  ArrowsFromLineIconThin,
  ArrowsHIconLight,
  ArrowsHIconRegular,
  ArrowsHIconSolid,
  ArrowsHIconThin,
  ArrowsLeftRightToLineIconLight,
  ArrowsLeftRightToLineIconRegular,
  ArrowsLeftRightToLineIconSolid,
  ArrowsLeftRightToLineIconThin,
  ArrowsMaximizeIconLight,
  ArrowsMaximizeIconRegular,
  ArrowsMaximizeIconSolid,
  ArrowsMaximizeIconThin,
  ArrowsMinimizeIconLight,
  ArrowsMinimizeIconRegular,
  ArrowsMinimizeIconSolid,
  ArrowsMinimizeIconThin,
  ArrowsRepeatIconLight,
  ArrowsRepeatIconRegular,
  ArrowsRepeatIconSolid,
  ArrowsRepeatIconThin,
  ArrowsRepeat1IconLight,
  ArrowsRepeat1IconRegular,
  ArrowsRepeat1IconSolid,
  ArrowsRepeat1IconThin,
  ArrowsRetweetIconLight,
  ArrowsRetweetIconRegular,
  ArrowsRetweetIconSolid,
  ArrowsRetweetIconThin,
  ArrowsRotateIconLight,
  ArrowsRotateIconRegular,
  ArrowsRotateIconSolid,
  ArrowsRotateIconThin,
  ArrowsRotateReverseIconLight,
  ArrowsRotateReverseIconRegular,
  ArrowsRotateReverseIconSolid,
  ArrowsRotateReverseIconThin,
  ArrowsSpinIconLight,
  ArrowsSpinIconRegular,
  ArrowsSpinIconSolid,
  ArrowsSpinIconThin,
  ArrowsSplitUpAndLeftIconLight,
  ArrowsSplitUpAndLeftIconRegular,
  ArrowsSplitUpAndLeftIconSolid,
  ArrowsSplitUpAndLeftIconThin,
  ArrowsToCircleIconLight,
  ArrowsToCircleIconRegular,
  ArrowsToCircleIconSolid,
  ArrowsToCircleIconThin,
  ArrowsToDotIconLight,
  ArrowsToDotIconRegular,
  ArrowsToDotIconSolid,
  ArrowsToDotIconThin,
  ArrowsToDottedLineIconLight,
  ArrowsToDottedLineIconRegular,
  ArrowsToDottedLineIconSolid,
  ArrowsToDottedLineIconThin,
  ArrowsToEyeIconLight,
  ArrowsToEyeIconRegular,
  ArrowsToEyeIconSolid,
  ArrowsToEyeIconThin,
  ArrowsToLineIconLight,
  ArrowsToLineIconRegular,
  ArrowsToLineIconSolid,
  ArrowsToLineIconThin,
  ArrowsTurnRightIconLight,
  ArrowsTurnRightIconRegular,
  ArrowsTurnRightIconSolid,
  ArrowsTurnRightIconThin,
  ArrowsTurnToDotsIconLight,
  ArrowsTurnToDotsIconRegular,
  ArrowsTurnToDotsIconSolid,
  ArrowsTurnToDotsIconThin,
  ArrowsUpDownIconLight,
  ArrowsUpDownIconRegular,
  ArrowsUpDownIconSolid,
  ArrowsUpDownIconThin,
  ArrowsUpToLineIconLight,
  ArrowsUpToLineIconRegular,
  ArrowsUpToLineIconSolid,
  ArrowsUpToLineIconThin,
  AssistiveListeningSystemsIconLight,
  AssistiveListeningSystemsIconRegular,
  AssistiveListeningSystemsIconSolid,
  AssistiveListeningSystemsIconThin,
  AsteriskIconLight,
  AsteriskIconRegular,
  AsteriskIconSolid,
  AsteriskIconThin,
  AtIconLight,
  AtIconRegular,
  AtIconSolid,
  AtIconThin,
  AtlasIconLight,
  AtlasIconRegular,
  AtlasIconSolid,
  AtlasIconThin,
  AtomIconLight,
  AtomIconRegular,
  AtomIconSolid,
  AtomIconThin,
  AtomAltIconLight,
  AtomAltIconRegular,
  AtomAltIconSolid,
  AtomAltIconThin,
  AudioDescriptionIconLight,
  AudioDescriptionIconRegular,
  AudioDescriptionIconSolid,
  AudioDescriptionIconThin,
  AudioDescriptionSlashIconLight,
  AudioDescriptionSlashIconRegular,
  AudioDescriptionSlashIconSolid,
  AudioDescriptionSlashIconThin,
  AustralSignIconLight,
  AustralSignIconRegular,
  AustralSignIconSolid,
  AustralSignIconThin,
  AustralianDollarSignIconLight,
  AustralianDollarSignIconRegular,
  AustralianDollarSignIconSolid,
  AustralianDollarSignIconThin,
  AutomobileIconLight,
  AutomobileIconRegular,
  AutomobileIconSolid,
  AutomobileIconThin,
  AvocadoIconLight,
  AvocadoIconRegular,
  AvocadoIconSolid,
  AvocadoIconThin,
  AwardIconLight,
  AwardIconRegular,
  AwardIconSolid,
  AwardIconThin,
  AwardSimpleIconLight,
  AwardSimpleIconRegular,
  AwardSimpleIconSolid,
  AwardSimpleIconThin,
  AxeIconLight,
  AxeIconRegular,
  AxeIconSolid,
  AxeIconThin,
  AxeBattleIconLight,
  AxeBattleIconRegular,
  AxeBattleIconSolid,
  AxeBattleIconThin,
} from "../../../icons/static/classic/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AVariants = {
  "light": AIconLight,
  "regular": AIconRegular,
  "solid": AIconSolid,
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
  "light": AbacusIconLight,
  "regular": AbacusIconRegular,
  "solid": AbacusIconSolid,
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
  "solid": AccentGraveIconSolid,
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
  "light": AcornIconLight,
  "regular": AcornIconRegular,
  "solid": AcornIconSolid,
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
  "light": AdIconLight,
  "regular": AdIconRegular,
  "solid": AdIconSolid,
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
  "solid": AddIconSolid,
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
  "light": AddressBookIconLight,
  "regular": AddressBookIconRegular,
  "solid": AddressBookIconSolid,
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
  "light": AddressCardIconLight,
  "regular": AddressCardIconRegular,
  "solid": AddressCardIconSolid,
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
  "light": AdjustIconLight,
  "regular": AdjustIconRegular,
  "solid": AdjustIconSolid,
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
  "light": AeropressIconLight,
  "regular": AeropressIconRegular,
  "solid": AeropressIconSolid,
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
  "light": AirConditionerIconLight,
  "regular": AirConditionerIconRegular,
  "solid": AirConditionerIconSolid,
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
  "light": AirFreshenerIconLight,
  "regular": AirFreshenerIconRegular,
  "solid": AirFreshenerIconSolid,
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
  "light": AirplayIconLight,
  "regular": AirplayIconRegular,
  "solid": AirplayIconSolid,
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
  "light": AirplayAudioIconLight,
  "regular": AirplayAudioIconRegular,
  "solid": AirplayAudioIconSolid,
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
  "light": AlarmClockIconLight,
  "regular": AlarmClockIconRegular,
  "solid": AlarmClockIconSolid,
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
  "light": AlarmExclamationIconLight,
  "regular": AlarmExclamationIconRegular,
  "solid": AlarmExclamationIconSolid,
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
  "light": AlarmMinusIconLight,
  "regular": AlarmMinusIconRegular,
  "solid": AlarmMinusIconSolid,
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
  "light": AlarmPlusIconLight,
  "regular": AlarmPlusIconRegular,
  "solid": AlarmPlusIconSolid,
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
  "light": AlarmSnoozeIconLight,
  "regular": AlarmSnoozeIconRegular,
  "solid": AlarmSnoozeIconSolid,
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
  "light": AlbumIconLight,
  "regular": AlbumIconRegular,
  "solid": AlbumIconSolid,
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
  "light": AlbumCirclePlusIconLight,
  "regular": AlbumCirclePlusIconRegular,
  "solid": AlbumCirclePlusIconSolid,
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
  "light": AlbumCircleUserIconLight,
  "regular": AlbumCircleUserIconRegular,
  "solid": AlbumCircleUserIconSolid,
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
  "light": AlbumCollectionIconLight,
  "regular": AlbumCollectionIconRegular,
  "solid": AlbumCollectionIconSolid,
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
  "light": AlbumCollectionCirclePlusIconLight,
  "regular": AlbumCollectionCirclePlusIconRegular,
  "solid": AlbumCollectionCirclePlusIconSolid,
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
  "light": AlbumCollectionCircleUserIconLight,
  "regular": AlbumCollectionCircleUserIconRegular,
  "solid": AlbumCollectionCircleUserIconSolid,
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
  "light": AlicornIconLight,
  "regular": AlicornIconRegular,
  "solid": AlicornIconSolid,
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
  "light": AlienIconLight,
  "regular": AlienIconRegular,
  "solid": AlienIconSolid,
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
  "light": Alien8bitIconLight,
  "regular": Alien8bitIconRegular,
  "solid": Alien8bitIconSolid,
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
  "light": AlignCenterIconLight,
  "regular": AlignCenterIconRegular,
  "solid": AlignCenterIconSolid,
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
  "light": AlignJustifyIconLight,
  "regular": AlignJustifyIconRegular,
  "solid": AlignJustifyIconSolid,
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
  "light": AlignLeftIconLight,
  "regular": AlignLeftIconRegular,
  "solid": AlignLeftIconSolid,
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
  "light": AlignRightIconLight,
  "regular": AlignRightIconRegular,
  "solid": AlignRightIconSolid,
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
  "light": AlignSlashIconLight,
  "regular": AlignSlashIconRegular,
  "solid": AlignSlashIconSolid,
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
  "light": AllergiesIconLight,
  "regular": AllergiesIconRegular,
  "solid": AllergiesIconSolid,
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
  "solid": AlmostEqualToIconSolid,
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
  "light": AltIconLight,
  "regular": AltIconRegular,
  "solid": AltIconSolid,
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
  "light": AmbulanceIconLight,
  "regular": AmbulanceIconRegular,
  "solid": AmbulanceIconSolid,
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
  "light": AmericanSignLanguageInterpretingIconLight,
  "regular": AmericanSignLanguageInterpretingIconRegular,
  "solid": AmericanSignLanguageInterpretingIconSolid,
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
  "light": AmpGuitarIconLight,
  "regular": AmpGuitarIconRegular,
  "solid": AmpGuitarIconSolid,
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
  "solid": AmpersandIconSolid,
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
  "light": AnalyticsIconLight,
  "regular": AnalyticsIconRegular,
  "solid": AnalyticsIconSolid,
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
  "light": AnchorIconLight,
  "regular": AnchorIconRegular,
  "solid": AnchorIconSolid,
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
  "light": AnchorCircleCheckIconLight,
  "regular": AnchorCircleCheckIconRegular,
  "solid": AnchorCircleCheckIconSolid,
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
  "light": AnchorCircleExclamationIconLight,
  "regular": AnchorCircleExclamationIconRegular,
  "solid": AnchorCircleExclamationIconSolid,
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
  "light": AnchorCircleXmarkIconLight,
  "regular": AnchorCircleXmarkIconRegular,
  "solid": AnchorCircleXmarkIconSolid,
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
  "light": AnchorLockIconLight,
  "regular": AnchorLockIconRegular,
  "solid": AnchorLockIconSolid,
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
  "light": AngelIconLight,
  "regular": AngelIconRegular,
  "solid": AngelIconSolid,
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
  "light": AngleIconLight,
  "regular": AngleIconRegular,
  "solid": AngleIconSolid,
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
  "light": Angle90IconLight,
  "regular": Angle90IconRegular,
  "solid": Angle90IconSolid,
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
  "light": AngleDoubleDownIconLight,
  "regular": AngleDoubleDownIconRegular,
  "solid": AngleDoubleDownIconSolid,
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
  "light": AngleDoubleLeftIconLight,
  "regular": AngleDoubleLeftIconRegular,
  "solid": AngleDoubleLeftIconSolid,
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
  "light": AngleDoubleRightIconLight,
  "regular": AngleDoubleRightIconRegular,
  "solid": AngleDoubleRightIconSolid,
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
  "light": AngleDoubleUpIconLight,
  "regular": AngleDoubleUpIconRegular,
  "solid": AngleDoubleUpIconSolid,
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
  "solid": AngleDownIconSolid,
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
  "solid": AngleLeftIconSolid,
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
  "solid": AngleRightIconSolid,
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
  "solid": AngleUpIconSolid,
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
  "light": AnglesUpDownIconLight,
  "regular": AnglesUpDownIconRegular,
  "solid": AnglesUpDownIconSolid,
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
  "light": AngryIconLight,
  "regular": AngryIconRegular,
  "solid": AngryIconSolid,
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
  "light": AnkhIconLight,
  "regular": AnkhIconRegular,
  "solid": AnkhIconSolid,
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
  "light": AntIconLight,
  "regular": AntIconRegular,
  "solid": AntIconSolid,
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
  "light": ApartmentIconLight,
  "regular": ApartmentIconRegular,
  "solid": ApartmentIconSolid,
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
  "light": ApertureIconLight,
  "regular": ApertureIconRegular,
  "solid": ApertureIconSolid,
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
  "solid": ApostropheIconSolid,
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
  "light": AppleAltIconLight,
  "regular": AppleAltIconRegular,
  "solid": AppleAltIconSolid,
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
  "light": AppleCoreIconLight,
  "regular": AppleCoreIconRegular,
  "solid": AppleCoreIconSolid,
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
  "solid": AquariusIconSolid,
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
  "light": ArchiveIconLight,
  "regular": ArchiveIconRegular,
  "solid": ArchiveIconSolid,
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
  "light": ArchwayIconLight,
  "regular": ArchwayIconRegular,
  "solid": ArchwayIconSolid,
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
  "light": AreaChartIconLight,
  "regular": AreaChartIconRegular,
  "solid": AreaChartIconSolid,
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
  "solid": AriesIconSolid,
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
  "light": ArrowAltCircleDownIconLight,
  "regular": ArrowAltCircleDownIconRegular,
  "solid": ArrowAltCircleDownIconSolid,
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
  "light": ArrowAltCircleLeftIconLight,
  "regular": ArrowAltCircleLeftIconRegular,
  "solid": ArrowAltCircleLeftIconSolid,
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
  "light": ArrowAltCircleRightIconLight,
  "regular": ArrowAltCircleRightIconRegular,
  "solid": ArrowAltCircleRightIconSolid,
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
  "light": ArrowAltCircleUpIconLight,
  "regular": ArrowAltCircleUpIconRegular,
  "solid": ArrowAltCircleUpIconSolid,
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
  "light": ArrowAltDownIconLight,
  "regular": ArrowAltDownIconRegular,
  "solid": ArrowAltDownIconSolid,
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
  "light": ArrowAltFromBottomIconLight,
  "regular": ArrowAltFromBottomIconRegular,
  "solid": ArrowAltFromBottomIconSolid,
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
  "light": ArrowAltFromLeftIconLight,
  "regular": ArrowAltFromLeftIconRegular,
  "solid": ArrowAltFromLeftIconSolid,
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
  "light": ArrowAltFromRightIconLight,
  "regular": ArrowAltFromRightIconRegular,
  "solid": ArrowAltFromRightIconSolid,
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
  "light": ArrowAltFromTopIconLight,
  "regular": ArrowAltFromTopIconRegular,
  "solid": ArrowAltFromTopIconSolid,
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
  "light": ArrowAltLeftIconLight,
  "regular": ArrowAltLeftIconRegular,
  "solid": ArrowAltLeftIconSolid,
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
  "light": ArrowAltRightIconLight,
  "regular": ArrowAltRightIconRegular,
  "solid": ArrowAltRightIconSolid,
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
  "light": ArrowAltSquareDownIconLight,
  "regular": ArrowAltSquareDownIconRegular,
  "solid": ArrowAltSquareDownIconSolid,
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
  "light": ArrowAltSquareLeftIconLight,
  "regular": ArrowAltSquareLeftIconRegular,
  "solid": ArrowAltSquareLeftIconSolid,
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
  "light": ArrowAltSquareRightIconLight,
  "regular": ArrowAltSquareRightIconRegular,
  "solid": ArrowAltSquareRightIconSolid,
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
  "light": ArrowAltSquareUpIconLight,
  "regular": ArrowAltSquareUpIconRegular,
  "solid": ArrowAltSquareUpIconSolid,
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
  "light": ArrowAltToBottomIconLight,
  "regular": ArrowAltToBottomIconRegular,
  "solid": ArrowAltToBottomIconSolid,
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
  "light": ArrowAltToLeftIconLight,
  "regular": ArrowAltToLeftIconRegular,
  "solid": ArrowAltToLeftIconSolid,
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
  "light": ArrowAltToRightIconLight,
  "regular": ArrowAltToRightIconRegular,
  "solid": ArrowAltToRightIconSolid,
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
  "light": ArrowAltToTopIconLight,
  "regular": ArrowAltToTopIconRegular,
  "solid": ArrowAltToTopIconSolid,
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
  "light": ArrowAltUpIconLight,
  "regular": ArrowAltUpIconRegular,
  "solid": ArrowAltUpIconSolid,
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
  "light": ArrowArcheryIconLight,
  "regular": ArrowArcheryIconRegular,
  "solid": ArrowArcheryIconSolid,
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
  "light": ArrowCircleDownIconLight,
  "regular": ArrowCircleDownIconRegular,
  "solid": ArrowCircleDownIconSolid,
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
  "light": ArrowCircleLeftIconLight,
  "regular": ArrowCircleLeftIconRegular,
  "solid": ArrowCircleLeftIconSolid,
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
  "light": ArrowCircleRightIconLight,
  "regular": ArrowCircleRightIconRegular,
  "solid": ArrowCircleRightIconSolid,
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
  "light": ArrowCircleUpIconLight,
  "regular": ArrowCircleUpIconRegular,
  "solid": ArrowCircleUpIconSolid,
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
  "light": ArrowDownIconLight,
  "regular": ArrowDownIconRegular,
  "solid": ArrowDownIconSolid,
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
  "light": ArrowDown19IconLight,
  "regular": ArrowDown19IconRegular,
  "solid": ArrowDown19IconSolid,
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
  "light": ArrowDown91IconLight,
  "regular": ArrowDown91IconRegular,
  "solid": ArrowDown91IconSolid,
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
  "light": ArrowDownAZIconLight,
  "regular": ArrowDownAZIconRegular,
  "solid": ArrowDownAZIconSolid,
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
  "light": ArrowDownArrowUpIconLight,
  "regular": ArrowDownArrowUpIconRegular,
  "solid": ArrowDownArrowUpIconSolid,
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
  "light": ArrowDownBigSmallIconLight,
  "regular": ArrowDownBigSmallIconRegular,
  "solid": ArrowDownBigSmallIconSolid,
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
  "light": ArrowDownFromArcIconLight,
  "regular": ArrowDownFromArcIconRegular,
  "solid": ArrowDownFromArcIconSolid,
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
  "light": ArrowDownFromBracketIconLight,
  "regular": ArrowDownFromBracketIconRegular,
  "solid": ArrowDownFromBracketIconSolid,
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
  "light": ArrowDownFromDottedLineIconLight,
  "regular": ArrowDownFromDottedLineIconRegular,
  "solid": ArrowDownFromDottedLineIconSolid,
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
  "light": ArrowDownFromLineIconLight,
  "regular": ArrowDownFromLineIconRegular,
  "solid": ArrowDownFromLineIconSolid,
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
  "light": ArrowDownLeftIconLight,
  "regular": ArrowDownLeftIconRegular,
  "solid": ArrowDownLeftIconSolid,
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
  "light": ArrowDownLeftAndArrowUpRightToCenterIconLight,
  "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegular,
  "solid": ArrowDownLeftAndArrowUpRightToCenterIconSolid,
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
  "light": ArrowDownLongIconLight,
  "regular": ArrowDownLongIconRegular,
  "solid": ArrowDownLongIconSolid,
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
  "light": ArrowDownLongToLineIconLight,
  "regular": ArrowDownLongToLineIconRegular,
  "solid": ArrowDownLongToLineIconSolid,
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
  "light": ArrowDownRightIconLight,
  "regular": ArrowDownRightIconRegular,
  "solid": ArrowDownRightIconSolid,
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
  "light": ArrowDownShortWideIconLight,
  "regular": ArrowDownShortWideIconRegular,
  "solid": ArrowDownShortWideIconSolid,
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
  "light": ArrowDownSmallBigIconLight,
  "regular": ArrowDownSmallBigIconRegular,
  "solid": ArrowDownSmallBigIconSolid,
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
  "light": ArrowDownSquareTriangleIconLight,
  "regular": ArrowDownSquareTriangleIconRegular,
  "solid": ArrowDownSquareTriangleIconSolid,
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
  "light": ArrowDownToArcIconLight,
  "regular": ArrowDownToArcIconRegular,
  "solid": ArrowDownToArcIconSolid,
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
  "light": ArrowDownToBracketIconLight,
  "regular": ArrowDownToBracketIconRegular,
  "solid": ArrowDownToBracketIconSolid,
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
  "light": ArrowDownToDottedLineIconLight,
  "regular": ArrowDownToDottedLineIconRegular,
  "solid": ArrowDownToDottedLineIconSolid,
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
  "light": ArrowDownToLineIconLight,
  "regular": ArrowDownToLineIconRegular,
  "solid": ArrowDownToLineIconSolid,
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
  "light": ArrowDownToSquareIconLight,
  "regular": ArrowDownToSquareIconRegular,
  "solid": ArrowDownToSquareIconSolid,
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
  "light": ArrowDownTriangleSquareIconLight,
  "regular": ArrowDownTriangleSquareIconRegular,
  "solid": ArrowDownTriangleSquareIconSolid,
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
  "light": ArrowDownUpAcrossLineIconLight,
  "regular": ArrowDownUpAcrossLineIconRegular,
  "solid": ArrowDownUpAcrossLineIconSolid,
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
  "light": ArrowDownUpLockIconLight,
  "regular": ArrowDownUpLockIconRegular,
  "solid": ArrowDownUpLockIconSolid,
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
  "light": ArrowDownWideShortIconLight,
  "regular": ArrowDownWideShortIconRegular,
  "solid": ArrowDownWideShortIconSolid,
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
  "light": ArrowDownZAIconLight,
  "regular": ArrowDownZAIconRegular,
  "solid": ArrowDownZAIconSolid,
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
  "light": ArrowFromBottomIconLight,
  "regular": ArrowFromBottomIconRegular,
  "solid": ArrowFromBottomIconSolid,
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
  "light": ArrowFromLeftIconLight,
  "regular": ArrowFromLeftIconRegular,
  "solid": ArrowFromLeftIconSolid,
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
  "light": ArrowFromRightIconLight,
  "regular": ArrowFromRightIconRegular,
  "solid": ArrowFromRightIconSolid,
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
  "light": ArrowLeftIconLight,
  "regular": ArrowLeftIconRegular,
  "solid": ArrowLeftIconSolid,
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
  "light": ArrowLeftArrowRightIconLight,
  "regular": ArrowLeftArrowRightIconRegular,
  "solid": ArrowLeftArrowRightIconSolid,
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
  "light": ArrowLeftFromArcIconLight,
  "regular": ArrowLeftFromArcIconRegular,
  "solid": ArrowLeftFromArcIconSolid,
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
  "light": ArrowLeftFromBracketIconLight,
  "regular": ArrowLeftFromBracketIconRegular,
  "solid": ArrowLeftFromBracketIconSolid,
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
  "light": ArrowLeftFromDottedLineIconLight,
  "regular": ArrowLeftFromDottedLineIconRegular,
  "solid": ArrowLeftFromDottedLineIconSolid,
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
  "light": ArrowLeftLongIconLight,
  "regular": ArrowLeftLongIconRegular,
  "solid": ArrowLeftLongIconSolid,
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
  "light": ArrowLeftLongToLineIconLight,
  "regular": ArrowLeftLongToLineIconRegular,
  "solid": ArrowLeftLongToLineIconSolid,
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
  "light": ArrowLeftRotateIconLight,
  "regular": ArrowLeftRotateIconRegular,
  "solid": ArrowLeftRotateIconSolid,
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
  "light": ArrowLeftToArcIconLight,
  "regular": ArrowLeftToArcIconRegular,
  "solid": ArrowLeftToArcIconSolid,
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
  "light": ArrowLeftToBracketIconLight,
  "regular": ArrowLeftToBracketIconRegular,
  "solid": ArrowLeftToBracketIconSolid,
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
  "light": ArrowLeftToDottedLineIconLight,
  "regular": ArrowLeftToDottedLineIconRegular,
  "solid": ArrowLeftToDottedLineIconSolid,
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
  "light": ArrowLeftToLineIconLight,
  "regular": ArrowLeftToLineIconRegular,
  "solid": ArrowLeftToLineIconSolid,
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
  "light": ArrowPointerIconLight,
  "regular": ArrowPointerIconRegular,
  "solid": ArrowPointerIconSolid,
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
  "light": ArrowProgressIconLight,
  "regular": ArrowProgressIconRegular,
  "solid": ArrowProgressIconSolid,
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
  "light": ArrowRightIconLight,
  "regular": ArrowRightIconRegular,
  "solid": ArrowRightIconSolid,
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
  "light": ArrowRightArrowLeftIconLight,
  "regular": ArrowRightArrowLeftIconRegular,
  "solid": ArrowRightArrowLeftIconSolid,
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
  "light": ArrowRightFromArcIconLight,
  "regular": ArrowRightFromArcIconRegular,
  "solid": ArrowRightFromArcIconSolid,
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
  "light": ArrowRightFromBracketIconLight,
  "regular": ArrowRightFromBracketIconRegular,
  "solid": ArrowRightFromBracketIconSolid,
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
  "light": ArrowRightFromDottedLineIconLight,
  "regular": ArrowRightFromDottedLineIconRegular,
  "solid": ArrowRightFromDottedLineIconSolid,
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
  "light": ArrowRightFromFileIconLight,
  "regular": ArrowRightFromFileIconRegular,
  "solid": ArrowRightFromFileIconSolid,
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
  "light": ArrowRightLongIconLight,
  "regular": ArrowRightLongIconRegular,
  "solid": ArrowRightLongIconSolid,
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
  "light": ArrowRightLongToLineIconLight,
  "regular": ArrowRightLongToLineIconRegular,
  "solid": ArrowRightLongToLineIconSolid,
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
  "light": ArrowRightRotateIconLight,
  "regular": ArrowRightRotateIconRegular,
  "solid": ArrowRightRotateIconSolid,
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
  "light": ArrowRightToArcIconLight,
  "regular": ArrowRightToArcIconRegular,
  "solid": ArrowRightToArcIconSolid,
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
  "light": ArrowRightToBracketIconLight,
  "regular": ArrowRightToBracketIconRegular,
  "solid": ArrowRightToBracketIconSolid,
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
  "light": ArrowRightToCityIconLight,
  "regular": ArrowRightToCityIconRegular,
  "solid": ArrowRightToCityIconSolid,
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
  "light": ArrowRightToDottedLineIconLight,
  "regular": ArrowRightToDottedLineIconRegular,
  "solid": ArrowRightToDottedLineIconSolid,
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
  "light": ArrowRightToFileIconLight,
  "regular": ArrowRightToFileIconRegular,
  "solid": ArrowRightToFileIconSolid,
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
  "light": ArrowRightToLineIconLight,
  "regular": ArrowRightToLineIconRegular,
  "solid": ArrowRightToLineIconSolid,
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
  "light": ArrowRotateLeft10IconLight,
  "regular": ArrowRotateLeft10IconRegular,
  "solid": ArrowRotateLeft10IconSolid,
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
  "light": ArrowRotateLeft15IconLight,
  "regular": ArrowRotateLeft15IconRegular,
  "solid": ArrowRotateLeft15IconSolid,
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
  "light": ArrowRotateLeft30IconLight,
  "regular": ArrowRotateLeft30IconRegular,
  "solid": ArrowRotateLeft30IconSolid,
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
  "light": ArrowRotateRight10IconLight,
  "regular": ArrowRotateRight10IconRegular,
  "solid": ArrowRotateRight10IconSolid,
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
  "light": ArrowRotateRight15IconLight,
  "regular": ArrowRotateRight15IconRegular,
  "solid": ArrowRotateRight15IconSolid,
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
  "light": ArrowRotateRight30IconLight,
  "regular": ArrowRotateRight30IconRegular,
  "solid": ArrowRotateRight30IconSolid,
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
  "light": ArrowSquareDownIconLight,
  "regular": ArrowSquareDownIconRegular,
  "solid": ArrowSquareDownIconSolid,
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
  "light": ArrowSquareLeftIconLight,
  "regular": ArrowSquareLeftIconRegular,
  "solid": ArrowSquareLeftIconSolid,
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
  "light": ArrowSquareRightIconLight,
  "regular": ArrowSquareRightIconRegular,
  "solid": ArrowSquareRightIconSolid,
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
  "light": ArrowSquareUpIconLight,
  "regular": ArrowSquareUpIconRegular,
  "solid": ArrowSquareUpIconSolid,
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
  "light": ArrowToTopIconLight,
  "regular": ArrowToTopIconRegular,
  "solid": ArrowToTopIconSolid,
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
  "light": ArrowTrendDownIconLight,
  "regular": ArrowTrendDownIconRegular,
  "solid": ArrowTrendDownIconSolid,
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
  "light": ArrowTrendUpIconLight,
  "regular": ArrowTrendUpIconRegular,
  "solid": ArrowTrendUpIconSolid,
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
  "light": ArrowTurnDownIconLight,
  "regular": ArrowTurnDownIconRegular,
  "solid": ArrowTurnDownIconSolid,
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
  "light": ArrowTurnDownLeftIconLight,
  "regular": ArrowTurnDownLeftIconRegular,
  "solid": ArrowTurnDownLeftIconSolid,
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
  "light": ArrowTurnDownRightIconLight,
  "regular": ArrowTurnDownRightIconRegular,
  "solid": ArrowTurnDownRightIconSolid,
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
  "light": ArrowTurnLeftIconLight,
  "regular": ArrowTurnLeftIconRegular,
  "solid": ArrowTurnLeftIconSolid,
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
  "light": ArrowTurnLeftDownIconLight,
  "regular": ArrowTurnLeftDownIconRegular,
  "solid": ArrowTurnLeftDownIconSolid,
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
  "light": ArrowTurnLeftUpIconLight,
  "regular": ArrowTurnLeftUpIconRegular,
  "solid": ArrowTurnLeftUpIconSolid,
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
  "light": ArrowTurnRightIconLight,
  "regular": ArrowTurnRightIconRegular,
  "solid": ArrowTurnRightIconSolid,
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
  "light": ArrowTurnUpIconLight,
  "regular": ArrowTurnUpIconRegular,
  "solid": ArrowTurnUpIconSolid,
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
  "light": ArrowUTurnDownLeftIconLight,
  "regular": ArrowUTurnDownLeftIconRegular,
  "solid": ArrowUTurnDownLeftIconSolid,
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
  "light": ArrowUTurnDownRightIconLight,
  "regular": ArrowUTurnDownRightIconRegular,
  "solid": ArrowUTurnDownRightIconSolid,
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
  "light": ArrowUTurnLeftDownIconLight,
  "regular": ArrowUTurnLeftDownIconRegular,
  "solid": ArrowUTurnLeftDownIconSolid,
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
  "light": ArrowUTurnLeftUpIconLight,
  "regular": ArrowUTurnLeftUpIconRegular,
  "solid": ArrowUTurnLeftUpIconSolid,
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
  "light": ArrowUTurnRightDownIconLight,
  "regular": ArrowUTurnRightDownIconRegular,
  "solid": ArrowUTurnRightDownIconSolid,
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
  "light": ArrowUTurnRightUpIconLight,
  "regular": ArrowUTurnRightUpIconRegular,
  "solid": ArrowUTurnRightUpIconSolid,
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
  "light": ArrowUTurnUpLeftIconLight,
  "regular": ArrowUTurnUpLeftIconRegular,
  "solid": ArrowUTurnUpLeftIconSolid,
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
  "light": ArrowUTurnUpRightIconLight,
  "regular": ArrowUTurnUpRightIconRegular,
  "solid": ArrowUTurnUpRightIconSolid,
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
  "light": ArrowUpIconLight,
  "regular": ArrowUpIconRegular,
  "solid": ArrowUpIconSolid,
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
  "light": ArrowUp19IconLight,
  "regular": ArrowUp19IconRegular,
  "solid": ArrowUp19IconSolid,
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
  "light": ArrowUp91IconLight,
  "regular": ArrowUp91IconRegular,
  "solid": ArrowUp91IconSolid,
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
  "light": ArrowUpAZIconLight,
  "regular": ArrowUpAZIconRegular,
  "solid": ArrowUpAZIconSolid,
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
  "light": ArrowUpArrowDownIconLight,
  "regular": ArrowUpArrowDownIconRegular,
  "solid": ArrowUpArrowDownIconSolid,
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
  "light": ArrowUpBigSmallIconLight,
  "regular": ArrowUpBigSmallIconRegular,
  "solid": ArrowUpBigSmallIconSolid,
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
  "light": ArrowUpFromArcIconLight,
  "regular": ArrowUpFromArcIconRegular,
  "solid": ArrowUpFromArcIconSolid,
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
  "light": ArrowUpFromBracketIconLight,
  "regular": ArrowUpFromBracketIconRegular,
  "solid": ArrowUpFromBracketIconSolid,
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
  "light": ArrowUpFromDottedLineIconLight,
  "regular": ArrowUpFromDottedLineIconRegular,
  "solid": ArrowUpFromDottedLineIconSolid,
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
  "light": ArrowUpFromGroundWaterIconLight,
  "regular": ArrowUpFromGroundWaterIconRegular,
  "solid": ArrowUpFromGroundWaterIconSolid,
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
  "light": ArrowUpFromSquareIconLight,
  "regular": ArrowUpFromSquareIconRegular,
  "solid": ArrowUpFromSquareIconSolid,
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
  "light": ArrowUpFromWaterPumpIconLight,
  "regular": ArrowUpFromWaterPumpIconRegular,
  "solid": ArrowUpFromWaterPumpIconSolid,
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
  "light": ArrowUpLeftIconLight,
  "regular": ArrowUpLeftIconRegular,
  "solid": ArrowUpLeftIconSolid,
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
  "light": ArrowUpLeftFromCircleIconLight,
  "regular": ArrowUpLeftFromCircleIconRegular,
  "solid": ArrowUpLeftFromCircleIconSolid,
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
  "light": ArrowUpLongIconLight,
  "regular": ArrowUpLongIconRegular,
  "solid": ArrowUpLongIconSolid,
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
  "light": ArrowUpLongToLineIconLight,
  "regular": ArrowUpLongToLineIconRegular,
  "solid": ArrowUpLongToLineIconSolid,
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
  "light": ArrowUpRightIconLight,
  "regular": ArrowUpRightIconRegular,
  "solid": ArrowUpRightIconSolid,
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
  "light": ArrowUpRightAndArrowDownLeftFromCenterIconLight,
  "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegular,
  "solid": ArrowUpRightAndArrowDownLeftFromCenterIconSolid,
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
  "light": ArrowUpRightDotsIconLight,
  "regular": ArrowUpRightDotsIconRegular,
  "solid": ArrowUpRightDotsIconSolid,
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
  "light": ArrowUpRightFromSquareIconLight,
  "regular": ArrowUpRightFromSquareIconRegular,
  "solid": ArrowUpRightFromSquareIconSolid,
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
  "light": ArrowUpShortWideIconLight,
  "regular": ArrowUpShortWideIconRegular,
  "solid": ArrowUpShortWideIconSolid,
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
  "light": ArrowUpSmallBigIconLight,
  "regular": ArrowUpSmallBigIconRegular,
  "solid": ArrowUpSmallBigIconSolid,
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
  "light": ArrowUpSquareTriangleIconLight,
  "regular": ArrowUpSquareTriangleIconRegular,
  "solid": ArrowUpSquareTriangleIconSolid,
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
  "light": ArrowUpToArcIconLight,
  "regular": ArrowUpToArcIconRegular,
  "solid": ArrowUpToArcIconSolid,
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
  "light": ArrowUpToBracketIconLight,
  "regular": ArrowUpToBracketIconRegular,
  "solid": ArrowUpToBracketIconSolid,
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
  "light": ArrowUpToDottedLineIconLight,
  "regular": ArrowUpToDottedLineIconRegular,
  "solid": ArrowUpToDottedLineIconSolid,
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
  "light": ArrowUpTriangleSquareIconLight,
  "regular": ArrowUpTriangleSquareIconRegular,
  "solid": ArrowUpTriangleSquareIconSolid,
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
  "light": ArrowUpWideShortIconLight,
  "regular": ArrowUpWideShortIconRegular,
  "solid": ArrowUpWideShortIconSolid,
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
  "light": ArrowUpZAIconLight,
  "regular": ArrowUpZAIconRegular,
  "solid": ArrowUpZAIconSolid,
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
  "light": ArrowsIconLight,
  "regular": ArrowsIconRegular,
  "solid": ArrowsIconSolid,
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
  "light": ArrowsAltIconLight,
  "regular": ArrowsAltIconRegular,
  "solid": ArrowsAltIconSolid,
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
  "light": ArrowsAltHIconLight,
  "regular": ArrowsAltHIconRegular,
  "solid": ArrowsAltHIconSolid,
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
  "light": ArrowsAltVIconLight,
  "regular": ArrowsAltVIconRegular,
  "solid": ArrowsAltVIconSolid,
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
  "light": ArrowsCrossIconLight,
  "regular": ArrowsCrossIconRegular,
  "solid": ArrowsCrossIconSolid,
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
  "light": ArrowsDownToLineIconLight,
  "regular": ArrowsDownToLineIconRegular,
  "solid": ArrowsDownToLineIconSolid,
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
  "light": ArrowsDownToPeopleIconLight,
  "regular": ArrowsDownToPeopleIconRegular,
  "solid": ArrowsDownToPeopleIconSolid,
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
  "light": ArrowsFromDottedLineIconLight,
  "regular": ArrowsFromDottedLineIconRegular,
  "solid": ArrowsFromDottedLineIconSolid,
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
  "light": ArrowsFromLineIconLight,
  "regular": ArrowsFromLineIconRegular,
  "solid": ArrowsFromLineIconSolid,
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
  "light": ArrowsHIconLight,
  "regular": ArrowsHIconRegular,
  "solid": ArrowsHIconSolid,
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
  "light": ArrowsLeftRightToLineIconLight,
  "regular": ArrowsLeftRightToLineIconRegular,
  "solid": ArrowsLeftRightToLineIconSolid,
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
  "light": ArrowsMaximizeIconLight,
  "regular": ArrowsMaximizeIconRegular,
  "solid": ArrowsMaximizeIconSolid,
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
  "light": ArrowsMinimizeIconLight,
  "regular": ArrowsMinimizeIconRegular,
  "solid": ArrowsMinimizeIconSolid,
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
  "light": ArrowsRepeatIconLight,
  "regular": ArrowsRepeatIconRegular,
  "solid": ArrowsRepeatIconSolid,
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
  "light": ArrowsRepeat1IconLight,
  "regular": ArrowsRepeat1IconRegular,
  "solid": ArrowsRepeat1IconSolid,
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
  "light": ArrowsRetweetIconLight,
  "regular": ArrowsRetweetIconRegular,
  "solid": ArrowsRetweetIconSolid,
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
  "light": ArrowsRotateIconLight,
  "regular": ArrowsRotateIconRegular,
  "solid": ArrowsRotateIconSolid,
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
  "light": ArrowsRotateReverseIconLight,
  "regular": ArrowsRotateReverseIconRegular,
  "solid": ArrowsRotateReverseIconSolid,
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
  "light": ArrowsSpinIconLight,
  "regular": ArrowsSpinIconRegular,
  "solid": ArrowsSpinIconSolid,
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
  "light": ArrowsSplitUpAndLeftIconLight,
  "regular": ArrowsSplitUpAndLeftIconRegular,
  "solid": ArrowsSplitUpAndLeftIconSolid,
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
  "light": ArrowsToCircleIconLight,
  "regular": ArrowsToCircleIconRegular,
  "solid": ArrowsToCircleIconSolid,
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
  "light": ArrowsToDotIconLight,
  "regular": ArrowsToDotIconRegular,
  "solid": ArrowsToDotIconSolid,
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
  "light": ArrowsToDottedLineIconLight,
  "regular": ArrowsToDottedLineIconRegular,
  "solid": ArrowsToDottedLineIconSolid,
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
  "light": ArrowsToEyeIconLight,
  "regular": ArrowsToEyeIconRegular,
  "solid": ArrowsToEyeIconSolid,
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
  "light": ArrowsToLineIconLight,
  "regular": ArrowsToLineIconRegular,
  "solid": ArrowsToLineIconSolid,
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
  "light": ArrowsTurnRightIconLight,
  "regular": ArrowsTurnRightIconRegular,
  "solid": ArrowsTurnRightIconSolid,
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
  "light": ArrowsTurnToDotsIconLight,
  "regular": ArrowsTurnToDotsIconRegular,
  "solid": ArrowsTurnToDotsIconSolid,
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
  "light": ArrowsUpDownIconLight,
  "regular": ArrowsUpDownIconRegular,
  "solid": ArrowsUpDownIconSolid,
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
  "light": ArrowsUpToLineIconLight,
  "regular": ArrowsUpToLineIconRegular,
  "solid": ArrowsUpToLineIconSolid,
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
  "light": AssistiveListeningSystemsIconLight,
  "regular": AssistiveListeningSystemsIconRegular,
  "solid": AssistiveListeningSystemsIconSolid,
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
  "solid": AsteriskIconSolid,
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
  "solid": AtIconSolid,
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
  "light": AtlasIconLight,
  "regular": AtlasIconRegular,
  "solid": AtlasIconSolid,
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
  "light": AtomIconLight,
  "regular": AtomIconRegular,
  "solid": AtomIconSolid,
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
  "light": AtomAltIconLight,
  "regular": AtomAltIconRegular,
  "solid": AtomAltIconSolid,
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
  "light": AudioDescriptionIconLight,
  "regular": AudioDescriptionIconRegular,
  "solid": AudioDescriptionIconSolid,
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
  "light": AudioDescriptionSlashIconLight,
  "regular": AudioDescriptionSlashIconRegular,
  "solid": AudioDescriptionSlashIconSolid,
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
  "light": AustralSignIconLight,
  "regular": AustralSignIconRegular,
  "solid": AustralSignIconSolid,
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
  "light": AustralianDollarSignIconLight,
  "regular": AustralianDollarSignIconRegular,
  "solid": AustralianDollarSignIconSolid,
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
  "light": AutomobileIconLight,
  "regular": AutomobileIconRegular,
  "solid": AutomobileIconSolid,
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
  "light": AvocadoIconLight,
  "regular": AvocadoIconRegular,
  "solid": AvocadoIconSolid,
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
  "light": AwardIconLight,
  "regular": AwardIconRegular,
  "solid": AwardIconSolid,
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
  "light": AwardSimpleIconLight,
  "regular": AwardSimpleIconRegular,
  "solid": AwardSimpleIconSolid,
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
  "light": AxeIconLight,
  "regular": AxeIconRegular,
  "solid": AxeIconSolid,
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
  "light": AxeBattleIconLight,
  "regular": AxeBattleIconRegular,
  "solid": AxeBattleIconSolid,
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

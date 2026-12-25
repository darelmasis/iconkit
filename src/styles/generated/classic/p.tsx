import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PIconLight,
  PIconRegular,
  PIconSolid,
  PIconThin,
  PadelIconLight,
  PadelIconRegular,
  PadelIconSolid,
  PadelIconThin,
  PadelBallIconLight,
  PadelBallIconRegular,
  PadelBallIconSolid,
  PadelBallIconThin,
  PageIconLight,
  PageIconRegular,
  PageIconSolid,
  PageIconThin,
  PagerIconLight,
  PagerIconRegular,
  PagerIconSolid,
  PagerIconThin,
  PaintBrushIconLight,
  PaintBrushIconRegular,
  PaintBrushIconSolid,
  PaintBrushIconThin,
  PaintBrushAltIconLight,
  PaintBrushAltIconRegular,
  PaintBrushAltIconSolid,
  PaintBrushAltIconThin,
  PaintRollerIconLight,
  PaintRollerIconRegular,
  PaintRollerIconSolid,
  PaintRollerIconThin,
  PaintbrushFineSlashIconLight,
  PaintbrushFineSlashIconRegular,
  PaintbrushFineSlashIconSolid,
  PaintbrushFineSlashIconThin,
  PaintbrushPencilIconLight,
  PaintbrushPencilIconRegular,
  PaintbrushPencilIconSolid,
  PaintbrushPencilIconThin,
  PaintbrushSlashIconLight,
  PaintbrushSlashIconRegular,
  PaintbrushSlashIconSolid,
  PaintbrushSlashIconThin,
  PaletteIconLight,
  PaletteIconRegular,
  PaletteIconSolid,
  PaletteIconThin,
  PaletteBoxesIconLight,
  PaletteBoxesIconRegular,
  PaletteBoxesIconSolid,
  PaletteBoxesIconThin,
  PalletIconLight,
  PalletIconRegular,
  PalletIconSolid,
  PalletIconThin,
  PalletBoxIconLight,
  PalletBoxIconRegular,
  PalletBoxIconSolid,
  PalletBoxIconThin,
  PanFoodIconLight,
  PanFoodIconRegular,
  PanFoodIconSolid,
  PanFoodIconThin,
  PanFryingIconLight,
  PanFryingIconRegular,
  PanFryingIconSolid,
  PanFryingIconThin,
  PancakesIconLight,
  PancakesIconRegular,
  PancakesIconSolid,
  PancakesIconThin,
  PanelEwsIconLight,
  PanelEwsIconRegular,
  PanelEwsIconSolid,
  PanelEwsIconThin,
  PanelFireIconLight,
  PanelFireIconRegular,
  PanelFireIconSolid,
  PanelFireIconThin,
  PanoramaIconLight,
  PanoramaIconRegular,
  PanoramaIconSolid,
  PanoramaIconThin,
  PantiesIconLight,
  PantiesIconRegular,
  PantiesIconSolid,
  PantiesIconThin,
  PantsIconLight,
  PantsIconRegular,
  PantsIconSolid,
  PantsIconThin,
  PantsStraightIconLight,
  PantsStraightIconRegular,
  PantsStraightIconSolid,
  PantsStraightIconThin,
  PaperPlaneIconLight,
  PaperPlaneIconRegular,
  PaperPlaneIconSolid,
  PaperPlaneIconThin,
  PaperPlaneAltIconLight,
  PaperPlaneAltIconRegular,
  PaperPlaneAltIconSolid,
  PaperPlaneAltIconThin,
  PaperclipIconLight,
  PaperclipIconRegular,
  PaperclipIconSolid,
  PaperclipIconThin,
  PaperclipVerticalIconLight,
  PaperclipVerticalIconRegular,
  PaperclipVerticalIconSolid,
  PaperclipVerticalIconThin,
  ParachuteBoxIconLight,
  ParachuteBoxIconRegular,
  ParachuteBoxIconSolid,
  ParachuteBoxIconThin,
  ParagraphIconLight,
  ParagraphIconRegular,
  ParagraphIconSolid,
  ParagraphIconThin,
  ParagraphLeftIconLight,
  ParagraphLeftIconRegular,
  ParagraphLeftIconSolid,
  ParagraphLeftIconThin,
  ParkingIconLight,
  ParkingIconRegular,
  ParkingIconSolid,
  ParkingIconThin,
  ParkingSlashIconLight,
  ParkingSlashIconRegular,
  ParkingSlashIconSolid,
  ParkingSlashIconThin,
  PartyBellIconLight,
  PartyBellIconRegular,
  PartyBellIconSolid,
  PartyBellIconThin,
  PartyHornIconLight,
  PartyHornIconRegular,
  PartyHornIconSolid,
  PartyHornIconThin,
  PassportIconLight,
  PassportIconRegular,
  PassportIconSolid,
  PassportIconThin,
  PastafarianismIconLight,
  PastafarianismIconRegular,
  PastafarianismIconSolid,
  PastafarianismIconThin,
  PauseIconLight,
  PauseIconRegular,
  PauseIconSolid,
  PauseIconThin,
  PawIconLight,
  PawIconRegular,
  PawIconSolid,
  PawIconThin,
  PawAltIconLight,
  PawAltIconRegular,
  PawAltIconSolid,
  PawAltIconThin,
  PawClawsIconLight,
  PawClawsIconRegular,
  PawClawsIconSolid,
  PawClawsIconThin,
  PeaceIconLight,
  PeaceIconRegular,
  PeaceIconSolid,
  PeaceIconThin,
  PeachIconLight,
  PeachIconRegular,
  PeachIconSolid,
  PeachIconThin,
  PeanutIconLight,
  PeanutIconRegular,
  PeanutIconSolid,
  PeanutIconThin,
  PeanutsIconLight,
  PeanutsIconRegular,
  PeanutsIconSolid,
  PeanutsIconThin,
  PeapodIconLight,
  PeapodIconRegular,
  PeapodIconSolid,
  PeapodIconThin,
  PearIconLight,
  PearIconRegular,
  PearIconSolid,
  PearIconThin,
  PedestalIconLight,
  PedestalIconRegular,
  PedestalIconSolid,
  PedestalIconThin,
  PegasusIconLight,
  PegasusIconRegular,
  PegasusIconSolid,
  PegasusIconThin,
  PenIconLight,
  PenIconRegular,
  PenIconSolid,
  PenIconThin,
  PenAltIconLight,
  PenAltIconRegular,
  PenAltIconSolid,
  PenAltIconThin,
  PenAltSlashIconLight,
  PenAltSlashIconRegular,
  PenAltSlashIconSolid,
  PenAltSlashIconThin,
  PenCircleIconLight,
  PenCircleIconRegular,
  PenCircleIconSolid,
  PenCircleIconThin,
  PenFancyIconLight,
  PenFancyIconRegular,
  PenFancyIconSolid,
  PenFancyIconThin,
  PenFancySlashIconLight,
  PenFancySlashIconRegular,
  PenFancySlashIconSolid,
  PenFancySlashIconThin,
  PenFieldIconLight,
  PenFieldIconRegular,
  PenFieldIconSolid,
  PenFieldIconThin,
  PenLineIconLight,
  PenLineIconRegular,
  PenLineIconSolid,
  PenLineIconThin,
  PenNibIconLight,
  PenNibIconRegular,
  PenNibIconSolid,
  PenNibIconThin,
  PenNibSlashIconLight,
  PenNibSlashIconRegular,
  PenNibSlashIconSolid,
  PenNibSlashIconThin,
  PenPaintbrushIconLight,
  PenPaintbrushIconRegular,
  PenPaintbrushIconSolid,
  PenPaintbrushIconThin,
  PenRulerIconLight,
  PenRulerIconRegular,
  PenRulerIconSolid,
  PenRulerIconThin,
  PenSlashIconLight,
  PenSlashIconRegular,
  PenSlashIconSolid,
  PenSlashIconThin,
  PenSquareIconLight,
  PenSquareIconRegular,
  PenSquareIconSolid,
  PenSquareIconThin,
  PenSwirlIconLight,
  PenSwirlIconRegular,
  PenSwirlIconSolid,
  PenSwirlIconThin,
  PencilIconLight,
  PencilIconRegular,
  PencilIconSolid,
  PencilIconThin,
  PencilLineIconLight,
  PencilLineIconRegular,
  PencilLineIconSolid,
  PencilLineIconThin,
  PencilMechanicalIconLight,
  PencilMechanicalIconRegular,
  PencilMechanicalIconSolid,
  PencilMechanicalIconThin,
  PencilSlashIconLight,
  PencilSlashIconRegular,
  PencilSlashIconSolid,
  PencilSlashIconThin,
  PentagonIconLight,
  PentagonIconRegular,
  PentagonIconSolid,
  PentagonIconThin,
  PeopleIconLight,
  PeopleIconRegular,
  PeopleIconSolid,
  PeopleIconThin,
  PeopleArrowsIconLight,
  PeopleArrowsIconRegular,
  PeopleArrowsIconSolid,
  PeopleArrowsIconThin,
  PeopleCarryIconLight,
  PeopleCarryIconRegular,
  PeopleCarryIconSolid,
  PeopleCarryIconThin,
  PeopleDressIconLight,
  PeopleDressIconRegular,
  PeopleDressIconSolid,
  PeopleDressIconThin,
  PeopleDressSimpleIconLight,
  PeopleDressSimpleIconRegular,
  PeopleDressSimpleIconSolid,
  PeopleDressSimpleIconThin,
  PeopleGroupIconLight,
  PeopleGroupIconRegular,
  PeopleGroupIconSolid,
  PeopleGroupIconThin,
  PeopleLineIconLight,
  PeopleLineIconRegular,
  PeopleLineIconSolid,
  PeopleLineIconThin,
  PeoplePantsIconLight,
  PeoplePantsIconRegular,
  PeoplePantsIconSolid,
  PeoplePantsIconThin,
  PeoplePantsSimpleIconLight,
  PeoplePantsSimpleIconRegular,
  PeoplePantsSimpleIconSolid,
  PeoplePantsSimpleIconThin,
  PeoplePullingIconLight,
  PeoplePullingIconRegular,
  PeoplePullingIconSolid,
  PeoplePullingIconThin,
  PeopleRobberyIconLight,
  PeopleRobberyIconRegular,
  PeopleRobberyIconSolid,
  PeopleRobberyIconThin,
  PeopleRoofIconLight,
  PeopleRoofIconRegular,
  PeopleRoofIconSolid,
  PeopleRoofIconThin,
  PeopleSimpleIconLight,
  PeopleSimpleIconRegular,
  PeopleSimpleIconSolid,
  PeopleSimpleIconThin,
  PepperIconLight,
  PepperIconRegular,
  PepperIconSolid,
  PepperIconThin,
  PepperHotIconLight,
  PepperHotIconRegular,
  PepperHotIconSolid,
  PepperHotIconThin,
  PercentIconLight,
  PercentIconRegular,
  PercentIconSolid,
  PercentIconThin,
  PeriodIconLight,
  PeriodIconRegular,
  PeriodIconSolid,
  PeriodIconThin,
  PersonArmsRaisedIconLight,
  PersonArmsRaisedIconRegular,
  PersonArmsRaisedIconSolid,
  PersonArmsRaisedIconThin,
  PersonArrowDownToLineIconLight,
  PersonArrowDownToLineIconRegular,
  PersonArrowDownToLineIconSolid,
  PersonArrowDownToLineIconThin,
  PersonArrowUpFromLineIconLight,
  PersonArrowUpFromLineIconRegular,
  PersonArrowUpFromLineIconSolid,
  PersonArrowUpFromLineIconThin,
  PersonBasketballIconLight,
  PersonBasketballIconRegular,
  PersonBasketballIconSolid,
  PersonBasketballIconThin,
  PersonBoothIconLight,
  PersonBoothIconRegular,
  PersonBoothIconSolid,
  PersonBoothIconThin,
  PersonBreastfeedingIconLight,
  PersonBreastfeedingIconRegular,
  PersonBreastfeedingIconSolid,
  PersonBreastfeedingIconThin,
  PersonBurstIconLight,
  PersonBurstIconRegular,
  PersonBurstIconSolid,
  PersonBurstIconThin,
  PersonCaneIconLight,
  PersonCaneIconRegular,
  PersonCaneIconSolid,
  PersonCaneIconThin,
  PersonCarryIconLight,
  PersonCarryIconRegular,
  PersonCarryIconSolid,
  PersonCarryIconThin,
  PersonCarryEmptyIconLight,
  PersonCarryEmptyIconRegular,
  PersonCarryEmptyIconSolid,
  PersonCarryEmptyIconThin,
  PersonChalkboardIconLight,
  PersonChalkboardIconRegular,
  PersonChalkboardIconSolid,
  PersonChalkboardIconThin,
  PersonCircleCheckIconLight,
  PersonCircleCheckIconRegular,
  PersonCircleCheckIconSolid,
  PersonCircleCheckIconThin,
  PersonCircleExclamationIconLight,
  PersonCircleExclamationIconRegular,
  PersonCircleExclamationIconSolid,
  PersonCircleExclamationIconThin,
  PersonCircleMinusIconLight,
  PersonCircleMinusIconRegular,
  PersonCircleMinusIconSolid,
  PersonCircleMinusIconThin,
  PersonCirclePlusIconLight,
  PersonCirclePlusIconRegular,
  PersonCirclePlusIconSolid,
  PersonCirclePlusIconThin,
  PersonCircleQuestionIconLight,
  PersonCircleQuestionIconRegular,
  PersonCircleQuestionIconSolid,
  PersonCircleQuestionIconThin,
  PersonCircleXmarkIconLight,
  PersonCircleXmarkIconRegular,
  PersonCircleXmarkIconSolid,
  PersonCircleXmarkIconThin,
  PersonDollyIconLight,
  PersonDollyIconRegular,
  PersonDollyIconSolid,
  PersonDollyIconThin,
  PersonDollyEmptyIconLight,
  PersonDollyEmptyIconRegular,
  PersonDollyEmptyIconSolid,
  PersonDollyEmptyIconThin,
  PersonDressBurstIconLight,
  PersonDressBurstIconRegular,
  PersonDressBurstIconSolid,
  PersonDressBurstIconThin,
  PersonDressFairyIconLight,
  PersonDressFairyIconRegular,
  PersonDressFairyIconSolid,
  PersonDressFairyIconThin,
  PersonDressSimpleIconLight,
  PersonDressSimpleIconRegular,
  PersonDressSimpleIconSolid,
  PersonDressSimpleIconThin,
  PersonDrowningIconLight,
  PersonDrowningIconRegular,
  PersonDrowningIconSolid,
  PersonDrowningIconThin,
  PersonFairyIconLight,
  PersonFairyIconRegular,
  PersonFairyIconSolid,
  PersonFairyIconThin,
  PersonFallingIconLight,
  PersonFallingIconRegular,
  PersonFallingIconSolid,
  PersonFallingIconThin,
  PersonFallingBurstIconLight,
  PersonFallingBurstIconRegular,
  PersonFallingBurstIconSolid,
  PersonFallingBurstIconThin,
  PersonFromPortalIconLight,
  PersonFromPortalIconRegular,
  PersonFromPortalIconSolid,
  PersonFromPortalIconThin,
  PersonGolfingIconLight,
  PersonGolfingIconRegular,
  PersonGolfingIconSolid,
  PersonGolfingIconThin,
  PersonHalfDressIconLight,
  PersonHalfDressIconRegular,
  PersonHalfDressIconSolid,
  PersonHalfDressIconThin,
  PersonHarassingIconLight,
  PersonHarassingIconRegular,
  PersonHarassingIconSolid,
  PersonHarassingIconThin,
  PersonLimbsWideIconLight,
  PersonLimbsWideIconRegular,
  PersonLimbsWideIconSolid,
  PersonLimbsWideIconThin,
  PersonMeditatingIconLight,
  PersonMeditatingIconRegular,
  PersonMeditatingIconSolid,
  PersonMeditatingIconThin,
  PersonMilitaryPointingIconLight,
  PersonMilitaryPointingIconRegular,
  PersonMilitaryPointingIconSolid,
  PersonMilitaryPointingIconThin,
  PersonMilitaryRifleIconLight,
  PersonMilitaryRifleIconRegular,
  PersonMilitaryRifleIconSolid,
  PersonMilitaryRifleIconThin,
  PersonMilitaryToPersonIconLight,
  PersonMilitaryToPersonIconRegular,
  PersonMilitaryToPersonIconSolid,
  PersonMilitaryToPersonIconThin,
  PersonPinballIconLight,
  PersonPinballIconRegular,
  PersonPinballIconSolid,
  PersonPinballIconThin,
  PersonPrayingIconLight,
  PersonPrayingIconRegular,
  PersonPrayingIconSolid,
  PersonPrayingIconThin,
  PersonPregnantIconLight,
  PersonPregnantIconRegular,
  PersonPregnantIconSolid,
  PersonPregnantIconThin,
  PersonRaysIconLight,
  PersonRaysIconRegular,
  PersonRaysIconSolid,
  PersonRaysIconThin,
  PersonRifleIconLight,
  PersonRifleIconRegular,
  PersonRifleIconSolid,
  PersonRifleIconThin,
  PersonRunningIconLight,
  PersonRunningIconRegular,
  PersonRunningIconSolid,
  PersonRunningIconThin,
  PersonRunningFastIconLight,
  PersonRunningFastIconRegular,
  PersonRunningFastIconSolid,
  PersonRunningFastIconThin,
  PersonSeatIconLight,
  PersonSeatIconRegular,
  PersonSeatIconSolid,
  PersonSeatIconThin,
  PersonSeatReclinedIconLight,
  PersonSeatReclinedIconRegular,
  PersonSeatReclinedIconSolid,
  PersonSeatReclinedIconThin,
  PersonSeatWindowIconLight,
  PersonSeatWindowIconRegular,
  PersonSeatWindowIconSolid,
  PersonSeatWindowIconThin,
  PersonShelterIconLight,
  PersonShelterIconRegular,
  PersonShelterIconSolid,
  PersonShelterIconThin,
  PersonSignIconLight,
  PersonSignIconRegular,
  PersonSignIconSolid,
  PersonSignIconThin,
  PersonSimpleIconLight,
  PersonSimpleIconRegular,
  PersonSimpleIconSolid,
  PersonSimpleIconThin,
  PersonSkatingIconLight,
  PersonSkatingIconRegular,
  PersonSkatingIconSolid,
  PersonSkatingIconThin,
  PersonSkiJumpingIconLight,
  PersonSkiJumpingIconRegular,
  PersonSkiJumpingIconSolid,
  PersonSkiJumpingIconThin,
  PersonSkiLiftIconLight,
  PersonSkiLiftIconRegular,
  PersonSkiLiftIconSolid,
  PersonSkiLiftIconThin,
  PersonSkiingIconLight,
  PersonSkiingIconRegular,
  PersonSkiingIconSolid,
  PersonSkiingIconThin,
  PersonSkiingNordicIconLight,
  PersonSkiingNordicIconRegular,
  PersonSkiingNordicIconSolid,
  PersonSkiingNordicIconThin,
  PersonSleddingIconLight,
  PersonSleddingIconRegular,
  PersonSleddingIconSolid,
  PersonSleddingIconThin,
  PersonSnowboardingIconLight,
  PersonSnowboardingIconRegular,
  PersonSnowboardingIconSolid,
  PersonSnowboardingIconThin,
  PersonSnowmobilingIconLight,
  PersonSnowmobilingIconRegular,
  PersonSnowmobilingIconSolid,
  PersonSnowmobilingIconThin,
  PersonSoccerIconLight,
  PersonSoccerIconRegular,
  PersonSoccerIconSolid,
  PersonSoccerIconThin,
  PersonSwimmingIconLight,
  PersonSwimmingIconRegular,
  PersonSwimmingIconSolid,
  PersonSwimmingIconThin,
  PersonSwimmingPoolIconLight,
  PersonSwimmingPoolIconRegular,
  PersonSwimmingPoolIconSolid,
  PersonSwimmingPoolIconThin,
  PersonSwimmingWaterIconLight,
  PersonSwimmingWaterIconRegular,
  PersonSwimmingWaterIconSolid,
  PersonSwimmingWaterIconThin,
  PersonThroughWindowIconLight,
  PersonThroughWindowIconRegular,
  PersonThroughWindowIconSolid,
  PersonThroughWindowIconThin,
  PersonToDoorIconLight,
  PersonToDoorIconRegular,
  PersonToDoorIconSolid,
  PersonToDoorIconThin,
  PersonToPortalIconLight,
  PersonToPortalIconRegular,
  PersonToPortalIconSolid,
  PersonToPortalIconThin,
  PersonWalkingIconLight,
  PersonWalkingIconRegular,
  PersonWalkingIconSolid,
  PersonWalkingIconThin,
  PersonWalkingArrowLoopLeftIconLight,
  PersonWalkingArrowLoopLeftIconRegular,
  PersonWalkingArrowLoopLeftIconSolid,
  PersonWalkingArrowLoopLeftIconThin,
  PersonWalkingArrowRightIconLight,
  PersonWalkingArrowRightIconRegular,
  PersonWalkingArrowRightIconSolid,
  PersonWalkingArrowRightIconThin,
  PersonWalkingDashedLineArrowRightIconLight,
  PersonWalkingDashedLineArrowRightIconRegular,
  PersonWalkingDashedLineArrowRightIconSolid,
  PersonWalkingDashedLineArrowRightIconThin,
  PersonWalkingLuggageIconLight,
  PersonWalkingLuggageIconRegular,
  PersonWalkingLuggageIconSolid,
  PersonWalkingLuggageIconThin,
  PersonWaterArmsRaisedIconLight,
  PersonWaterArmsRaisedIconRegular,
  PersonWaterArmsRaisedIconSolid,
  PersonWaterArmsRaisedIconThin,
  PersonWavingIconLight,
  PersonWavingIconRegular,
  PersonWavingIconSolid,
  PersonWavingIconThin,
  PeruvianSolesSignIconLight,
  PeruvianSolesSignIconRegular,
  PeruvianSolesSignIconSolid,
  PeruvianSolesSignIconThin,
  PesetaSignIconLight,
  PesetaSignIconRegular,
  PesetaSignIconSolid,
  PesetaSignIconThin,
  PesoSignIconLight,
  PesoSignIconRegular,
  PesoSignIconSolid,
  PesoSignIconThin,
  PhoneIconLight,
  PhoneIconRegular,
  PhoneIconSolid,
  PhoneIconThin,
  PhoneAltIconLight,
  PhoneAltIconRegular,
  PhoneAltIconSolid,
  PhoneAltIconThin,
  PhoneArrowDownIconLight,
  PhoneArrowDownIconRegular,
  PhoneArrowDownIconSolid,
  PhoneArrowDownIconThin,
  PhoneArrowRightIconLight,
  PhoneArrowRightIconRegular,
  PhoneArrowRightIconSolid,
  PhoneArrowRightIconThin,
  PhoneArrowUpIconLight,
  PhoneArrowUpIconRegular,
  PhoneArrowUpIconSolid,
  PhoneArrowUpIconThin,
  PhoneConnectionIconLight,
  PhoneConnectionIconRegular,
  PhoneConnectionIconSolid,
  PhoneConnectionIconThin,
  PhoneHangupIconLight,
  PhoneHangupIconRegular,
  PhoneHangupIconSolid,
  PhoneHangupIconThin,
  PhoneIntercomIconLight,
  PhoneIntercomIconRegular,
  PhoneIntercomIconSolid,
  PhoneIntercomIconThin,
  PhoneMissedIconLight,
  PhoneMissedIconRegular,
  PhoneMissedIconSolid,
  PhoneMissedIconThin,
  PhoneOfficeIconLight,
  PhoneOfficeIconRegular,
  PhoneOfficeIconSolid,
  PhoneOfficeIconThin,
  PhonePlusIconLight,
  PhonePlusIconRegular,
  PhonePlusIconSolid,
  PhonePlusIconThin,
  PhoneRotaryIconLight,
  PhoneRotaryIconRegular,
  PhoneRotaryIconSolid,
  PhoneRotaryIconThin,
  PhoneSlashIconLight,
  PhoneSlashIconRegular,
  PhoneSlashIconSolid,
  PhoneSlashIconThin,
  PhoneSquareIconLight,
  PhoneSquareIconRegular,
  PhoneSquareIconSolid,
  PhoneSquareIconThin,
  PhoneSquareAltIconLight,
  PhoneSquareAltIconRegular,
  PhoneSquareAltIconSolid,
  PhoneSquareAltIconThin,
  PhoneSquareDownIconLight,
  PhoneSquareDownIconRegular,
  PhoneSquareDownIconSolid,
  PhoneSquareDownIconThin,
  PhoneVolumeIconLight,
  PhoneVolumeIconRegular,
  PhoneVolumeIconSolid,
  PhoneVolumeIconThin,
  PhoneWaveformIconLight,
  PhoneWaveformIconRegular,
  PhoneWaveformIconSolid,
  PhoneWaveformIconThin,
  PhoneXmarkIconLight,
  PhoneXmarkIconRegular,
  PhoneXmarkIconSolid,
  PhoneXmarkIconThin,
  PhotoFilmIconLight,
  PhotoFilmIconRegular,
  PhotoFilmIconSolid,
  PhotoFilmIconThin,
  PhotoFilmMusicIconLight,
  PhotoFilmMusicIconRegular,
  PhotoFilmMusicIconSolid,
  PhotoFilmMusicIconThin,
  PiIconLight,
  PiIconRegular,
  PiIconSolid,
  PiIconThin,
  PianoIconLight,
  PianoIconRegular,
  PianoIconSolid,
  PianoIconThin,
  PianoKeyboardIconLight,
  PianoKeyboardIconRegular,
  PianoKeyboardIconSolid,
  PianoKeyboardIconThin,
  PickaxeIconLight,
  PickaxeIconRegular,
  PickaxeIconSolid,
  PickaxeIconThin,
  PickleballIconLight,
  PickleballIconRegular,
  PickleballIconSolid,
  PickleballIconThin,
  PictureInPictureIconLight,
  PictureInPictureIconRegular,
  PictureInPictureIconSolid,
  PictureInPictureIconThin,
  PieIconLight,
  PieIconRegular,
  PieIconSolid,
  PieIconThin,
  PigIconLight,
  PigIconRegular,
  PigIconSolid,
  PigIconThin,
  PiggyBankIconLight,
  PiggyBankIconRegular,
  PiggyBankIconSolid,
  PiggyBankIconThin,
  PillsIconLight,
  PillsIconRegular,
  PillsIconSolid,
  PillsIconThin,
  PinataIconLight,
  PinataIconRegular,
  PinataIconSolid,
  PinataIconThin,
  PinballIconLight,
  PinballIconRegular,
  PinballIconSolid,
  PinballIconThin,
  PineappleIconLight,
  PineappleIconRegular,
  PineappleIconSolid,
  PineappleIconThin,
  PingPongPaddleBallIconLight,
  PingPongPaddleBallIconRegular,
  PingPongPaddleBallIconSolid,
  PingPongPaddleBallIconThin,
  PipeIconLight,
  PipeIconRegular,
  PipeIconSolid,
  PipeIconThin,
  PipeCircleCheckIconLight,
  PipeCircleCheckIconRegular,
  PipeCircleCheckIconSolid,
  PipeCircleCheckIconThin,
  PipeCollarIconLight,
  PipeCollarIconRegular,
  PipeCollarIconSolid,
  PipeCollarIconThin,
  PipeSectionIconLight,
  PipeSectionIconRegular,
  PipeSectionIconSolid,
  PipeSectionIconThin,
  PipeSmokingIconLight,
  PipeSmokingIconRegular,
  PipeSmokingIconSolid,
  PipeSmokingIconThin,
  PipeValveIconLight,
  PipeValveIconRegular,
  PipeValveIconSolid,
  PipeValveIconThin,
  PiscesIconLight,
  PiscesIconRegular,
  PiscesIconSolid,
  PiscesIconThin,
  PizzaIconLight,
  PizzaIconRegular,
  PizzaIconSolid,
  PizzaIconThin,
  PizzaSliceIconLight,
  PizzaSliceIconRegular,
  PizzaSliceIconSolid,
  PizzaSliceIconThin,
  PlaceOfWorshipIconLight,
  PlaceOfWorshipIconRegular,
  PlaceOfWorshipIconSolid,
  PlaceOfWorshipIconThin,
  PlaneIconLight,
  PlaneIconRegular,
  PlaneIconSolid,
  PlaneIconThin,
  PlaneAltIconLight,
  PlaneAltIconRegular,
  PlaneAltIconSolid,
  PlaneAltIconThin,
  PlaneArrivalIconLight,
  PlaneArrivalIconRegular,
  PlaneArrivalIconSolid,
  PlaneArrivalIconThin,
  PlaneCircleCheckIconLight,
  PlaneCircleCheckIconRegular,
  PlaneCircleCheckIconSolid,
  PlaneCircleCheckIconThin,
  PlaneCircleExclamationIconLight,
  PlaneCircleExclamationIconRegular,
  PlaneCircleExclamationIconSolid,
  PlaneCircleExclamationIconThin,
  PlaneCircleXmarkIconLight,
  PlaneCircleXmarkIconRegular,
  PlaneCircleXmarkIconSolid,
  PlaneCircleXmarkIconThin,
  PlaneDepartureIconLight,
  PlaneDepartureIconRegular,
  PlaneDepartureIconSolid,
  PlaneDepartureIconThin,
  PlaneFlyingIconLight,
  PlaneFlyingIconRegular,
  PlaneFlyingIconSolid,
  PlaneFlyingIconThin,
  PlaneLandingGearIconLight,
  PlaneLandingGearIconRegular,
  PlaneLandingGearIconSolid,
  PlaneLandingGearIconThin,
  PlaneLockIconLight,
  PlaneLockIconRegular,
  PlaneLockIconSolid,
  PlaneLockIconThin,
  PlanePropIconLight,
  PlanePropIconRegular,
  PlanePropIconSolid,
  PlanePropIconThin,
  PlaneSlashIconLight,
  PlaneSlashIconRegular,
  PlaneSlashIconSolid,
  PlaneSlashIconThin,
  PlaneTailIconLight,
  PlaneTailIconRegular,
  PlaneTailIconSolid,
  PlaneTailIconThin,
  PlaneUpIconLight,
  PlaneUpIconRegular,
  PlaneUpIconSolid,
  PlaneUpIconThin,
  PlaneUpSlashIconLight,
  PlaneUpSlashIconRegular,
  PlaneUpSlashIconSolid,
  PlaneUpSlashIconThin,
  PlanetMoonIconLight,
  PlanetMoonIconRegular,
  PlanetMoonIconSolid,
  PlanetMoonIconThin,
  PlanetRingedIconLight,
  PlanetRingedIconRegular,
  PlanetRingedIconSolid,
  PlanetRingedIconThin,
  PlantWiltIconLight,
  PlantWiltIconRegular,
  PlantWiltIconSolid,
  PlantWiltIconThin,
  PlateUtensilsIconLight,
  PlateUtensilsIconRegular,
  PlateUtensilsIconSolid,
  PlateUtensilsIconThin,
  PlateWheatIconLight,
  PlateWheatIconRegular,
  PlateWheatIconSolid,
  PlateWheatIconThin,
  PlayIconLight,
  PlayIconRegular,
  PlayIconSolid,
  PlayIconThin,
  PlayFlipIconLight,
  PlayFlipIconRegular,
  PlayFlipIconSolid,
  PlayFlipIconThin,
  PlayPauseIconLight,
  PlayPauseIconRegular,
  PlayPauseIconSolid,
  PlayPauseIconThin,
  PlugIconLight,
  PlugIconRegular,
  PlugIconSolid,
  PlugIconThin,
  PlugCircleBoltIconLight,
  PlugCircleBoltIconRegular,
  PlugCircleBoltIconSolid,
  PlugCircleBoltIconThin,
  PlugCircleCheckIconLight,
  PlugCircleCheckIconRegular,
  PlugCircleCheckIconSolid,
  PlugCircleCheckIconThin,
  PlugCircleExclamationIconLight,
  PlugCircleExclamationIconRegular,
  PlugCircleExclamationIconSolid,
  PlugCircleExclamationIconThin,
  PlugCircleMinusIconLight,
  PlugCircleMinusIconRegular,
  PlugCircleMinusIconSolid,
  PlugCircleMinusIconThin,
  PlugCirclePlusIconLight,
  PlugCirclePlusIconRegular,
  PlugCirclePlusIconSolid,
  PlugCirclePlusIconThin,
  PlugCircleXmarkIconLight,
  PlugCircleXmarkIconRegular,
  PlugCircleXmarkIconSolid,
  PlugCircleXmarkIconThin,
  PlusLargeIconLight,
  PlusLargeIconRegular,
  PlusLargeIconSolid,
  PlusLargeIconThin,
  PlusMinusIconLight,
  PlusMinusIconRegular,
  PlusMinusIconSolid,
  PlusMinusIconThin,
  PlusSquareIconLight,
  PlusSquareIconRegular,
  PlusSquareIconSolid,
  PlusSquareIconThin,
  PodcastIconLight,
  PodcastIconRegular,
  PodcastIconSolid,
  PodcastIconThin,
  PodiumIconLight,
  PodiumIconRegular,
  PodiumIconSolid,
  PodiumIconThin,
  PodiumStarIconLight,
  PodiumStarIconRegular,
  PodiumStarIconSolid,
  PodiumStarIconThin,
  PokerChipIconLight,
  PokerChipIconRegular,
  PokerChipIconSolid,
  PokerChipIconThin,
  PoliceBoxIconLight,
  PoliceBoxIconRegular,
  PoliceBoxIconSolid,
  PoliceBoxIconThin,
  PolishZlotySignIconLight,
  PolishZlotySignIconRegular,
  PolishZlotySignIconSolid,
  PolishZlotySignIconThin,
  PollIconLight,
  PollIconRegular,
  PollIconSolid,
  PollIconThin,
  PollHIconLight,
  PollHIconRegular,
  PollHIconSolid,
  PollHIconThin,
  PollPeopleIconLight,
  PollPeopleIconRegular,
  PollPeopleIconSolid,
  PollPeopleIconThin,
  PompebledIconLight,
  PompebledIconRegular,
  PompebledIconSolid,
  PompebledIconThin,
  PooIconLight,
  PooIconRegular,
  PooIconSolid,
  PooIconThin,
  PooBoltIconLight,
  PooBoltIconRegular,
  PooBoltIconSolid,
  PooBoltIconThin,
  Pool8BallIconLight,
  Pool8BallIconRegular,
  Pool8BallIconSolid,
  Pool8BallIconThin,
  PoopIconLight,
  PoopIconRegular,
  PoopIconSolid,
  PoopIconThin,
  PopcornIconLight,
  PopcornIconRegular,
  PopcornIconSolid,
  PopcornIconThin,
  PopsicleIconLight,
  PopsicleIconRegular,
  PopsicleIconSolid,
  PopsicleIconThin,
  PostageStampIconLight,
  PostageStampIconRegular,
  PostageStampIconSolid,
  PostageStampIconThin,
  PotFoodIconLight,
  PotFoodIconRegular,
  PotFoodIconSolid,
  PotFoodIconThin,
  PotatoIconLight,
  PotatoIconRegular,
  PotatoIconSolid,
  PotatoIconThin,
  PowerOffIconLight,
  PowerOffIconRegular,
  PowerOffIconSolid,
  PowerOffIconThin,
  PrescriptionIconLight,
  PrescriptionIconRegular,
  PrescriptionIconSolid,
  PrescriptionIconThin,
  PrescriptionBottleIconLight,
  PrescriptionBottleIconRegular,
  PrescriptionBottleIconSolid,
  PrescriptionBottleIconThin,
  PrescriptionBottleAltIconLight,
  PrescriptionBottleAltIconRegular,
  PrescriptionBottleAltIconSolid,
  PrescriptionBottleAltIconThin,
  PrescriptionBottlePillIconLight,
  PrescriptionBottlePillIconRegular,
  PrescriptionBottlePillIconSolid,
  PrescriptionBottlePillIconThin,
  PresentationIconLight,
  PresentationIconRegular,
  PresentationIconSolid,
  PresentationIconThin,
  PretzelIconLight,
  PretzelIconRegular,
  PretzelIconSolid,
  PretzelIconThin,
  PrintIconLight,
  PrintIconRegular,
  PrintIconSolid,
  PrintIconThin,
  PrintMagnifyingGlassIconLight,
  PrintMagnifyingGlassIconRegular,
  PrintMagnifyingGlassIconSolid,
  PrintMagnifyingGlassIconThin,
  PrintSlashIconLight,
  PrintSlashIconRegular,
  PrintSlashIconSolid,
  PrintSlashIconThin,
  ProIconLight,
  ProIconRegular,
  ProIconSolid,
  ProIconThin,
  ProjectorIconLight,
  ProjectorIconRegular,
  ProjectorIconSolid,
  ProjectorIconThin,
  PumpIconLight,
  PumpIconRegular,
  PumpIconSolid,
  PumpIconThin,
  PumpImpellerIconLight,
  PumpImpellerIconRegular,
  PumpImpellerIconSolid,
  PumpImpellerIconThin,
  PumpMedicalIconLight,
  PumpMedicalIconRegular,
  PumpMedicalIconSolid,
  PumpMedicalIconThin,
  PumpSoapIconLight,
  PumpSoapIconRegular,
  PumpSoapIconSolid,
  PumpSoapIconThin,
  PumpkinIconLight,
  PumpkinIconRegular,
  PumpkinIconSolid,
  PumpkinIconThin,
  PuzzleIconLight,
  PuzzleIconRegular,
  PuzzleIconSolid,
  PuzzleIconThin,
  PuzzlePieceIconLight,
  PuzzlePieceIconRegular,
  PuzzlePieceIconSolid,
  PuzzlePieceIconThin,
  PuzzlePieceAltIconLight,
  PuzzlePieceAltIconRegular,
  PuzzlePieceAltIconSolid,
  PuzzlePieceAltIconThin,
} from "../../../icons/static/classic/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PVariants = {
  "light": PIconLight,
  "regular": PIconRegular,
  "solid": PIconSolid,
  "thin": PIconThin,
};

export const PIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PVariants[variant as keyof typeof PVariants]
      ?? PVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PIcon instead. */
export { PIcon as P };

const PadelVariants = {
  "light": PadelIconLight,
  "regular": PadelIconRegular,
  "solid": PadelIconSolid,
  "thin": PadelIconThin,
};

export const PadelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PadelVariants[variant as keyof typeof PadelVariants]
      ?? PadelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PadelIcon instead. */
export { PadelIcon as Padel };

const PadelBallVariants = {
  "light": PadelBallIconLight,
  "regular": PadelBallIconRegular,
  "solid": PadelBallIconSolid,
  "thin": PadelBallIconThin,
};

export const PadelBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PadelBallVariants[variant as keyof typeof PadelBallVariants]
      ?? PadelBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PadelBallIcon instead. */
export { PadelBallIcon as PadelBall };

const PageVariants = {
  "light": PageIconLight,
  "regular": PageIconRegular,
  "solid": PageIconSolid,
  "thin": PageIconThin,
};

export const PageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PageVariants[variant as keyof typeof PageVariants]
      ?? PageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PageIcon instead. */
export { PageIcon as Page };

const PagerVariants = {
  "light": PagerIconLight,
  "regular": PagerIconRegular,
  "solid": PagerIconSolid,
  "thin": PagerIconThin,
};

export const PagerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PagerVariants[variant as keyof typeof PagerVariants]
      ?? PagerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PagerIcon instead. */
export { PagerIcon as Pager };

const PaintBrushVariants = {
  "light": PaintBrushIconLight,
  "regular": PaintBrushIconRegular,
  "solid": PaintBrushIconSolid,
  "thin": PaintBrushIconThin,
};

export const PaintBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushVariants[variant as keyof typeof PaintBrushVariants]
      ?? PaintBrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushIcon instead. */
export { PaintBrushIcon as PaintBrush };

const PaintBrushAltVariants = {
  "light": PaintBrushAltIconLight,
  "regular": PaintBrushAltIconRegular,
  "solid": PaintBrushAltIconSolid,
  "thin": PaintBrushAltIconThin,
};

export const PaintBrushAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushAltVariants[variant as keyof typeof PaintBrushAltVariants]
      ?? PaintBrushAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushAltIcon instead. */
export { PaintBrushAltIcon as PaintBrushAlt };

const PaintRollerVariants = {
  "light": PaintRollerIconLight,
  "regular": PaintRollerIconRegular,
  "solid": PaintRollerIconSolid,
  "thin": PaintRollerIconThin,
};

export const PaintRollerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintRollerVariants[variant as keyof typeof PaintRollerVariants]
      ?? PaintRollerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintRollerIcon instead. */
export { PaintRollerIcon as PaintRoller };

const PaintbrushFineSlashVariants = {
  "light": PaintbrushFineSlashIconLight,
  "regular": PaintbrushFineSlashIconRegular,
  "solid": PaintbrushFineSlashIconSolid,
  "thin": PaintbrushFineSlashIconThin,
};

export const PaintbrushFineSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushFineSlashVariants[variant as keyof typeof PaintbrushFineSlashVariants]
      ?? PaintbrushFineSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushFineSlashIcon instead. */
export { PaintbrushFineSlashIcon as PaintbrushFineSlash };

const PaintbrushPencilVariants = {
  "light": PaintbrushPencilIconLight,
  "regular": PaintbrushPencilIconRegular,
  "solid": PaintbrushPencilIconSolid,
  "thin": PaintbrushPencilIconThin,
};

export const PaintbrushPencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushPencilVariants[variant as keyof typeof PaintbrushPencilVariants]
      ?? PaintbrushPencilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushPencilIcon instead. */
export { PaintbrushPencilIcon as PaintbrushPencil };

const PaintbrushSlashVariants = {
  "light": PaintbrushSlashIconLight,
  "regular": PaintbrushSlashIconRegular,
  "solid": PaintbrushSlashIconSolid,
  "thin": PaintbrushSlashIconThin,
};

export const PaintbrushSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushSlashVariants[variant as keyof typeof PaintbrushSlashVariants]
      ?? PaintbrushSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushSlashIcon instead. */
export { PaintbrushSlashIcon as PaintbrushSlash };

const PaletteVariants = {
  "light": PaletteIconLight,
  "regular": PaletteIconRegular,
  "solid": PaletteIconSolid,
  "thin": PaletteIconThin,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaletteBoxesVariants = {
  "light": PaletteBoxesIconLight,
  "regular": PaletteBoxesIconRegular,
  "solid": PaletteBoxesIconSolid,
  "thin": PaletteBoxesIconThin,
};

export const PaletteBoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteBoxesVariants[variant as keyof typeof PaletteBoxesVariants]
      ?? PaletteBoxesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteBoxesIcon instead. */
export { PaletteBoxesIcon as PaletteBoxes };

const PalletVariants = {
  "light": PalletIconLight,
  "regular": PalletIconRegular,
  "solid": PalletIconSolid,
  "thin": PalletIconThin,
};

export const PalletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PalletVariants[variant as keyof typeof PalletVariants]
      ?? PalletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PalletIcon instead. */
export { PalletIcon as Pallet };

const PalletBoxVariants = {
  "light": PalletBoxIconLight,
  "regular": PalletBoxIconRegular,
  "solid": PalletBoxIconSolid,
  "thin": PalletBoxIconThin,
};

export const PalletBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PalletBoxVariants[variant as keyof typeof PalletBoxVariants]
      ?? PalletBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PalletBoxIcon instead. */
export { PalletBoxIcon as PalletBox };

const PanFoodVariants = {
  "light": PanFoodIconLight,
  "regular": PanFoodIconRegular,
  "solid": PanFoodIconSolid,
  "thin": PanFoodIconThin,
};

export const PanFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanFoodVariants[variant as keyof typeof PanFoodVariants]
      ?? PanFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanFoodIcon instead. */
export { PanFoodIcon as PanFood };

const PanFryingVariants = {
  "light": PanFryingIconLight,
  "regular": PanFryingIconRegular,
  "solid": PanFryingIconSolid,
  "thin": PanFryingIconThin,
};

export const PanFryingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanFryingVariants[variant as keyof typeof PanFryingVariants]
      ?? PanFryingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanFryingIcon instead. */
export { PanFryingIcon as PanFrying };

const PancakesVariants = {
  "light": PancakesIconLight,
  "regular": PancakesIconRegular,
  "solid": PancakesIconSolid,
  "thin": PancakesIconThin,
};

export const PancakesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PancakesVariants[variant as keyof typeof PancakesVariants]
      ?? PancakesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PancakesIcon instead. */
export { PancakesIcon as Pancakes };

const PanelEwsVariants = {
  "light": PanelEwsIconLight,
  "regular": PanelEwsIconRegular,
  "solid": PanelEwsIconSolid,
  "thin": PanelEwsIconThin,
};

export const PanelEwsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanelEwsVariants[variant as keyof typeof PanelEwsVariants]
      ?? PanelEwsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanelEwsIcon instead. */
export { PanelEwsIcon as PanelEws };

const PanelFireVariants = {
  "light": PanelFireIconLight,
  "regular": PanelFireIconRegular,
  "solid": PanelFireIconSolid,
  "thin": PanelFireIconThin,
};

export const PanelFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanelFireVariants[variant as keyof typeof PanelFireVariants]
      ?? PanelFireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanelFireIcon instead. */
export { PanelFireIcon as PanelFire };

const PanoramaVariants = {
  "light": PanoramaIconLight,
  "regular": PanoramaIconRegular,
  "solid": PanoramaIconSolid,
  "thin": PanoramaIconThin,
};

export const PanoramaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PanoramaVariants[variant as keyof typeof PanoramaVariants]
      ?? PanoramaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PanoramaIcon instead. */
export { PanoramaIcon as Panorama };

const PantiesVariants = {
  "light": PantiesIconLight,
  "regular": PantiesIconRegular,
  "solid": PantiesIconSolid,
  "thin": PantiesIconThin,
};

export const PantiesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantiesVariants[variant as keyof typeof PantiesVariants]
      ?? PantiesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantiesIcon instead. */
export { PantiesIcon as Panties };

const PantsVariants = {
  "light": PantsIconLight,
  "regular": PantsIconRegular,
  "solid": PantsIconSolid,
  "thin": PantsIconThin,
};

export const PantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantsVariants[variant as keyof typeof PantsVariants]
      ?? PantsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantsIcon instead. */
export { PantsIcon as Pants };

const PantsStraightVariants = {
  "light": PantsStraightIconLight,
  "regular": PantsStraightIconRegular,
  "solid": PantsStraightIconSolid,
  "thin": PantsStraightIconThin,
};

export const PantsStraightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PantsStraightVariants[variant as keyof typeof PantsStraightVariants]
      ?? PantsStraightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PantsStraightIcon instead. */
export { PantsStraightIcon as PantsStraight };

const PaperPlaneVariants = {
  "light": PaperPlaneIconLight,
  "regular": PaperPlaneIconRegular,
  "solid": PaperPlaneIconSolid,
  "thin": PaperPlaneIconThin,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperPlaneAltVariants = {
  "light": PaperPlaneAltIconLight,
  "regular": PaperPlaneAltIconRegular,
  "solid": PaperPlaneAltIconSolid,
  "thin": PaperPlaneAltIconThin,
};

export const PaperPlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneAltVariants[variant as keyof typeof PaperPlaneAltVariants]
      ?? PaperPlaneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneAltIcon instead. */
export { PaperPlaneAltIcon as PaperPlaneAlt };

const PaperclipVariants = {
  "light": PaperclipIconLight,
  "regular": PaperclipIconRegular,
  "solid": PaperclipIconSolid,
  "thin": PaperclipIconThin,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PaperclipVerticalVariants = {
  "light": PaperclipVerticalIconLight,
  "regular": PaperclipVerticalIconRegular,
  "solid": PaperclipVerticalIconSolid,
  "thin": PaperclipVerticalIconThin,
};

export const PaperclipVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVerticalVariants[variant as keyof typeof PaperclipVerticalVariants]
      ?? PaperclipVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipVerticalIcon instead. */
export { PaperclipVerticalIcon as PaperclipVertical };

const ParachuteBoxVariants = {
  "light": ParachuteBoxIconLight,
  "regular": ParachuteBoxIconRegular,
  "solid": ParachuteBoxIconSolid,
  "thin": ParachuteBoxIconThin,
};

export const ParachuteBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParachuteBoxVariants[variant as keyof typeof ParachuteBoxVariants]
      ?? ParachuteBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParachuteBoxIcon instead. */
export { ParachuteBoxIcon as ParachuteBox };

const ParagraphVariants = {
  "light": ParagraphIconLight,
  "regular": ParagraphIconRegular,
  "solid": ParagraphIconSolid,
  "thin": ParagraphIconThin,
};

export const ParagraphIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParagraphVariants[variant as keyof typeof ParagraphVariants]
      ?? ParagraphVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParagraphIcon instead. */
export { ParagraphIcon as Paragraph };

const ParagraphLeftVariants = {
  "light": ParagraphLeftIconLight,
  "regular": ParagraphLeftIconRegular,
  "solid": ParagraphLeftIconSolid,
  "thin": ParagraphLeftIconThin,
};

export const ParagraphLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParagraphLeftVariants[variant as keyof typeof ParagraphLeftVariants]
      ?? ParagraphLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParagraphLeftIcon instead. */
export { ParagraphLeftIcon as ParagraphLeft };

const ParkingVariants = {
  "light": ParkingIconLight,
  "regular": ParkingIconRegular,
  "solid": ParkingIconSolid,
  "thin": ParkingIconThin,
};

export const ParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParkingVariants[variant as keyof typeof ParkingVariants]
      ?? ParkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParkingIcon instead. */
export { ParkingIcon as Parking };

const ParkingSlashVariants = {
  "light": ParkingSlashIconLight,
  "regular": ParkingSlashIconRegular,
  "solid": ParkingSlashIconSolid,
  "thin": ParkingSlashIconThin,
};

export const ParkingSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ParkingSlashVariants[variant as keyof typeof ParkingSlashVariants]
      ?? ParkingSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ParkingSlashIcon instead. */
export { ParkingSlashIcon as ParkingSlash };

const PartyBellVariants = {
  "light": PartyBellIconLight,
  "regular": PartyBellIconRegular,
  "solid": PartyBellIconSolid,
  "thin": PartyBellIconThin,
};

export const PartyBellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PartyBellVariants[variant as keyof typeof PartyBellVariants]
      ?? PartyBellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PartyBellIcon instead. */
export { PartyBellIcon as PartyBell };

const PartyHornVariants = {
  "light": PartyHornIconLight,
  "regular": PartyHornIconRegular,
  "solid": PartyHornIconSolid,
  "thin": PartyHornIconThin,
};

export const PartyHornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PartyHornVariants[variant as keyof typeof PartyHornVariants]
      ?? PartyHornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PartyHornIcon instead. */
export { PartyHornIcon as PartyHorn };

const PassportVariants = {
  "light": PassportIconLight,
  "regular": PassportIconRegular,
  "solid": PassportIconSolid,
  "thin": PassportIconThin,
};

export const PassportIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PassportVariants[variant as keyof typeof PassportVariants]
      ?? PassportVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PassportIcon instead. */
export { PassportIcon as Passport };

const PastafarianismVariants = {
  "light": PastafarianismIconLight,
  "regular": PastafarianismIconRegular,
  "solid": PastafarianismIconSolid,
  "thin": PastafarianismIconThin,
};

export const PastafarianismIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PastafarianismVariants[variant as keyof typeof PastafarianismVariants]
      ?? PastafarianismVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PastafarianismIcon instead. */
export { PastafarianismIcon as Pastafarianism };

const PauseVariants = {
  "light": PauseIconLight,
  "regular": PauseIconRegular,
  "solid": PauseIconSolid,
  "thin": PauseIconThin,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "light": PawIconLight,
  "regular": PawIconRegular,
  "solid": PawIconSolid,
  "thin": PawIconThin,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PawAltVariants = {
  "light": PawAltIconLight,
  "regular": PawAltIconRegular,
  "solid": PawAltIconSolid,
  "thin": PawAltIconThin,
};

export const PawAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawAltVariants[variant as keyof typeof PawAltVariants]
      ?? PawAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawAltIcon instead. */
export { PawAltIcon as PawAlt };

const PawClawsVariants = {
  "light": PawClawsIconLight,
  "regular": PawClawsIconRegular,
  "solid": PawClawsIconSolid,
  "thin": PawClawsIconThin,
};

export const PawClawsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawClawsVariants[variant as keyof typeof PawClawsVariants]
      ?? PawClawsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawClawsIcon instead. */
export { PawClawsIcon as PawClaws };

const PeaceVariants = {
  "light": PeaceIconLight,
  "regular": PeaceIconRegular,
  "solid": PeaceIconSolid,
  "thin": PeaceIconThin,
};

export const PeaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeaceVariants[variant as keyof typeof PeaceVariants]
      ?? PeaceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeaceIcon instead. */
export { PeaceIcon as Peace };

const PeachVariants = {
  "light": PeachIconLight,
  "regular": PeachIconRegular,
  "solid": PeachIconSolid,
  "thin": PeachIconThin,
};

export const PeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeachVariants[variant as keyof typeof PeachVariants]
      ?? PeachVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeachIcon instead. */
export { PeachIcon as Peach };

const PeanutVariants = {
  "light": PeanutIconLight,
  "regular": PeanutIconRegular,
  "solid": PeanutIconSolid,
  "thin": PeanutIconThin,
};

export const PeanutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeanutVariants[variant as keyof typeof PeanutVariants]
      ?? PeanutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeanutIcon instead. */
export { PeanutIcon as Peanut };

const PeanutsVariants = {
  "light": PeanutsIconLight,
  "regular": PeanutsIconRegular,
  "solid": PeanutsIconSolid,
  "thin": PeanutsIconThin,
};

export const PeanutsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeanutsVariants[variant as keyof typeof PeanutsVariants]
      ?? PeanutsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeanutsIcon instead. */
export { PeanutsIcon as Peanuts };

const PeapodVariants = {
  "light": PeapodIconLight,
  "regular": PeapodIconRegular,
  "solid": PeapodIconSolid,
  "thin": PeapodIconThin,
};

export const PeapodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeapodVariants[variant as keyof typeof PeapodVariants]
      ?? PeapodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeapodIcon instead. */
export { PeapodIcon as Peapod };

const PearVariants = {
  "light": PearIconLight,
  "regular": PearIconRegular,
  "solid": PearIconSolid,
  "thin": PearIconThin,
};

export const PearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PearVariants[variant as keyof typeof PearVariants]
      ?? PearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PearIcon instead. */
export { PearIcon as Pear };

const PedestalVariants = {
  "light": PedestalIconLight,
  "regular": PedestalIconRegular,
  "solid": PedestalIconSolid,
  "thin": PedestalIconThin,
};

export const PedestalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PedestalVariants[variant as keyof typeof PedestalVariants]
      ?? PedestalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PedestalIcon instead. */
export { PedestalIcon as Pedestal };

const PegasusVariants = {
  "light": PegasusIconLight,
  "regular": PegasusIconRegular,
  "solid": PegasusIconSolid,
  "thin": PegasusIconThin,
};

export const PegasusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PegasusVariants[variant as keyof typeof PegasusVariants]
      ?? PegasusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PegasusIcon instead. */
export { PegasusIcon as Pegasus };

const PenVariants = {
  "light": PenIconLight,
  "regular": PenIconRegular,
  "solid": PenIconSolid,
  "thin": PenIconThin,
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenVariants[variant as keyof typeof PenVariants]
      ?? PenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenIcon instead. */
export { PenIcon as Pen };

const PenAltVariants = {
  "light": PenAltIconLight,
  "regular": PenAltIconRegular,
  "solid": PenAltIconSolid,
  "thin": PenAltIconThin,
};

export const PenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenAltVariants[variant as keyof typeof PenAltVariants]
      ?? PenAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenAltIcon instead. */
export { PenAltIcon as PenAlt };

const PenAltSlashVariants = {
  "light": PenAltSlashIconLight,
  "regular": PenAltSlashIconRegular,
  "solid": PenAltSlashIconSolid,
  "thin": PenAltSlashIconThin,
};

export const PenAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenAltSlashVariants[variant as keyof typeof PenAltSlashVariants]
      ?? PenAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenAltSlashIcon instead. */
export { PenAltSlashIcon as PenAltSlash };

const PenCircleVariants = {
  "light": PenCircleIconLight,
  "regular": PenCircleIconRegular,
  "solid": PenCircleIconSolid,
  "thin": PenCircleIconThin,
};

export const PenCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenCircleVariants[variant as keyof typeof PenCircleVariants]
      ?? PenCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenCircleIcon instead. */
export { PenCircleIcon as PenCircle };

const PenFancyVariants = {
  "light": PenFancyIconLight,
  "regular": PenFancyIconRegular,
  "solid": PenFancyIconSolid,
  "thin": PenFancyIconThin,
};

export const PenFancyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFancyVariants[variant as keyof typeof PenFancyVariants]
      ?? PenFancyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFancyIcon instead. */
export { PenFancyIcon as PenFancy };

const PenFancySlashVariants = {
  "light": PenFancySlashIconLight,
  "regular": PenFancySlashIconRegular,
  "solid": PenFancySlashIconSolid,
  "thin": PenFancySlashIconThin,
};

export const PenFancySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFancySlashVariants[variant as keyof typeof PenFancySlashVariants]
      ?? PenFancySlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFancySlashIcon instead. */
export { PenFancySlashIcon as PenFancySlash };

const PenFieldVariants = {
  "light": PenFieldIconLight,
  "regular": PenFieldIconRegular,
  "solid": PenFieldIconSolid,
  "thin": PenFieldIconThin,
};

export const PenFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenFieldVariants[variant as keyof typeof PenFieldVariants]
      ?? PenFieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenFieldIcon instead. */
export { PenFieldIcon as PenField };

const PenLineVariants = {
  "light": PenLineIconLight,
  "regular": PenLineIconRegular,
  "solid": PenLineIconSolid,
  "thin": PenLineIconThin,
};

export const PenLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenLineVariants[variant as keyof typeof PenLineVariants]
      ?? PenLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenLineIcon instead. */
export { PenLineIcon as PenLine };

const PenNibVariants = {
  "light": PenNibIconLight,
  "regular": PenNibIconRegular,
  "solid": PenNibIconSolid,
  "thin": PenNibIconThin,
};

export const PenNibIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibVariants[variant as keyof typeof PenNibVariants]
      ?? PenNibVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibIcon instead. */
export { PenNibIcon as PenNib };

const PenNibSlashVariants = {
  "light": PenNibSlashIconLight,
  "regular": PenNibSlashIconRegular,
  "solid": PenNibSlashIconSolid,
  "thin": PenNibSlashIconThin,
};

export const PenNibSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibSlashVariants[variant as keyof typeof PenNibSlashVariants]
      ?? PenNibSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibSlashIcon instead. */
export { PenNibSlashIcon as PenNibSlash };

const PenPaintbrushVariants = {
  "light": PenPaintbrushIconLight,
  "regular": PenPaintbrushIconRegular,
  "solid": PenPaintbrushIconSolid,
  "thin": PenPaintbrushIconThin,
};

export const PenPaintbrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenPaintbrushVariants[variant as keyof typeof PenPaintbrushVariants]
      ?? PenPaintbrushVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenPaintbrushIcon instead. */
export { PenPaintbrushIcon as PenPaintbrush };

const PenRulerVariants = {
  "light": PenRulerIconLight,
  "regular": PenRulerIconRegular,
  "solid": PenRulerIconSolid,
  "thin": PenRulerIconThin,
};

export const PenRulerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenRulerVariants[variant as keyof typeof PenRulerVariants]
      ?? PenRulerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenRulerIcon instead. */
export { PenRulerIcon as PenRuler };

const PenSlashVariants = {
  "light": PenSlashIconLight,
  "regular": PenSlashIconRegular,
  "solid": PenSlashIconSolid,
  "thin": PenSlashIconThin,
};

export const PenSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSlashVariants[variant as keyof typeof PenSlashVariants]
      ?? PenSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSlashIcon instead. */
export { PenSlashIcon as PenSlash };

const PenSquareVariants = {
  "light": PenSquareIconLight,
  "regular": PenSquareIconRegular,
  "solid": PenSquareIconSolid,
  "thin": PenSquareIconThin,
};

export const PenSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSquareVariants[variant as keyof typeof PenSquareVariants]
      ?? PenSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSquareIcon instead. */
export { PenSquareIcon as PenSquare };

const PenSwirlVariants = {
  "light": PenSwirlIconLight,
  "regular": PenSwirlIconRegular,
  "solid": PenSwirlIconSolid,
  "thin": PenSwirlIconThin,
};

export const PenSwirlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSwirlVariants[variant as keyof typeof PenSwirlVariants]
      ?? PenSwirlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSwirlIcon instead. */
export { PenSwirlIcon as PenSwirl };

const PencilVariants = {
  "light": PencilIconLight,
  "regular": PencilIconRegular,
  "solid": PencilIconSolid,
  "thin": PencilIconThin,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PencilLineVariants = {
  "light": PencilLineIconLight,
  "regular": PencilLineIconRegular,
  "solid": PencilLineIconSolid,
  "thin": PencilLineIconThin,
};

export const PencilLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilLineVariants[variant as keyof typeof PencilLineVariants]
      ?? PencilLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilLineIcon instead. */
export { PencilLineIcon as PencilLine };

const PencilMechanicalVariants = {
  "light": PencilMechanicalIconLight,
  "regular": PencilMechanicalIconRegular,
  "solid": PencilMechanicalIconSolid,
  "thin": PencilMechanicalIconThin,
};

export const PencilMechanicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilMechanicalVariants[variant as keyof typeof PencilMechanicalVariants]
      ?? PencilMechanicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilMechanicalIcon instead. */
export { PencilMechanicalIcon as PencilMechanical };

const PencilSlashVariants = {
  "light": PencilSlashIconLight,
  "regular": PencilSlashIconRegular,
  "solid": PencilSlashIconSolid,
  "thin": PencilSlashIconThin,
};

export const PencilSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilSlashVariants[variant as keyof typeof PencilSlashVariants]
      ?? PencilSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilSlashIcon instead. */
export { PencilSlashIcon as PencilSlash };

const PentagonVariants = {
  "light": PentagonIconLight,
  "regular": PentagonIconRegular,
  "solid": PentagonIconSolid,
  "thin": PentagonIconThin,
};

export const PentagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PentagonVariants[variant as keyof typeof PentagonVariants]
      ?? PentagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PentagonIcon instead. */
export { PentagonIcon as Pentagon };

const PeopleVariants = {
  "light": PeopleIconLight,
  "regular": PeopleIconRegular,
  "solid": PeopleIconSolid,
  "thin": PeopleIconThin,
};

export const PeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleVariants[variant as keyof typeof PeopleVariants]
      ?? PeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleIcon instead. */
export { PeopleIcon as People };

const PeopleArrowsVariants = {
  "light": PeopleArrowsIconLight,
  "regular": PeopleArrowsIconRegular,
  "solid": PeopleArrowsIconSolid,
  "thin": PeopleArrowsIconThin,
};

export const PeopleArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleArrowsVariants[variant as keyof typeof PeopleArrowsVariants]
      ?? PeopleArrowsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleArrowsIcon instead. */
export { PeopleArrowsIcon as PeopleArrows };

const PeopleCarryVariants = {
  "light": PeopleCarryIconLight,
  "regular": PeopleCarryIconRegular,
  "solid": PeopleCarryIconSolid,
  "thin": PeopleCarryIconThin,
};

export const PeopleCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleCarryVariants[variant as keyof typeof PeopleCarryVariants]
      ?? PeopleCarryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleCarryIcon instead. */
export { PeopleCarryIcon as PeopleCarry };

const PeopleDressVariants = {
  "light": PeopleDressIconLight,
  "regular": PeopleDressIconRegular,
  "solid": PeopleDressIconSolid,
  "thin": PeopleDressIconThin,
};

export const PeopleDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleDressVariants[variant as keyof typeof PeopleDressVariants]
      ?? PeopleDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleDressIcon instead. */
export { PeopleDressIcon as PeopleDress };

const PeopleDressSimpleVariants = {
  "light": PeopleDressSimpleIconLight,
  "regular": PeopleDressSimpleIconRegular,
  "solid": PeopleDressSimpleIconSolid,
  "thin": PeopleDressSimpleIconThin,
};

export const PeopleDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleDressSimpleVariants[variant as keyof typeof PeopleDressSimpleVariants]
      ?? PeopleDressSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleDressSimpleIcon instead. */
export { PeopleDressSimpleIcon as PeopleDressSimple };

const PeopleGroupVariants = {
  "light": PeopleGroupIconLight,
  "regular": PeopleGroupIconRegular,
  "solid": PeopleGroupIconSolid,
  "thin": PeopleGroupIconThin,
};

export const PeopleGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleGroupVariants[variant as keyof typeof PeopleGroupVariants]
      ?? PeopleGroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleGroupIcon instead. */
export { PeopleGroupIcon as PeopleGroup };

const PeopleLineVariants = {
  "light": PeopleLineIconLight,
  "regular": PeopleLineIconRegular,
  "solid": PeopleLineIconSolid,
  "thin": PeopleLineIconThin,
};

export const PeopleLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleLineVariants[variant as keyof typeof PeopleLineVariants]
      ?? PeopleLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleLineIcon instead. */
export { PeopleLineIcon as PeopleLine };

const PeoplePantsVariants = {
  "light": PeoplePantsIconLight,
  "regular": PeoplePantsIconRegular,
  "solid": PeoplePantsIconSolid,
  "thin": PeoplePantsIconThin,
};

export const PeoplePantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePantsVariants[variant as keyof typeof PeoplePantsVariants]
      ?? PeoplePantsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePantsIcon instead. */
export { PeoplePantsIcon as PeoplePants };

const PeoplePantsSimpleVariants = {
  "light": PeoplePantsSimpleIconLight,
  "regular": PeoplePantsSimpleIconRegular,
  "solid": PeoplePantsSimpleIconSolid,
  "thin": PeoplePantsSimpleIconThin,
};

export const PeoplePantsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePantsSimpleVariants[variant as keyof typeof PeoplePantsSimpleVariants]
      ?? PeoplePantsSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePantsSimpleIcon instead. */
export { PeoplePantsSimpleIcon as PeoplePantsSimple };

const PeoplePullingVariants = {
  "light": PeoplePullingIconLight,
  "regular": PeoplePullingIconRegular,
  "solid": PeoplePullingIconSolid,
  "thin": PeoplePullingIconThin,
};

export const PeoplePullingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeoplePullingVariants[variant as keyof typeof PeoplePullingVariants]
      ?? PeoplePullingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeoplePullingIcon instead. */
export { PeoplePullingIcon as PeoplePulling };

const PeopleRobberyVariants = {
  "light": PeopleRobberyIconLight,
  "regular": PeopleRobberyIconRegular,
  "solid": PeopleRobberyIconSolid,
  "thin": PeopleRobberyIconThin,
};

export const PeopleRobberyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleRobberyVariants[variant as keyof typeof PeopleRobberyVariants]
      ?? PeopleRobberyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleRobberyIcon instead. */
export { PeopleRobberyIcon as PeopleRobbery };

const PeopleRoofVariants = {
  "light": PeopleRoofIconLight,
  "regular": PeopleRoofIconRegular,
  "solid": PeopleRoofIconSolid,
  "thin": PeopleRoofIconThin,
};

export const PeopleRoofIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleRoofVariants[variant as keyof typeof PeopleRoofVariants]
      ?? PeopleRoofVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleRoofIcon instead. */
export { PeopleRoofIcon as PeopleRoof };

const PeopleSimpleVariants = {
  "light": PeopleSimpleIconLight,
  "regular": PeopleSimpleIconRegular,
  "solid": PeopleSimpleIconSolid,
  "thin": PeopleSimpleIconThin,
};

export const PeopleSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeopleSimpleVariants[variant as keyof typeof PeopleSimpleVariants]
      ?? PeopleSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeopleSimpleIcon instead. */
export { PeopleSimpleIcon as PeopleSimple };

const PepperVariants = {
  "light": PepperIconLight,
  "regular": PepperIconRegular,
  "solid": PepperIconSolid,
  "thin": PepperIconThin,
};

export const PepperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PepperVariants[variant as keyof typeof PepperVariants]
      ?? PepperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PepperIcon instead. */
export { PepperIcon as Pepper };

const PepperHotVariants = {
  "light": PepperHotIconLight,
  "regular": PepperHotIconRegular,
  "solid": PepperHotIconSolid,
  "thin": PepperHotIconThin,
};

export const PepperHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PepperHotVariants[variant as keyof typeof PepperHotVariants]
      ?? PepperHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PepperHotIcon instead. */
export { PepperHotIcon as PepperHot };

const PercentVariants = {
  "light": PercentIconLight,
  "regular": PercentIconRegular,
  "solid": PercentIconSolid,
  "thin": PercentIconThin,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PeriodVariants = {
  "light": PeriodIconLight,
  "regular": PeriodIconRegular,
  "solid": PeriodIconSolid,
  "thin": PeriodIconThin,
};

export const PeriodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeriodVariants[variant as keyof typeof PeriodVariants]
      ?? PeriodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeriodIcon instead. */
export { PeriodIcon as Period };

const PersonArmsRaisedVariants = {
  "light": PersonArmsRaisedIconLight,
  "regular": PersonArmsRaisedIconRegular,
  "solid": PersonArmsRaisedIconSolid,
  "thin": PersonArmsRaisedIconThin,
};

export const PersonArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArmsRaisedVariants[variant as keyof typeof PersonArmsRaisedVariants]
      ?? PersonArmsRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArmsRaisedIcon instead. */
export { PersonArmsRaisedIcon as PersonArmsRaised };

const PersonArrowDownToLineVariants = {
  "light": PersonArrowDownToLineIconLight,
  "regular": PersonArrowDownToLineIconRegular,
  "solid": PersonArrowDownToLineIconSolid,
  "thin": PersonArrowDownToLineIconThin,
};

export const PersonArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArrowDownToLineVariants[variant as keyof typeof PersonArrowDownToLineVariants]
      ?? PersonArrowDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArrowDownToLineIcon instead. */
export { PersonArrowDownToLineIcon as PersonArrowDownToLine };

const PersonArrowUpFromLineVariants = {
  "light": PersonArrowUpFromLineIconLight,
  "regular": PersonArrowUpFromLineIconRegular,
  "solid": PersonArrowUpFromLineIconSolid,
  "thin": PersonArrowUpFromLineIconThin,
};

export const PersonArrowUpFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonArrowUpFromLineVariants[variant as keyof typeof PersonArrowUpFromLineVariants]
      ?? PersonArrowUpFromLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonArrowUpFromLineIcon instead. */
export { PersonArrowUpFromLineIcon as PersonArrowUpFromLine };

const PersonBasketballVariants = {
  "light": PersonBasketballIconLight,
  "regular": PersonBasketballIconRegular,
  "solid": PersonBasketballIconSolid,
  "thin": PersonBasketballIconThin,
};

export const PersonBasketballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBasketballVariants[variant as keyof typeof PersonBasketballVariants]
      ?? PersonBasketballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBasketballIcon instead. */
export { PersonBasketballIcon as PersonBasketball };

const PersonBoothVariants = {
  "light": PersonBoothIconLight,
  "regular": PersonBoothIconRegular,
  "solid": PersonBoothIconSolid,
  "thin": PersonBoothIconThin,
};

export const PersonBoothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBoothVariants[variant as keyof typeof PersonBoothVariants]
      ?? PersonBoothVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBoothIcon instead. */
export { PersonBoothIcon as PersonBooth };

const PersonBreastfeedingVariants = {
  "light": PersonBreastfeedingIconLight,
  "regular": PersonBreastfeedingIconRegular,
  "solid": PersonBreastfeedingIconSolid,
  "thin": PersonBreastfeedingIconThin,
};

export const PersonBreastfeedingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBreastfeedingVariants[variant as keyof typeof PersonBreastfeedingVariants]
      ?? PersonBreastfeedingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBreastfeedingIcon instead. */
export { PersonBreastfeedingIcon as PersonBreastfeeding };

const PersonBurstVariants = {
  "light": PersonBurstIconLight,
  "regular": PersonBurstIconRegular,
  "solid": PersonBurstIconSolid,
  "thin": PersonBurstIconThin,
};

export const PersonBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonBurstVariants[variant as keyof typeof PersonBurstVariants]
      ?? PersonBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonBurstIcon instead. */
export { PersonBurstIcon as PersonBurst };

const PersonCaneVariants = {
  "light": PersonCaneIconLight,
  "regular": PersonCaneIconRegular,
  "solid": PersonCaneIconSolid,
  "thin": PersonCaneIconThin,
};

export const PersonCaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCaneVariants[variant as keyof typeof PersonCaneVariants]
      ?? PersonCaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCaneIcon instead. */
export { PersonCaneIcon as PersonCane };

const PersonCarryVariants = {
  "light": PersonCarryIconLight,
  "regular": PersonCarryIconRegular,
  "solid": PersonCarryIconSolid,
  "thin": PersonCarryIconThin,
};

export const PersonCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCarryVariants[variant as keyof typeof PersonCarryVariants]
      ?? PersonCarryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCarryIcon instead. */
export { PersonCarryIcon as PersonCarry };

const PersonCarryEmptyVariants = {
  "light": PersonCarryEmptyIconLight,
  "regular": PersonCarryEmptyIconRegular,
  "solid": PersonCarryEmptyIconSolid,
  "thin": PersonCarryEmptyIconThin,
};

export const PersonCarryEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCarryEmptyVariants[variant as keyof typeof PersonCarryEmptyVariants]
      ?? PersonCarryEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCarryEmptyIcon instead. */
export { PersonCarryEmptyIcon as PersonCarryEmpty };

const PersonChalkboardVariants = {
  "light": PersonChalkboardIconLight,
  "regular": PersonChalkboardIconRegular,
  "solid": PersonChalkboardIconSolid,
  "thin": PersonChalkboardIconThin,
};

export const PersonChalkboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonChalkboardVariants[variant as keyof typeof PersonChalkboardVariants]
      ?? PersonChalkboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonChalkboardIcon instead. */
export { PersonChalkboardIcon as PersonChalkboard };

const PersonCircleCheckVariants = {
  "light": PersonCircleCheckIconLight,
  "regular": PersonCircleCheckIconRegular,
  "solid": PersonCircleCheckIconSolid,
  "thin": PersonCircleCheckIconThin,
};

export const PersonCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleCheckVariants[variant as keyof typeof PersonCircleCheckVariants]
      ?? PersonCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleCheckIcon instead. */
export { PersonCircleCheckIcon as PersonCircleCheck };

const PersonCircleExclamationVariants = {
  "light": PersonCircleExclamationIconLight,
  "regular": PersonCircleExclamationIconRegular,
  "solid": PersonCircleExclamationIconSolid,
  "thin": PersonCircleExclamationIconThin,
};

export const PersonCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleExclamationVariants[variant as keyof typeof PersonCircleExclamationVariants]
      ?? PersonCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleExclamationIcon instead. */
export { PersonCircleExclamationIcon as PersonCircleExclamation };

const PersonCircleMinusVariants = {
  "light": PersonCircleMinusIconLight,
  "regular": PersonCircleMinusIconRegular,
  "solid": PersonCircleMinusIconSolid,
  "thin": PersonCircleMinusIconThin,
};

export const PersonCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleMinusVariants[variant as keyof typeof PersonCircleMinusVariants]
      ?? PersonCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleMinusIcon instead. */
export { PersonCircleMinusIcon as PersonCircleMinus };

const PersonCirclePlusVariants = {
  "light": PersonCirclePlusIconLight,
  "regular": PersonCirclePlusIconRegular,
  "solid": PersonCirclePlusIconSolid,
  "thin": PersonCirclePlusIconThin,
};

export const PersonCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCirclePlusVariants[variant as keyof typeof PersonCirclePlusVariants]
      ?? PersonCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCirclePlusIcon instead. */
export { PersonCirclePlusIcon as PersonCirclePlus };

const PersonCircleQuestionVariants = {
  "light": PersonCircleQuestionIconLight,
  "regular": PersonCircleQuestionIconRegular,
  "solid": PersonCircleQuestionIconSolid,
  "thin": PersonCircleQuestionIconThin,
};

export const PersonCircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleQuestionVariants[variant as keyof typeof PersonCircleQuestionVariants]
      ?? PersonCircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleQuestionIcon instead. */
export { PersonCircleQuestionIcon as PersonCircleQuestion };

const PersonCircleXmarkVariants = {
  "light": PersonCircleXmarkIconLight,
  "regular": PersonCircleXmarkIconRegular,
  "solid": PersonCircleXmarkIconSolid,
  "thin": PersonCircleXmarkIconThin,
};

export const PersonCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonCircleXmarkVariants[variant as keyof typeof PersonCircleXmarkVariants]
      ?? PersonCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonCircleXmarkIcon instead. */
export { PersonCircleXmarkIcon as PersonCircleXmark };

const PersonDollyVariants = {
  "light": PersonDollyIconLight,
  "regular": PersonDollyIconRegular,
  "solid": PersonDollyIconSolid,
  "thin": PersonDollyIconThin,
};

export const PersonDollyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDollyVariants[variant as keyof typeof PersonDollyVariants]
      ?? PersonDollyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDollyIcon instead. */
export { PersonDollyIcon as PersonDolly };

const PersonDollyEmptyVariants = {
  "light": PersonDollyEmptyIconLight,
  "regular": PersonDollyEmptyIconRegular,
  "solid": PersonDollyEmptyIconSolid,
  "thin": PersonDollyEmptyIconThin,
};

export const PersonDollyEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDollyEmptyVariants[variant as keyof typeof PersonDollyEmptyVariants]
      ?? PersonDollyEmptyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDollyEmptyIcon instead. */
export { PersonDollyEmptyIcon as PersonDollyEmpty };

const PersonDressBurstVariants = {
  "light": PersonDressBurstIconLight,
  "regular": PersonDressBurstIconRegular,
  "solid": PersonDressBurstIconSolid,
  "thin": PersonDressBurstIconThin,
};

export const PersonDressBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressBurstVariants[variant as keyof typeof PersonDressBurstVariants]
      ?? PersonDressBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressBurstIcon instead. */
export { PersonDressBurstIcon as PersonDressBurst };

const PersonDressFairyVariants = {
  "light": PersonDressFairyIconLight,
  "regular": PersonDressFairyIconRegular,
  "solid": PersonDressFairyIconSolid,
  "thin": PersonDressFairyIconThin,
};

export const PersonDressFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressFairyVariants[variant as keyof typeof PersonDressFairyVariants]
      ?? PersonDressFairyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressFairyIcon instead. */
export { PersonDressFairyIcon as PersonDressFairy };

const PersonDressSimpleVariants = {
  "light": PersonDressSimpleIconLight,
  "regular": PersonDressSimpleIconRegular,
  "solid": PersonDressSimpleIconSolid,
  "thin": PersonDressSimpleIconThin,
};

export const PersonDressSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDressSimpleVariants[variant as keyof typeof PersonDressSimpleVariants]
      ?? PersonDressSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDressSimpleIcon instead. */
export { PersonDressSimpleIcon as PersonDressSimple };

const PersonDrowningVariants = {
  "light": PersonDrowningIconLight,
  "regular": PersonDrowningIconRegular,
  "solid": PersonDrowningIconSolid,
  "thin": PersonDrowningIconThin,
};

export const PersonDrowningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonDrowningVariants[variant as keyof typeof PersonDrowningVariants]
      ?? PersonDrowningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonDrowningIcon instead. */
export { PersonDrowningIcon as PersonDrowning };

const PersonFairyVariants = {
  "light": PersonFairyIconLight,
  "regular": PersonFairyIconRegular,
  "solid": PersonFairyIconSolid,
  "thin": PersonFairyIconThin,
};

export const PersonFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFairyVariants[variant as keyof typeof PersonFairyVariants]
      ?? PersonFairyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFairyIcon instead. */
export { PersonFairyIcon as PersonFairy };

const PersonFallingVariants = {
  "light": PersonFallingIconLight,
  "regular": PersonFallingIconRegular,
  "solid": PersonFallingIconSolid,
  "thin": PersonFallingIconThin,
};

export const PersonFallingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFallingVariants[variant as keyof typeof PersonFallingVariants]
      ?? PersonFallingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFallingIcon instead. */
export { PersonFallingIcon as PersonFalling };

const PersonFallingBurstVariants = {
  "light": PersonFallingBurstIconLight,
  "regular": PersonFallingBurstIconRegular,
  "solid": PersonFallingBurstIconSolid,
  "thin": PersonFallingBurstIconThin,
};

export const PersonFallingBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFallingBurstVariants[variant as keyof typeof PersonFallingBurstVariants]
      ?? PersonFallingBurstVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFallingBurstIcon instead. */
export { PersonFallingBurstIcon as PersonFallingBurst };

const PersonFromPortalVariants = {
  "light": PersonFromPortalIconLight,
  "regular": PersonFromPortalIconRegular,
  "solid": PersonFromPortalIconSolid,
  "thin": PersonFromPortalIconThin,
};

export const PersonFromPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonFromPortalVariants[variant as keyof typeof PersonFromPortalVariants]
      ?? PersonFromPortalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonFromPortalIcon instead. */
export { PersonFromPortalIcon as PersonFromPortal };

const PersonGolfingVariants = {
  "light": PersonGolfingIconLight,
  "regular": PersonGolfingIconRegular,
  "solid": PersonGolfingIconSolid,
  "thin": PersonGolfingIconThin,
};

export const PersonGolfingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonGolfingVariants[variant as keyof typeof PersonGolfingVariants]
      ?? PersonGolfingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonGolfingIcon instead. */
export { PersonGolfingIcon as PersonGolfing };

const PersonHalfDressVariants = {
  "light": PersonHalfDressIconLight,
  "regular": PersonHalfDressIconRegular,
  "solid": PersonHalfDressIconSolid,
  "thin": PersonHalfDressIconThin,
};

export const PersonHalfDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonHalfDressVariants[variant as keyof typeof PersonHalfDressVariants]
      ?? PersonHalfDressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonHalfDressIcon instead. */
export { PersonHalfDressIcon as PersonHalfDress };

const PersonHarassingVariants = {
  "light": PersonHarassingIconLight,
  "regular": PersonHarassingIconRegular,
  "solid": PersonHarassingIconSolid,
  "thin": PersonHarassingIconThin,
};

export const PersonHarassingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonHarassingVariants[variant as keyof typeof PersonHarassingVariants]
      ?? PersonHarassingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonHarassingIcon instead. */
export { PersonHarassingIcon as PersonHarassing };

const PersonLimbsWideVariants = {
  "light": PersonLimbsWideIconLight,
  "regular": PersonLimbsWideIconRegular,
  "solid": PersonLimbsWideIconSolid,
  "thin": PersonLimbsWideIconThin,
};

export const PersonLimbsWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonLimbsWideVariants[variant as keyof typeof PersonLimbsWideVariants]
      ?? PersonLimbsWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonLimbsWideIcon instead. */
export { PersonLimbsWideIcon as PersonLimbsWide };

const PersonMeditatingVariants = {
  "light": PersonMeditatingIconLight,
  "regular": PersonMeditatingIconRegular,
  "solid": PersonMeditatingIconSolid,
  "thin": PersonMeditatingIconThin,
};

export const PersonMeditatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMeditatingVariants[variant as keyof typeof PersonMeditatingVariants]
      ?? PersonMeditatingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMeditatingIcon instead. */
export { PersonMeditatingIcon as PersonMeditating };

const PersonMilitaryPointingVariants = {
  "light": PersonMilitaryPointingIconLight,
  "regular": PersonMilitaryPointingIconRegular,
  "solid": PersonMilitaryPointingIconSolid,
  "thin": PersonMilitaryPointingIconThin,
};

export const PersonMilitaryPointingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryPointingVariants[variant as keyof typeof PersonMilitaryPointingVariants]
      ?? PersonMilitaryPointingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryPointingIcon instead. */
export { PersonMilitaryPointingIcon as PersonMilitaryPointing };

const PersonMilitaryRifleVariants = {
  "light": PersonMilitaryRifleIconLight,
  "regular": PersonMilitaryRifleIconRegular,
  "solid": PersonMilitaryRifleIconSolid,
  "thin": PersonMilitaryRifleIconThin,
};

export const PersonMilitaryRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryRifleVariants[variant as keyof typeof PersonMilitaryRifleVariants]
      ?? PersonMilitaryRifleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryRifleIcon instead. */
export { PersonMilitaryRifleIcon as PersonMilitaryRifle };

const PersonMilitaryToPersonVariants = {
  "light": PersonMilitaryToPersonIconLight,
  "regular": PersonMilitaryToPersonIconRegular,
  "solid": PersonMilitaryToPersonIconSolid,
  "thin": PersonMilitaryToPersonIconThin,
};

export const PersonMilitaryToPersonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonMilitaryToPersonVariants[variant as keyof typeof PersonMilitaryToPersonVariants]
      ?? PersonMilitaryToPersonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonMilitaryToPersonIcon instead. */
export { PersonMilitaryToPersonIcon as PersonMilitaryToPerson };

const PersonPinballVariants = {
  "light": PersonPinballIconLight,
  "regular": PersonPinballIconRegular,
  "solid": PersonPinballIconSolid,
  "thin": PersonPinballIconThin,
};

export const PersonPinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPinballVariants[variant as keyof typeof PersonPinballVariants]
      ?? PersonPinballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPinballIcon instead. */
export { PersonPinballIcon as PersonPinball };

const PersonPrayingVariants = {
  "light": PersonPrayingIconLight,
  "regular": PersonPrayingIconRegular,
  "solid": PersonPrayingIconSolid,
  "thin": PersonPrayingIconThin,
};

export const PersonPrayingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPrayingVariants[variant as keyof typeof PersonPrayingVariants]
      ?? PersonPrayingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPrayingIcon instead. */
export { PersonPrayingIcon as PersonPraying };

const PersonPregnantVariants = {
  "light": PersonPregnantIconLight,
  "regular": PersonPregnantIconRegular,
  "solid": PersonPregnantIconSolid,
  "thin": PersonPregnantIconThin,
};

export const PersonPregnantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonPregnantVariants[variant as keyof typeof PersonPregnantVariants]
      ?? PersonPregnantVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonPregnantIcon instead. */
export { PersonPregnantIcon as PersonPregnant };

const PersonRaysVariants = {
  "light": PersonRaysIconLight,
  "regular": PersonRaysIconRegular,
  "solid": PersonRaysIconSolid,
  "thin": PersonRaysIconThin,
};

export const PersonRaysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRaysVariants[variant as keyof typeof PersonRaysVariants]
      ?? PersonRaysVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRaysIcon instead. */
export { PersonRaysIcon as PersonRays };

const PersonRifleVariants = {
  "light": PersonRifleIconLight,
  "regular": PersonRifleIconRegular,
  "solid": PersonRifleIconSolid,
  "thin": PersonRifleIconThin,
};

export const PersonRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRifleVariants[variant as keyof typeof PersonRifleVariants]
      ?? PersonRifleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRifleIcon instead. */
export { PersonRifleIcon as PersonRifle };

const PersonRunningVariants = {
  "light": PersonRunningIconLight,
  "regular": PersonRunningIconRegular,
  "solid": PersonRunningIconSolid,
  "thin": PersonRunningIconThin,
};

export const PersonRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRunningVariants[variant as keyof typeof PersonRunningVariants]
      ?? PersonRunningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRunningIcon instead. */
export { PersonRunningIcon as PersonRunning };

const PersonRunningFastVariants = {
  "light": PersonRunningFastIconLight,
  "regular": PersonRunningFastIconRegular,
  "solid": PersonRunningFastIconSolid,
  "thin": PersonRunningFastIconThin,
};

export const PersonRunningFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonRunningFastVariants[variant as keyof typeof PersonRunningFastVariants]
      ?? PersonRunningFastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonRunningFastIcon instead. */
export { PersonRunningFastIcon as PersonRunningFast };

const PersonSeatVariants = {
  "light": PersonSeatIconLight,
  "regular": PersonSeatIconRegular,
  "solid": PersonSeatIconSolid,
  "thin": PersonSeatIconThin,
};

export const PersonSeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatVariants[variant as keyof typeof PersonSeatVariants]
      ?? PersonSeatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatIcon instead. */
export { PersonSeatIcon as PersonSeat };

const PersonSeatReclinedVariants = {
  "light": PersonSeatReclinedIconLight,
  "regular": PersonSeatReclinedIconRegular,
  "solid": PersonSeatReclinedIconSolid,
  "thin": PersonSeatReclinedIconThin,
};

export const PersonSeatReclinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatReclinedVariants[variant as keyof typeof PersonSeatReclinedVariants]
      ?? PersonSeatReclinedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatReclinedIcon instead. */
export { PersonSeatReclinedIcon as PersonSeatReclined };

const PersonSeatWindowVariants = {
  "light": PersonSeatWindowIconLight,
  "regular": PersonSeatWindowIconRegular,
  "solid": PersonSeatWindowIconSolid,
  "thin": PersonSeatWindowIconThin,
};

export const PersonSeatWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSeatWindowVariants[variant as keyof typeof PersonSeatWindowVariants]
      ?? PersonSeatWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSeatWindowIcon instead. */
export { PersonSeatWindowIcon as PersonSeatWindow };

const PersonShelterVariants = {
  "light": PersonShelterIconLight,
  "regular": PersonShelterIconRegular,
  "solid": PersonShelterIconSolid,
  "thin": PersonShelterIconThin,
};

export const PersonShelterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonShelterVariants[variant as keyof typeof PersonShelterVariants]
      ?? PersonShelterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonShelterIcon instead. */
export { PersonShelterIcon as PersonShelter };

const PersonSignVariants = {
  "light": PersonSignIconLight,
  "regular": PersonSignIconRegular,
  "solid": PersonSignIconSolid,
  "thin": PersonSignIconThin,
};

export const PersonSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSignVariants[variant as keyof typeof PersonSignVariants]
      ?? PersonSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSignIcon instead. */
export { PersonSignIcon as PersonSign };

const PersonSimpleVariants = {
  "light": PersonSimpleIconLight,
  "regular": PersonSimpleIconRegular,
  "solid": PersonSimpleIconSolid,
  "thin": PersonSimpleIconThin,
};

export const PersonSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSimpleVariants[variant as keyof typeof PersonSimpleVariants]
      ?? PersonSimpleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSimpleIcon instead. */
export { PersonSimpleIcon as PersonSimple };

const PersonSkatingVariants = {
  "light": PersonSkatingIconLight,
  "regular": PersonSkatingIconRegular,
  "solid": PersonSkatingIconSolid,
  "thin": PersonSkatingIconThin,
};

export const PersonSkatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkatingVariants[variant as keyof typeof PersonSkatingVariants]
      ?? PersonSkatingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkatingIcon instead. */
export { PersonSkatingIcon as PersonSkating };

const PersonSkiJumpingVariants = {
  "light": PersonSkiJumpingIconLight,
  "regular": PersonSkiJumpingIconRegular,
  "solid": PersonSkiJumpingIconSolid,
  "thin": PersonSkiJumpingIconThin,
};

export const PersonSkiJumpingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiJumpingVariants[variant as keyof typeof PersonSkiJumpingVariants]
      ?? PersonSkiJumpingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiJumpingIcon instead. */
export { PersonSkiJumpingIcon as PersonSkiJumping };

const PersonSkiLiftVariants = {
  "light": PersonSkiLiftIconLight,
  "regular": PersonSkiLiftIconRegular,
  "solid": PersonSkiLiftIconSolid,
  "thin": PersonSkiLiftIconThin,
};

export const PersonSkiLiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiLiftVariants[variant as keyof typeof PersonSkiLiftVariants]
      ?? PersonSkiLiftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiLiftIcon instead. */
export { PersonSkiLiftIcon as PersonSkiLift };

const PersonSkiingVariants = {
  "light": PersonSkiingIconLight,
  "regular": PersonSkiingIconRegular,
  "solid": PersonSkiingIconSolid,
  "thin": PersonSkiingIconThin,
};

export const PersonSkiingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiingVariants[variant as keyof typeof PersonSkiingVariants]
      ?? PersonSkiingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiingIcon instead. */
export { PersonSkiingIcon as PersonSkiing };

const PersonSkiingNordicVariants = {
  "light": PersonSkiingNordicIconLight,
  "regular": PersonSkiingNordicIconRegular,
  "solid": PersonSkiingNordicIconSolid,
  "thin": PersonSkiingNordicIconThin,
};

export const PersonSkiingNordicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSkiingNordicVariants[variant as keyof typeof PersonSkiingNordicVariants]
      ?? PersonSkiingNordicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSkiingNordicIcon instead. */
export { PersonSkiingNordicIcon as PersonSkiingNordic };

const PersonSleddingVariants = {
  "light": PersonSleddingIconLight,
  "regular": PersonSleddingIconRegular,
  "solid": PersonSleddingIconSolid,
  "thin": PersonSleddingIconThin,
};

export const PersonSleddingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSleddingVariants[variant as keyof typeof PersonSleddingVariants]
      ?? PersonSleddingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSleddingIcon instead. */
export { PersonSleddingIcon as PersonSledding };

const PersonSnowboardingVariants = {
  "light": PersonSnowboardingIconLight,
  "regular": PersonSnowboardingIconRegular,
  "solid": PersonSnowboardingIconSolid,
  "thin": PersonSnowboardingIconThin,
};

export const PersonSnowboardingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSnowboardingVariants[variant as keyof typeof PersonSnowboardingVariants]
      ?? PersonSnowboardingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSnowboardingIcon instead. */
export { PersonSnowboardingIcon as PersonSnowboarding };

const PersonSnowmobilingVariants = {
  "light": PersonSnowmobilingIconLight,
  "regular": PersonSnowmobilingIconRegular,
  "solid": PersonSnowmobilingIconSolid,
  "thin": PersonSnowmobilingIconThin,
};

export const PersonSnowmobilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSnowmobilingVariants[variant as keyof typeof PersonSnowmobilingVariants]
      ?? PersonSnowmobilingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSnowmobilingIcon instead. */
export { PersonSnowmobilingIcon as PersonSnowmobiling };

const PersonSoccerVariants = {
  "light": PersonSoccerIconLight,
  "regular": PersonSoccerIconRegular,
  "solid": PersonSoccerIconSolid,
  "thin": PersonSoccerIconThin,
};

export const PersonSoccerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSoccerVariants[variant as keyof typeof PersonSoccerVariants]
      ?? PersonSoccerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSoccerIcon instead. */
export { PersonSoccerIcon as PersonSoccer };

const PersonSwimmingVariants = {
  "light": PersonSwimmingIconLight,
  "regular": PersonSwimmingIconRegular,
  "solid": PersonSwimmingIconSolid,
  "thin": PersonSwimmingIconThin,
};

export const PersonSwimmingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingVariants[variant as keyof typeof PersonSwimmingVariants]
      ?? PersonSwimmingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingIcon instead. */
export { PersonSwimmingIcon as PersonSwimming };

const PersonSwimmingPoolVariants = {
  "light": PersonSwimmingPoolIconLight,
  "regular": PersonSwimmingPoolIconRegular,
  "solid": PersonSwimmingPoolIconSolid,
  "thin": PersonSwimmingPoolIconThin,
};

export const PersonSwimmingPoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingPoolVariants[variant as keyof typeof PersonSwimmingPoolVariants]
      ?? PersonSwimmingPoolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingPoolIcon instead. */
export { PersonSwimmingPoolIcon as PersonSwimmingPool };

const PersonSwimmingWaterVariants = {
  "light": PersonSwimmingWaterIconLight,
  "regular": PersonSwimmingWaterIconRegular,
  "solid": PersonSwimmingWaterIconSolid,
  "thin": PersonSwimmingWaterIconThin,
};

export const PersonSwimmingWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonSwimmingWaterVariants[variant as keyof typeof PersonSwimmingWaterVariants]
      ?? PersonSwimmingWaterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonSwimmingWaterIcon instead. */
export { PersonSwimmingWaterIcon as PersonSwimmingWater };

const PersonThroughWindowVariants = {
  "light": PersonThroughWindowIconLight,
  "regular": PersonThroughWindowIconRegular,
  "solid": PersonThroughWindowIconSolid,
  "thin": PersonThroughWindowIconThin,
};

export const PersonThroughWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonThroughWindowVariants[variant as keyof typeof PersonThroughWindowVariants]
      ?? PersonThroughWindowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonThroughWindowIcon instead. */
export { PersonThroughWindowIcon as PersonThroughWindow };

const PersonToDoorVariants = {
  "light": PersonToDoorIconLight,
  "regular": PersonToDoorIconRegular,
  "solid": PersonToDoorIconSolid,
  "thin": PersonToDoorIconThin,
};

export const PersonToDoorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonToDoorVariants[variant as keyof typeof PersonToDoorVariants]
      ?? PersonToDoorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonToDoorIcon instead. */
export { PersonToDoorIcon as PersonToDoor };

const PersonToPortalVariants = {
  "light": PersonToPortalIconLight,
  "regular": PersonToPortalIconRegular,
  "solid": PersonToPortalIconSolid,
  "thin": PersonToPortalIconThin,
};

export const PersonToPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonToPortalVariants[variant as keyof typeof PersonToPortalVariants]
      ?? PersonToPortalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonToPortalIcon instead. */
export { PersonToPortalIcon as PersonToPortal };

const PersonWalkingVariants = {
  "light": PersonWalkingIconLight,
  "regular": PersonWalkingIconRegular,
  "solid": PersonWalkingIconSolid,
  "thin": PersonWalkingIconThin,
};

export const PersonWalkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingVariants[variant as keyof typeof PersonWalkingVariants]
      ?? PersonWalkingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingIcon instead. */
export { PersonWalkingIcon as PersonWalking };

const PersonWalkingArrowLoopLeftVariants = {
  "light": PersonWalkingArrowLoopLeftIconLight,
  "regular": PersonWalkingArrowLoopLeftIconRegular,
  "solid": PersonWalkingArrowLoopLeftIconSolid,
  "thin": PersonWalkingArrowLoopLeftIconThin,
};

export const PersonWalkingArrowLoopLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingArrowLoopLeftVariants[variant as keyof typeof PersonWalkingArrowLoopLeftVariants]
      ?? PersonWalkingArrowLoopLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingArrowLoopLeftIcon instead. */
export { PersonWalkingArrowLoopLeftIcon as PersonWalkingArrowLoopLeft };

const PersonWalkingArrowRightVariants = {
  "light": PersonWalkingArrowRightIconLight,
  "regular": PersonWalkingArrowRightIconRegular,
  "solid": PersonWalkingArrowRightIconSolid,
  "thin": PersonWalkingArrowRightIconThin,
};

export const PersonWalkingArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingArrowRightVariants[variant as keyof typeof PersonWalkingArrowRightVariants]
      ?? PersonWalkingArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingArrowRightIcon instead. */
export { PersonWalkingArrowRightIcon as PersonWalkingArrowRight };

const PersonWalkingDashedLineArrowRightVariants = {
  "light": PersonWalkingDashedLineArrowRightIconLight,
  "regular": PersonWalkingDashedLineArrowRightIconRegular,
  "solid": PersonWalkingDashedLineArrowRightIconSolid,
  "thin": PersonWalkingDashedLineArrowRightIconThin,
};

export const PersonWalkingDashedLineArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingDashedLineArrowRightVariants[variant as keyof typeof PersonWalkingDashedLineArrowRightVariants]
      ?? PersonWalkingDashedLineArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingDashedLineArrowRightIcon instead. */
export { PersonWalkingDashedLineArrowRightIcon as PersonWalkingDashedLineArrowRight };

const PersonWalkingLuggageVariants = {
  "light": PersonWalkingLuggageIconLight,
  "regular": PersonWalkingLuggageIconRegular,
  "solid": PersonWalkingLuggageIconSolid,
  "thin": PersonWalkingLuggageIconThin,
};

export const PersonWalkingLuggageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWalkingLuggageVariants[variant as keyof typeof PersonWalkingLuggageVariants]
      ?? PersonWalkingLuggageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWalkingLuggageIcon instead. */
export { PersonWalkingLuggageIcon as PersonWalkingLuggage };

const PersonWaterArmsRaisedVariants = {
  "light": PersonWaterArmsRaisedIconLight,
  "regular": PersonWaterArmsRaisedIconRegular,
  "solid": PersonWaterArmsRaisedIconSolid,
  "thin": PersonWaterArmsRaisedIconThin,
};

export const PersonWaterArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWaterArmsRaisedVariants[variant as keyof typeof PersonWaterArmsRaisedVariants]
      ?? PersonWaterArmsRaisedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWaterArmsRaisedIcon instead. */
export { PersonWaterArmsRaisedIcon as PersonWaterArmsRaised };

const PersonWavingVariants = {
  "light": PersonWavingIconLight,
  "regular": PersonWavingIconRegular,
  "solid": PersonWavingIconSolid,
  "thin": PersonWavingIconThin,
};

export const PersonWavingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PersonWavingVariants[variant as keyof typeof PersonWavingVariants]
      ?? PersonWavingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PersonWavingIcon instead. */
export { PersonWavingIcon as PersonWaving };

const PeruvianSolesSignVariants = {
  "light": PeruvianSolesSignIconLight,
  "regular": PeruvianSolesSignIconRegular,
  "solid": PeruvianSolesSignIconSolid,
  "thin": PeruvianSolesSignIconThin,
};

export const PeruvianSolesSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PeruvianSolesSignVariants[variant as keyof typeof PeruvianSolesSignVariants]
      ?? PeruvianSolesSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PeruvianSolesSignIcon instead. */
export { PeruvianSolesSignIcon as PeruvianSolesSign };

const PesetaSignVariants = {
  "light": PesetaSignIconLight,
  "regular": PesetaSignIconRegular,
  "solid": PesetaSignIconSolid,
  "thin": PesetaSignIconThin,
};

export const PesetaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PesetaSignVariants[variant as keyof typeof PesetaSignVariants]
      ?? PesetaSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PesetaSignIcon instead. */
export { PesetaSignIcon as PesetaSign };

const PesoSignVariants = {
  "light": PesoSignIconLight,
  "regular": PesoSignIconRegular,
  "solid": PesoSignIconSolid,
  "thin": PesoSignIconThin,
};

export const PesoSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PesoSignVariants[variant as keyof typeof PesoSignVariants]
      ?? PesoSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PesoSignIcon instead. */
export { PesoSignIcon as PesoSign };

const PhoneVariants = {
  "light": PhoneIconLight,
  "regular": PhoneIconRegular,
  "solid": PhoneIconSolid,
  "thin": PhoneIconThin,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneAltVariants = {
  "light": PhoneAltIconLight,
  "regular": PhoneAltIconRegular,
  "solid": PhoneAltIconSolid,
  "thin": PhoneAltIconThin,
};

export const PhoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneAltVariants[variant as keyof typeof PhoneAltVariants]
      ?? PhoneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneAltIcon instead. */
export { PhoneAltIcon as PhoneAlt };

const PhoneArrowDownVariants = {
  "light": PhoneArrowDownIconLight,
  "regular": PhoneArrowDownIconRegular,
  "solid": PhoneArrowDownIconSolid,
  "thin": PhoneArrowDownIconThin,
};

export const PhoneArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowDownVariants[variant as keyof typeof PhoneArrowDownVariants]
      ?? PhoneArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowDownIcon instead. */
export { PhoneArrowDownIcon as PhoneArrowDown };

const PhoneArrowRightVariants = {
  "light": PhoneArrowRightIconLight,
  "regular": PhoneArrowRightIconRegular,
  "solid": PhoneArrowRightIconSolid,
  "thin": PhoneArrowRightIconThin,
};

export const PhoneArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowRightVariants[variant as keyof typeof PhoneArrowRightVariants]
      ?? PhoneArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowRightIcon instead. */
export { PhoneArrowRightIcon as PhoneArrowRight };

const PhoneArrowUpVariants = {
  "light": PhoneArrowUpIconLight,
  "regular": PhoneArrowUpIconRegular,
  "solid": PhoneArrowUpIconSolid,
  "thin": PhoneArrowUpIconThin,
};

export const PhoneArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowUpVariants[variant as keyof typeof PhoneArrowUpVariants]
      ?? PhoneArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowUpIcon instead. */
export { PhoneArrowUpIcon as PhoneArrowUp };

const PhoneConnectionVariants = {
  "light": PhoneConnectionIconLight,
  "regular": PhoneConnectionIconRegular,
  "solid": PhoneConnectionIconSolid,
  "thin": PhoneConnectionIconThin,
};

export const PhoneConnectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneConnectionVariants[variant as keyof typeof PhoneConnectionVariants]
      ?? PhoneConnectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneConnectionIcon instead. */
export { PhoneConnectionIcon as PhoneConnection };

const PhoneHangupVariants = {
  "light": PhoneHangupIconLight,
  "regular": PhoneHangupIconRegular,
  "solid": PhoneHangupIconSolid,
  "thin": PhoneHangupIconThin,
};

export const PhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneHangupVariants[variant as keyof typeof PhoneHangupVariants]
      ?? PhoneHangupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneHangupIcon instead. */
export { PhoneHangupIcon as PhoneHangup };

const PhoneIntercomVariants = {
  "light": PhoneIntercomIconLight,
  "regular": PhoneIntercomIconRegular,
  "solid": PhoneIntercomIconSolid,
  "thin": PhoneIntercomIconThin,
};

export const PhoneIntercomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneIntercomVariants[variant as keyof typeof PhoneIntercomVariants]
      ?? PhoneIntercomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIntercomIcon instead. */
export { PhoneIntercomIcon as PhoneIntercom };

const PhoneMissedVariants = {
  "light": PhoneMissedIconLight,
  "regular": PhoneMissedIconRegular,
  "solid": PhoneMissedIconSolid,
  "thin": PhoneMissedIconThin,
};

export const PhoneMissedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneMissedVariants[variant as keyof typeof PhoneMissedVariants]
      ?? PhoneMissedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneMissedIcon instead. */
export { PhoneMissedIcon as PhoneMissed };

const PhoneOfficeVariants = {
  "light": PhoneOfficeIconLight,
  "regular": PhoneOfficeIconRegular,
  "solid": PhoneOfficeIconSolid,
  "thin": PhoneOfficeIconThin,
};

export const PhoneOfficeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneOfficeVariants[variant as keyof typeof PhoneOfficeVariants]
      ?? PhoneOfficeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneOfficeIcon instead. */
export { PhoneOfficeIcon as PhoneOffice };

const PhonePlusVariants = {
  "light": PhonePlusIconLight,
  "regular": PhonePlusIconRegular,
  "solid": PhonePlusIconSolid,
  "thin": PhonePlusIconThin,
};

export const PhonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhonePlusVariants[variant as keyof typeof PhonePlusVariants]
      ?? PhonePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhonePlusIcon instead. */
export { PhonePlusIcon as PhonePlus };

const PhoneRotaryVariants = {
  "light": PhoneRotaryIconLight,
  "regular": PhoneRotaryIconRegular,
  "solid": PhoneRotaryIconSolid,
  "thin": PhoneRotaryIconThin,
};

export const PhoneRotaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneRotaryVariants[variant as keyof typeof PhoneRotaryVariants]
      ?? PhoneRotaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneRotaryIcon instead. */
export { PhoneRotaryIcon as PhoneRotary };

const PhoneSlashVariants = {
  "light": PhoneSlashIconLight,
  "regular": PhoneSlashIconRegular,
  "solid": PhoneSlashIconSolid,
  "thin": PhoneSlashIconThin,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PhoneSquareVariants = {
  "light": PhoneSquareIconLight,
  "regular": PhoneSquareIconRegular,
  "solid": PhoneSquareIconSolid,
  "thin": PhoneSquareIconThin,
};

export const PhoneSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareVariants[variant as keyof typeof PhoneSquareVariants]
      ?? PhoneSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareIcon instead. */
export { PhoneSquareIcon as PhoneSquare };

const PhoneSquareAltVariants = {
  "light": PhoneSquareAltIconLight,
  "regular": PhoneSquareAltIconRegular,
  "solid": PhoneSquareAltIconSolid,
  "thin": PhoneSquareAltIconThin,
};

export const PhoneSquareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareAltVariants[variant as keyof typeof PhoneSquareAltVariants]
      ?? PhoneSquareAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareAltIcon instead. */
export { PhoneSquareAltIcon as PhoneSquareAlt };

const PhoneSquareDownVariants = {
  "light": PhoneSquareDownIconLight,
  "regular": PhoneSquareDownIconRegular,
  "solid": PhoneSquareDownIconSolid,
  "thin": PhoneSquareDownIconThin,
};

export const PhoneSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSquareDownVariants[variant as keyof typeof PhoneSquareDownVariants]
      ?? PhoneSquareDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSquareDownIcon instead. */
export { PhoneSquareDownIcon as PhoneSquareDown };

const PhoneVolumeVariants = {
  "light": PhoneVolumeIconLight,
  "regular": PhoneVolumeIconRegular,
  "solid": PhoneVolumeIconSolid,
  "thin": PhoneVolumeIconThin,
};

export const PhoneVolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVolumeVariants[variant as keyof typeof PhoneVolumeVariants]
      ?? PhoneVolumeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneVolumeIcon instead. */
export { PhoneVolumeIcon as PhoneVolume };

const PhoneWaveformVariants = {
  "light": PhoneWaveformIconLight,
  "regular": PhoneWaveformIconRegular,
  "solid": PhoneWaveformIconSolid,
  "thin": PhoneWaveformIconThin,
};

export const PhoneWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneWaveformVariants[variant as keyof typeof PhoneWaveformVariants]
      ?? PhoneWaveformVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneWaveformIcon instead. */
export { PhoneWaveformIcon as PhoneWaveform };

const PhoneXmarkVariants = {
  "light": PhoneXmarkIconLight,
  "regular": PhoneXmarkIconRegular,
  "solid": PhoneXmarkIconSolid,
  "thin": PhoneXmarkIconThin,
};

export const PhoneXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneXmarkVariants[variant as keyof typeof PhoneXmarkVariants]
      ?? PhoneXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneXmarkIcon instead. */
export { PhoneXmarkIcon as PhoneXmark };

const PhotoFilmVariants = {
  "light": PhotoFilmIconLight,
  "regular": PhotoFilmIconRegular,
  "solid": PhotoFilmIconSolid,
  "thin": PhotoFilmIconThin,
};

export const PhotoFilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhotoFilmVariants[variant as keyof typeof PhotoFilmVariants]
      ?? PhotoFilmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhotoFilmIcon instead. */
export { PhotoFilmIcon as PhotoFilm };

const PhotoFilmMusicVariants = {
  "light": PhotoFilmMusicIconLight,
  "regular": PhotoFilmMusicIconRegular,
  "solid": PhotoFilmMusicIconSolid,
  "thin": PhotoFilmMusicIconThin,
};

export const PhotoFilmMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhotoFilmMusicVariants[variant as keyof typeof PhotoFilmMusicVariants]
      ?? PhotoFilmMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhotoFilmMusicIcon instead. */
export { PhotoFilmMusicIcon as PhotoFilmMusic };

const PiVariants = {
  "light": PiIconLight,
  "regular": PiIconRegular,
  "solid": PiIconSolid,
  "thin": PiIconThin,
};

export const PiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiVariants[variant as keyof typeof PiVariants]
      ?? PiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiIcon instead. */
export { PiIcon as Pi };

const PianoVariants = {
  "light": PianoIconLight,
  "regular": PianoIconRegular,
  "solid": PianoIconSolid,
  "thin": PianoIconThin,
};

export const PianoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PianoVariants[variant as keyof typeof PianoVariants]
      ?? PianoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PianoIcon instead. */
export { PianoIcon as Piano };

const PianoKeyboardVariants = {
  "light": PianoKeyboardIconLight,
  "regular": PianoKeyboardIconRegular,
  "solid": PianoKeyboardIconSolid,
  "thin": PianoKeyboardIconThin,
};

export const PianoKeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PianoKeyboardVariants[variant as keyof typeof PianoKeyboardVariants]
      ?? PianoKeyboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PianoKeyboardIcon instead. */
export { PianoKeyboardIcon as PianoKeyboard };

const PickaxeVariants = {
  "light": PickaxeIconLight,
  "regular": PickaxeIconRegular,
  "solid": PickaxeIconSolid,
  "thin": PickaxeIconThin,
};

export const PickaxeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PickaxeVariants[variant as keyof typeof PickaxeVariants]
      ?? PickaxeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PickaxeIcon instead. */
export { PickaxeIcon as Pickaxe };

const PickleballVariants = {
  "light": PickleballIconLight,
  "regular": PickleballIconRegular,
  "solid": PickleballIconSolid,
  "thin": PickleballIconThin,
};

export const PickleballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PickleballVariants[variant as keyof typeof PickleballVariants]
      ?? PickleballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PickleballIcon instead. */
export { PickleballIcon as Pickleball };

const PictureInPictureVariants = {
  "light": PictureInPictureIconLight,
  "regular": PictureInPictureIconRegular,
  "solid": PictureInPictureIconSolid,
  "thin": PictureInPictureIconThin,
};

export const PictureInPictureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PictureInPictureVariants[variant as keyof typeof PictureInPictureVariants]
      ?? PictureInPictureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PictureInPictureIcon instead. */
export { PictureInPictureIcon as PictureInPicture };

const PieVariants = {
  "light": PieIconLight,
  "regular": PieIconRegular,
  "solid": PieIconSolid,
  "thin": PieIconThin,
};

export const PieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PieVariants[variant as keyof typeof PieVariants]
      ?? PieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PieIcon instead. */
export { PieIcon as Pie };

const PigVariants = {
  "light": PigIconLight,
  "regular": PigIconRegular,
  "solid": PigIconSolid,
  "thin": PigIconThin,
};

export const PigIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PigVariants[variant as keyof typeof PigVariants]
      ?? PigVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PigIcon instead. */
export { PigIcon as Pig };

const PiggyBankVariants = {
  "light": PiggyBankIconLight,
  "regular": PiggyBankIconRegular,
  "solid": PiggyBankIconSolid,
  "thin": PiggyBankIconThin,
};

export const PiggyBankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiggyBankVariants[variant as keyof typeof PiggyBankVariants]
      ?? PiggyBankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiggyBankIcon instead. */
export { PiggyBankIcon as PiggyBank };

const PillsVariants = {
  "light": PillsIconLight,
  "regular": PillsIconRegular,
  "solid": PillsIconSolid,
  "thin": PillsIconThin,
};

export const PillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PillsVariants[variant as keyof typeof PillsVariants]
      ?? PillsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PillsIcon instead. */
export { PillsIcon as Pills };

const PinataVariants = {
  "light": PinataIconLight,
  "regular": PinataIconRegular,
  "solid": PinataIconSolid,
  "thin": PinataIconThin,
};

export const PinataIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PinataVariants[variant as keyof typeof PinataVariants]
      ?? PinataVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PinataIcon instead. */
export { PinataIcon as Pinata };

const PinballVariants = {
  "light": PinballIconLight,
  "regular": PinballIconRegular,
  "solid": PinballIconSolid,
  "thin": PinballIconThin,
};

export const PinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PinballVariants[variant as keyof typeof PinballVariants]
      ?? PinballVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PinballIcon instead. */
export { PinballIcon as Pinball };

const PineappleVariants = {
  "light": PineappleIconLight,
  "regular": PineappleIconRegular,
  "solid": PineappleIconSolid,
  "thin": PineappleIconThin,
};

export const PineappleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PineappleVariants[variant as keyof typeof PineappleVariants]
      ?? PineappleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PineappleIcon instead. */
export { PineappleIcon as Pineapple };

const PingPongPaddleBallVariants = {
  "light": PingPongPaddleBallIconLight,
  "regular": PingPongPaddleBallIconRegular,
  "solid": PingPongPaddleBallIconSolid,
  "thin": PingPongPaddleBallIconThin,
};

export const PingPongPaddleBallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PingPongPaddleBallVariants[variant as keyof typeof PingPongPaddleBallVariants]
      ?? PingPongPaddleBallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PingPongPaddleBallIcon instead. */
export { PingPongPaddleBallIcon as PingPongPaddleBall };

const PipeVariants = {
  "light": PipeIconLight,
  "regular": PipeIconRegular,
  "solid": PipeIconSolid,
  "thin": PipeIconThin,
};

export const PipeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeVariants[variant as keyof typeof PipeVariants]
      ?? PipeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeIcon instead. */
export { PipeIcon as Pipe };

const PipeCircleCheckVariants = {
  "light": PipeCircleCheckIconLight,
  "regular": PipeCircleCheckIconRegular,
  "solid": PipeCircleCheckIconSolid,
  "thin": PipeCircleCheckIconThin,
};

export const PipeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeCircleCheckVariants[variant as keyof typeof PipeCircleCheckVariants]
      ?? PipeCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeCircleCheckIcon instead. */
export { PipeCircleCheckIcon as PipeCircleCheck };

const PipeCollarVariants = {
  "light": PipeCollarIconLight,
  "regular": PipeCollarIconRegular,
  "solid": PipeCollarIconSolid,
  "thin": PipeCollarIconThin,
};

export const PipeCollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeCollarVariants[variant as keyof typeof PipeCollarVariants]
      ?? PipeCollarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeCollarIcon instead. */
export { PipeCollarIcon as PipeCollar };

const PipeSectionVariants = {
  "light": PipeSectionIconLight,
  "regular": PipeSectionIconRegular,
  "solid": PipeSectionIconSolid,
  "thin": PipeSectionIconThin,
};

export const PipeSectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeSectionVariants[variant as keyof typeof PipeSectionVariants]
      ?? PipeSectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeSectionIcon instead. */
export { PipeSectionIcon as PipeSection };

const PipeSmokingVariants = {
  "light": PipeSmokingIconLight,
  "regular": PipeSmokingIconRegular,
  "solid": PipeSmokingIconSolid,
  "thin": PipeSmokingIconThin,
};

export const PipeSmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeSmokingVariants[variant as keyof typeof PipeSmokingVariants]
      ?? PipeSmokingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeSmokingIcon instead. */
export { PipeSmokingIcon as PipeSmoking };

const PipeValveVariants = {
  "light": PipeValveIconLight,
  "regular": PipeValveIconRegular,
  "solid": PipeValveIconSolid,
  "thin": PipeValveIconThin,
};

export const PipeValveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PipeValveVariants[variant as keyof typeof PipeValveVariants]
      ?? PipeValveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PipeValveIcon instead. */
export { PipeValveIcon as PipeValve };

const PiscesVariants = {
  "light": PiscesIconLight,
  "regular": PiscesIconRegular,
  "solid": PiscesIconSolid,
  "thin": PiscesIconThin,
};

export const PiscesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PiscesVariants[variant as keyof typeof PiscesVariants]
      ?? PiscesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PiscesIcon instead. */
export { PiscesIcon as Pisces };

const PizzaVariants = {
  "light": PizzaIconLight,
  "regular": PizzaIconRegular,
  "solid": PizzaIconSolid,
  "thin": PizzaIconThin,
};

export const PizzaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PizzaVariants[variant as keyof typeof PizzaVariants]
      ?? PizzaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PizzaIcon instead. */
export { PizzaIcon as Pizza };

const PizzaSliceVariants = {
  "light": PizzaSliceIconLight,
  "regular": PizzaSliceIconRegular,
  "solid": PizzaSliceIconSolid,
  "thin": PizzaSliceIconThin,
};

export const PizzaSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PizzaSliceVariants[variant as keyof typeof PizzaSliceVariants]
      ?? PizzaSliceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PizzaSliceIcon instead. */
export { PizzaSliceIcon as PizzaSlice };

const PlaceOfWorshipVariants = {
  "light": PlaceOfWorshipIconLight,
  "regular": PlaceOfWorshipIconRegular,
  "solid": PlaceOfWorshipIconSolid,
  "thin": PlaceOfWorshipIconThin,
};

export const PlaceOfWorshipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaceOfWorshipVariants[variant as keyof typeof PlaceOfWorshipVariants]
      ?? PlaceOfWorshipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaceOfWorshipIcon instead. */
export { PlaceOfWorshipIcon as PlaceOfWorship };

const PlaneVariants = {
  "light": PlaneIconLight,
  "regular": PlaneIconRegular,
  "solid": PlaneIconSolid,
  "thin": PlaneIconThin,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlaneAltVariants = {
  "light": PlaneAltIconLight,
  "regular": PlaneAltIconRegular,
  "solid": PlaneAltIconSolid,
  "thin": PlaneAltIconThin,
};

export const PlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneAltVariants[variant as keyof typeof PlaneAltVariants]
      ?? PlaneAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneAltIcon instead. */
export { PlaneAltIcon as PlaneAlt };

const PlaneArrivalVariants = {
  "light": PlaneArrivalIconLight,
  "regular": PlaneArrivalIconRegular,
  "solid": PlaneArrivalIconSolid,
  "thin": PlaneArrivalIconThin,
};

export const PlaneArrivalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneArrivalVariants[variant as keyof typeof PlaneArrivalVariants]
      ?? PlaneArrivalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneArrivalIcon instead. */
export { PlaneArrivalIcon as PlaneArrival };

const PlaneCircleCheckVariants = {
  "light": PlaneCircleCheckIconLight,
  "regular": PlaneCircleCheckIconRegular,
  "solid": PlaneCircleCheckIconSolid,
  "thin": PlaneCircleCheckIconThin,
};

export const PlaneCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleCheckVariants[variant as keyof typeof PlaneCircleCheckVariants]
      ?? PlaneCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleCheckIcon instead. */
export { PlaneCircleCheckIcon as PlaneCircleCheck };

const PlaneCircleExclamationVariants = {
  "light": PlaneCircleExclamationIconLight,
  "regular": PlaneCircleExclamationIconRegular,
  "solid": PlaneCircleExclamationIconSolid,
  "thin": PlaneCircleExclamationIconThin,
};

export const PlaneCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleExclamationVariants[variant as keyof typeof PlaneCircleExclamationVariants]
      ?? PlaneCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleExclamationIcon instead. */
export { PlaneCircleExclamationIcon as PlaneCircleExclamation };

const PlaneCircleXmarkVariants = {
  "light": PlaneCircleXmarkIconLight,
  "regular": PlaneCircleXmarkIconRegular,
  "solid": PlaneCircleXmarkIconSolid,
  "thin": PlaneCircleXmarkIconThin,
};

export const PlaneCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneCircleXmarkVariants[variant as keyof typeof PlaneCircleXmarkVariants]
      ?? PlaneCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneCircleXmarkIcon instead. */
export { PlaneCircleXmarkIcon as PlaneCircleXmark };

const PlaneDepartureVariants = {
  "light": PlaneDepartureIconLight,
  "regular": PlaneDepartureIconRegular,
  "solid": PlaneDepartureIconSolid,
  "thin": PlaneDepartureIconThin,
};

export const PlaneDepartureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneDepartureVariants[variant as keyof typeof PlaneDepartureVariants]
      ?? PlaneDepartureVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneDepartureIcon instead. */
export { PlaneDepartureIcon as PlaneDeparture };

const PlaneFlyingVariants = {
  "light": PlaneFlyingIconLight,
  "regular": PlaneFlyingIconRegular,
  "solid": PlaneFlyingIconSolid,
  "thin": PlaneFlyingIconThin,
};

export const PlaneFlyingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneFlyingVariants[variant as keyof typeof PlaneFlyingVariants]
      ?? PlaneFlyingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneFlyingIcon instead. */
export { PlaneFlyingIcon as PlaneFlying };

const PlaneLandingGearVariants = {
  "light": PlaneLandingGearIconLight,
  "regular": PlaneLandingGearIconRegular,
  "solid": PlaneLandingGearIconSolid,
  "thin": PlaneLandingGearIconThin,
};

export const PlaneLandingGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneLandingGearVariants[variant as keyof typeof PlaneLandingGearVariants]
      ?? PlaneLandingGearVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneLandingGearIcon instead. */
export { PlaneLandingGearIcon as PlaneLandingGear };

const PlaneLockVariants = {
  "light": PlaneLockIconLight,
  "regular": PlaneLockIconRegular,
  "solid": PlaneLockIconSolid,
  "thin": PlaneLockIconThin,
};

export const PlaneLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneLockVariants[variant as keyof typeof PlaneLockVariants]
      ?? PlaneLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneLockIcon instead. */
export { PlaneLockIcon as PlaneLock };

const PlanePropVariants = {
  "light": PlanePropIconLight,
  "regular": PlanePropIconRegular,
  "solid": PlanePropIconSolid,
  "thin": PlanePropIconThin,
};

export const PlanePropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanePropVariants[variant as keyof typeof PlanePropVariants]
      ?? PlanePropVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanePropIcon instead. */
export { PlanePropIcon as PlaneProp };

const PlaneSlashVariants = {
  "light": PlaneSlashIconLight,
  "regular": PlaneSlashIconRegular,
  "solid": PlaneSlashIconSolid,
  "thin": PlaneSlashIconThin,
};

export const PlaneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneSlashVariants[variant as keyof typeof PlaneSlashVariants]
      ?? PlaneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneSlashIcon instead. */
export { PlaneSlashIcon as PlaneSlash };

const PlaneTailVariants = {
  "light": PlaneTailIconLight,
  "regular": PlaneTailIconRegular,
  "solid": PlaneTailIconSolid,
  "thin": PlaneTailIconThin,
};

export const PlaneTailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneTailVariants[variant as keyof typeof PlaneTailVariants]
      ?? PlaneTailVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneTailIcon instead. */
export { PlaneTailIcon as PlaneTail };

const PlaneUpVariants = {
  "light": PlaneUpIconLight,
  "regular": PlaneUpIconRegular,
  "solid": PlaneUpIconSolid,
  "thin": PlaneUpIconThin,
};

export const PlaneUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpVariants[variant as keyof typeof PlaneUpVariants]
      ?? PlaneUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpIcon instead. */
export { PlaneUpIcon as PlaneUp };

const PlaneUpSlashVariants = {
  "light": PlaneUpSlashIconLight,
  "regular": PlaneUpSlashIconRegular,
  "solid": PlaneUpSlashIconSolid,
  "thin": PlaneUpSlashIconThin,
};

export const PlaneUpSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpSlashVariants[variant as keyof typeof PlaneUpSlashVariants]
      ?? PlaneUpSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpSlashIcon instead. */
export { PlaneUpSlashIcon as PlaneUpSlash };

const PlanetMoonVariants = {
  "light": PlanetMoonIconLight,
  "regular": PlanetMoonIconRegular,
  "solid": PlanetMoonIconSolid,
  "thin": PlanetMoonIconThin,
};

export const PlanetMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanetMoonVariants[variant as keyof typeof PlanetMoonVariants]
      ?? PlanetMoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanetMoonIcon instead. */
export { PlanetMoonIcon as PlanetMoon };

const PlanetRingedVariants = {
  "light": PlanetRingedIconLight,
  "regular": PlanetRingedIconRegular,
  "solid": PlanetRingedIconSolid,
  "thin": PlanetRingedIconThin,
};

export const PlanetRingedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlanetRingedVariants[variant as keyof typeof PlanetRingedVariants]
      ?? PlanetRingedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlanetRingedIcon instead. */
export { PlanetRingedIcon as PlanetRinged };

const PlantWiltVariants = {
  "light": PlantWiltIconLight,
  "regular": PlantWiltIconRegular,
  "solid": PlantWiltIconSolid,
  "thin": PlantWiltIconThin,
};

export const PlantWiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlantWiltVariants[variant as keyof typeof PlantWiltVariants]
      ?? PlantWiltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlantWiltIcon instead. */
export { PlantWiltIcon as PlantWilt };

const PlateUtensilsVariants = {
  "light": PlateUtensilsIconLight,
  "regular": PlateUtensilsIconRegular,
  "solid": PlateUtensilsIconSolid,
  "thin": PlateUtensilsIconThin,
};

export const PlateUtensilsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlateUtensilsVariants[variant as keyof typeof PlateUtensilsVariants]
      ?? PlateUtensilsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlateUtensilsIcon instead. */
export { PlateUtensilsIcon as PlateUtensils };

const PlateWheatVariants = {
  "light": PlateWheatIconLight,
  "regular": PlateWheatIconRegular,
  "solid": PlateWheatIconSolid,
  "thin": PlateWheatIconThin,
};

export const PlateWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlateWheatVariants[variant as keyof typeof PlateWheatVariants]
      ?? PlateWheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlateWheatIcon instead. */
export { PlateWheatIcon as PlateWheat };

const PlayVariants = {
  "light": PlayIconLight,
  "regular": PlayIconRegular,
  "solid": PlayIconSolid,
  "thin": PlayIconThin,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayFlipVariants = {
  "light": PlayFlipIconLight,
  "regular": PlayFlipIconRegular,
  "solid": PlayFlipIconSolid,
  "thin": PlayFlipIconThin,
};

export const PlayFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayFlipVariants[variant as keyof typeof PlayFlipVariants]
      ?? PlayFlipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayFlipIcon instead. */
export { PlayFlipIcon as PlayFlip };

const PlayPauseVariants = {
  "light": PlayPauseIconLight,
  "regular": PlayPauseIconRegular,
  "solid": PlayPauseIconSolid,
  "thin": PlayPauseIconThin,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PlugVariants = {
  "light": PlugIconLight,
  "regular": PlugIconRegular,
  "solid": PlugIconSolid,
  "thin": PlugIconThin,
};

export const PlugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugVariants[variant as keyof typeof PlugVariants]
      ?? PlugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugIcon instead. */
export { PlugIcon as Plug };

const PlugCircleBoltVariants = {
  "light": PlugCircleBoltIconLight,
  "regular": PlugCircleBoltIconRegular,
  "solid": PlugCircleBoltIconSolid,
  "thin": PlugCircleBoltIconThin,
};

export const PlugCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleBoltVariants[variant as keyof typeof PlugCircleBoltVariants]
      ?? PlugCircleBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleBoltIcon instead. */
export { PlugCircleBoltIcon as PlugCircleBolt };

const PlugCircleCheckVariants = {
  "light": PlugCircleCheckIconLight,
  "regular": PlugCircleCheckIconRegular,
  "solid": PlugCircleCheckIconSolid,
  "thin": PlugCircleCheckIconThin,
};

export const PlugCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleCheckVariants[variant as keyof typeof PlugCircleCheckVariants]
      ?? PlugCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleCheckIcon instead. */
export { PlugCircleCheckIcon as PlugCircleCheck };

const PlugCircleExclamationVariants = {
  "light": PlugCircleExclamationIconLight,
  "regular": PlugCircleExclamationIconRegular,
  "solid": PlugCircleExclamationIconSolid,
  "thin": PlugCircleExclamationIconThin,
};

export const PlugCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleExclamationVariants[variant as keyof typeof PlugCircleExclamationVariants]
      ?? PlugCircleExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleExclamationIcon instead. */
export { PlugCircleExclamationIcon as PlugCircleExclamation };

const PlugCircleMinusVariants = {
  "light": PlugCircleMinusIconLight,
  "regular": PlugCircleMinusIconRegular,
  "solid": PlugCircleMinusIconSolid,
  "thin": PlugCircleMinusIconThin,
};

export const PlugCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleMinusVariants[variant as keyof typeof PlugCircleMinusVariants]
      ?? PlugCircleMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleMinusIcon instead. */
export { PlugCircleMinusIcon as PlugCircleMinus };

const PlugCirclePlusVariants = {
  "light": PlugCirclePlusIconLight,
  "regular": PlugCirclePlusIconRegular,
  "solid": PlugCirclePlusIconSolid,
  "thin": PlugCirclePlusIconThin,
};

export const PlugCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCirclePlusVariants[variant as keyof typeof PlugCirclePlusVariants]
      ?? PlugCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCirclePlusIcon instead. */
export { PlugCirclePlusIcon as PlugCirclePlus };

const PlugCircleXmarkVariants = {
  "light": PlugCircleXmarkIconLight,
  "regular": PlugCircleXmarkIconRegular,
  "solid": PlugCircleXmarkIconSolid,
  "thin": PlugCircleXmarkIconThin,
};

export const PlugCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlugCircleXmarkVariants[variant as keyof typeof PlugCircleXmarkVariants]
      ?? PlugCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlugCircleXmarkIcon instead. */
export { PlugCircleXmarkIcon as PlugCircleXmark };

const PlusLargeVariants = {
  "light": PlusLargeIconLight,
  "regular": PlusLargeIconRegular,
  "solid": PlusLargeIconSolid,
  "thin": PlusLargeIconThin,
};

export const PlusLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusLargeVariants[variant as keyof typeof PlusLargeVariants]
      ?? PlusLargeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusLargeIcon instead. */
export { PlusLargeIcon as PlusLarge };

const PlusMinusVariants = {
  "light": PlusMinusIconLight,
  "regular": PlusMinusIconRegular,
  "solid": PlusMinusIconSolid,
  "thin": PlusMinusIconThin,
};

export const PlusMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusMinusVariants[variant as keyof typeof PlusMinusVariants]
      ?? PlusMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusMinusIcon instead. */
export { PlusMinusIcon as PlusMinus };

const PlusSquareVariants = {
  "light": PlusSquareIconLight,
  "regular": PlusSquareIconRegular,
  "solid": PlusSquareIconSolid,
  "thin": PlusSquareIconThin,
};

export const PlusSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlusSquareVariants[variant as keyof typeof PlusSquareVariants]
      ?? PlusSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlusSquareIcon instead. */
export { PlusSquareIcon as PlusSquare };

const PodcastVariants = {
  "light": PodcastIconLight,
  "regular": PodcastIconRegular,
  "solid": PodcastIconSolid,
  "thin": PodcastIconThin,
};

export const PodcastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodcastVariants[variant as keyof typeof PodcastVariants]
      ?? PodcastVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodcastIcon instead. */
export { PodcastIcon as Podcast };

const PodiumVariants = {
  "light": PodiumIconLight,
  "regular": PodiumIconRegular,
  "solid": PodiumIconSolid,
  "thin": PodiumIconThin,
};

export const PodiumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodiumVariants[variant as keyof typeof PodiumVariants]
      ?? PodiumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodiumIcon instead. */
export { PodiumIcon as Podium };

const PodiumStarVariants = {
  "light": PodiumStarIconLight,
  "regular": PodiumStarIconRegular,
  "solid": PodiumStarIconSolid,
  "thin": PodiumStarIconThin,
};

export const PodiumStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PodiumStarVariants[variant as keyof typeof PodiumStarVariants]
      ?? PodiumStarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PodiumStarIcon instead. */
export { PodiumStarIcon as PodiumStar };

const PokerChipVariants = {
  "light": PokerChipIconLight,
  "regular": PokerChipIconRegular,
  "solid": PokerChipIconSolid,
  "thin": PokerChipIconThin,
};

export const PokerChipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PokerChipVariants[variant as keyof typeof PokerChipVariants]
      ?? PokerChipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PokerChipIcon instead. */
export { PokerChipIcon as PokerChip };

const PoliceBoxVariants = {
  "light": PoliceBoxIconLight,
  "regular": PoliceBoxIconRegular,
  "solid": PoliceBoxIconSolid,
  "thin": PoliceBoxIconThin,
};

export const PoliceBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoliceBoxVariants[variant as keyof typeof PoliceBoxVariants]
      ?? PoliceBoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoliceBoxIcon instead. */
export { PoliceBoxIcon as PoliceBox };

const PolishZlotySignVariants = {
  "light": PolishZlotySignIconLight,
  "regular": PolishZlotySignIconRegular,
  "solid": PolishZlotySignIconSolid,
  "thin": PolishZlotySignIconThin,
};

export const PolishZlotySignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PolishZlotySignVariants[variant as keyof typeof PolishZlotySignVariants]
      ?? PolishZlotySignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PolishZlotySignIcon instead. */
export { PolishZlotySignIcon as PolishZlotySign };

const PollVariants = {
  "light": PollIconLight,
  "regular": PollIconRegular,
  "solid": PollIconSolid,
  "thin": PollIconThin,
};

export const PollIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollVariants[variant as keyof typeof PollVariants]
      ?? PollVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollIcon instead. */
export { PollIcon as Poll };

const PollHVariants = {
  "light": PollHIconLight,
  "regular": PollHIconRegular,
  "solid": PollHIconSolid,
  "thin": PollHIconThin,
};

export const PollHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollHVariants[variant as keyof typeof PollHVariants]
      ?? PollHVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollHIcon instead. */
export { PollHIcon as PollH };

const PollPeopleVariants = {
  "light": PollPeopleIconLight,
  "regular": PollPeopleIconRegular,
  "solid": PollPeopleIconSolid,
  "thin": PollPeopleIconThin,
};

export const PollPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PollPeopleVariants[variant as keyof typeof PollPeopleVariants]
      ?? PollPeopleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PollPeopleIcon instead. */
export { PollPeopleIcon as PollPeople };

const PompebledVariants = {
  "light": PompebledIconLight,
  "regular": PompebledIconRegular,
  "solid": PompebledIconSolid,
  "thin": PompebledIconThin,
};

export const PompebledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PompebledVariants[variant as keyof typeof PompebledVariants]
      ?? PompebledVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PompebledIcon instead. */
export { PompebledIcon as Pompebled };

const PooVariants = {
  "light": PooIconLight,
  "regular": PooIconRegular,
  "solid": PooIconSolid,
  "thin": PooIconThin,
};

export const PooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PooVariants[variant as keyof typeof PooVariants]
      ?? PooVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PooIcon instead. */
export { PooIcon as Poo };

const PooBoltVariants = {
  "light": PooBoltIconLight,
  "regular": PooBoltIconRegular,
  "solid": PooBoltIconSolid,
  "thin": PooBoltIconThin,
};

export const PooBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PooBoltVariants[variant as keyof typeof PooBoltVariants]
      ?? PooBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PooBoltIcon instead. */
export { PooBoltIcon as PooBolt };

const Pool8BallVariants = {
  "light": Pool8BallIconLight,
  "regular": Pool8BallIconRegular,
  "solid": Pool8BallIconSolid,
  "thin": Pool8BallIconThin,
};

export const Pool8BallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Pool8BallVariants[variant as keyof typeof Pool8BallVariants]
      ?? Pool8BallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Pool8BallIcon instead. */
export { Pool8BallIcon as Pool8Ball };

const PoopVariants = {
  "light": PoopIconLight,
  "regular": PoopIconRegular,
  "solid": PoopIconSolid,
  "thin": PoopIconThin,
};

export const PoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoopVariants[variant as keyof typeof PoopVariants]
      ?? PoopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoopIcon instead. */
export { PoopIcon as Poop };

const PopcornVariants = {
  "light": PopcornIconLight,
  "regular": PopcornIconRegular,
  "solid": PopcornIconSolid,
  "thin": PopcornIconThin,
};

export const PopcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PopcornVariants[variant as keyof typeof PopcornVariants]
      ?? PopcornVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PopcornIcon instead. */
export { PopcornIcon as Popcorn };

const PopsicleVariants = {
  "light": PopsicleIconLight,
  "regular": PopsicleIconRegular,
  "solid": PopsicleIconSolid,
  "thin": PopsicleIconThin,
};

export const PopsicleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PopsicleVariants[variant as keyof typeof PopsicleVariants]
      ?? PopsicleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PopsicleIcon instead. */
export { PopsicleIcon as Popsicle };

const PostageStampVariants = {
  "light": PostageStampIconLight,
  "regular": PostageStampIconRegular,
  "solid": PostageStampIconSolid,
  "thin": PostageStampIconThin,
};

export const PostageStampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PostageStampVariants[variant as keyof typeof PostageStampVariants]
      ?? PostageStampVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PostageStampIcon instead. */
export { PostageStampIcon as PostageStamp };

const PotFoodVariants = {
  "light": PotFoodIconLight,
  "regular": PotFoodIconRegular,
  "solid": PotFoodIconSolid,
  "thin": PotFoodIconThin,
};

export const PotFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PotFoodVariants[variant as keyof typeof PotFoodVariants]
      ?? PotFoodVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PotFoodIcon instead. */
export { PotFoodIcon as PotFood };

const PotatoVariants = {
  "light": PotatoIconLight,
  "regular": PotatoIconRegular,
  "solid": PotatoIconSolid,
  "thin": PotatoIconThin,
};

export const PotatoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PotatoVariants[variant as keyof typeof PotatoVariants]
      ?? PotatoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PotatoIcon instead. */
export { PotatoIcon as Potato };

const PowerOffVariants = {
  "light": PowerOffIconLight,
  "regular": PowerOffIconRegular,
  "solid": PowerOffIconSolid,
  "thin": PowerOffIconThin,
};

export const PowerOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PowerOffVariants[variant as keyof typeof PowerOffVariants]
      ?? PowerOffVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PowerOffIcon instead. */
export { PowerOffIcon as PowerOff };

const PrescriptionVariants = {
  "light": PrescriptionIconLight,
  "regular": PrescriptionIconRegular,
  "solid": PrescriptionIconSolid,
  "thin": PrescriptionIconThin,
};

export const PrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionVariants[variant as keyof typeof PrescriptionVariants]
      ?? PrescriptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionIcon instead. */
export { PrescriptionIcon as Prescription };

const PrescriptionBottleVariants = {
  "light": PrescriptionBottleIconLight,
  "regular": PrescriptionBottleIconRegular,
  "solid": PrescriptionBottleIconSolid,
  "thin": PrescriptionBottleIconThin,
};

export const PrescriptionBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottleVariants[variant as keyof typeof PrescriptionBottleVariants]
      ?? PrescriptionBottleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottleIcon instead. */
export { PrescriptionBottleIcon as PrescriptionBottle };

const PrescriptionBottleAltVariants = {
  "light": PrescriptionBottleAltIconLight,
  "regular": PrescriptionBottleAltIconRegular,
  "solid": PrescriptionBottleAltIconSolid,
  "thin": PrescriptionBottleAltIconThin,
};

export const PrescriptionBottleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottleAltVariants[variant as keyof typeof PrescriptionBottleAltVariants]
      ?? PrescriptionBottleAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottleAltIcon instead. */
export { PrescriptionBottleAltIcon as PrescriptionBottleAlt };

const PrescriptionBottlePillVariants = {
  "light": PrescriptionBottlePillIconLight,
  "regular": PrescriptionBottlePillIconRegular,
  "solid": PrescriptionBottlePillIconSolid,
  "thin": PrescriptionBottlePillIconThin,
};

export const PrescriptionBottlePillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrescriptionBottlePillVariants[variant as keyof typeof PrescriptionBottlePillVariants]
      ?? PrescriptionBottlePillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrescriptionBottlePillIcon instead. */
export { PrescriptionBottlePillIcon as PrescriptionBottlePill };

const PresentationVariants = {
  "light": PresentationIconLight,
  "regular": PresentationIconRegular,
  "solid": PresentationIconSolid,
  "thin": PresentationIconThin,
};

export const PresentationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PresentationVariants[variant as keyof typeof PresentationVariants]
      ?? PresentationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PresentationIcon instead. */
export { PresentationIcon as Presentation };

const PretzelVariants = {
  "light": PretzelIconLight,
  "regular": PretzelIconRegular,
  "solid": PretzelIconSolid,
  "thin": PretzelIconThin,
};

export const PretzelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PretzelVariants[variant as keyof typeof PretzelVariants]
      ?? PretzelVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PretzelIcon instead. */
export { PretzelIcon as Pretzel };

const PrintVariants = {
  "light": PrintIconLight,
  "regular": PrintIconRegular,
  "solid": PrintIconSolid,
  "thin": PrintIconThin,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };

const PrintMagnifyingGlassVariants = {
  "light": PrintMagnifyingGlassIconLight,
  "regular": PrintMagnifyingGlassIconRegular,
  "solid": PrintMagnifyingGlassIconSolid,
  "thin": PrintMagnifyingGlassIconThin,
};

export const PrintMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintMagnifyingGlassVariants[variant as keyof typeof PrintMagnifyingGlassVariants]
      ?? PrintMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintMagnifyingGlassIcon instead. */
export { PrintMagnifyingGlassIcon as PrintMagnifyingGlass };

const PrintSlashVariants = {
  "light": PrintSlashIconLight,
  "regular": PrintSlashIconRegular,
  "solid": PrintSlashIconSolid,
  "thin": PrintSlashIconThin,
};

export const PrintSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintSlashVariants[variant as keyof typeof PrintSlashVariants]
      ?? PrintSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintSlashIcon instead. */
export { PrintSlashIcon as PrintSlash };

const ProVariants = {
  "light": ProIconLight,
  "regular": ProIconRegular,
  "solid": ProIconSolid,
  "thin": ProIconThin,
};

export const ProIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ProVariants[variant as keyof typeof ProVariants]
      ?? ProVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ProIcon instead. */
export { ProIcon as Pro };

const ProjectorVariants = {
  "light": ProjectorIconLight,
  "regular": ProjectorIconRegular,
  "solid": ProjectorIconSolid,
  "thin": ProjectorIconThin,
};

export const ProjectorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ProjectorVariants[variant as keyof typeof ProjectorVariants]
      ?? ProjectorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ProjectorIcon instead. */
export { ProjectorIcon as Projector };

const PumpVariants = {
  "light": PumpIconLight,
  "regular": PumpIconRegular,
  "solid": PumpIconSolid,
  "thin": PumpIconThin,
};

export const PumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpVariants[variant as keyof typeof PumpVariants]
      ?? PumpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpIcon instead. */
export { PumpIcon as Pump };

const PumpImpellerVariants = {
  "light": PumpImpellerIconLight,
  "regular": PumpImpellerIconRegular,
  "solid": PumpImpellerIconSolid,
  "thin": PumpImpellerIconThin,
};

export const PumpImpellerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpImpellerVariants[variant as keyof typeof PumpImpellerVariants]
      ?? PumpImpellerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpImpellerIcon instead. */
export { PumpImpellerIcon as PumpImpeller };

const PumpMedicalVariants = {
  "light": PumpMedicalIconLight,
  "regular": PumpMedicalIconRegular,
  "solid": PumpMedicalIconSolid,
  "thin": PumpMedicalIconThin,
};

export const PumpMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpMedicalVariants[variant as keyof typeof PumpMedicalVariants]
      ?? PumpMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpMedicalIcon instead. */
export { PumpMedicalIcon as PumpMedical };

const PumpSoapVariants = {
  "light": PumpSoapIconLight,
  "regular": PumpSoapIconRegular,
  "solid": PumpSoapIconSolid,
  "thin": PumpSoapIconThin,
};

export const PumpSoapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpSoapVariants[variant as keyof typeof PumpSoapVariants]
      ?? PumpSoapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpSoapIcon instead. */
export { PumpSoapIcon as PumpSoap };

const PumpkinVariants = {
  "light": PumpkinIconLight,
  "regular": PumpkinIconRegular,
  "solid": PumpkinIconSolid,
  "thin": PumpkinIconThin,
};

export const PumpkinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PumpkinVariants[variant as keyof typeof PumpkinVariants]
      ?? PumpkinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PumpkinIcon instead. */
export { PumpkinIcon as Pumpkin };

const PuzzleVariants = {
  "light": PuzzleIconLight,
  "regular": PuzzleIconRegular,
  "solid": PuzzleIconSolid,
  "thin": PuzzleIconThin,
};

export const PuzzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzleVariants[variant as keyof typeof PuzzleVariants]
      ?? PuzzleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzleIcon instead. */
export { PuzzleIcon as Puzzle };

const PuzzlePieceVariants = {
  "light": PuzzlePieceIconLight,
  "regular": PuzzlePieceIconRegular,
  "solid": PuzzlePieceIconSolid,
  "thin": PuzzlePieceIconThin,
};

export const PuzzlePieceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzlePieceVariants[variant as keyof typeof PuzzlePieceVariants]
      ?? PuzzlePieceVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzlePieceIcon instead. */
export { PuzzlePieceIcon as PuzzlePiece };

const PuzzlePieceAltVariants = {
  "light": PuzzlePieceAltIconLight,
  "regular": PuzzlePieceAltIconRegular,
  "solid": PuzzlePieceAltIconSolid,
  "thin": PuzzlePieceAltIconThin,
};

export const PuzzlePieceAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PuzzlePieceAltVariants[variant as keyof typeof PuzzlePieceAltVariants]
      ?? PuzzlePieceAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PuzzlePieceAltIcon instead. */
export { PuzzlePieceAltIcon as PuzzlePieceAlt };
